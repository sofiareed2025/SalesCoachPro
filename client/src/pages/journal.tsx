import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Save, Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// todo: remove mock functionality
const mockEntries = [
  {
    id: "1",
    date: "Dec 18, 2024",
    title: "Great progress on objection handling",
    content: "Today's practice session went really well. I focused on handling price objections and used the value-based approach. The AI prospect was convinced after I demonstrated ROI...",
    wordCount: 234,
  },
  {
    id: "2",
    date: "Dec 17, 2024",
    title: "Closed my biggest deal!",
    content: "Finally closed the enterprise deal I've been working on for 2 months. The Million Dollar Play framework really helped me structure the proposal...",
    wordCount: 456,
  },
  {
    id: "3",
    date: "Dec 15, 2024",
    title: "Need to work on discovery questions",
    content: "Realized during today's practice that I'm still asking too many yes/no questions. Need to focus more on open-ended discovery to uncover real pain points...",
    wordCount: 189,
  },
];

export default function Journal() {
  const [currentEntry, setCurrentEntry] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const wordCount = currentEntry.trim().split(/\s+/).filter(w => w).length;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Sales Journal</h1>
        <p className="text-lg text-muted-foreground">
          Reflect on your progress and document your learning
        </p>
      </div>

      <Tabs defaultValue="write" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="write" data-testid="tab-write">Write</TabsTrigger>
          <TabsTrigger value="entries" data-testid="tab-entries">Past Entries</TabsTrigger>
        </TabsList>

        <TabsContent value="write">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>Today's Entry</CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    <Calendar className="h-4 w-4" />
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Word count</div>
                  <div className="text-2xl font-bold" data-testid="text-word-count">{wordCount}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="What did you learn today? What challenges did you face? What wins did you achieve?"
                value={currentEntry}
                onChange={(e) => setCurrentEntry(e.target.value)}
                className="min-h-96 resize-y text-base leading-relaxed"
                data-testid="input-journal-entry"
              />
              <div className="flex gap-4">
                <Button 
                  onClick={() => console.log("Saving entry", currentEntry)}
                  disabled={!currentEntry.trim()}
                  data-testid="button-save-entry"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Entry
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setCurrentEntry("")}
                  data-testid="button-clear"
                >
                  Clear
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Auto-saved • Last saved 2 minutes ago
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="entries" className="space-y-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search entries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="space-y-4">
            {mockEntries.map((entry) => (
              <Card key={entry.id} className="hover-elevate active-elevate-2 cursor-pointer transition-transform" onClick={() => console.log("View entry", entry.id)}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{entry.title}</CardTitle>
                      <CardDescription className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {entry.date}
                        </span>
                        <span>{entry.wordCount} words</span>
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {entry.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
