import confetti from "canvas-confetti";
import type { VideoConfig } from "@shared/schema";

const VIDEO_WIDTH = 1080;
const VIDEO_HEIGHT = 1920;
const FRAME_RATE = 30;
const DURATION = 3000;

export async function recordVideo(config: VideoConfig): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext("2d")!;

  const confettiCanvas = document.createElement("canvas");
  confettiCanvas.width = VIDEO_WIDTH;
  confettiCanvas.height = VIDEO_HEIGHT;

  const myConfetti = confetti.create(confettiCanvas, {
    resize: false,
    useWorker: false,
  });

  const stream = canvas.captureStream(FRAME_RATE);
  const mediaRecorder = new MediaRecorder(stream, {
    mimeType: "video/webm;codecs=vp9",
    videoBitsPerSecond: 5000000,
  });

  const chunks: Blob[] = [];
  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) {
      chunks.push(e.data);
    }
  };

  const drawFrame = (number: number) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    gradient.addColorStop(0, "#8b5cf6");
    gradient.addColorStop(1, "#6366f1");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

    ctx.fillStyle = "#ffffff";
    ctx.font = `900 ${VIDEO_HEIGHT * 0.15}px Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const formattedNumber = number.toLocaleString();
    ctx.fillText(formattedNumber, VIDEO_WIDTH / 2, VIDEO_HEIGHT * 0.45);

    ctx.font = `600 ${VIDEO_HEIGHT * 0.04}px Arial, sans-serif`;
    ctx.fillStyle = "#e0e7ff";
    ctx.fillText(config.label.toUpperCase(), VIDEO_WIDTH / 2, VIDEO_HEIGHT * 0.6);

    ctx.drawImage(confettiCanvas, 0, 0);
  };

  const easeOutQuad = (t: number) => t * (2 - t);

  return new Promise((resolve, reject) => {
    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      resolve(blob);
    };

    mediaRecorder.onerror = (e) => {
      reject(e);
    };

    mediaRecorder.start();

    const startTime = performance.now();
    let confettiTriggered = false;

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      const easedProgress = easeOutQuad(progress);

      const currentNumber = Math.round(
        config.startNumber + (config.endNumber - config.startNumber) * easedProgress
      );

      drawFrame(currentNumber);

      if (progress >= 0.85 && !confettiTriggered) {
        confettiTriggered = true;
        const fire = () => {
          myConfetti({
            particleCount: 50,
            spread: 60,
            origin: { x: 0.5, y: 0.6 },
            colors: ["#8b5cf6", "#6366f1", "#a78bfa", "#c4b5fd", "#f0abfc"],
            ticks: 100,
            gravity: 1.2,
            scalar: 1.2,
            drift: 0,
          });
        };
        fire();
        setTimeout(fire, 100);
        setTimeout(fire, 200);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          mediaRecorder.stop();
        }, 500);
      }
    };

    animate();
  });
}
