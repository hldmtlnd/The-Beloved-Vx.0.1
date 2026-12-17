import { Droplets, Heart, Moon, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { usePetStore } from "@/lib/game/store";
import type { NeedKey } from "@/lib/game/types";
import { cn } from "@/lib/utils";

const ROWS: { key: NeedKey; label: string; Icon: LucideIcon }[] = [
  { key: "hunger", label: "Hambre", Icon: Utensils },
  { key: "mood", label: "Ánimo", Icon: Heart },
  { key: "energy", label: "Energía", Icon: Moon },
  { key: "hygiene", label: "Aseo", Icon: Droplets },
];

function tone(value: number) {
  if (value < 18) return "bg-danger";
  if (value < 40) return "bg-warn";
  return "bg-accent";
}

export function StatsPanel() {
  const needs = usePetStore((s) => s.needs);

  return (
    <section className="px-4" aria-label="Necesidades">
      <div className="grid grid-cols-2 gap-2">
        {ROWS.map(({ key, label, Icon }) => {
          const value = Math.round(needs[key]);
          return (
            <div
              key={key}
              className="rounded-[20px] border border-border bg-surface/75 px-3 py-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-medium text-muted">
                  <Icon className="size-3.5" strokeWidth={1.75} />
                  {label}
                </span>
                <span className="tabular-nums text-xs text-cream">{value}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg">
                <div
                  className={cn("h-full rounded-full transition-[width] duration-500 ease-out", tone(value))}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
