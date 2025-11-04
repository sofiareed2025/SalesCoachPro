import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Shield, AlertCircle, CheckCircle, TrendingUp, Sparkles, Info } from "lucide-react";
import { industryTypes, type Objection } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

export default function NLPObjections() {
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedObjection, setSelectedObjection] = useState<Objection | null>(null);
  const [userResponse, setUserResponse] = useState("");
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Fetch objections from API
  const { data: allObjections = [], isLoading, isError, error, refetch } = useQuery<Objection[]>({
    queryKey: ["/api/objections", { industry: selectedIndustry }],
    queryFn: async () => {
      const params = new URLSearchParams({ industry: selectedIndustry });
      const response = await fetch(`/api/objections?${params}`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: "Failed to fetch objections" }));
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }
      return response.json();
    },
    enabled: !!selectedIndustry,
  });

  const currentObjections = allObjections;

  const handleAnalyze = async () => {
    if (!userResponse.trim()) return;
    
    setAnalyzing(true);
    setTimeout(() => {
      setAiAnalysis(
        "Your response shows good empathy and attempts to understand the concern. To improve:\n\n" +
        "✓ Strong: You acknowledged their concern\n" +
        "⚠ Consider: Ask more probing questions to uncover the real objection\n" +
        "💡 Suggestion: Use the feel-felt-found technique to build rapport"
      );
      setAnalyzing(false);
    }, 1500);
  };

  const handleReset = () => {
    setUserResponse("");
    setAiAnalysis(null);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">NLP Objections Handling</h1>
        <p className="text-lg text-muted-foreground">
          Master the art of handling objections with AI-powered feedback
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Select Objection
            </CardTitle>
            <CardDescription>
              Choose your industry and practice objection
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="industry-select">Industry</Label>
              <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                <SelectTrigger id="industry-select" data-testid="select-industry">
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  {industryTypes.map((ind) => (
                    <SelectItem key={ind} value={ind}>
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedIndustry && (
              <div className="space-y-3">
                <Label>Common Objections ({isLoading ? "..." : currentObjections.length})</Label>
                {isLoading ? (
                  <div className="py-8 text-center text-muted-foreground">
                    <p className="text-sm">Loading objections...</p>
                  </div>
                ) : isError ? (
                  <div className="py-8 text-center space-y-3">
                    <AlertCircle className="h-12 w-12 mx-auto mb-2 text-destructive opacity-50" />
                    <p className="text-sm text-muted-foreground">
                      Failed to load objections
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {error instanceof Error ? error.message : "An error occurred"}
                    </p>
                    <Button
                      onClick={() => refetch()}
                      variant="outline"
                      size="sm"
                      data-testid="button-retry"
                    >
                      Try Again
                    </Button>
                  </div>
                ) : currentObjections.length === 0 ? (
                  <div className="py-8 text-center text-muted-foreground">
                    <p className="text-sm">No objections found for this industry</p>
                  </div>
                ) : (
                  currentObjections.map((obj) => (
                    <Card
                      key={obj.id}
                      className={`cursor-pointer hover-elevate active-elevate-2 ${
                        selectedObjection?.id === obj.id ? "border-primary" : ""
                      }`}
                      onClick={() => {
                        setSelectedObjection(obj);
                        setUserResponse("");
                        setAiAnalysis(null);
                      }}
                      data-testid={`objection-card-${obj.id}`}
                    >
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium leading-snug">{obj.objection}</p>
                          </div>
                          <div className="flex gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {obj.category}
                            </Badge>
                            {obj.difficulty && (
                              <Badge variant="outline" className="text-xs">
                                Level {obj.difficulty}
                              </Badge>
                            )}
                            {obj.emotionTone && (
                              <Badge variant="outline" className="text-xs">
                                {obj.emotionTone}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Your Response
            </CardTitle>
            <CardDescription>
              Write how you would handle this objection
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {selectedObjection ? (
              <>
                <div className="p-4 bg-muted rounded-md">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium mb-1">Customer says:</p>
                      <p className="text-lg">&ldquo;{selectedObjection.objection}&rdquo;</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="response">Your Response</Label>
                  <Textarea
                    id="response"
                    value={userResponse}
                    onChange={(e) => setUserResponse(e.target.value)}
                    placeholder="Type how you would respond to this objection..."
                    className="min-h-32"
                    data-testid="input-response"
                  />
                </div>

                {!aiAnalysis ? (
                  <Button
                    onClick={handleAnalyze}
                    disabled={!userResponse.trim() || analyzing}
                    className="w-full"
                    size="lg"
                    data-testid="button-analyze"
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    {analyzing ? "Analyzing..." : "Analyze My Response"}
                  </Button>
                ) : (
                  <>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          AI Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="whitespace-pre-line text-sm leading-relaxed">{aiAnalysis}</p>
                      </CardContent>
                    </Card>

                    {/* Buyer Mindset */}
                    {selectedObjection.buyerMindset && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Info className="h-5 w-5 text-primary" />
                            Buyer Mindset
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{selectedObjection.buyerMindset}</p>
                        </CardContent>
                      </Card>
                    )}

                    {/* NLP Technique & Response */}
                    {(selectedObjection.nlpTechnique || selectedObjection.nlpResponse) && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">NLP Technique</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {selectedObjection.nlpTechnique && (
                            <div>
                              <p className="text-sm font-medium mb-2">Technique:</p>
                              <Badge variant="secondary">{selectedObjection.nlpTechnique}</Badge>
                            </div>
                          )}
                          {selectedObjection.nlpResponse && (
                            <div>
                              <p className="text-sm font-medium mb-2">NLP Response:</p>
                              <div className="p-3 bg-muted rounded-md">
                                <p className="text-sm">{selectedObjection.nlpResponse}</p>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    {/* Classic/Modern/Hybrid Responses */}
                    {(selectedObjection.classicResponse || selectedObjection.modernResponse || selectedObjection.hybridResponse) && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Response Frameworks</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {selectedObjection.classicResponse && (
                            <div>
                              <p className="text-sm font-medium mb-2">Classic Response:</p>
                              <div className="p-3 bg-muted rounded-md">
                                <p className="text-sm">{selectedObjection.classicResponse}</p>
                              </div>
                            </div>
                          )}
                          {selectedObjection.modernResponse && (
                            <div>
                              <p className="text-sm font-medium mb-2">Modern Response:</p>
                              <div className="p-3 bg-muted rounded-md">
                                <p className="text-sm">{selectedObjection.modernResponse}</p>
                              </div>
                            </div>
                          )}
                          {selectedObjection.hybridResponse && (
                            <div>
                              <p className="text-sm font-medium mb-2">Hybrid Response:</p>
                              <div className="p-3 bg-muted rounded-md">
                                <p className="text-sm">{selectedObjection.hybridResponse}</p>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    {/* Roleplay Prompts */}
                    {(selectedObjection.roleplayPrompt || selectedObjection.voiceRoleplayPrompt) && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Practice Tips</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {selectedObjection.roleplayPrompt && (
                            <div>
                              <p className="text-sm font-medium mb-2">Roleplay Guidance:</p>
                              <div className="p-3 bg-muted rounded-md">
                                <p className="text-sm italic">{selectedObjection.roleplayPrompt}</p>
                              </div>
                            </div>
                          )}
                          {selectedObjection.voiceRoleplayPrompt && (
                            <div>
                              <p className="text-sm font-medium mb-2">Voice Practice:</p>
                              <div className="p-3 bg-muted rounded-md">
                                <p className="text-sm italic">{selectedObjection.voiceRoleplayPrompt}</p>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    <div className="flex gap-4">
                      <Button onClick={handleReset} variant="outline" className="flex-1" data-testid="button-try-again">
                        Try Again
                      </Button>
                      <Button
                        onClick={() => {
                          const currentIndex = currentObjections.findIndex(o => o.id === selectedObjection.id);
                          const nextObjection = currentObjections[(currentIndex + 1) % currentObjections.length];
                          setSelectedObjection(nextObjection);
                          handleReset();
                        }}
                        className="flex-1"
                        data-testid="button-next"
                      >
                        Next Objection
                      </Button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                <Shield className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Select an industry and objection to begin practice</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
