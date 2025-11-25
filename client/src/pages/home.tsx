import { useState } from "react";
import { Video } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ControlPanel } from "@/components/control-panel";
import { VideoPreview } from "@/components/video-preview";
import type { VideoConfig } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { recordVideo } from "@/lib/video-recorder";

export default function Home() {
  const { toast } = useToast();
  const [config, setConfig] = useState<VideoConfig>({
    startNumber: 999,
    endNumber: 1000,
    label: "Followers",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideoBlob, setGeneratedVideoBlob] = useState<Blob>();
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string>();

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      
      if (generatedVideoUrl) {
        URL.revokeObjectURL(generatedVideoUrl);
      }

      const blob = await recordVideo(config);
      const url = URL.createObjectURL(blob);
      
      setGeneratedVideoBlob(blob);
      setGeneratedVideoUrl(url);
      
      toast({
        title: "Video Generated!",
        description: "Your milestone video is ready to download.",
      });
    } catch (error) {
      console.error("Generation error:", error);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedVideoBlob || !generatedVideoUrl) return;

    const link = document.createElement("a");
    link.href = generatedVideoUrl;
    link.download = `milestone-${config.endNumber}-${config.label}.webm`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Download Started",
      description: "Your video is being downloaded.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-[1400px]">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary">
              <Video className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-app-title">
                MilestoneVid
              </h1>
              <p className="text-sm text-muted-foreground hidden sm:block">
                Create celebration videos for your achievements
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-[1400px]">
        <div className="grid lg:grid-cols-[400px_1fr] gap-8">
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <ControlPanel
              config={config}
              onConfigChange={setConfig}
              onGenerate={handleGenerate}
              onDownload={handleDownload}
              isGenerating={isGenerating}
              canDownload={!!generatedVideoUrl}
            />
          </div>

          <div className="lg:pl-8">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold mb-2">Preview</h2>
                <p className="text-sm text-muted-foreground">
                  See how your milestone video will look
                </p>
              </div>
              <VideoPreview
                config={config}
                isGenerating={isGenerating}
                generatedVideoUrl={generatedVideoUrl}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
