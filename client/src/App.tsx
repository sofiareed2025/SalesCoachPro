import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import NewAgent from "@/pages/new-agent";
import Scenarios from "@/pages/scenarios";
import InteractiveScenarios from "@/pages/interactive-scenarios";
import InteractiveScenarioPlayer from "@/pages/interactive-scenario-player";
import Goals from "@/pages/goals";
import Journal from "@/pages/journal";
import Recording from "@/pages/recording";
import Teleprompter from "@/pages/teleprompter";
import MillionDollarPlay from "@/pages/million-dollar-play";
import MillionDollarInstructions from "@/pages/million-dollar-instructions";
import NLPObjections from "@/pages/nlp-objections";
import NLPVoiceTraining from "@/pages/nlp-voice-training";
import NotFound from "@/pages/not-found";

function AppLayout({ children }: { children: React.ReactNode }) {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/dashboard">
        <AppLayout>
          <Dashboard />
        </AppLayout>
      </Route>
      <Route path="/new-agent">
        <AppLayout>
          <NewAgent />
        </AppLayout>
      </Route>
      <Route path="/scenarios">
        <AppLayout>
          <Scenarios />
        </AppLayout>
      </Route>
      <Route path="/interactive-scenarios">
        <AppLayout>
          <InteractiveScenarios />
        </AppLayout>
      </Route>
      <Route path="/interactive-scenarios/:id">
        <AppLayout>
          <InteractiveScenarioPlayer />
        </AppLayout>
      </Route>
      <Route path="/goals">
        <AppLayout>
          <Goals />
        </AppLayout>
      </Route>
      <Route path="/journal">
        <AppLayout>
          <Journal />
        </AppLayout>
      </Route>
      <Route path="/recording">
        <AppLayout>
          <Recording />
        </AppLayout>
      </Route>
      <Route path="/teleprompter">
        <AppLayout>
          <Teleprompter />
        </AppLayout>
      </Route>
      <Route path="/million-dollar-play">
        <AppLayout>
          <MillionDollarPlay />
        </AppLayout>
      </Route>
      <Route path="/million-dollar-instructions">
        <AppLayout>
          <MillionDollarInstructions />
        </AppLayout>
      </Route>
      <Route path="/nlp-objections">
        <AppLayout>
          <NLPObjections />
        </AppLayout>
      </Route>
      <Route path="/nlp-voice-training">
        <AppLayout>
          <NLPVoiceTraining />
        </AppLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
