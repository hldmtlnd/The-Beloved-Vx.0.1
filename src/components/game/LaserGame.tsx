import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { petAudio } from "@/lib/game/audio";
import { usePetStore } from "@/lib/game/store";

const ROUNDS = 10;

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export function LaserGame({
  onTilt,
  onLaser,
}: {
  onTilt: (tilt: { x: number; y: number }) => void;
  onLaser: (pos: { x: number; y: number } | null) => void;
}) {
  const endPlay = usePetStore((s) => s.endPlay);
  const hunger = usePetStore((s) => s.needs.hunger);
  const [round, setRound] = useState(0);
  const [hits, setHits] = useState(0);
  const [pos, setPos] = useState({ x: 50, y: 58 });
  const [live, setLive] = useState(true);
  const hitsRef = useRef(0);
  const roundRef = useRef(0);

  const windowMs = hunger < 24 ? 1600 : 1300;

  useEffect(() => {
    setPos({ x: rand(18, 82), y: rand(48, 70) });
  }, []);

  useEffect(() => {
    onTilt({
      x: (pos.x - 50) / 7,
      y: (pos.y - 55) / 10,
    });
    onLaser(pos);
  }, [pos, onTilt, onLaser]);

  useEffect(() => {
    return () => onLaser(null);
  }, [onLaser]);

  useEffect(() => {
    if (!live) return;
    const t = window.setTimeout(() => {
      advance(false);
    }, windowMs);
    return () => window.clearTimeout(t);
  }, [round, live, windowMs]);

  function finish(finalHits: number) {
    setLive(false);
    onTilt({ x: 0, y: 0 });
    onLaser(null);
    endPlay(finalHits, ROUNDS);
  }

  function advance(hit: boolean) {
    if (!live) return;
    const nextHits = hitsRef.current + (hit ? 1 : 0);
    const nextRound = roundRef.current + 1;
    hitsRef.current = nextHits;
    roundRef.current = nextRound;
    setHits(nextHits);
    if (nextRound >= ROUNDS) {
      finish(nextHits);
      return;
    }
    setRound(nextRound);
    setPos({ x: rand(16, 84), y: rand(46, 72) });
  }

  function onCatch() {
    petAudio.tap();
    advance(true);
  }

  function bail() {
    petAudio.miss();
    finish(hitsRef.current);
  }

  return (
    <div className="absolute inset-0 z-30">
      <div className="pointer-events-none absolute inset-0 bg-bg/15" />
      <div className="absolute left-0 right-0 top-[max(0.6rem,env(safe-area-inset-top))] z-40 flex items-center justify-between px-4">
        <p className="rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-cream">
          El puntero
          <span className="ml-2 tabular-nums text-muted">
            {Math.min(round + 1, ROUNDS)}/{ROUNDS}
          </span>
        </p>
        <p className="rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs tabular-nums text-fg">
          {hits} capturas
        </p>
      </div>

      <button
        type="button"
        aria-label="Capturar el puntero"
        className="absolute z-30 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
        onPointerDown={(e) => {
          e.stopPropagation();
          onCatch();
        }}
      >
        <span
          className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-laser"
          style={{
            animation: "pulse-laser 0.7s ease-in-out infinite",
            boxShadow:
              "0 0 10px 4px color-mix(in oklab, var(--color-laser) 70%, transparent), 0 0 28px 10px color-mix(in oklab, var(--color-laser) 35%, transparent)",
          }}
        />
      </button>

      <div className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-0 right-0 z-40 flex justify-center">
        <Button variant="secondary" onClick={bail}>
          Listo
        </Button>
      </div>
    </div>
  );
}
