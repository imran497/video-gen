import { z } from "zod";

export const videoConfigSchema = z.object({
  startNumber: z.number().min(0).max(999999999),
  endNumber: z.number().min(0).max(999999999),
  label: z.string().min(1).max(50),
});

export type VideoConfig = z.infer<typeof videoConfigSchema>;

export interface VideoGenerationRequest extends VideoConfig {
  duration?: number;
}

export interface VideoGenerationResponse {
  videoUrl: string;
  duration: number;
}
