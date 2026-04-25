import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 select-none",
        className,
      )}
    >
      <div className="relative h-5 w-5">
        <div className="absolute inset-0 rounded-sm border border-white/40" />
        <div className="absolute inset-1 rounded-[1px] bg-[#4A5D4F]" />
      </div>
      <span className="text-[15px] font-medium tracking-tight text-foreground">
        Garage Genius
      </span>
    </div>
  );
}
