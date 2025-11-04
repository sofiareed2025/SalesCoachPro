import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Target, TrendingUp } from "lucide-react";
import type { InteractiveScenario } from "@shared/schema";

export default function InteractiveScenarios() {
  const { data: scenarios, isLoading } = useQuery<InteractiveScenario[]>({
    queryKey: ["/api/interactive-scenarios"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-3" data-testid="heading-interactive-scenarios">
          Interactive Scenarios
        </h1>
        <p className="text-muted-foreground text-lg">
          Make choices and see how the conversation unfolds
        </p>
        <div className="flex items-center gap-2 mt-4">
          <Target className="h-5 w-5 text-primary" />
          <span className="text-sm">Branching paths • Scored responses • Real-time feedback</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scenarios?.map((scenario) => (
          <Card key={scenario.id} className="hover-elevate" data-testid={`card-scenario-${scenario.id}`}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2" data-testid={`title-scenario-${scenario.id}`}>
                    {scenario.title}
                  </CardTitle>
                  <CardDescription data-testid={`description-scenario-${scenario.id}`}>
                    {scenario.description}
                  </CardDescription>
                </div>
                <Badge variant="outline" data-testid={`badge-industry-${scenario.id}`}>
                  {scenario.industry}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="h-4 w-4" />
                  <span>Max Score: {scenario.maxScore}</span>
                </div>
                <Link href={`/interactive-scenarios/${scenario.id}`}>
                  <Button data-testid={`button-start-${scenario.id}`}>
                    Start Scenario
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {(!scenarios || scenarios.length === 0) && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No scenarios available yet.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
