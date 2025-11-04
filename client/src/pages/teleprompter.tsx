import { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  Play, 
  Pause, 
  StopCircle, 
  Minimize2, 
  Maximize2,
  Search,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Clock,
  BookOpen,
  Link as LinkIcon
} from "lucide-react";

interface TeleprompterSession {
  id: string;
  contactName?: string;
  contactTitle?: string;
  contactCompany?: string;
  callContext?: string;
  aiSuggestions?: {
    talkingPoints: string[];
    followUpQuestions: string[];
    keyObjections: string[];
  };
  notes?: string;
  checklist?: ChecklistItem[];
  callDuration?: number;
  callOutcome?: string;
  linkedGoalId?: string;
  savedToJournal: boolean;
  createdAt: string;
  completedAt?: string;
}

interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

interface PersonProfile {
  name: string;
  title: string;
  company: string;
  linkedin: string;
  lastMeeting: string;
  topicsDiscussed: string[];
  promisesMade: string[];
  companyInfo: {
    industry: string;
    size: string;
    recentNews: string;
  };
}

const defaultChecklist: ChecklistItem[] = [
  { id: "1", text: "Discuss pricing", completed: false },
  { id: "2", text: "Address concerns", completed: false },
  { id: "3", text: "Schedule follow-up", completed: false },
  { id: "4", text: "Send proposal", completed: false },
];

const knowledgeBase = {
  pricing: "Standard plan: $99/mo. Pro plan: $199/mo. Enterprise: Custom pricing. All include 30-day trial.",
  features: "AI-powered analytics, Real-time reporting, Custom integrations, 24/7 support, Mobile apps",
  competitors: "vs CompetitorA: Better UX, 2x faster. vs CompetitorB: More integrations, lower cost",
  caseStudies: "Acme Corp: 40% efficiency gain. TechStart: ROI in 3 months. MegaCorp: 10x scalability"
};

