import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormFieldRenderProps {
  className: string;
}

interface FormFieldProps {
  label: string;
  error?: string;
  controlClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  className?: string;
  htmlFor?: string;
  children: ReactNode | ((props: FormFieldRenderProps) => ReactNode);
}

export function FormField({
  label,
  error,
  controlClassName = "mt-1",
  labelClassName,
  errorClassName,
  className,
  htmlFor,
  children,
}: FormFieldProps) {
  const controlProps = { className: controlClassName };

  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className={cn("text-xs font-semibold uppercase tracking-wider text-ink", labelClassName)}
      >
        {label}
      </label>
      {typeof children === "function" ? children(controlProps) : children}
      {error ? (
        <p className={cn("mt-1 text-xs text-primary-text", errorClassName)}>{error}</p>
      ) : null}
    </div>
  );
}
