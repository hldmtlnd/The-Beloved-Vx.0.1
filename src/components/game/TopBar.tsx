import { Fish, Settings } from "lucide-react";
import { bondTitle, daysTogether } from "@/lib/game/constants";
import { usePetStore } from "@/lib/game/store";
import { formatTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function TopBar() {
  const bond = usePetStore((s) => s.bond);
  const coins = usePetStore((s) => s.coins);
  const bornAt = usePetStore((s) => s.bornAt);
  const clock = usePetStore((s) => s.clock);
  const setOverlay = usePetStore((s) => s.setOverlay);
  const day = daysTogether(bornAt, clock || Date.now());
  const title = bondTitle(bond);
  const pct = Math.min(100, Math.round((bond / 1000) * 100));

  return (
    <header className="flex items-center justify-between gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-subtle">
          Día {day}
          <span className="mx-1.5 text-border-strong">·</span>
          <span className="tabular-nums">{formatTime(clock || Date.now())}</span>
        </p>
        <p className="mt-0.5 truncate font-display text-lg font-medium tracking-tight text-fg">
          {title}
        </p>
        <div className="mt-1.5 h-1 w-28 overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 text-sm text-cream">
          <Fish className="size-4 text-accent" strokeWidth={1.75} />
          <span className="tabular-nums font-medium">{coins}</span>
        </div>
        <Button
          variant="ghost"
          className="size-11 p-0"
          aria-label="Ajustes"
          onClick={() => setOverlay("settings")}
        >
          <Settings className="size-5" strokeWidth={1.75} />
        </Button>
      </div>
    </header>
  );
}
