"use client";

import { Check, Copy, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BorrowActionPanelProps {
  isAvailable: boolean;
  submitting: boolean;
  feedback: string | null;
  actionLabel: string;
  copied: boolean;
  onBorrow: () => void;
  onCopyIsbn: () => void;
}

export function BorrowActionPanel({
  isAvailable,
  submitting,
  feedback,
  actionLabel,
  copied,
  onBorrow,
  onCopyIsbn,
}: BorrowActionPanelProps) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={200}
      className="mt-8 rounded-2xl border border-base-border bg-base-surface p-5 sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
            Borrow this edition
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            {isAvailable
              ? "Reserve your copy in one step. The issue desk will verify availability."
              : "All copies are currently on loan. Please check back soon."}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            size="lg"
            variant={isAvailable ? "primary" : "outline"}
            disabled={!isAvailable || submitting}
            onClick={onBorrow}
            className="w-full cursor-pointer transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 sm:w-auto"
          >
            {actionLabel}
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={onCopyIsbn}
            aria-live="polite"
            className="w-full cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 active:scale-[0.99] sm:w-auto"
          >
            {copied ? (
              <Check className="mr-2 h-4 w-4 text-primary-text" />
            ) : (
              <Copy className="mr-2 h-4 w-4" />
            )}
            {copied ? "Copied!" : "Copy ISBN"}
          </Button>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft px-4 py-3 text-sm font-medium text-primary-text transition-all duration-300 animate-in fade-in slide-in-from-top-2"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
    </div>
  );
}
