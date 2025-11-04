import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  Target,
  BookMarked,
  Video,
  BookOpen,
  Lightbulb,
  FileText,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import { Link } from "wouter";

const features = [
  {
    icon: UserPlus,
    title: "New Agent",
    description: "Start fresh AI practice session",
    href: "/new-agent",
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: MessageSquare,
    title: "Interactive Scenarios",
    description: "AI-powered sales role-play",
    href: "/scenarios",
    color: "text-purple-600 dark:text-purple-400",
  },
  {
    icon: Target,
    title: "Goals",
    description: "Track your progress",
    href: "/goals",
    color: "text-green-600 dark:text-green-400",
  },
  {
    icon: BookMarked,
    title: "Journal",
    description: "Reflect and improve",
    href: "/journal",
    color: "text-amber-600 dark:text-amber-400",
  },
  {
    icon: Video,
    title: "Recording",
    description: "Record practice sessions",
    href: "/recording",
    color: "text-red-600 dark:text-red-400",
  },
  {
    icon: BookOpen,
    title: "Teleprompter",
    description: "Practice your pitch",
    href: "/teleprompter",
    color: "text-indigo-600 dark:text-indigo-400",
  },
  {
    icon: Lightbulb,
    title: "Million Dollar Play",
    description: "Master the framework",
    href: "/million-dollar-play",
    color: "text-yellow-600 dark:text-yellow-400",
  },
  {
    icon: FileText,
    title: "Instructions",
    description: "Implementation guide",
    href: "/million-dollar-instructions",
    color: "text-cyan-600 dark:text-cyan-400",
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen premium-gradient-bg premium-texture">
      <div className="p-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Welcome Back, Champion! 🚀</h1>
          <p className="text-lg text-muted-foreground">
            Ready to level up your sales game today?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="premium-card border-0">
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Practice Sessions
            </CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-practice-count">24</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 dark:text-green-400">+12%</span> from last week
            </p>
          </CardContent>
        </Card>

          <Card className="premium-card border-0">
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Goals Completed
            </CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-goals-count">8/12</div>
            <p className="text-xs text-muted-foreground mt-1">
              67% completion rate
            </p>
          </CardContent>
        </Card>

          <Card className="premium-card border-0">
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Journal Entries
            </CardTitle>
            <BookMarked className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-journal-count">15</div>
            <p className="text-xs text-muted-foreground mt-1">
              This month
            </p>
          </CardContent>
        </Card>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Training Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="premium-card border-0 hover-elevate active-elevate-2 transition-transform">
                <CardHeader>
                  <feature.icon className={`h-12 w-12 mb-4 ${feature.color}`} />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full" data-testid={`button-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}>
                    <Link href={feature.href}>Launch</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="premium-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Completed AI Practice Session</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Goal Achieved: Close 10 Deals</p>
                  <p className="text-xs text-muted-foreground">Yesterday</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">New Journal Entry Added</p>
                  <p className="text-xs text-muted-foreground">2 days ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
