import { GraduationCap } from "lucide-react";

export const TeacherIcon = ({ className }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-accent opacity-20 blur-xl" />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg">
        <GraduationCap className="h-8 w-8 text-primary-foreground" />
      </div>
    </div>
  );
};
