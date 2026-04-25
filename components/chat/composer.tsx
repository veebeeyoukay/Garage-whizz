"use client";

import * as React from "react";
import { ArrowUp, ImagePlus } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  onAttach: () => void;
  disabled?: boolean;
};

export function Composer({ value, onChange, onSend, onAttach, disabled }: Props) {
  const ref = React.useRef<HTMLTextAreaElement>(null);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 240) + "px";
  }, [value]);

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (!disabled && value.trim()) onSend();
    }
  }

  return (
    <div className="glass rounded-xl p-2.5 transition-all duration-300 ease-confident focus-within:border-white/[0.16]">
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        rows={1}
        placeholder="Ask about a noise, a code, a torque spec..."
        className="w-full resize-none bg-transparent px-3 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:outline-none scrollbar-quiet"
        style={{ maxHeight: 240 }}
      />
      <div className="flex items-center justify-between pt-1.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onAttach}
            className="flex items-center gap-1.5 rounded-md px-2.5 h-8 text-xs text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-all duration-300 ease-confident"
            aria-label="Attach photo"
          >
            <ImagePlus className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Photo</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-[11px] text-muted-foreground/60">
            ⌘ ↵ to send
          </span>
          <button
            type="button"
            onClick={onSend}
            disabled={disabled || !value.trim()}
            className={cn(
              "flex items-center justify-center h-8 w-8 rounded-md transition-all duration-300 ease-confident",
              value.trim() && !disabled
                ? "bg-white text-black hover:bg-white/90"
                : "bg-white/[0.04] text-muted-foreground/50 cursor-not-allowed",
            )}
            aria-label="Send"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
