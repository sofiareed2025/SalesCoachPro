import Teleprompter from "@/pages/teleprompter";
import { ThemeProvider } from "../theme-provider";

export default function TeleprompterExample() {
  return (
    <ThemeProvider>
      <div className="h-screen overflow-auto bg-background">
        <Teleprompter />
      </div>
    </ThemeProvider>
  );
}
