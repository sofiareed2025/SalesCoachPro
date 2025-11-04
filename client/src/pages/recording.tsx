import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, Circle, Square, Pause, Play, Trash2, Settings, Download } from "lucide-react";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// todo: remove mock functionality
const mockRecordings = [
  {
    id: "1",
    title: "Cold Call Practice - Session 24",
    date: "Dec 18, 2024",
    duration: "5:34",
    thumbnail: "video",
  },
  {
    id: "2",
    title: "Objection Handling Practice",
    date: "Dec 17, 2024",
    duration: "8:12",
    thumbnail: "video",
  },
  {
    id: "3",
    title: "Discovery Call Simulation",
    date: "Dec 15, 2024",
    duration: "12:45",
    thumbnail: "video",
  },
  {
    id: "4",
    title: "Closing Technique Practice",
    date: "Dec 14, 2024",
    duration: "6:23",
    thumbnail: "video",
  },
];

export default function Recording() {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState("00:00");

  const startRecording = () => {
    setIsRecording(true);
    console.log("Recording started");
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    setRecordingTime("00:00");
    console.log("Recording stopped");
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    console.log(isPaused ? "Recording resumed" : "Recording paused");
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Practice Recording</h1>
        <p className="text-lg text-muted-foreground">
          Record your practice sessions and review your performance
        </p>
      </div>

      <Tabs defaultValue="record" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="record" data-testid="tab-record">Record</TabsTrigger>
          <TabsTrigger value="gallery" data-testid="tab-gallery">Gallery</TabsTrigger>
        </TabsList>

        <TabsContent value="record">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle>Recording Studio</CardTitle>
                  <CardDescription>
                    Record your sales pitch or practice session
                  </CardDescription>
                </div>
                <Button variant="ghost" size="icon" data-testid="button-settings">
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                {isRecording && (
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-full">
                    <Circle className="h-3 w-3 fill-white animate-pulse" />
                    <span className="text-sm font-medium">REC</span>
                  </div>
                )}
                <div className="text-center">
                  <Video className="h-24 w-24 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    {isRecording ? (
                      isPaused ? "Recording Paused" : "Recording in Progress"
                    ) : (
                      "Camera preview will appear here"
                    )}
                  </p>
                  {isRecording && (
                    <p className="text-3xl font-mono font-bold mt-4" data-testid="text-recording-time">
                      {recordingTime}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                {!isRecording ? (
                  <Button
                    size="lg"
                    className="h-16 w-16 rounded-full"
                    onClick={startRecording}
                    data-testid="button-start-recording"
                  >
                    <Circle className="h-8 w-8" />
                  </Button>
                ) : (
                  <>
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-12 w-12 rounded-full"
                      onClick={togglePause}
                      data-testid="button-pause"
                    >
                      {isPaused ? (
                        <Play className="h-6 w-6" />
                      ) : (
                        <Pause className="h-6 w-6" />
                      )}
                    </Button>
                    <Button
                      size="lg"
                      variant="destructive"
                      className="h-16 w-16 rounded-full"
                      onClick={stopRecording}
                      data-testid="button-stop-recording"
                    >
                      <Square className="h-8 w-8" />
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gallery">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockRecordings.map((recording) => (
              <Card key={recording.id} className="hover-elevate transition-transform">
                <CardHeader>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                    <Video className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg">{recording.title}</CardTitle>
                  <CardDescription className="flex items-center gap-4 flex-wrap">
                    <span>{recording.date}</span>
                    <Badge variant="secondary">{recording.duration}</Badge>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => console.log("Play recording", recording.id)}
                      data-testid={`button-play-${recording.id}`}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Play
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => console.log("Download recording", recording.id)}
                      data-testid={`button-download-${recording.id}`}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => console.log("Delete recording", recording.id)}
                      data-testid={`button-delete-${recording.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
