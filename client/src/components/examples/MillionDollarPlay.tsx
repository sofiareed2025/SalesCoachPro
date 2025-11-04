import MillionDollarPlay from "@/pages/million-dollar-play";
import { ThemeProvider } from "../theme-provider";

export default function MillionDollarPlayExample() {
  return (
    <ThemeProvider>
      <div className="h-screen overflow-auto bg-background">
        <MillionDollarPlay />
      </div>
    </ThemeProvider>
  );
}
