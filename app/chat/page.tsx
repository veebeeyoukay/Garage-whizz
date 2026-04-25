"use client";

import * as React from "react";
import Link from "next/link";
import {
  Settings,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
} from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { Composer } from "@/components/chat/composer";
import { MessageList, type ChatMessage } from "@/components/chat/message-list";
import { VehiclePicker } from "@/components/chat/vehicle-picker";
import { EmptyState } from "@/components/chat/empty-state";
import { ToastProvider, useToast } from "@/components/chat/toast";
import { DEFAULT_VEHICLE, Vehicle } from "@/lib/vehicles";
import { RECENT_FIXES, pickResponse } from "@/lib/mock-responses";
import { cn } from "@/lib/utils";

export default function ChatPage() {
  return (
    <ToastProvider>
      <ChatLayout />
    </ToastProvider>
  );
}

function ChatLayout() {
  const [vehicle, setVehicle] = React.useState<Vehicle>(DEFAULT_VEHICLE);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [responseIndex, setResponseIndex] = React.useState(0);
  const [railOpen, setRailOpen] = React.useState(true);
  const toast = useToast();
  const savedRef = React.useRef<Set<string>>(new Set());

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem("gg.savedFixes");
      if (saved) savedRef.current = new Set(JSON.parse(saved) as string[]);
    } catch {}
  }, []);

  function persistSaved() {
    try {
      window.localStorage.setItem(
        "gg.savedFixes",
        JSON.stringify(Array.from(savedRef.current)),
      );
    } catch {}
  }

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      body: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => setTyping(true), 600);

    const idx = responseIndex;
    setResponseIndex(idx + 1);

    setTimeout(() => {
      setTyping(false);
      const resp = pickResponse(idx, vehicle.display);
      const id = crypto.randomUUID();
      const assistant: ChatMessage = {
        id,
        role: "assistant",
        body: "",
        sources: resp.sources,
        streaming: true,
      };
      setMessages((prev) => [...prev, assistant]);
      streamBody(id, resp.body);
    }, 1800);
  }

  function streamBody(id: string, full: string) {
    const words = full.split(/(\s+)/);
    let i = 0;
    const tick = () => {
      i += 1;
      const partial = words.slice(0, i).join("");
      setMessages((prev) =>
        prev.map((m) =>
          m.id === id && m.role === "assistant"
            ? { ...m, body: partial, streaming: i < words.length }
            : m,
        ),
      );
      if (i < words.length) {
        setTimeout(tick, 22);
      }
    };
    tick();
  }

  function handleSave(id: string) {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id && m.role === "assistant" ? { ...m, saved: true } : m,
      ),
    );
    savedRef.current.add(id);
    persistSaved();
    toast.show("Saved to my fixes");
  }

  function handleAttach() {
    toast.show("Photo analysis coming soon");
  }

  const isEmpty = messages.length === 0 && !typing;

  return (
    <div className="relative flex h-dvh w-full overflow-hidden bg-bg">
      {/* Left rail */}
      <aside
        className={cn(
          "relative h-full shrink-0 transition-[width] duration-300 ease-confident hairline-r",
          railOpen ? "w-[260px]" : "w-0",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 flex flex-col glass-strong transition-opacity duration-300 ease-confident",
            railOpen ? "opacity-100" : "opacity-0 pointer-events-none",
          )}
        >
          {/* Top */}
          <div className="p-4">
            <Link href="/" className="block mb-5">
              <Wordmark />
            </Link>
            <VehiclePicker vehicle={vehicle} onChange={setVehicle} />
          </div>

          <div className="hairline-b mx-4" />

          {/* New chat */}
          <div className="px-4 pt-4">
            <button
              onClick={() => {
                setMessages([]);
                setInput("");
                setTyping(false);
              }}
              className="flex w-full items-center gap-2 rounded-md border border-white/[0.08] bg-transparent px-3 h-9 text-xs text-muted-foreground hover:text-foreground hover:bg-white/[0.04] hover:border-white/[0.16] transition-all duration-300 ease-confident"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
              New conversation
            </button>
          </div>

          {/* Recent fixes */}
          <div className="px-4 pt-6 pb-3">
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70 px-1 mb-2">
              Recent fixes
            </p>
            <ul className="flex flex-col">
              {RECENT_FIXES.map((f) => (
                <li key={f}>
                  <button className="flex w-full items-center justify-between rounded-md px-2 py-2 text-left text-[13px] text-foreground/80 hover:text-foreground hover:bg-white/[0.04] transition-all duration-200 ease-confident">
                    <span className="truncate">{f}</span>
                    <ChevronRight
                      className="h-3 w-3 text-muted-foreground/60 shrink-0 ml-2"
                      strokeWidth={1.5}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1" />

          {/* Settings */}
          <div className="hairline-t" />
          <div className="p-3">
            <button
              className="flex w-full items-center gap-2 rounded-md px-2.5 h-9 text-xs text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-all duration-300 ease-confident"
              aria-label="Settings"
            >
              <Settings className="h-3.5 w-3.5" strokeWidth={1.5} />
              Settings
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="relative flex h-full flex-1 flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 md:px-6 h-14 hairline-b shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => setRailOpen((v) => !v)}
              className="flex items-center justify-center h-8 w-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-all duration-300 ease-confident"
              aria-label={railOpen ? "Hide sidebar" : "Show sidebar"}
            >
              {railOpen ? (
                <PanelLeftClose className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <PanelLeftOpen className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
            <nav className="flex items-center gap-1.5 text-[12px] text-muted-foreground min-w-0">
              <span>Garage</span>
              <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
              <span className="text-foreground/85 truncate">
                {vehicle.display}
              </span>
            </nav>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-muted-foreground/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4A5D4F]" />
            <span>Connected</span>
          </div>
        </header>

        {/* Conversation */}
        <div className="relative flex-1 overflow-y-auto scrollbar-quiet">
          {isEmpty ? (
            <EmptyState onPick={(p) => setInput(p)} />
          ) : (
            <MessageList messages={messages} typing={typing} onSave={handleSave} />
          )}
        </div>

        {/* Composer */}
        <div className="shrink-0 hairline-t bg-bg/40">
          <div className="mx-auto w-full max-w-3xl px-4 md:px-8 py-4">
            <Composer
              value={input}
              onChange={setInput}
              onSend={() => send(input)}
              onAttach={handleAttach}
              disabled={typing}
            />
            <p className="mt-2 text-center text-[11px] text-muted-foreground/60">
              Garage Genius can be wrong. Verify torque specs and electrical
              procedures against the service manual.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
