import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

// todo: remove mock functionality
const mockMessages = [
  {
    id: "1",
    role: "ai" as const,
    content: "Hello! Thanks for taking my call. I understand you wanted to discuss our premium software solution. What specifically brought you to reach out today?",
  },
  {
    id: "2",
    role: "user" as const,
    content: "We're looking to improve our team's productivity and collaboration tools.",
  },
  {
    id: "3",
    role: "ai" as const,
    content: "That's great to hear! Productivity is crucial. Can you tell me a bit about your current setup? What tools are you using now, and what challenges are you facing with them?",
  },
];

export default function Scenarios() {
  const [isRecording, setIsRecording] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [messages] = useState(mockMessages); // todo: remove mock functionality

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="p-6 border-b">
        <Card className="bg-card">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle>Cold Call - Discovery Phase</CardTitle>
                <CardDescription>Practice Mode: Intermediate Prospect</CardDescription>
              </div>
              <Badge variant="secondary" data-testid="status-active">Active Session</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              <strong>Scenario:</strong> You're calling a mid-market SaaS company. The prospect is open to conversation but needs convincing. Focus on discovery and building rapport.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : ""}`}
            >
              {message.role === "ai" && (
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    AI
                  </AvatarFallback>
                </Avatar>
              )}
              {message.role === "user" && (
                <Avatar>
                  <AvatarFallback className="bg-secondary text-secondary-foreground">
                    You
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`flex-1 max-w-lg rounded-2xl p-4 ${
                  message.role === "ai"
                    ? "bg-card border border-card-border"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
              </div>
            </div>
          ))}
          
          {isRecording && (
            <div className="flex gap-4 flex-row-reverse">
              <Avatar>
                <AvatarFallback className="bg-secondary text-secondary-foreground">
                  You
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 max-w-lg rounded-2xl p-4 bg-primary/20 border border-primary">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <p className="text-sm">Listening...</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-6 border-t bg-card">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12"
              onClick={() => setIsMuted(!isMuted)}
              data-testid="button-mute"
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </Button>
            
            <Button
              size="lg"
              className={`h-16 w-16 rounded-full ${
                isRecording ? "bg-red-600 hover:bg-red-700" : ""
              }`}
              onClick={() => {
                setIsRecording(!isRecording);
                console.log(isRecording ? "Stopped recording" : "Started recording");
              }}
              data-testid="button-record"
            >
              {isRecording ? (
                <MicOff className="h-6 w-6" />
              ) : (
                <Mic className="h-6 w-6" />
              )}
            </Button>

            <Button
              variant="destructive"
              onClick={() => console.log("End session")}
              data-testid="button-end-session"
            >
              End Session
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-4">
            {isRecording
              ? "Speak now - AI is listening"
              : "Click the microphone to start speaking"}
          </p>
        </div>
      </div>
    </div>
  );
}
