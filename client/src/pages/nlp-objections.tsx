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
import { Shield, AlertCircle, CheckCircle, TrendingUp, Sparkles } from "lucide-react";
import { industryTypes } from "@shared/schema";

type ObjectionCategory = "Price" | "Timing" | "Trust" | "Need" | "Authority";

interface Objection {
  id: string;
  objection: string;
  category: ObjectionCategory;
  difficulty: string;
  suggestedResponses: string[];
}

const sampleObjections: Record<string, Objection[]> = {
  "Auto Sales": [
    {
      id: "1",
      objection: "I need to think about it.",
      category: "Timing",
      difficulty: "Beginner",
      suggestedResponses: [
        "I completely understand. What specific aspect would you like to think about?",
        "That's a great idea. May I ask what concerns you want to consider?",
      ],
    },
    {
      id: "2",
      objection: "Your price is too high compared to the competition.",
      category: "Price",
      difficulty: "Intermediate",
      suggestedResponses: [
        "I appreciate that. Let's look at the total value you're getting, not just the sticker price.",
        "What specific competitor are you comparing us to? I'd love to show you the differences.",
      ],
    },
  ],
  "Mortgage": [
    {
      id: "3",
      objection: "I'm not sure if now is the right time to buy.",
      category: "Timing",
      difficulty: "Beginner",
      suggestedResponses: [
        "That's a valid concern. Let's review the current market conditions together.",
        "What would make you feel more confident that the timing is right?",
      ],
    },
  ],
  "Real Estate": [
    {
      id: "4",
      objection: "I want to wait for prices to drop.",
      category: "Timing",
      difficulty: "Intermediate",
      suggestedResponses: [
        "I understand. Let me share some market data with you about price trends in this area.",
        "While waiting is an option, let's calculate what you might gain versus what you could lose.",
      ],
    },
  ],
};

export default function NLPObjections() {
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedObjection, setSelectedObjection] = useState<Objection | null>(null);
  const [userResponse, setUserResponse] = useState("");
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const currentObjections = selectedIndustry ? sampleObjections[selectedIndustry] || [] : [];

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
                <Label>Common Objections</Label>
                {currentObjections.map((obj) => (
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
                          <Badge variant="outline" className="text-xs">
                            {obj.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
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

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Suggested Responses</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {selectedObjection.suggestedResponses.map((response, idx) => (
                          <div key={idx} className="p-3 bg-muted rounded-md">
                            <p className="text-sm">{response}</p>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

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
