import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function MillionDollarInstructions() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <FileText className="h-10 w-10 text-primary" />
            Implementation Guide
          </h1>
          <p className="text-lg text-muted-foreground">
            Step-by-step instructions to apply the Million Dollar framework
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => console.log("Download PDF")} data-testid="button-download">
            <Download className="h-4 w-4 mr-2" />
            PDF
          </Button>
          <Button variant="outline" size="sm" onClick={() => console.log("Print")} data-testid="button-print">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none">
          <p className="leading-relaxed">
            The Million Dollar Play framework, inspired by Alex Hormozi's principles, transforms ordinary offers into irresistible opportunities. This guide will walk you through implementing each component in your sales conversations and proposals.
          </p>
          <p className="leading-relaxed mt-4">
            Success comes from mastering all four elements: <strong>Dream Outcome</strong>, <strong>Perceived Likelihood</strong>, <strong>Time Delay</strong>, and <strong>Effort & Sacrifice</strong>. Each element amplifies the others, creating exponential value.
          </p>
        </CardContent>
      </Card>

      <Accordion type="single" collapsible className="space-y-4">
        <AccordionItem value="step-1">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  1
                </div>
                <span className="font-semibold">Discovery: Uncover the Dream Outcome</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div>
                  <h4 className="font-semibold mb-2">Questions to Ask:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      "If we could wave a magic wand, what would your ideal outcome look like in 6 months?"
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      "What would success mean to you personally?"
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      "How would achieving this goal change your business/life?"
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Action Items:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      Listen for emotional language and amplify it
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      Reframe their goal in terms of transformation
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      Get specific numbers and timelines
                    </li>
                  </ul>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="step-2">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  2
                </div>
                <span className="font-semibold">Build Certainty with Proof</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div>
                  <h4 className="font-semibold mb-2">Proof Stack Template:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Case study from similar client with measurable results
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Your unique methodology/framework name
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Industry statistics that support your approach
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Guarantees or risk reversal
                    </li>
                  </ul>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="step-3">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  3
                </div>
                <span className="font-semibold">Compress Time Delay</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div>
                  <h4 className="font-semibold mb-2">Speed Framework:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Highlight quick wins in first 7-30 days
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Compare timeline to alternatives
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Calculate cost of waiting/status quo
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Create legitimate urgency (limited spots, seasonal opportunity, etc.)
                    </li>
                  </ul>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="step-4">
          <Card>
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  4
                </div>
                <span className="font-semibold">Minimize Effort & Sacrifice</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <CardContent className="space-y-4 pt-4">
                <div>
                  <h4 className="font-semibold mb-2">Simplification Strategy:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      "We handle [technical complexity] so you can focus on [their expertise]"
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Make onboarding/first step ridiculously simple
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Provide templates, frameworks, or done-for-you components
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Show how it fits into their existing workflow
                    </li>
                  </ul>
                </div>
              </CardContent>
            </AccordionContent>
          </Card>
        </AccordionItem>
      </Accordion>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Practice Exercise</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed">
            Choose one of your current prospects and complete this exercise:
          </p>
          <ol className="space-y-3 text-sm">
            <li className="flex gap-3">
              <span className="font-bold text-primary">1.</span>
              <span>Write down their dream outcome in their own words</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">2.</span>
              <span>List 3 pieces of proof that show they will succeed</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">3.</span>
              <span>Identify 2 quick wins they'll see in the first 30 days</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">4.</span>
              <span>Remove the 3 biggest effort barriers in your current process</span>
            </li>
          </ol>
          <Button className="w-full mt-4" onClick={() => console.log("Save to journal")} data-testid="button-save-to-journal">
            Save to Journal
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