export default function Teleprompter() {
  const { toast } = useToast();
  const [isOverlayMode, setIsOverlayMode] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [opacity, setOpacity] = useState([80]);
  const [fontSize, setFontSize] = useState("medium");
  const [autoScrollSpeed, setAutoScrollSpeed] = useState(0);
  const [showKnowledgeBase, setShowKnowledgeBase] = useState(false);
  
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [notes, setNotes] = useState("");
  const [checklist, setChecklist] = useState<ChecklistItem[]>(defaultChecklist);
  
  const [contactName, setContactName] = useState("");
  const [contactTitle, setContactTitle] = useState("");
  const [contactCompany, setContactCompany] = useState("");
  const [callContext, setCallContext] = useState("");
  const [goals, setGoals] = useState("");
  const [topics, setTopics] = useState("");
  
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [searchName, setSearchName] = useState("");
  const [personProfile, setPersonProfile] = useState<PersonProfile | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  useEffect(() => {
    if (isCallActive && !timerRef.current) {
      timerRef.current = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else if (!isCallActive && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isCallActive]);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (autoScrollSpeed > 0 && scrollRef.current) {
      const interval = setInterval(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop += autoScrollSpeed;
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [autoScrollSpeed]);
  
  const generateSuggestions = async () => {
    setIsGenerating(true);
    try {
      const response = await apiRequest<any>("/api/teleprompter/suggestions", {
        method: "POST",
        body: JSON.stringify({
          contactName,
          contactTitle,
          contactCompany,
          callContext,
          goals,
          topics: topics.split(",").map(t => t.trim())
        })
      });
      setAiSuggestions(response);
      toast({
        title: "Success",
        description: "AI suggestions generated successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate suggestions",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
  const searchPerson = async () => {
    setIsSearching(true);
    try {
      const response = await apiRequest<PersonProfile>("/api/teleprompter/person-search", {
        method: "POST",
        body: JSON.stringify({ name: searchName })
      });
      setPersonProfile(response);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to search for person",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  };
  
  const startCall = async () => {
    try {
      const response = await apiRequest<TeleprompterSession>("/api/teleprompter/sessions", {
        method: "POST",
        body: JSON.stringify({
          contactName,
          contactTitle,
          contactCompany,
          callContext,
          aiSuggestions,
          checklist,
          notes: ""
        })
      });
      setSessionId(response.id);
      setIsCallActive(true);
      setIsOverlayMode(true);
      toast({
        title: "Call Started",
        description: "Timer is now running"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to start call",
        variant: "destructive"
      });
    }
  };
  
  const updateSession = useMutation({
    mutationFn: async (updates: Partial<TeleprompterSession>) => {
      if (!sessionId) return;
      return apiRequest(`/api/teleprompter/sessions/${sessionId}`, {
        method: "PATCH",
        body: JSON.stringify({
          ...updates,
          callDuration
        })
      });
    }
  });
  
  useEffect(() => {
    if (sessionId && isCallActive) {
      const timeout = setTimeout(() => {
        updateSession.mutate({ notes, checklist });
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [notes, checklist, sessionId, isCallActive]);
  
  const stopCall = async (outcome?: string) => {
    if (!sessionId) return;
    
    setIsCallActive(false);
    
    try {
      await apiRequest(`/api/teleprompter/sessions/${sessionId}/complete`, {
        method: "POST",
        body: JSON.stringify({
          saveToJournal: true
        })
      });
      
      if (outcome) {
        await updateSession.mutateAsync({ callOutcome: outcome });
      }
      
      toast({
        title: "Call Ended",
        description: "Session saved to journal"
      });
      
      setSessionId(null);
      setCallDuration(0);
      setNotes("");
      setChecklist(defaultChecklist);
      setIsOverlayMode(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to end call",
        variant: "destructive"
      });
    }
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  
  const toggleChecklistItem = (id: string) => {
    setChecklist(prev =>
      prev.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };
  
  const fontSizeClasses = {
    small: "text-sm",
    medium: "text-base",
    large: "text-lg",
    "extra-large": "text-xl"
  };
  
  if (!isOverlayMode) {
    return (
      <div className="container mx-auto p-6 max-w-5xl" data-testid="page-teleprompter">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2" data-testid="heading-teleprompter">Sofia - Your AI Call Assistant</h1>
          <p className="text-muted-foreground">Prepare for your call with AI-powered suggestions and real-time assistance</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Call Setup</CardTitle>
              <CardDescription>Enter call details to get AI-powered assistance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Contact Name</Label>
                <Input
                  id="contact-name"
                  data-testid="input-contact-name"
                  placeholder="John Smith"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="contact-title">Title</Label>
                <Input
                  id="contact-title"
                  data-testid="input-contact-title"
                  placeholder="VP of Sales"
                  value={contactTitle}
                  onChange={(e) => setContactTitle(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="contact-company">Company</Label>
                <Input
                  id="contact-company"
                  data-testid="input-contact-company"
                  placeholder="Acme Corporation"
                  value={contactCompany}
                  onChange={(e) => setContactCompany(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="call-context">Call Context</Label>
                <Textarea
                  id="call-context"
                  data-testid="input-call-context"
                  placeholder="Purpose of this call, what you want to accomplish..."
                  value={callContext}
                  onChange={(e) => setCallContext(e.target.value)}
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="goals">Goals</Label>
                <Input
                  id="goals"
                  data-testid="input-goals"
                  placeholder="Close deal, schedule demo, etc."
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="topics">Topics (comma-separated)</Label>
                <Input
                  id="topics"
                  data-testid="input-topics"
                  placeholder="Pricing, timeline, features"
                  value={topics}
                  onChange={(e) => setTopics(e.target.value)}
                />
              </div>
              
              <Button
                onClick={generateSuggestions}
                disabled={isGenerating || !contactName}
                className="w-full"
                data-testid="button-generate-suggestions"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {isGenerating ? "Generating..." : "Generate AI Suggestions"}
              </Button>
            </CardContent>
          </Card>
          
          <div className="space-y-6">
            {aiSuggestions && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    AI Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Talking Points</h4>
                    <ul className="space-y-1 text-sm">
                      {aiSuggestions.talkingPoints.map((point: string, i: number) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-muted-foreground">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold mb-2">Follow-up Questions</h4>
                    <ul className="space-y-1 text-sm">
                      {aiSuggestions.followUpQuestions.map((q: string, i: number) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-muted-foreground">•</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}
            
            <Card>
              <CardHeader>
                <CardTitle>Overlay Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Opacity: {opacity[0]}%</Label>
                  <Slider
                    value={opacity}
                    onValueChange={setOpacity}
                    min={30}
                    max={100}
                    step={5}
                    data-testid="slider-opacity"
                  />
                  <p className="text-xs text-muted-foreground">Lower opacity makes overlay translucent for screen sharing</p>
                </div>
                
                <div className="space-y-2">
                  <Label>Font Size</Label>
                  <Select value={fontSize} onValueChange={setFontSize}>
                    <SelectTrigger data-testid="select-font-size">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="extra-large">Extra Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Auto-Scroll Speed</Label>
                  <Select value={autoScrollSpeed.toString()} onValueChange={(v) => setAutoScrollSpeed(parseInt(v))}>
                    <SelectTrigger data-testid="select-scroll-speed">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Off</SelectItem>
                      <SelectItem value="1">Slow</SelectItem>
                      <SelectItem value="2">Medium</SelectItem>
                      <SelectItem value="3">Fast</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
            
            <Button
              onClick={startCall}
              disabled={!aiSuggestions}
              size="lg"
              className="w-full"
              data-testid="button-start-call"
            >
              <Play className="mr-2 h-5 w-5" />
              Start Call & Open Overlay
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  const overlayStyle: React.CSSProperties = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: isMinimized ? "300px" : "500px",
    height: isMinimized ? "auto" : "600px",
    opacity: opacity[0] / 100,
    zIndex: 9999,
    backgroundColor: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: "8px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
  };
  
  return (
    <div style={overlayStyle} data-testid="teleprompter-overlay">
      <div className="flex items-center justify-between p-3 border-b bg-card/95 backdrop-blur">
        <div className="flex items-center gap-3">
          <Clock className="h-4 w-4" />
          <span className="font-mono font-semibold" data-testid="text-call-duration">{formatTime(callDuration)}</span>
          {isCallActive ? (
            <Badge variant="default" className="bg-green-500">Live</Badge>
          ) : (
            <Badge variant="secondary">Paused</Badge>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsCallActive(!isCallActive)}
            data-testid="button-toggle-timer"
          >
            {isCallActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsMinimized(!isMinimized)}
            data-testid="button-toggle-minimize"
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </Button>
          
          <Button
            size="icon"
            variant="ghost"
            onClick={() => {
              if (window.confirm("End call and save to journal?")) {
                stopCall();
              }
            }}
            data-testid="button-stop-call"
          >
            <StopCircle className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </div>
      
      {!isMinimized && (
        <Tabs defaultValue="say" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="say" data-testid="tab-say">Say</TabsTrigger>
            <TabsTrigger value="people" data-testid="tab-people">People</TabsTrigger>
            <TabsTrigger value="notes" data-testid="tab-notes">Notes</TabsTrigger>
          </TabsList>
          
          <TabsContent value="say" className="p-4">
            <ScrollArea className="h-[400px]" ref={scrollRef}>
              <div className={`space-y-3 ${fontSizeClasses[fontSize as keyof typeof fontSizeClasses]}`}>
                {aiSuggestions && (
                  <>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-primary">Talking Points</h3>
                      {aiSuggestions.talkingPoints.map((point: string, i: number) => (
                        <Card key={i} className="p-3">
                          <p>{point}</p>
                        </Card>
                      ))}
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="space-y-2">
                      <h3 className="font-semibold text-primary">Follow-up Questions</h3>
                      {aiSuggestions.followUpQuestions.map((q: string, i: number) => (
                        <Card key={i} className="p-3">
                          <p>{q}</p>
                        </Card>
                      ))}
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowKnowledgeBase(!showKnowledgeBase)}
                        className="w-full mb-2"
                      >
                        <BookOpen className="mr-2 h-4 w-4" />
                        {showKnowledgeBase ? "Hide" : "Show"} Knowledge Base
                        {showKnowledgeBase ? <ChevronUp className="ml-auto h-4 w-4" /> : <ChevronDown className="ml-auto h-4 w-4" />}
                      </Button>
                      
                      {showKnowledgeBase && (
                        <div className="space-y-3 mt-2">
                          <Card className="p-3">
                            <h4 className="font-semibold text-sm mb-1">Pricing</h4>
                            <p className="text-sm text-muted-foreground">{knowledgeBase.pricing}</p>
                          </Card>
                          <Card className="p-3">
                            <h4 className="font-semibold text-sm mb-1">Features</h4>
                            <p className="text-sm text-muted-foreground">{knowledgeBase.features}</p>
                          </Card>
                          <Card className="p-3">
                            <h4 className="font-semibold text-sm mb-1">vs Competitors</h4>
                            <p className="text-sm text-muted-foreground">{knowledgeBase.competitors}</p>
                          </Card>
                          <Card className="p-3">
                            <h4 className="font-semibold text-sm mb-1">Case Studies</h4>
                            <p className="text-sm text-muted-foreground">{knowledgeBase.caseStudies}</p>
                          </Card>
                        </div>
                      )}
                    </div>
                  </>
                )}
                
                <Separator className="my-4" />
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-primary">Checklist</h3>
                  {checklist.map(item => (
                    <div key={item.id} className="flex items-center gap-2">
                      <Checkbox
                        checked={item.completed}
                        onCheckedChange={() => toggleChecklistItem(item.id)}
                        data-testid={`checkbox-${item.id}`}
                      />
                      <span className={item.completed ? "line-through text-muted-foreground" : ""}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollArea>
          </TabsContent>
          
          <TabsContent value="people" className="p-4">
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Search for person..."
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  data-testid="input-search-person"
                />
                <Button onClick={searchPerson} disabled={isSearching} data-testid="button-search-person">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
              
              {personProfile && (
                <ScrollArea className="h-[350px]">
                  <div className="space-y-3">
                    <Card className="p-4">
                      <h3 className="font-semibold">{personProfile.name}</h3>
                      <p className="text-sm text-muted-foreground">{personProfile.title} at {personProfile.company}</p>
                      <a href={personProfile.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-primary flex items-center gap-1 mt-2">
                        <LinkIcon className="h-3 w-3" />
                        LinkedIn Profile
                      </a>
                    </Card>
                    
                    <Card className="p-4">
                      <h4 className="font-semibold text-sm mb-2">Last Meeting</h4>
                      <p className="text-sm">{new Date(personProfile.lastMeeting).toLocaleDateString()}</p>
                    </Card>
                    
                    <Card className="p-4">
                      <h4 className="font-semibold text-sm mb-2">Topics Discussed</h4>
                      <div className="flex flex-wrap gap-1">
                        {personProfile.topicsDiscussed.map((topic, i) => (
                          <Badge key={i} variant="secondary">{topic}</Badge>
                        ))}
                      </div>
                    </Card>
                    
                    <Card className="p-4">
                      <h4 className="font-semibold text-sm mb-2">Promises Made</h4>
                      <ul className="space-y-1 text-sm">
                        {personProfile.promisesMade.map((promise, i) => (
                          <li key={i}>• {promise}</li>
                        ))}
                      </ul>
                    </Card>
                    
                    <Card className="p-4">
                      <h4 className="font-semibold text-sm mb-2">Company Info</h4>
                      <p className="text-sm"><strong>Industry:</strong> {personProfile.companyInfo.industry}</p>
                      <p className="text-sm"><strong>Size:</strong> {personProfile.companyInfo.size}</p>
                      <p className="text-sm"><strong>News:</strong> {personProfile.companyInfo.recentNews}</p>
                    </Card>
                  </div>
                </ScrollArea>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="notes" className="p-4">
            <div className="space-y-4">
              <Textarea
                placeholder="Take notes during the call..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={12}
                data-testid="textarea-notes"
              />
              
              <div className="flex gap-2">
                <Select onValueChange={(outcome) => stopCall(outcome)}>
                  <SelectTrigger data-testid="select-call-outcome">
                    <SelectValue placeholder="End call with outcome..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Won">✅ Won/Closed</SelectItem>
                    <SelectItem value="Follow-up">⏰ Follow-up Scheduled</SelectItem>
                    <SelectItem value="Lost">❌ Lost/Not Interested</SelectItem>
                    <SelectItem value="Discovery">📊 Discovery/Qualifying</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{notes.length} characters</span>
                <span>Auto-saving...</span>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
