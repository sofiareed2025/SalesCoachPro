import Goals from "@/pages/goals";
import { ThemeProvider } from "../theme-provider";

export default function GoalsExample() {
  return (
    <ThemeProvider>
      <div className="h-screen overflow-auto bg-background">
        <Goals />
      </div>
    </ThemeProvider>
  );
}
