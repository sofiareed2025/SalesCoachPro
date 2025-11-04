import Scenarios from "@/pages/scenarios";
import { ThemeProvider } from "../theme-provider";

export default function ScenariosExample() {
  return (
    <ThemeProvider>
      <div className="h-screen bg-background">
        <Scenarios />
      </div>
    </ThemeProvider>
  );
}
