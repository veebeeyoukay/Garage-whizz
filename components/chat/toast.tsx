"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ToastContextValue = {
  show: (message: string) => void;
};

const Ctx = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const v = React.useContext(Ctx);
  if (!v) throw new Error("useToast must be used inside ToastProvider");
  return v;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = React.useState<string | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = React.useCallback((m: string) => {
    setMessage(m);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 2400);
  }, []);

  return (
    <Ctx.Provider value={{ show }}>
      {children}
      <div
        className={cn(
          "pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 ease-confident",
          message
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2",
        )}
        aria-live="polite"
      >
        <div className="glass-strong rounded-md px-4 py-2.5 text-sm text-foreground shadow-2xl">
          {message ?? ""}
        </div>
      </div>
    </Ctx.Provider>
  );
}
