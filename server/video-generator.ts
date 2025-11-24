import { createCanvas, CanvasRenderingContext2D } from "canvas";
import * as fs from "fs";
import * as path from "path";
import * as os from "os";
import ffmpeg from "fluent-ffmpeg";
import type { VideoConfig } from "@shared/schema";

const FRAME_RATE = 30;
const VIDEO_DURATION = 3;
const VIDEO_WIDTH = 1080;
const VIDEO_HEIGHT = 1920;

interface VideoOptions extends VideoConfig {
  outputPath: string;
  videoId: string;
}

function easeOutQuad(t: number): number {
  return t * (2 - t);
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  number: number,
  label: string,
  showConfetti: boolean
): void {
  const width = VIDEO_WIDTH;
  const height = VIDEO_HEIGHT;

  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#8b5cf6");
  gradient.addColorStop(1, "#6366f1");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#ffffff";
  ctx.font = `900 ${Math.floor(height * 0.15)}px 'Arial', sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const formattedNumber = number.toLocaleString();
  ctx.fillText(formattedNumber, width / 2, height * 0.45);

  ctx.font = `600 ${Math.floor(height * 0.04)}px 'Arial', sans-serif`;
  ctx.fillStyle = "#e0e7ff";
  ctx.fillText(label.toUpperCase(), width / 2, height * 0.6);

  if (showConfetti) {
    drawConfetti(ctx, width, height);
  }
}

function drawConfetti(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  const confettiColors = ["#8b5cf6", "#6366f1", "#a78bfa", "#c4b5fd", "#f0abfc"];
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = Math.random() * 15 + 5;
    const rotation = Math.random() * 360;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.fillStyle = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    ctx.fillRect(-size / 2, -size / 2, size, size / 2);
    ctx.restore();
  }
}

export async function generateVideo(options: VideoOptions): Promise<string> {
  const { startNumber, endNumber, label, outputPath, videoId } = options;
  const totalFrames = FRAME_RATE * VIDEO_DURATION;
  const framesDir = path.join(os.tmpdir(), `milestonevid-${videoId}`);

  if (!fs.existsSync(framesDir)) {
    fs.mkdirSync(framesDir, { recursive: true });
  }

  const canvas = createCanvas(VIDEO_WIDTH, VIDEO_HEIGHT);
  const ctx = canvas.getContext("2d");

  const diff = endNumber - startNumber;
  const confettiStartFrame = Math.floor(totalFrames * 0.85);

  for (let frameIndex = 0; frameIndex < totalFrames; frameIndex++) {
    const progress = frameIndex / (totalFrames - 1);
    const easedProgress = easeOutQuad(progress);
    const currentNumber = Math.round(startNumber + diff * easedProgress);
    const showConfetti = frameIndex >= confettiStartFrame;

    drawFrame(ctx, currentNumber, label, showConfetti);

    const framePath = path.join(framesDir, `frame-${String(frameIndex).padStart(4, "0")}.png`);
    const buffer = canvas.toBuffer("image/png");
    fs.writeFileSync(framePath, buffer);
  }

  await new Promise<void>((resolve, reject) => {
    ffmpeg()
      .input(path.join(framesDir, "frame-%04d.png"))
      .inputFPS(FRAME_RATE)
      .videoCodec("libx264")
      .outputOptions([
        "-pix_fmt yuv420p",
        "-preset fast",
        "-crf 23",
        "-movflags +faststart",
        "-profile:v baseline",
        "-level 3.0",
      ])
      .output(outputPath)
      .on("end", () => {
        fs.rmSync(framesDir, { recursive: true, force: true });
        resolve();
      })
      .on("error", (err) => {
        fs.rmSync(framesDir, { recursive: true, force: true });
        reject(err);
      })
      .run();
  });

  return outputPath;
}
