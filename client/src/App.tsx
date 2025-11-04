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
import Goals from "@/pages/goals";
import Journal from "@/pages/journal";
import Recording from "@/pages/recording";
import Teleprompter from "@/pages/teleprompter";
import MillionDollarPlay from "@/pages/million-dollar-play";
import MillionDollarInstructions from "@/pages/million-dollar-instructions";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/new-agent" component={NewAgent} />
      <Route path="/scenarios" component={Scenarios} />
      <Route path="/goals" component={Goals} />
      <Route path="/journal" component={Journal} />
      <Route path="/recording" component={Recording} />
      <Route path="/teleprompter" component={Teleprompter} />
      <Route path="/million-dollar-play" component={MillionDollarPlay} />
      <Route path="/million-dollar-instructions" component={MillionDollarInstructions} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route>
        {() => {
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
                    <Router />
                  </main>
                </div>
              </div>
            </SidebarProvider>
          );
        }}
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <AppContent />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
