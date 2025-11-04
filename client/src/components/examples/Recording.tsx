import Recording from "@/pages/recording";
import { ThemeProvider } from "../theme-provider";

export default function RecordingExample() {
  return (
    <ThemeProvider>
      <div className="h-screen overflow-auto bg-background">
        <Recording />
      </div>
    </ThemeProvider>
  );
}
