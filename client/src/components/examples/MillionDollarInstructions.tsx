import MillionDollarInstructions from "@/pages/million-dollar-instructions";
import { ThemeProvider } from "../theme-provider";

export default function MillionDollarInstructionsExample() {
  return (
    <ThemeProvider>
      <div className="h-screen overflow-auto bg-background">
        <MillionDollarInstructions />
      </div>
    </ThemeProvider>
  );
}
