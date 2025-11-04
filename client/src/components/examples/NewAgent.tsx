import NewAgent from "@/pages/new-agent";
import { ThemeProvider } from "../theme-provider";

export default function NewAgentExample() {
  return (
    <ThemeProvider>
      <div className="h-screen overflow-auto bg-background">
        <NewAgent />
      </div>
    </ThemeProvider>
  );
}
