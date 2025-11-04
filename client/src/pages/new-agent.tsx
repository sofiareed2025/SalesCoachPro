import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useLocation } from "wouter";
import { Sparkles, Briefcase } from "lucide-react";
import { industryTypes } from "@shared/schema";

export default function NewAgent() {
  const [, setLocation] = useLocation();
  const [industry, setIndustry] = useState("");
  const [scenario, setScenario] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [context, setContext] = useState("");

  const handleStart = () => {
    console.log("Starting new agent session", { industry, scenario, difficulty, context });
    setLocation("/scenarios");
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Start New AI Practice Session</h1>
        <p className="text-lg text-muted-foreground">
          Configure your AI sales prospect and begin your training
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Session Configuration
          </CardTitle>
          <CardDescription>
            Customize your AI role-play scenario to match your training goals
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="industry" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Industry
            </Label>
            <Select value={industry} onValueChange={setIndustry}>
              <SelectTrigger id="industry" data-testid="select-industry">
                <SelectValue placeholder="Select your industry" />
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

          <div className="space-y-2">
            <Label htmlFor="scenario">Sales Scenario</Label>
            <Select value={scenario} onValueChange={setScenario}>
              <SelectTrigger id="scenario" data-testid="select-scenario">
                <SelectValue placeholder="Choose a scenario" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cold-call">Cold Call - First Contact</SelectItem>
                <SelectItem value="discovery">Discovery Call</SelectItem>
                <SelectItem value="demo">Product Demo</SelectItem>
                <SelectItem value="objection">Handling Objections</SelectItem>
                <SelectItem value="closing">Closing the Deal</SelectItem>
                <SelectItem value="upsell">Upselling Existing Client</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty Level</Label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger id="difficulty" data-testid="select-difficulty">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner - Friendly prospect</SelectItem>
                <SelectItem value="intermediate">Intermediate - Neutral prospect</SelectItem>
                <SelectItem value="advanced">Advanced - Skeptical prospect</SelectItem>
                <SelectItem value="expert">Expert - Tough negotiator</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="context">Additional Context (Optional)</Label>
            <Textarea
              id="context"
              placeholder="Add any specific details about the prospect, industry, or situation you want to practice..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="min-h-32"
              data-testid="input-context"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              onClick={handleStart}
              size="lg"
              className="flex-1"
              disabled={!industry || !scenario || !difficulty}
              data-testid="button-start-session"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Start Practice Session
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                setIndustry("");
                setScenario("");
                setDifficulty("");
                setContext("");
              }}
              data-testid="button-reset"
            >
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
