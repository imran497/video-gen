import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { videoConfigSchema } from "@shared/schema";
import { generateVideo } from "./video-generator";
import * as path from "path";
import * as fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  const videosDir = path.join(process.cwd(), "generated-videos");
  if (!fs.existsSync(videosDir)) {
    fs.mkdirSync(videosDir, { recursive: true });
  }

  app.post("/api/generate-video", async (req, res) => {
    try {
      const result = videoConfigSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid request",
          details: result.error.issues 
        });
      }

      const config = result.data;
      
      if (config.endNumber <= config.startNumber) {
        return res.status(400).json({ 
          error: "End number must be greater than start number" 
        });
      }

      const videoId = `video-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      const outputPath = path.join(videosDir, `${videoId}.mp4`);

      await generateVideo({
        ...config,
        outputPath,
        videoId,
      });

      res.json({
        videoUrl: `/api/videos/${videoId}.mp4`,
        duration: 3,
      });
    } catch (error) {
      console.error("Video generation error:", error);
      res.status(500).json({ 
        error: "Failed to generate video",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/videos/:filename", (req, res) => {
    const filename = req.params.filename;
    const videoPath = path.join(videosDir, filename);

    if (!fs.existsSync(videoPath)) {
      return res.status(404).json({ error: "Video not found" });
    }

    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunksize = (end - start) + 1;
      const file = fs.createReadStream(videoPath, { start, end });

      res.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunksize,
        "Content-Type": "video/mp4",
      });

      file.pipe(res);
    } else {
      res.writeHead(200, {
        "Content-Length": fileSize,
        "Content-Type": "video/mp4",
        "Accept-Ranges": "bytes",
      });

      fs.createReadStream(videoPath).pipe(res);
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
