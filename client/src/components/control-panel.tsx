import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Sparkles } from "lucide-react";
import type { VideoConfig } from "@shared/schema";

interface ControlPanelProps {
  config: VideoConfig;
  onConfigChange: (config: VideoConfig) => void;
  onGenerate: () => void;
  onDownload: () => void;
  isGenerating: boolean;
  canDownload: boolean;
}

const PRESET_LABELS = [
  "Followers",
  "MRR",
  "Revenue",
  "Users",
  "Subscribers",
  "Downloads",
];

export function ControlPanel({
  config,
  onConfigChange,
  onGenerate,
  onDownload,
  isGenerating,
  canDownload,
}: ControlPanelProps) {
  const [validationErrors, setValidationErrors] = useState<{
    startNumber?: string;
    endNumber?: string;
    label?: string;
  }>({});

  const handleNumberChange = (field: "startNumber" | "endNumber", value: string) => {
    const numValue = value === "" ? 0 : parseInt(value.replace(/,/g, ""), 10);
    
    if (isNaN(numValue)) return;

    const newConfig = { ...config, [field]: numValue };
    onConfigChange(newConfig);

    const errors = { ...validationErrors };
    if (field === "endNumber" && numValue <= config.startNumber) {
      errors.endNumber = "End number must be greater than start number";
    } else {
      delete errors.endNumber;
    }
    setValidationErrors(errors);
  };

  const handleLabelChange = (value: string) => {
    if (value.length <= 50) {
      onConfigChange({ ...config, label: value });
      const errors = { ...validationErrors };
      if (value.trim().length === 0) {
        errors.label = "Label is required";
      } else {
        delete errors.label;
      }
      setValidationErrors(errors);
    }
  };

  const handlePresetClick = (label: string) => {
    handleLabelChange(label);
  };

  const isValid = config.label.trim().length > 0 && 
                  config.endNumber > config.startNumber &&
                  Object.keys(validationErrors).length === 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Counter Settings</CardTitle>
          <CardDescription>Configure your milestone numbers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="start-number" className="text-sm font-medium">
              Start Number
            </Label>
            <Input
              id="start-number"
              type="text"
              value={config.startNumber.toLocaleString()}
              onChange={(e) => handleNumberChange("startNumber", e.target.value)}
              data-testid="input-start-number"
              className="text-xl font-bold"
              placeholder="0"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="end-number" className="text-sm font-medium">
              End Number (Milestone)
            </Label>
            <Input
              id="end-number"
              type="text"
              value={config.endNumber.toLocaleString()}
              onChange={(e) => handleNumberChange("endNumber", e.target.value)}
              data-testid="input-end-number"
              className="text-xl font-bold"
              placeholder="1,000"
            />
            {validationErrors.endNumber && (
              <p className="text-sm text-destructive" data-testid="error-end-number">
                {validationErrors.endNumber}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Label Text</CardTitle>
          <CardDescription>Describe what you're celebrating</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="label-text" className="text-sm font-medium">
                Custom Label
              </Label>
              <span className="text-xs text-muted-foreground">
                {config.label.length}/50
              </span>
            </div>
            <Input
              id="label-text"
              type="text"
              value={config.label}
              onChange={(e) => handleLabelChange(e.target.value)}
              data-testid="input-label"
              className="text-lg font-medium"
              placeholder="e.g., Followers"
              maxLength={50}
            />
            {validationErrors.label && (
              <p className="text-sm text-destructive" data-testid="error-label">
                {validationErrors.label}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Quick Presets</Label>
            <div className="flex flex-wrap gap-2">
              {PRESET_LABELS.map((label) => (
                <Badge
                  key={label}
                  variant={config.label === label ? "default" : "secondary"}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => handlePresetClick(label)}
                  data-testid={`badge-preset-${label.toLowerCase()}`}
                >
                  {label}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Button
          onClick={onGenerate}
          disabled={!isValid || isGenerating}
          className="w-full h-12"
          data-testid="button-generate"
        >
          {isGenerating ? (
            <>
              <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Generate Video
            </>
          )}
        </Button>

        {canDownload && (
          <Button
            onClick={onDownload}
            variant="outline"
            className="w-full h-12"
            data-testid="button-download"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Video
          </Button>
        )}
      </div>
    </div>
  );
}
