import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Play, Clock, TrendingUp, Filter } from "lucide-react";
import { industryTypes, type Industry } from "@shared/schema";

interface Scenario {
  id: string;
  title: string;
  description: string;
  industry: Industry;
  difficulty: string;
  duration: string;
  objectives: string[];
}

const sampleScenarios: Scenario[] = [
  {
    id: "1",
    title: "First Contact Cold Call",
    description: "Practice making initial contact with a potential customer who hasn't heard from you before",
    industry: "Auto Sales",
    difficulty: "Beginner",
    duration: "5-10 min",
    objectives: ["Build rapport", "Qualify prospect", "Set appointment"],
  },
  {
    id: "2",
    title: "Objection Handling: Price Concerns",
    description: "Handle common price objections and demonstrate value over cost",
    industry: "Auto Sales",
    difficulty: "Intermediate",
    duration: "8-12 min",
    objectives: ["Address price objections", "Demonstrate value", "Close deal"],
  },
  {
    id: "3",
    title: "Pre-Qualification Interview",
    description: "Qualify a potential borrower and gather necessary financial information",
    industry: "Mortgage",
    difficulty: "Beginner",
    duration: "10-15 min",
    objectives: ["Gather financial data", "Assess eligibility", "Build trust"],
  },
  {
    id: "4",
    title: "Recruitment Call - Business Opportunity",
    description: "Present the business opportunity to a potential team member",
    industry: "Direct Marketing MLM",
    difficulty: "Intermediate",
    duration: "12-18 min",
    objectives: ["Present opportunity", "Handle skepticism", "Schedule follow-up"],
  },
  {
    id: "5",
    title: "Portfolio Review Meeting",
    description: "Review client's investment portfolio and recommend adjustments",
    industry: "Financial Services",
    difficulty: "Advanced",
    duration: "15-20 min",
    objectives: ["Review performance", "Identify opportunities", "Gain commitment"],
  },
  {
    id: "6",
    title: "Life Insurance Needs Analysis",
    description: "Conduct a comprehensive needs analysis for life insurance coverage",
    industry: "Insurance",
    difficulty: "Intermediate",
    duration: "12-15 min",
    objectives: ["Uncover needs", "Calculate coverage", "Present solution"],
  },
  {
    id: "7",
    title: "Healthcare Provider Detailing",
    description: "Detail new pharmaceutical product to healthcare provider",
    industry: "Medical/Pharmaceutical",
    difficulty: "Advanced",
    duration: "10-15 min",
    objectives: ["Educate on product", "Address concerns", "Secure trial"],
  },
  {
    id: "8",
    title: "Listing Presentation",
    description: "Present your services to potential home seller",
    industry: "Real Estate",
    difficulty: "Intermediate",
    duration: "20-25 min",
    objectives: ["Demonstrate expertise", "Address competition", "Win listing"],
  },
  {
    id: "9",
    title: "Solar Consultation - Homeowner",
    description: "Educate homeowner on solar benefits and financing options",
    industry: "Solar",
    difficulty: "Beginner",
    duration: "15-20 min",
    objectives: ["Explain benefits", "Review savings", "Schedule site visit"],
  },
];

export default function Scenarios() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");

  const filteredScenarios = sampleScenarios.filter((scenario) => {
    const industryMatch = selectedIndustry === "all" || scenario.industry === selectedIndustry;
    const difficultyMatch = selectedDifficulty === "all" || scenario.difficulty === selectedDifficulty;
    return industryMatch && difficultyMatch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Interactive AI Scenarios</h1>
        <p className="text-lg text-muted-foreground">
          Practice real-world sales situations with AI-powered role-play
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Industry</span>
          </div>
          <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
            <SelectTrigger data-testid="select-industry-filter">
              <SelectValue placeholder="All Industries" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Industries</SelectItem>
              {industryTypes.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Difficulty</span>
          </div>
          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger data-testid="select-difficulty-filter">
              <SelectValue placeholder="All Levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredScenarios.map((scenario) => (
          <Card key={scenario.id} className="flex flex-col hover-elevate" data-testid={`scenario-card-${scenario.id}`}>
            <CardHeader>
              <div className="flex items-start justify-between gap-2 mb-2">
                <CardTitle className="text-lg leading-tight">{scenario.title}</CardTitle>
                <Badge className={getDifficultyColor(scenario.difficulty)}>
                  {scenario.difficulty}
                </Badge>
              </div>
              <CardDescription className="line-clamp-2">
                {scenario.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Badge variant="outline">{scenario.industry}</Badge>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{scenario.duration}</span>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs font-medium mb-1">Objectives:</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {scenario.objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button className="w-full mt-auto" data-testid={`button-start-${scenario.id}`}>
                <Play className="h-4 w-4 mr-2" />
                Start Scenario
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredScenarios.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No scenarios found matching your filters. Try adjusting your selection.
          </p>
        </div>
      )}
    </div>
  );
}
