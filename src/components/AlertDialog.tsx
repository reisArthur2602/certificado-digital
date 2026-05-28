"use client";

import { useEffect } from "react";

export type AlertDialogTone = "info" | "warning" | "danger" | "success";

export type AlertDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  primaryLabel: string;
  secondaryLabel?: string | null;
  onPrimaryAction: () => void;
  onSecondaryAction?: () => void;
  tone?: AlertDialogTone;
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  primaryDisabled?: boolean;
};

const TONE_STYLES: Record<
  AlertDialogTone,
  { iconBg: string; iconRing: string; iconColor: string; primary: string }
> = {
  info: {
    iconBg: "bg-blue-50",
    iconRing: "ring-blue-100",
    iconColor: "text-blue-600",
    primary: "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400",
  },
  warning: {
    iconBg: "bg-amber-50",
    iconRing: "ring-amber-100",
    iconColor: "text-amber-600",
    primary: "bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400",
  },
  danger: {
    iconBg: "bg-rose-50",
    iconRing: "ring-rose-100",
    iconColor: "text-rose-600",
    primary: "bg-rose-600 hover:bg-rose-700 disabled:bg-rose-400",
  },
  success: {
    iconBg: "bg-emerald-50",
    iconRing: "ring-emerald-100",
    iconColor: "text-emerald-600",
    primary: "bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400",
  },
};

const SIZE_STYLES = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
};

export const AlertDialog = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  primaryLabel,
  secondaryLabel = "Cancelar",
  onPrimaryAction,
  onSecondaryAction,
  tone = "info",
  size = "md",
  isLoading = false,
  primaryDisabled = false,
}: AlertDialogProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isLoading) onOpenChange(false);
    };
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onOpenChange, isLoading]);

  if (!open) return null;

  const toneStyle = TONE_STYLES[tone];

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => !isLoading && onOpenChange(false)}
        className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-[2px] animate-in fade-in"
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          role="alertdialog"
          aria-modal
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full ${SIZE_STYLES[size]} overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200`}
        >
          {/* Header */}
          <div className="flex items-start gap-4 p-6 pb-4">
            <div
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ring-8 ${toneStyle.iconBg} ${toneStyle.iconRing}`}
            >
              <ToneIcon tone={tone} className={`h-5 w-5 ${toneStyle.iconColor}`} />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <h2
                id="alert-dialog-title"
                className="text-base font-bold text-slate-900"
              >
                {title}
              </h2>
              {description && (
                <p
                  id="alert-dialog-description"
                  className="mt-1 text-sm text-slate-600"
                >
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              aria-label="Fechar"
              onClick={() => !isLoading && onOpenChange(false)}
              disabled={isLoading}
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-40"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Body */}
          {children && (
            <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">
              {children}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-white px-6 py-4">
            {secondaryLabel && (
              <button
                type="button"
                onClick={() => {
                  onSecondaryAction?.();
                  onOpenChange(false);
                }}
                disabled={isLoading}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                {secondaryLabel}
              </button>
            )}
            <button
              type="button"
              onClick={onPrimaryAction}
              disabled={isLoading || primaryDisabled}
              className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed ${toneStyle.primary}`}
            >
              {isLoading && <SpinnerIcon />}
              {primaryLabel}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

/* ---------- Icons ---------- */

const ToneIcon = ({
  tone,
  className,
}: {
  tone: AlertDialogTone;
  className?: string;
}) => {
  if (tone === "danger") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4M12 17h.01M10.3 3.86l-7.5 13a2 2 0 001.7 3h15a2 2 0 001.7-3l-7.5-13a2 2 0 00-3.4 0z" />
      </svg>
    );
  }
  if (tone === "warning") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4M12 17h.01M10.3 3.86l-7.5 13a2 2 0 001.7 3h15a2 2 0 001.7-3l-7.5-13a2 2 0 00-3.4 0z" />
      </svg>
    );
  }
  if (tone === "success") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
};

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const SpinnerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 animate-spin">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="4" />
    <path d="M22 12a10 10 0 01-10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
);
