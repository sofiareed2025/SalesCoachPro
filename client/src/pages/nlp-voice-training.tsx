import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { Mic, MicOff, Play, Square, BarChart3, TrendingUp, Volume2, Clock, Zap } from "lucide-react";

interface VoiceMetrics {
  pace: number;
  clarity: number;
  confidence: number;
  tone: number;
  fillerWords: number;
}

export default function NLPVoiceTraining() {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [metrics, setMetrics] = useState<VoiceMetrics | null>(null);
  const [transcript, setTranscript] = useState("");

  const handleStartRecording = () => {
    setIsRecording(true);
    setHasRecording(false);
    setMetrics(null);
    setTranscript("");
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setHasRecording(true);
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setMetrics({
        pace: 78,
        clarity: 85,
        confidence: 72,
        tone: 88,
        fillerWords: 12,
      });
      setTranscript(
        "Um, so I wanted to talk to you about our product. Like, it's really great and, uh, I think you'll find it useful for your business. You know, we've been in the market for, like, five years and have helped thousands of customers..."
      );
      setAnalyzing(false);
    }, 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    return "Needs Work";
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">NLP Voice Training</h1>
        <p className="text-lg text-muted-foreground">
          Analyze your speaking patterns and improve your sales communication
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5 text-primary" />
              Recording
            </CardTitle>
            <CardDescription>
              Record a sales pitch or conversation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center justify-center py-8">
              {isRecording ? (
                <>
                  <div className="relative mb-6">
                    <div className="absolute inset-0 animate-ping bg-red-500 rounded-full opacity-75"></div>
                    <div className="relative bg-red-500 rounded-full p-6">
                      <Mic className="h-12 w-12 text-white" />
                    </div>
                  </div>
                  <p className="text-lg font-medium mb-2">Recording...</p>
                  <p className="text-sm text-muted-foreground mb-6">00:23</p>
                  <Button
                    onClick={handleStopRecording}
                    variant="destructive"
                    size="lg"
                    data-testid="button-stop-recording"
                  >
                    <Square className="h-4 w-4 mr-2" />
                    Stop Recording
                  </Button>
                </>
              ) : (
                <>
                  <div className="bg-primary/10 rounded-full p-6 mb-6">
                    <Mic className="h-12 w-12 text-primary" />
                  </div>
                  <Button
                    onClick={handleStartRecording}
                    size="lg"
                    disabled={hasRecording && !metrics}
                    data-testid="button-start-recording"
                  >
                    <Mic className="h-4 w-4 mr-2" />
                    Start Recording
                  </Button>
                </>
              )}
            </div>

            {hasRecording && !metrics && (
              <Button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="w-full"
                size="lg"
                data-testid="button-analyze-voice"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                {analyzing ? "Analyzing..." : "Analyze Recording"}
              </Button>
            )}

            {hasRecording && (
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Recording 1</span>
                    <Badge variant="secondary">0:23</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="w-full" data-testid="button-play">
                    <Play className="h-3 w-3 mr-2" />
                    Play
                  </Button>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Voice Analysis
            </CardTitle>
            <CardDescription>
              Detailed breakdown of your speaking performance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {metrics ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Speaking Pace</span>
                        </div>
                        <span className={`text-lg font-bold ${getScoreColor(metrics.pace)}`}>
                          {metrics.pace}%
                        </span>
                      </div>
                      <Progress value={metrics.pace} className="mb-2" />
                      <p className="text-xs text-muted-foreground">
                        {getScoreLabel(metrics.pace)} - 140 words/min
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Volume2 className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Clarity</span>
                        </div>
                        <span className={`text-lg font-bold ${getScoreColor(metrics.clarity)}`}>
                          {metrics.clarity}%
                        </span>
                      </div>
                      <Progress value={metrics.clarity} className="mb-2" />
                      <p className="text-xs text-muted-foreground">
                        {getScoreLabel(metrics.clarity)} - Clear enunciation
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Confidence</span>
                        </div>
                        <span className={`text-lg font-bold ${getScoreColor(metrics.confidence)}`}>
                          {metrics.confidence}%
                        </span>
                      </div>
                      <Progress value={metrics.confidence} className="mb-2" />
                      <p className="text-xs text-muted-foreground">
                        {getScoreLabel(metrics.confidence)} - Steady voice
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <BarChart3 className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Tone Quality</span>
                        </div>
                        <span className={`text-lg font-bold ${getScoreColor(metrics.tone)}`}>
                          {metrics.tone}%
                        </span>
                      </div>
                      <Progress value={metrics.tone} className="mb-2" />
                      <p className="text-xs text-muted-foreground">
                        {getScoreLabel(metrics.tone)} - Professional
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Filler Words Detected</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-yellow-600">{metrics.fillerWords}</span>
                      <Badge variant="outline">Moderate Usage</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Detected: "um" (5), "like" (4), "uh" (2), "you know" (1)
                    </p>
                    <div className="p-3 bg-muted rounded-md">
                      <p className="text-sm">
                        💡 <strong>Tip:</strong> Try pausing instead of using filler words. Practice with breathing exercises to reduce verbal fillers by 50%.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Transcript</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed">
                      {transcript.split(' ').map((word, idx) => {
                        const isFillerWord = ['um,', 'uh,', 'like,'].includes(word.toLowerCase());
                        return (
                          <span
                            key={idx}
                            className={isFillerWord ? 'bg-yellow-200 dark:bg-yellow-900 px-1 rounded' : ''}
                          >
                            {word}{' '}
                          </span>
                        );
                      })}
                    </p>
                  </CardContent>
                </Card>

                <div className="flex gap-4">
                  <Button
                    onClick={() => {
                      setHasRecording(false);
                      setMetrics(null);
                      setTranscript("");
                    }}
                    variant="outline"
                    className="flex-1"
                    data-testid="button-new-recording"
                  >
                    New Recording
                  </Button>
                  <Button className="flex-1" data-testid="button-save-analysis">
                    Save Analysis
                  </Button>
                </div>
              </>
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                <MicOff className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Record your voice to see detailed analysis</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
