"use client";

import type { ReactNode } from "react";

interface CirculationFiltersProps {
  children?: ReactNode;
}

export function CirculationFilters({ children }: CirculationFiltersProps) {
  if (!children) return null;

  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}
