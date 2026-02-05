import { TeacherIcon } from "./TeacherIcon";
import { BookOpen, Lightbulb, Rocket } from "lucide-react";

interface WelcomeScreenProps {
  onSuggestionClick: (question: string) => void;
}

const suggestions = [
  { icon: BookOpen, text: "Why is the sky blue?" },
  { icon: Lightbulb, text: "How do plants make food?" },
  { icon: Rocket, text: "What are black holes?" },
];

export const WelcomeScreen = ({ onSuggestionClick }: WelcomeScreenProps) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 animate-fade-in">
      <TeacherIcon className="mb-8" />

      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-foreground">
        Welcome to Classroom 📚
      </h1>
      <h2 className="mb-4 text-xl font-medium text-gradient">
        Ask me something, student!
      </h2>
      <p className="mb-12 max-w-md text-center text-muted-foreground">
        I'm your friendly AI teacher! Ask me anything and I'll explain it
        in a fun, simple way you can understand.
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSuggestionClick(suggestion.text)}
            className="group flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm text-card-foreground shadow-sm transition-all hover:border-primary/50 hover:shadow-md hover:-translate-y-0.5"
          >
            <suggestion.icon className="h-4 w-4 text-primary" />
            <span>{suggestion.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
