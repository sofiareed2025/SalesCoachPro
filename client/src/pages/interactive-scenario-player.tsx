import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Loader2, ArrowLeft, RotateCcw, Users, Lightbulb } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { ScenarioStep, ScenarioChoice } from "@shared/schema";

interface SessionState {
  sessionId: string;
  currentStep: ScenarioStep | null;
  choices: ScenarioChoice[];
  totalScore: number;
  maxScore: number;
  isComplete: boolean;
  stepNumber: number;
}

export default function InteractiveScenarioPlayer() {
  const [, params] = useRoute("/interactive-scenarios/:id");
  const [, navigate] = useLocation();
  const scenarioId = params?.id;
  
  const [session, setSession] = useState<SessionState | null>(null);

  const { data: scenarioData, isLoading: isLoadingScenario } = useQuery({
    queryKey: ["/api/interactive-scenarios", scenarioId],
    queryFn: async () => {
      const response = await fetch(`/api/interactive-scenarios/${scenarioId}`);
      if (!response.ok) throw new Error("Failed to fetch scenario");
      return response.json();
    },
    enabled: !!scenarioId,
  });

  const startMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", `/api/interactive-scenarios/${scenarioId}/start`);
      return await res.json();
    },
    onSuccess: (data) => {
      setSession({
        sessionId: data.sessionId,
        currentStep: data.currentStep,
        choices: data.choices,
        totalScore: 0,
        maxScore: scenarioData?.scenario?.maxScore || 2215,
        isComplete: false,
        stepNumber: 1,
      });
    },
  });

  const chooseMutation = useMutation({
    mutationFn: async (choiceId: string) => {
      const res = await apiRequest(
        "POST",
        `/api/interactive-scenarios/sessions/${session?.sessionId}/choose`,
        { choiceId }
      );
      return await res.json();
    },
    onSuccess: (data) => {
      if (!session) return;
      
      setSession({
        ...session,
        currentStep: data.currentStep,
        choices: data.choices || [],
        totalScore: data.totalScore,
        maxScore: data.maxScore,
        isComplete: data.isComplete,
        stepNumber: session.stepNumber + 1,
      });
    },
  });

  const handleStartScenario = () => {
    startMutation.mutate();
  };

  const handleChoiceClick = (choiceId: string) => {
    chooseMutation.mutate(choiceId);
  };

  const handleRestart = () => {
    setSession(null);
    startMutation.mutate();
  };

  const handleBackToScenarios = () => {
    navigate("/interactive-scenarios");
  };

  const calculateGrade = (score: number, maxScore: number): string => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
    if (percentage >= 60) return "D";
    return "F";
  };

  if (isLoadingScenario) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!scenarioData) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Scenario not found</p>
            <Button onClick={handleBackToScenarios} className="mt-4">
              Back to Scenarios
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { scenario } = scenarioData;
  const percentage = session ? (session.totalScore / session.maxScore) * 100 : 0;
  const grade = session ? calculateGrade(session.totalScore, session.maxScore) : "F";

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={handleBackToScenarios}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Scenarios
        </Button>
        {session && !session.isComplete && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground" data-testid="text-step">
              Step {session.stepNumber}
            </span>
            <span className="text-sm font-medium" data-testid="text-score">
              Score: {session.totalScore}
            </span>
          </div>
        )}
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="text-2xl mb-2" data-testid="title-scenario">
                {scenario.title}
              </CardTitle>
              <p className="text-muted-foreground" data-testid="description-scenario">
                {scenario.description}
              </p>
            </div>
            <Badge variant="outline" data-testid="badge-industry">
              {scenario.industry}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {!session && (
        <Card>
          <CardContent className="py-12 text-center">
            <h3 className="text-xl font-semibold mb-4">Ready to Begin?</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              You'll navigate a real sales conversation. Each choice affects your score and
              the direction of the conversation. Choose wisely!
            </p>
            <Button
              size="lg"
              onClick={handleStartScenario}
              disabled={startMutation.isPending}
              data-testid="button-start-scenario"
            >
              {startMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Start Scenario
            </Button>
          </CardContent>
        </Card>
      )}

      {session && !session.isComplete && session.currentStep && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Prospect says:</p>
                </div>
              </div>
              <CardTitle className="text-lg leading-relaxed" data-testid="text-prospect-statement">
                {session.currentStep.prospectStatement}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <p className="text-sm font-medium text-muted-foreground">
                How do you respond?
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {session.choices.map((choice, index) => (
                <Button
                  key={choice.id}
                  variant="outline"
                  className="w-full text-left h-auto py-4 px-6 justify-start hover-elevate active-elevate-2"
                  onClick={() => handleChoiceClick(choice.id)}
                  disabled={chooseMutation.isPending}
                  data-testid={`button-choice-${index}`}
                >
                  <span className="whitespace-normal">{choice.choiceText}</span>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {session && session.isComplete && session.currentStep && (
        <div className="space-y-6">
          <Card>
            <CardHeader className="text-center pb-6">
              <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-primary/10 mx-auto mb-4">
                <span className="text-5xl font-bold text-primary" data-testid="text-grade">
                  {grade}
                </span>
              </div>
              <CardTitle className="text-3xl mb-2">Scenario Complete</CardTitle>
              <div className="flex flex-col items-center gap-2">
                <span className="text-2xl font-bold" data-testid="text-final-score">
                  {session.totalScore} / {session.maxScore} points
                </span>
                <span className="text-muted-foreground" data-testid="text-percentage">
                  ({Math.round(percentage)}%)
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={percentage} className="mb-6" />
            </CardContent>
          </Card>

          {session.currentStep.finalOutcome && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Final Outcome</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed" data-testid="text-final-outcome">
                  {session.currentStep.finalOutcome}
                </p>
              </CardContent>
            </Card>
          )}

          {session.currentStep.coachFeedback && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Lightbulb className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Coach Feedback</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground" data-testid="text-coach-feedback">
                  {session.currentStep.coachFeedback}
                </p>
              </CardContent>
            </Card>
          )}

          <div className="flex gap-3">
            <Button
              onClick={handleRestart}
              variant="default"
              className="flex-1"
              data-testid="button-try-again"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
            <Button
              onClick={handleBackToScenarios}
              variant="outline"
              className="flex-1"
              data-testid="button-back-to-scenarios"
            >
              Back to Scenarios
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
