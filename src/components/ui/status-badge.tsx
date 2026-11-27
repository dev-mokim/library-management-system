import { Badge, type BadgeProps } from "@/components/ui/badge";

type StatusBadgeVariant = NonNullable<BadgeProps["variant"]>;

interface StatusBadgeProps extends Omit<BadgeProps, "variant"> {
  status: string;
  variant?: StatusBadgeVariant;
}

const BORROW_STATUS_VARIANTS: Record<string, StatusBadgeVariant> = {
  overdue: "solidInk",
  issued: "available",
};

export function StatusBadge({ status, variant, ...props }: StatusBadgeProps) {
  const resolvedVariant =
    variant ?? BORROW_STATUS_VARIANTS[status.toLowerCase()] ?? "accent";

  return (
    <Badge variant={resolvedVariant} {...props}>
      {status}
    </Badge>
  );
}
