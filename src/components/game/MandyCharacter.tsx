import { useEffect, useRef, type MutableRefObject } from "react";
import { ALL_FRAME_URLS, SPRITES, type AnimName, type MandyMotion } from "@/lib/game/sprites";
import { damp } from "@/lib/utils";

type Props = {
  motion: MutableRefObject<MandyMotion>;
};

function reducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

export function MandyCharacter({ motion }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const poseRef = useRef<HTMLDivElement>(null);
  const sizerRef = useRef<HTMLImageElement>(null);
  const aRef = useRef<HTMLImageElement>(null);
  const bRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLImageElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ALL_FRAME_URLS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const calm = reducedMotion();
    let raf = 0;
    let last = performance.now();
    let displayX = motion.current.x;
    let displayLookX = 0;
    let displayLookY = 0;
    let displayScale = 1;
    let land = 0;
    let idx = 0;
    let dir = 1;
    let acc = 0;
    let anim: AnimName = motion.current.anim;
    let frontIsA = true;
    let shown = "";

    const frontImg = () => (frontIsA ? aRef.current : bRef.current);
    const backImg = () => (frontIsA ? bRef.current : aRef.current);

    function paint(url: string, fade: boolean) {
      if (url === shown) return;
      const back = backImg();
      const front = frontImg();
      if (!back || !front) return;
      const ms = fade ? "140ms" : "0ms";
      back.style.transition = `opacity ${ms} linear`;
      front.style.transition = `opacity ${ms} linear`;
      if (back.getAttribute("data-url") !== url) {
        back.src = url;
        back.setAttribute("data-url", url);
      }
      if (sizerRef.current && sizerRef.current.getAttribute("data-url") !== url) {
        sizerRef.current.src = url;
        sizerRef.current.setAttribute("data-url", url);
      }
      back.style.opacity = "1";
      front.style.opacity = "0";
      frontIsA = !frontIsA;
      shown = url;
    }

    const first = SPRITES[anim].frames[0] ?? "";
    if (aRef.current) {
      aRef.current.src = first;
      aRef.current.setAttribute("data-url", first);
      aRef.current.style.opacity = "1";
    }
    shown = first;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const m = motion.current;
      const clip = SPRITES[m.anim];
      const sitLike = m.anim === "sit" || m.anim === "happy" || m.anim === "blink";

      if (m.anim !== anim) {
        if (anim === "walk" && (m.anim === "sit" || m.anim === "sleep" || m.anim === "happy")) {
          land = 1;
        }
        anim = m.anim;
        idx = 0;
        dir = 1;
        acc = 0;
        paint(clip.frames[0] ?? "", m.anim !== "walk" && m.anim !== "play");
      }

      const fps = calm ? Math.max(4, clip.fps * 0.45) : clip.fps;
      if (clip.frames.length > 1) {
        acc += dt;
        const spf = 1 / fps;
        while (acc >= spf) {
          acc -= spf;
          if (clip.loop === "pingpong") {
            if (clip.frames.length === 2) {
              idx = idx ? 0 : 1;
            } else {
              idx += dir;
              if (idx >= clip.frames.length - 1) {
                idx = clip.frames.length - 1;
                dir = -1;
              } else if (idx <= 0) {
                idx = 0;
                dir = 1;
              }
            }
          } else {
            idx = (idx + 1) % clip.frames.length;
          }
        }
        const url = clip.frames[idx] ?? clip.frames[0] ?? "";
        paint(url, false);
      }

      displayX = calm
        ? m.x
        : damp(displayX, m.x, m.anim === "walk" || m.anim === "play" ? 16 : 11, dt);
      displayLookX = calm ? m.lookX : damp(displayLookX, m.lookX, 10, dt);
      displayLookY = calm ? m.lookY : damp(displayLookY, m.lookY, 10, dt);
      land = damp(land, 0, 13, dt);

      const hideY = m.hiding ? 18 : 0;
      const petScale = m.petting ? 1.05 : 1;
      displayScale = damp(displayScale, petScale, 12, dt);
      const squashY = 1 - land * 0.08;
      const squashX = 1 + land * 0.07;
      const hideScale = m.hiding ? 0.78 : 1;

      const root = rootRef.current;
      if (root) {
        root.style.left = `${displayX}%`;
        root.style.opacity = m.hiding ? "0.4" : "1";
        root.style.transform = `translate3d(-50%, ${hideY}px, 0) scale(${hideScale})`;
        root.setAttribute("data-mandy-anim", m.anim);
        root.setAttribute("data-mandy-x", displayX.toFixed(1));
      }

      const pose = poseRef.current;
      if (pose) {
        pose.style.height = clip.height;
        const rot = sitLike ? Math.max(-9, Math.min(9, displayLookX * 8)) : 0;
        const lift = sitLike ? Math.max(-7, Math.min(6, -displayLookY * 5)) : 0;
        pose.style.transform = `scaleX(${m.facing * squashX}) scaleY(${squashY * displayScale}) rotate(${rot}deg) translateY(${lift}px)`;
      }

      const overlay = overlayRef.current;
      if (overlay) {
        overlay.style.opacity = m.blink && m.anim === "sit" ? "1" : "0";
      }

      const shadow = shadowRef.current;
      if (shadow) {
        const wide = m.anim === "sleep" || m.anim === "play" || m.anim === "walk";
        shadow.style.width = wide ? "70%" : "56%";
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [motion]);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute z-10 will-change-transform"
      data-mandy-character
      data-mandy-anim="sit"
      data-mandy-x="50.0"
      style={{
        left: "50%",
        bottom: "52%",
        transform: "translate3d(-50%, 0, 0)",
      }}
    >
      <div
        ref={poseRef}
        className="relative origin-bottom"
        style={{
          height: SPRITES.sit.height,
          transition: "height 180ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <img
          ref={sizerRef}
          src={SPRITES.sit.frames[0]}
          alt=""
          draggable={false}
          data-url={SPRITES.sit.frames[0]}
          className="h-full w-auto max-w-none opacity-0"
        />
        <img
          ref={aRef}
          src={SPRITES.sit.frames[0]}
          alt="Mandy"
          draggable={false}
          className="mandy-frame"
          data-url={SPRITES.sit.frames[0]}
          style={{ opacity: 1 }}
        />
        <img ref={bRef} alt="" draggable={false} className="mandy-frame" style={{ opacity: 0 }} />
        <img
          ref={overlayRef}
          src="/avatar/blink.webp"
          alt=""
          draggable={false}
          className="mandy-frame"
          style={{ opacity: 0, transition: "opacity 50ms linear" }}
        />
      </div>
      <div
        ref={shadowRef}
        className="absolute bottom-0 left-1/2 h-3 w-[56%] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in oklab, #000 50%, transparent), transparent 72%)",
        }}
      />
    </div>
  );
}
