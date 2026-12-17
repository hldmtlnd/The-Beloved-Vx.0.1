import { Fish } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FOODS } from "@/lib/game/constants";
import { usePetStore } from "@/lib/game/store";

export function FeedSheet() {
  const coins = usePetStore((s) => s.coins);
  const feed = usePetStore((s) => s.feed);
  const setOverlay = usePetStore((s) => s.setOverlay);

  return (
    <div className="absolute inset-0 z-40 flex items-end">
      <button
        type="button"
        className="absolute inset-0 bg-bg/50"
        aria-label="Cerrar"
        onClick={() => setOverlay("none")}
      />
      <div
        className="relative w-full rounded-t-[32px] border border-border bg-surface px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-soft"
        style={{ animation: "sheet-in 280ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border-strong" />
        <div className="mb-3 flex items-end justify-between px-1">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-tight">Cocina</h2>
            <p className="text-sm text-muted">Ella tiene estándares.</p>
          </div>
          <span className="flex items-center gap-1 text-sm tabular-nums text-cream">
            <Fish className="size-4 text-accent" strokeWidth={1.75} />
            {coins}
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-2">
          {FOODS.map((food) => {
            const locked = coins < food.cost;
            return (
              <li key={food.id}>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => feed(food.id)}
                  className="flex h-full min-h-[7.5rem] w-full flex-col items-start rounded-[22px] border border-border bg-surface-2 px-3.5 py-3 text-left transition-transform duration-150 ease-out active:enabled:scale-[0.96] disabled:opacity-40"
                >
                  <span className="font-medium text-fg">{food.name}</span>
                  <span className="mt-1 text-xs leading-snug text-muted">{food.desc}</span>
                  <span className="mt-auto flex w-full items-center justify-between pt-3 text-xs text-cream">
                    <span className="tabular-nums text-muted">
                      +{food.hunger} hambre
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Fish className="size-3.5 text-accent" strokeWidth={1.75} />
                      {food.cost}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <Button variant="ghost" className="mt-2 w-full" onClick={() => setOverlay("none")}>
          Cerrar
        </Button>
      </div>
    </div>
  );
}
