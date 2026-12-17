import { useState } from "react";
import { Button } from "@/components/ui/button";
import { bondTitle, daysTogether } from "@/lib/game/constants";
import { usePetStore } from "@/lib/game/store";
import { formatTime } from "@/lib/utils";

export function SettingsSheet() {
  const sound = usePetStore((s) => s.sound);
  const setSound = usePetStore((s) => s.setSound);
  const setOverlay = usePetStore((s) => s.setOverlay);
  const reset = usePetStore((s) => s.reset);
  const log = usePetStore((s) => s.log);
  const bond = usePetStore((s) => s.bond);
  const bornAt = usePetStore((s) => s.bornAt);
  const clock = usePetStore((s) => s.clock);
  const [confirm, setConfirm] = useState(false);

  return (
    <div className="absolute inset-0 z-40 flex items-end">
      <button
        type="button"
        className="absolute inset-0 bg-bg/50"
        aria-label="Cerrar"
        onClick={() => setOverlay("none")}
      />
      <div
        className="relative max-h-[82dvh] w-full overflow-y-auto rounded-t-[32px] border border-border bg-surface px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-soft"
        style={{ animation: "sheet-in 280ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border-strong" />
        <h2 className="font-display text-2xl font-medium tracking-tight">Casa</h2>
        <p className="mt-1 text-sm text-muted">
          Día {daysTogether(bornAt, clock || Date.now())} · {bondTitle(bond)}
        </p>

        <div className="mt-5 flex items-center justify-between rounded-[20px] border border-border bg-surface-2 px-4 py-3">
          <div>
            <p className="text-sm font-medium">Sonido</p>
            <p className="text-xs text-muted">Ronroneo y toques suaves</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={sound}
            onClick={() => setSound(!sound)}
            className="relative h-7 w-12 rounded-full border border-border-strong transition-colors duration-200"
            style={{ background: sound ? "var(--color-accent)" : "var(--color-bg)" }}
          >
            <span
              className="absolute top-0.5 size-5 rounded-full bg-fg transition-transform duration-200"
              style={{ transform: sound ? "translateX(22px)" : "translateX(3px)" }}
            />
          </button>
        </div>

        <h3 className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-subtle">
          Diario
        </h3>
        <ul className="mt-2 space-y-1.5">
          {log.length === 0 ? (
            <li className="text-sm text-muted">Aún no hay historia. Empieza a cuidarla.</li>
          ) : (
            [...log].reverse().map((event) => (
              <li
                key={`${event.at}-${event.kind}`}
                className="flex items-baseline justify-between gap-3 rounded-[14px] px-1 py-1 text-sm"
              >
                <span className="text-fg">{event.detail}</span>
                <span className="shrink-0 tabular-nums text-xs text-subtle">
                  {formatTime(event.at)}
                </span>
              </li>
            ))
          )}
        </ul>

        <div className="mt-6 border-t border-border pt-4">
          {confirm ? (
            <div className="rounded-[20px] border border-border bg-surface-2 p-4">
              <p className="text-sm text-fg">
                Mandy olvidará todo. Vuelve a día uno.
              </p>
              <div className="mt-3 flex gap-2">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setConfirm(false)}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 bg-danger text-fg"
                  onClick={() => {
                    reset();
                    setConfirm(false);
                  }}
                >
                  Empezar de nuevo
                </Button>
              </div>
            </div>
          ) : (
            <Button variant="ghost" className="w-full text-muted" onClick={() => setConfirm(true)}>
              Reiniciar historia
            </Button>
          )}
        </div>

        <Button variant="ghost" className="mt-1 w-full" onClick={() => setOverlay("none")}>
          Cerrar
        </Button>
      </div>
    </div>
  );
}
