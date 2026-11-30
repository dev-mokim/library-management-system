import { cn } from "@/lib/utils";

interface ActionToastProps {
  message: string | null;
  className?: string;
}

export function ActionToast({ message, className }: ActionToastProps) {
  if (!message) return null;

  return (
    <div
      className={cn(
        "rounded-lg border border-primary bg-primary-soft px-4 py-3 text-sm font-medium text-primary-text",
        className
      )}
    >
      {message}
    </div>
  );
}
