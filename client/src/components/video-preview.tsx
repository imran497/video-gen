import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import type { VideoConfig } from "@shared/schema";

interface VideoPreviewProps {
  config: VideoConfig;
  isGenerating: boolean;
  generatedVideoUrl?: string;
}

export function VideoPreview({ config, isGenerating, generatedVideoUrl }: VideoPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentNumber, setCurrentNumber] = useState(config.startNumber);
  const confettiCanvasRef = useRef<HTMLCanvasElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  const drawFrame = (ctx: CanvasRenderingContext2D, number: number, canvas: HTMLCanvasElement) => {
    const width = canvas.width;
    const height = canvas.height;

    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "#8b5cf6");
    gradient.addColorStop(1, "#6366f1");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#ffffff";
    ctx.font = `900 ${height * 0.2}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    const formattedNumber = number.toLocaleString();
    ctx.fillText(formattedNumber, width / 2, height * 0.45);

    ctx.font = `600 ${height * 0.05}px 'Inter', sans-serif`;
    ctx.fillStyle = "#e0e7ff";
    ctx.fillText(config.label.toUpperCase(), width / 2, height * 0.65);
  };

  const animateCounter = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const startTime = performance.now();
    const duration = 2500;
    const start = config.startNumber;
    const end = config.endNumber;
    const diff = end - start;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);

      const currentValue = Math.round(start + diff * easedProgress);
      setCurrentNumber(currentValue);
      drawFrame(ctx, currentValue, canvas);

      if (progress >= 1) {
        setIsPlaying(false);
        if (confettiCanvasRef.current) {
          const myConfetti = confetti.create(confettiCanvasRef.current, {
            resize: true,
            useWorker: true,
          });
          myConfetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#8b5cf6', '#6366f1', '#a78bfa', '#c4b5fd'],
          });
        }
      } else {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  const handlePlayPause = async () => {
    if (showVideo && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await videoRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error("Play failed:", error);
        }
      }
    } else {
      if (isPlaying) {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        setIsPlaying(false);
      } else {
        setIsPlaying(true);
        animateCounter();
      }
    }
  };

  const handleReset = () => {
    if (showVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      setIsPlaying(false);
      setCurrentNumber(config.startNumber);
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) {
          drawFrame(ctx, config.startNumber, canvasRef.current);
        }
      }
    }
  };

  useEffect(() => {
    if (generatedVideoUrl) {
      setShowVideo(true);
      setIsPlaying(false);
      
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.load();
        }
      }, 100);
    } else {
      setShowVideo(false);
    }
  }, [generatedVideoUrl]);

  useEffect(() => {
    if (!showVideo && canvasRef.current) {
      const canvas = canvasRef.current;
      const container = canvas.parentElement;
      if (container) {
        const width = container.clientWidth;
        const height = width * (16 / 9);
        canvas.width = width * 2;
        canvas.height = height * 2;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.scale(2, 2);
          drawFrame(ctx, currentNumber, canvas);
        }
      }
    }
  }, [config, currentNumber, showVideo]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="relative w-full">
      <div className="relative aspect-video bg-card rounded-md overflow-hidden border border-card-border">
        {showVideo && generatedVideoUrl ? (
          <video
            ref={videoRef}
            className="w-full h-full object-contain bg-black"
            data-testid="video-player"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={() => {}}
            onLoadedData={() => {}}
          >
            <source src={generatedVideoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <>
            <canvas
              ref={canvasRef}
              className="w-full h-full"
              data-testid="canvas-preview"
            />
            <canvas
              ref={confettiCanvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
              data-testid="canvas-confetti"
            />
          </>
        )}
        
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <Button
            size="icon"
            variant="secondary"
            onClick={handlePlayPause}
            disabled={isGenerating}
            data-testid="button-play-pause"
            className="h-12 w-12 rounded-full backdrop-blur-sm bg-background/80"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" />
            ) : (
              <Play className="h-5 w-5" />
            )}
          </Button>
          <Button
            size="icon"
            variant="secondary"
            onClick={handleReset}
            disabled={isGenerating}
            data-testid="button-reset"
            className="h-12 w-12 rounded-full backdrop-blur-sm bg-background/80"
          >
            <RotateCcw className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {isGenerating && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-md">
          <div className="flex flex-col items-center gap-2">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <p className="text-sm font-medium text-muted-foreground">Generating video...</p>
          </div>
        </div>
      )}
    </div>
  );
}
