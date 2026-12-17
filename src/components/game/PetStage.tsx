import { useEffect, useRef, useState, type PointerEvent } from "react";
import { MandyCharacter } from "./MandyCharacter";
import {
  BOWL_X,
  CUSHION_X,
  FLOOR_X_MAX,
  FLOOR_X_MIN,
  initialMotion,
  type AnimName,
  type MandyMotion,
} from "@/lib/game/sprites";
import { isHiding, usePetStore } from "@/lib/game/store";
import { clamp, damp } from "@/lib/utils";

type Heart = { id: number; x: number; y: number };

type World = {
  sleeping: boolean;
  acting: "none" | "eat" | "groom";
  playing: boolean;
  petting: boolean;
  hiding: boolean;
  hunger: number;
  laser: { x: number; y: number } | null;
  tiltX: number;
  tiltY: number;
};

export function PetStage({
  tilt = { x: 0, y: 0 },
  laser = null,
}: {
  tilt?: { x: number; y: number };
  laser?: { x: number; y: number } | null;
}) {
  const sleeping = usePetStore((s) => s.sleeping);
  const needs = usePetStore((s) => s.needs);
  const petting = usePetStore((s) => s.petting);
  const overlay = usePetStore((s) => s.overlay);
  const acting = usePetStore((s) => s.acting);
  const pulsePet = usePetStore((s) => s.pulsePet);
  const setPetting = usePetStore((s) => s.setPetting);
  const hiding = isHiding(needs);
  const playing = overlay === "play";

  const stageRef = useRef<HTMLDivElement>(null);
  const look = useRef({ x: 0, y: 0 });
  const wanderTo = useRef<number | null>(null);
  const motion = useRef<MandyMotion>(initialMotion());
  const world = useRef<World>({
    sleeping,
    acting,
    playing,
    petting,
    hiding,
    hunger: needs.hunger,
    laser,
    tiltX: tilt.x,
    tiltY: tilt.y,
  });
  world.current = {
    sleeping,
    acting,
    playing,
    petting,
    hiding,
    hunger: needs.hunger,
    laser,
    tiltX: tilt.x,
    tiltY: tilt.y,
  };

  const [hearts, setHearts] = useState<Heart[]>([]);
  const lastPulse = useRef(0);

  useEffect(() => {
    if (!petting) return;
    pulsePet();
    let raf = 0;
    let lastPulse = performance.now();
    const tick = (now: number) => {
      if (now - lastPulse >= 1000) {
        pulsePet();
        lastPulse = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [petting, pulsePet]);

  useEffect(() => {
    const activeMotion = motion.current;
    if (sleeping || playing || acting !== "none") {
      activeMotion.blink = false;
      return;
    }
    let timeout = 0;
    let flash = 0;
    const loop = () => {
      timeout = window.setTimeout(
        () => {
          if (activeMotion.anim === "sit") activeMotion.blink = true;
          flash = window.setTimeout(() => {
            activeMotion.blink = false;
            loop();
          }, 140);
        },
        2400 + Math.random() * 2800,
      );
    };
    loop();
    return () => {
      window.clearTimeout(timeout);
      window.clearTimeout(flash);
      activeMotion.blink = false;
    };
  }, [sleeping, playing, acting]);

  useEffect(() => {
    if (sleeping || playing || petting || acting !== "none" || hiding) {
      wanderTo.current = null;
      return;
    }
    const id = window.setInterval(
      () => {
        if (Math.random() > 0.5) return;
        wanderTo.current = FLOOR_X_MIN + 8 + Math.random() * (FLOOR_X_MAX - FLOOR_X_MIN - 16);
      },
      8000 + Math.random() * 5000,
    );
    return () => window.clearInterval(id);
  }, [sleeping, playing, petting, acting, hiding]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = world.current;
      const m = motion.current;

      if (w.playing) {
        look.current.x = w.tiltX / 8;
        look.current.y = w.tiltY / 6;
      }
      m.lookX = damp(m.lookX, look.current.x, 10, dt);
      m.lookY = damp(m.lookY, look.current.y, 10, dt);
      m.hiding = w.hiding;
      m.petting = w.petting;

      let target = m.x;
      if (w.hiding) target = FLOOR_X_MIN + 2;
      else if (w.sleeping) target = CUSHION_X;
      else if (w.acting === "eat") target = BOWL_X;
      else if (w.playing && w.laser) target = clamp(w.laser.x, FLOOR_X_MIN, FLOOR_X_MAX);
      else if (w.petting || w.acting === "groom") target = m.x;
      else if (w.hunger < 22) target = BOWL_X - 8;
      else if (wanderTo.current != null) target = wanderTo.current;
      target = clamp(target, FLOOR_X_MIN, FLOOR_X_MAX);

      const dx = target - m.x;
      const dist = Math.abs(dx);
      const maxSpeed = w.playing ? 46 : w.hiding ? 14 : 24;
      const arrive = w.playing ? 6.5 : 1.8;
      let desired = 0;
      if (dist > arrive) {
        desired = Math.sign(dx) * Math.min(maxSpeed, Math.max(7, dist * 3.1));
      }
      m.vx = damp(m.vx, desired, w.playing ? 11 : 8, dt);
      m.x = clamp(m.x + m.vx * dt, FLOOR_X_MIN, FLOOR_X_MAX);
      if (Math.abs(m.vx) > 2.4) m.facing = m.vx > 0 ? 1 : -1;

      const moving = Math.abs(m.vx) > 3.4 || dist > arrive + 1.2;
      let anim: AnimName = "sit";
      if (w.playing && dist < 12) {
        anim = "play";
      } else if (moving) {
        anim = "walk";
        m.blink = false;
      } else {
        if (wanderTo.current != null && dist < 3) wanderTo.current = null;
        m.vx = damp(m.vx, 0, 16, dt);
        if (w.sleeping) anim = "sleep";
        else if (w.acting === "eat") anim = "eat";
        else if (w.playing) anim = "play";
        else if (w.petting || w.acting === "groom") anim = "happy";
        else anim = "sit";
      }
      m.anim = anim;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  function pointFromEvent(clientX: number, clientY: number) {
    const box = stageRef.current?.getBoundingClientRect();
    if (!box) return { x: 0, y: 0, px: 50 };
    const x = ((clientX - box.left) / box.width) * 2 - 1;
    const y = ((clientY - box.top) / box.height) * 2 - 1;
    const px = ((clientX - box.left) / box.width) * 100;
    look.current = {
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    };
    return { x, y, px };
  }

  function spawnHeart(clientX: number, clientY: number) {
    const box = stageRef.current?.getBoundingClientRect();
    if (!box) return;
    const heart: Heart = {
      id: Date.now() + Math.random(),
      x: ((clientX - box.left) / box.width) * 100,
      y: ((clientY - box.top) / box.height) * 100,
    };
    setHearts((prev) => [...prev.slice(-8), heart]);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== heart.id));
    }, 900);
  }

  function isOverMandy(clientX: number, clientY: number) {
    const mandy = stageRef.current?.querySelector<HTMLElement>("[data-mandy-character]");
    const box = mandy?.getBoundingClientRect();
    if (!box) return false;
    const paddingX = Math.max(22, box.width * 0.18);
    const paddingY = Math.max(24, box.height * 0.12);
    return (
      clientX >= box.left - paddingX &&
      clientX <= box.right + paddingX &&
      clientY >= box.top - paddingY &&
      clientY <= box.bottom + paddingY
    );
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (playing) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointFromEvent(e.clientX, e.clientY);
    if (isOverMandy(e.clientX, e.clientY)) {
      setPetting(true);
      spawnHeart(e.clientX, e.clientY);
      lastPulse.current = Date.now();
    } else if (!sleeping) {
      const p = pointFromEvent(e.clientX, e.clientY);
      wanderTo.current = clamp(p.px, FLOOR_X_MIN, FLOOR_X_MAX);
    }
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    pointFromEvent(e.clientX, e.clientY);
    if (!petting) return;
    if (Date.now() - lastPulse.current > 180) {
      if (isOverMandy(e.clientX, e.clientY)) spawnHeart(e.clientX, e.clientY);
      lastPulse.current = Date.now();
    }
  }

  function onPointerUp() {
    setPetting(false);
  }

  return (
    <div
      ref={stageRef}
      className="absolute inset-0 overflow-hidden select-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{ touchAction: "none" }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 18%, var(--color-studio) 0%, var(--color-surface) 46%, var(--color-bg) 78%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[42%]"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 18% 0%, color-mix(in oklab, var(--color-cream) 14%, transparent), transparent 70%)",
        }}
      />

      <div className="room-scene pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="room-window">
          <div className="window-sky">
            <span className="window-moon" />
            <span className="window-star window-star-one" />
            <span className="window-star window-star-two" />
            <span className="window-landscape" />
          </div>
          <span className="window-cross window-cross-v" />
          <span className="window-cross window-cross-h" />
          <span className="window-sill" />
          <span className="window-curtain window-curtain-left" />
          <span className="window-curtain window-curtain-right" />
        </div>

        <div className="wall-frame">
          <div className="wall-picture">
            <span className="wall-picture-moon" />
            <span className="wall-picture-hill wall-picture-hill-one" />
            <span className="wall-picture-hill wall-picture-hill-two" />
          </div>
        </div>

        <div className="wall-shelf" />
        <div className="shelf-books">
          <span />
          <span />
          <span />
        </div>
        <div className="shelf-plant">
          <span className="plant-pot" />
          <span className="plant-leaf plant-leaf-one" />
          <span className="plant-leaf plant-leaf-two" />
        </div>
        <div className="room-lamp">
          <span className="lamp-glow" />
          <span className="lamp-shade" />
          <span className="lamp-stem" />
          <span className="lamp-base" />
        </div>
        <span className="room-dust dust-one" />
        <span className="room-dust dust-two" />
        <span className="room-dust dust-three" />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0"
        style={{
          bottom: playing
            ? "max(2.5rem, env(safe-area-inset-bottom))"
            : "max(13.25rem, calc(11.75rem + env(safe-area-inset-bottom)))",
          height: "38%",
        }}
      >
        <div
          className="absolute inset-x-0 bottom-0 h-[54%]"
          style={{
            background:
              "linear-gradient(180deg, var(--color-studio) 0%, var(--color-surface) 55%, var(--color-bg) 100%)",
            boxShadow: "0 -1px 0 color-mix(in oklab, var(--color-cream) 10%, transparent)",
          }}
        />
        <div
          className="absolute bottom-[52%] left-[12%] h-9 w-[22%] -rotate-6 rounded-[40%] bg-accent/35"
          aria-hidden
        />
        <div
          className="absolute bottom-[54%] left-[14%] h-7 w-[18%] -rotate-6 rounded-[40%] bg-cream/25"
          aria-hidden
        />
        <div className="absolute bottom-[52%] right-[14%] size-11" aria-hidden>
          <span className="absolute inset-0 rounded-full border-[5px] border-cream/55 bg-transparent" />
          <span
            className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                needs.hunger < 40
                  ? "color-mix(in oklab, var(--color-accent) 70%, transparent)"
                  : "color-mix(in oklab, var(--color-bg) 80%, transparent)",
            }}
          />
        </div>

        <MandyCharacter motion={motion} />
      </div>

      {sleeping && !hiding ? (
        <div className="pointer-events-none absolute left-[28%] top-[34%] z-20 font-display text-2xl italic text-cream/70">
          <span className="absolute" style={{ animation: "zzz 2.4s ease-out infinite" }}>
            z
          </span>
          <span
            className="absolute left-3"
            style={{ animation: "zzz 2.4s ease-out 0.5s infinite" }}
          >
            z
          </span>
          <span className="absolute left-6" style={{ animation: "zzz 2.4s ease-out 1s infinite" }}>
            z
          </span>
        </div>
      ) : null}

      {hearts.map((h) => (
        <span
          key={h.id}
          className="pointer-events-none absolute z-30 size-3 rounded-full bg-accent"
          style={{
            left: `${h.x}%`,
            top: `${h.y}%`,
            animation: "heart-pop 900ms ease-out forwards",
            boxShadow: "0 0 0 3px color-mix(in oklab, var(--color-accent) 35%, transparent)",
          }}
        />
      ))}
    </div>
  );
}
