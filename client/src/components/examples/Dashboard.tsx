import Dashboard from "@/pages/dashboard";
import { ThemeProvider } from "../theme-provider";

export default function DashboardExample() {
  return (
    <ThemeProvider>
      <div className="h-screen overflow-auto bg-background">
        <Dashboard />
      </div>
    </ThemeProvider>
  );
}
