import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Lightbulb, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

// todo: remove mock functionality
const steps = [
  {
    number: 1,
    title: "Define Your Dream Outcome",
    description: "What is the result your client truly wants to achieve?",
    content: "The dream outcome is not just what they say they want—it's the transformation they're seeking. Go beyond surface-level desires and uncover the real goal. Ask yourself: What does success look like for them in 6 months? 1 year? 5 years?",
    keyPoints: [
      "Focus on transformation, not features",
      "Understand their emotional drivers",
      "Quantify the outcome when possible",
      "Paint a vivid picture of their success",
    ],
  },
  {
    number: 2,
    title: "Increase Perceived Likelihood of Achievement",
    description: "How can you make them believe success is inevitable?",
    content: "People buy when they believe they will succeed. Your job is to eliminate doubt and build certainty. Use social proof, case studies, and your unique methodology to show that others like them have succeeded.",
    keyPoints: [
      "Share specific success stories",
      "Demonstrate your proven process",
      "Address their specific situation",
      "Show the path, not just the destination",
    ],
  },
  {
    number: 3,
    title: "Decrease Time Delay",
    description: "How quickly can they achieve the outcome?",
    content: "Time is a massive factor in purchasing decisions. The faster they can achieve their goal, the more valuable your offer becomes. Show them the accelerated path and why waiting costs them more than acting now.",
    keyPoints: [
      "Highlight quick wins and early results",
      "Compare to slower alternatives",
      "Create urgency without being pushy",
      "Show the cost of delay",
    ],
  },
  {
    number: 4,
    title: "Minimize Effort & Sacrifice",
    description: "How easy is it for them to achieve success?",
    content: "The less effort required, the more valuable your offer. Show them that while the outcome is powerful, the path is simple. Remove barriers, simplify the process, and handle the heavy lifting for them.",
    keyPoints: [
      "Emphasize simplicity of implementation",
      "Remove technical barriers",
      "Offer done-for-you components",
      "Make the first step incredibly easy",
    ],
  },
];

export default function MillionDollarPlay() {
  const [currentStep, setCurrentStep] = useState(0);
  
  const progress = ((currentStep + 1) / steps.length) * 100;
  const step = steps[currentStep];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
          <Lightbulb className="h-10 w-10 text-primary" />
          Million Dollar Play
        </h1>
        <p className="text-lg text-muted-foreground">
          Master the framework that transforms offers into irresistible opportunities
        </p>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Progress</span>
          <span className="text-sm text-muted-foreground">
            Step {currentStep + 1} of {steps.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge className="h-10 w-10 rounded-full flex items-center justify-center text-lg">
                  {step.number}
                </Badge>
                <CardTitle className="text-2xl">{step.title}</CardTitle>
              </div>
              <CardDescription className="text-base">
                {step.description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="prose prose-sm max-w-none">
            <p className="text-base leading-relaxed">{step.content}</p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Key Points
            </h3>
            <ul className="space-y-2">
              {step.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  <span className="text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 0}
          data-testid="button-previous"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        <div className="flex gap-2">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentStep
                  ? "bg-primary"
                  : index < currentStep
                  ? "bg-primary/50"
                  : "bg-border"
              }`}
              data-testid={`indicator-step-${index}`}
            />
          ))}
        </div>

        <Button
          onClick={nextStep}
          disabled={currentStep === steps.length - 1}
          data-testid="button-next"
        >
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
