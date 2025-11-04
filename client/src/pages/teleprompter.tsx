import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, RotateCcw, Settings2 } from "lucide-react";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// todo: remove mock functionality
const sampleScript = `Welcome to our premium software solution demonstration.

Thank you for taking the time to meet with me today. I'm excited to show you how our platform can transform your team's productivity and collaboration.

Before we dive in, I'd like to understand your current challenges. What are the biggest pain points you're experiencing with your existing tools?

[Wait for response]

I appreciate you sharing that. Many of our clients had similar concerns before switching to our platform. Let me show you exactly how we address these issues...`;

export default function Teleprompter() {
  const [script, setScript] = useState(sampleScript);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState([50]);
  const [fontSize, setFontSize] = useState([24]);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    console.log(isPlaying ? "Paused" : "Playing");
  };

  const reset = () => {
    setIsPlaying(false);
    console.log("Reset teleprompter");
  };

  const startFullscreen = () => {
    setIsFullscreen(true);
    console.log("Fullscreen mode activated");
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Teleprompter</h1>
        <p className="text-lg text-muted-foreground">
          Practice your pitch with smooth auto-scrolling
        </p>
      </div>

      <Tabs defaultValue="setup" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="setup" data-testid="tab-setup">Setup</TabsTrigger>
          <TabsTrigger value="preview" data-testid="tab-preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="setup" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Script</CardTitle>
              <CardDescription>
                Enter or paste your sales pitch or presentation script
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={script}
                onChange={(e) => setScript(e.target.value)}
                className="min-h-96 text-base leading-relaxed font-mono"
                placeholder="Enter your script here..."
                data-testid="input-script"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings2 className="h-5 w-5" />
                Settings
              </CardTitle>
              <CardDescription>
                Customize scroll speed and text size
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Scroll Speed</Label>
                  <span className="text-sm text-muted-foreground" data-testid="text-speed">
                    {speed[0]}%
                  </span>
                </div>
                <Slider
                  value={speed}
                  onValueChange={setSpeed}
                  min={10}
                  max={100}
                  step={5}
                  data-testid="slider-speed"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Font Size</Label>
                  <span className="text-sm text-muted-foreground" data-testid="text-font-size">
                    {fontSize[0]}px
                  </span>
                </div>
                <Slider
                  value={fontSize}
                  onValueChange={setFontSize}
                  min={16}
                  max={48}
                  step={2}
                  data-testid="slider-font-size"
                />
              </div>
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="w-full"
            onClick={startFullscreen}
            disabled={!script.trim()}
            data-testid="button-start-teleprompter"
          >
            <Play className="h-5 w-5 mr-2" />
            Start Teleprompter
          </Button>
        </TabsContent>

        <TabsContent value="preview">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle>Preview</CardTitle>
                  <CardDescription>
                    See how your script will appear
                  </CardDescription>
                </div>
                {isPlaying && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Scrolling
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div
                className="bg-background border border-border rounded-lg p-8 min-h-96 max-h-[600px] overflow-hidden"
                style={{ fontSize: `${fontSize[0]}px` }}
              >
                <div className="whitespace-pre-wrap leading-relaxed">
                  {script || "Your script will appear here..."}
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={reset}
                  data-testid="button-reset"
                >
                  <RotateCcw className="h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  className="h-14 w-14 rounded-full"
                  onClick={togglePlay}
                  disabled={!script.trim()}
                  data-testid="button-play-pause"
                >
                  {isPlaying ? (
                    <Pause className="h-6 w-6" />
                  ) : (
                    <Play className="h-6 w-6" />
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
