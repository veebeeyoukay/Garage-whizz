"use client";

import { EXAMPLE_PROMPTS } from "@/lib/mock-responses";

type Props = {
  onPick: (prompt: string) => void;
};

export function EmptyState({ onPick }: Props) {
  return (
    <div className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none">
      <div className="max-w-xl w-full text-center pointer-events-auto animate-fade-in">
        <div className="mb-6 inline-flex h-1.5 w-1.5 rounded-full bg-[#4A5D4F]" />
        <h2 className="text-3xl md:text-[40px] font-medium tracking-tighter leading-tight text-foreground">
          What are you working on?
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Ask anything — torque specs, codes, weird noises, repair walkthroughs.
        </p>
        <div className="mt-10 flex flex-col gap-2">
          {EXAMPLE_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => onPick(p)}
              className="text-left rounded-md border border-white/[0.06] bg-white/[0.015] px-4 py-3 text-sm text-foreground/80 hover:text-foreground hover:bg-white/[0.04] hover:border-white/[0.14] transition-all duration-300 ease-confident"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
