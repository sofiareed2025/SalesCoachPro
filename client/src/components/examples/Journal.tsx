import Journal from "@/pages/journal";
import { ThemeProvider } from "../theme-provider";

export default function JournalExample() {
  return (
    <ThemeProvider>
      <div className="h-screen overflow-auto bg-background">
        <Journal />
      </div>
    </ThemeProvider>
  );
}
