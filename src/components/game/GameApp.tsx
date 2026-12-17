import { useCallback, useEffect, useState } from "react";
import { ActionDock } from "./ActionDock";
import { FeedSheet } from "./FeedSheet";
import { LaserGame } from "./LaserGame";
import { PetStage } from "./PetStage";
import { SettingsSheet } from "./SettingsSheet";
import { SpeechBubble } from "./SpeechBubble";
import { StatsPanel } from "./StatsPanel";
import { TitleScreen } from "./TitleScreen";
import { TopBar } from "./TopBar";
import { petAudio } from "@/lib/game/audio";
import { usePetStore } from "@/lib/game/store";

export function GameApp() {
  const hydrate = usePetStore((s) => s.hydrate);
  const hydrated = usePetStore((s) => s.hydrated);
  const started = usePetStore((s) => s.started);
  const overlay = usePetStore((s) => s.overlay);
  const start = usePetStore((s) => s.start);
  const tick = usePetStore((s) => s.tick);
  const flushSave = usePetStore((s) => s.flushSave);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [laser, setLaser] = useState<{ x: number; y: number } | null>(null);
  const onTilt = useCallback((next: { x: number; y: number }) => setTilt(next), []);
  const onLaser = useCallback((next: { x: number; y: number } | null) => setLaser(next), []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!started) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      acc += dt;
      if (acc >= 1) {
        tick();
        acc = 0;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onVis = () => {
      if (document.hidden) flushSave();
      else {
        last = performance.now();
        tick();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", flushSave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", flushSave);
      flushSave();
    };
  }, [started, tick, flushSave]);

  if (!hydrated || !started) {
    return (
      <TitleScreen
        ready={hydrated}
        canContinue={false}
        onEnter={() => {
          petAudio.unlock();
          start();
        }}
      />
    );
  }

  return (
    <div className="relative isolate min-h-dvh overflow-hidden bg-bg text-fg">
      <PetStage
        tilt={overlay === "play" ? tilt : { x: 0, y: 0 }}
        laser={overlay === "play" ? laser : null}
      />
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-dvh max-w-lg flex-col">
        {overlay === "play" ? (
          <div className="h-[max(0.5rem,env(safe-area-inset-top))]" />
        ) : (
          <>
            <div className="pointer-events-auto">
              <TopBar />
            </div>
            <SpeechBubble />
          </>
        )}
        <div className="min-h-0 flex-1" />
        {overlay === "play" ? (
          <div className="h-20" />
        ) : (
          <div className="pointer-events-auto relative z-20 space-y-3 pb-1">
            <StatsPanel />
            <ActionDock />
          </div>
        )}
      </div>
      {overlay === "play" ? <LaserGame onTilt={onTilt} onLaser={onLaser} /> : null}
      {overlay === "feed" ? <FeedSheet /> : null}
      {overlay === "settings" ? <SettingsSheet /> : null}
      <div className="grain" />
    </div>
  );
}
