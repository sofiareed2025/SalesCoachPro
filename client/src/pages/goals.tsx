import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Calendar, Target as TargetIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

// todo: remove mock functionality
const mockGoals = [
  {
    id: "1",
    title: "Close 10 Deals This Month",
    progress: 70,
    dueDate: "Dec 31, 2024",
    category: "Sales",
    completed: false,
  },
  {
    id: "2",
    title: "Complete 20 Practice Sessions",
    progress: 85,
    dueDate: "Dec 25, 2024",
    category: "Training",
    completed: false,
  },
  {
    id: "3",
    title: "Master Objection Handling",
    progress: 60,
    dueDate: "Jan 15, 2025",
    category: "Skills",
    completed: false,
  },
  {
    id: "4",
    title: "Increase Conversion Rate to 25%",
    progress: 45,
    dueDate: "Jan 31, 2025",
    category: "Performance",
    completed: false,
  },
];

const completedGoals = [
  {
    id: "5",
    title: "Learn Million Dollar Framework",
    progress: 100,
    completedDate: "Dec 10, 2024",
    category: "Training",
  },
];

export default function Goals() {
  const [goals, setGoals] = useState(mockGoals); // todo: remove mock functionality

  const toggleGoal = (id: string) => {
    setGoals(goals.map(g => 
      g.id === id ? { ...g, completed: !g.completed } : g
    ));
    console.log("Goal toggled", id);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Your Goals</h1>
          <p className="text-lg text-muted-foreground">
            Track your progress and achieve greatness
          </p>
        </div>
        <Button data-testid="button-add-goal" onClick={() => console.log("Add goal clicked")}>
          <Plus className="h-4 w-4 mr-2" />
          Add Goal
        </Button>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="active" data-testid="tab-active">Active Goals</TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed">Completed</TabsTrigger>
          <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {goals.map((goal) => (
            <Card key={goal.id} className="hover-elevate transition-transform">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <Checkbox
                      checked={goal.completed}
                      onCheckedChange={() => toggleGoal(goal.id)}
                      className="mt-1"
                      data-testid={`checkbox-goal-${goal.id}`}
                    />
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{goal.title}</CardTitle>
                      <CardDescription className="flex items-center gap-4 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {goal.dueDate}
                        </span>
                        <Badge variant="secondary">{goal.category}</Badge>
                      </CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary" data-testid={`text-progress-${goal.id}`}>
                      {goal.progress}%
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={goal.progress} className="h-2" />
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedGoals.map((goal) => (
            <Card key={goal.id} className="opacity-75">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <Checkbox checked disabled className="mt-1" />
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1 line-through">
                        {goal.title}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 flex-wrap">
                        <span className="flex items-center gap-1">
                          <TargetIcon className="h-3 w-3" />
                          Completed {goal.completedDate}
                        </span>
                        <Badge variant="secondary">{goal.category}</Badge>
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="default">✓ Done</Badge>
                </div>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {[...goals, ...completedGoals].map((goal) => (
            <Card key={goal.id} className={goal.progress === 100 ? "opacity-75" : "hover-elevate transition-transform"}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <Checkbox
                      checked={goal.progress === 100}
                      disabled={goal.progress === 100}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <CardTitle className={`text-lg mb-1 ${goal.progress === 100 ? 'line-through' : ''}`}>
                        {goal.title}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 flex-wrap">
                        <Badge variant="secondary">{goal.category}</Badge>
                      </CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {goal.progress}%
                    </div>
                  </div>
                </div>
              </CardHeader>
              {goal.progress < 100 && (
                <CardContent>
                  <Progress value={goal.progress} className="h-2" />
                </CardContent>
              )}
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
