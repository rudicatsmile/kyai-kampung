import { BookOpen, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface NeutralCoverPlaceholderProps {
  label: string;
  variant?: "book" | "article";
  className?: string;
}

export function NeutralCoverPlaceholder({
  label,
  variant = "article",
  className,
}: NeutralCoverPlaceholderProps) {
  const Icon = variant === "book" ? BookOpen : FileText;

  return (
    <div
      aria-label={label}
      className={cn(
        "flex flex-col items-center justify-center gap-2 border border-dashed border-border bg-secondary/70 p-6 text-center text-muted-foreground",
        className
      )}
    >
      <Icon className="h-8 w-8 opacity-75" aria-hidden="true" />
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}
