"use client";

import * as React from "react";
import { Bookmark, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MockSource } from "@/lib/mock-responses";

export type ChatMessage =
  | {
      id: string;
      role: "user";
      body: string;
    }
  | {
      id: string;
      role: "assistant";
      body: string;
      sources: MockSource[];
      streaming?: boolean;
      saved?: boolean;
    };

type Props = {
  messages: ChatMessage[];
  typing: boolean;
  onSave: (id: string) => void;
};

export function MessageList({ messages, typing, onSave }: Props) {
  const endRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 md:px-8 py-10 space-y-10">
      {messages.map((m) =>
        m.role === "user" ? (
          <UserBubble key={m.id} body={m.body} />
        ) : (
          <AssistantMessage key={m.id} message={m} onSave={() => onSave(m.id)} />
        ),
      )}
      {typing && <TypingIndicator />}
      <div ref={endRef} />
    </div>
  );
}

function UserBubble({ body }: { body: string }) {
  return (
    <div className="flex justify-end animate-fade-in">
      <div className="max-w-[80%] rounded-xl bg-white/[0.05] border border-white/[0.06] px-4 py-3 text-sm leading-relaxed text-foreground">
        {body}
      </div>
    </div>
  );
}

function AssistantMessage({
  message,
  onSave,
}: {
  message: Extract<ChatMessage, { role: "assistant" }>;
  onSave: () => void;
}) {
  return (
    <div className="flex gap-4 animate-fade-in">
      <div className="flex-shrink-0 mt-1.5">
        <div className="h-2 w-2 rounded-full bg-[#4A5D4F]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm leading-[1.7] text-foreground/95 whitespace-pre-wrap">
          {message.body}
          {message.streaming && <Caret />}
        </p>
        {!message.streaming && (
          <>
            {message.sources.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70 mr-1">
                  Sources
                </span>
                {message.sources.map((s, i) => (
                  <SourceChip key={i} source={s} />
                ))}
              </div>
            )}
            <div className="mt-4">
              <button
                onClick={onSave}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 h-7 text-xs transition-all duration-300 ease-confident",
                  message.saved
                    ? "text-[#4A5D4F]"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]",
                )}
                aria-label="Save to my fixes"
              >
                {message.saved ? (
                  <>
                    <Check className="h-3 w-3" strokeWidth={2} />
                    Saved to my fixes
                  </>
                ) : (
                  <>
                    <Bookmark className="h-3 w-3" strokeWidth={1.5} />
                    Save to my fixes
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SourceChip({ source }: { source: MockSource }) {
  const inner = (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] text-muted-foreground hover:text-foreground hover:bg-white/[0.05] hover:border-white/[0.16] transition-all duration-300 ease-confident">
      {source.label}
    </span>
  );
  if (source.href) {
    return (
      <a href={source.href} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }
  return inner;
}

function TypingIndicator() {
  return (
    <div className="flex gap-4 animate-fade-in">
      <div className="flex-shrink-0 mt-1.5">
        <div className="h-2 w-2 rounded-full bg-[#4A5D4F] animate-pulse-dot" />
      </div>
      <div className="flex items-center gap-1 h-6">
        <Dot delay={0} />
        <Dot delay={0.15} />
        <Dot delay={0.3} />
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <span
      className="h-1.5 w-1.5 rounded-full bg-foreground/40 animate-pulse-dot"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

function Caret() {
  return (
    <span className="ml-0.5 inline-block h-[1em] w-[2px] -mb-0.5 bg-foreground/70 animate-pulse-dot align-middle" />
  );
}
