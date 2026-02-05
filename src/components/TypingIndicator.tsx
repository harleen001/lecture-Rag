import { GraduationCap } from "lucide-react";

export const TypingIndicator = () => {
  return (
    <div className="flex gap-4 animate-fade-in">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-sm">
        <GraduationCap className="h-5 w-5 text-primary-foreground" />
      </div>

      <div className="flex items-center gap-1.5 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "0ms" }} />
        <span className="h-2 w-2 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "200ms" }} />
        <span className="h-2 w-2 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "400ms" }} />
      </div>
    </div>
  );
};
