export type AnimName = "sit" | "walk" | "sleep" | "eat" | "play" | "happy" | "blink";
export type LoopMode = "wrap" | "pingpong";

export type Clip = {
  frames: string[];
  fps: number;
  loop: LoopMode;
  height: string;
};

function seq(folder: string, count: number) {
  return Array.from({ length: count }, (_, i) => `/avatar/${folder}/${String(i).padStart(2, "0")}.webp`);
}

export const SPRITES: Record<AnimName, Clip> = {
  sit: { frames: seq("sit", 24), fps: 12, loop: "pingpong", height: "min(32dvh, 255px)" },
  walk: { frames: seq("walk", 16), fps: 14, loop: "wrap", height: "min(20dvh, 168px)" },
  sleep: { frames: seq("sleep", 24), fps: 8, loop: "pingpong", height: "min(16dvh, 140px)" },
  eat: { frames: seq("eat", 6), fps: 10, loop: "pingpong", height: "min(26dvh, 210px)" },
  play: { frames: seq("play", 16), fps: 14, loop: "wrap", height: "min(20dvh, 168px)" },
  happy: { frames: ["/avatar/happy.webp"], fps: 1, loop: "wrap", height: "min(32dvh, 255px)" },
  blink: { frames: ["/avatar/blink.webp"], fps: 1, loop: "wrap", height: "min(32dvh, 255px)" },
};

export const ALL_FRAME_URLS: string[] = Object.values(SPRITES).flatMap((c) => c.frames);

export const FLOOR_X_MIN = 14;
export const FLOOR_X_MAX = 86;
export const CUSHION_X = 22;
export const BOWL_X = 78;
export const HOME_X = 50;

export type MandyMotion = {
  x: number;
  vx: number;
  facing: 1 | -1;
  anim: AnimName;
  lookX: number;
  lookY: number;
  hiding: boolean;
  petting: boolean;
  blink: boolean;
};

export function initialMotion(): MandyMotion {
  return {
    x: HOME_X,
    vx: 0,
    facing: 1,
    anim: "sit",
    lookX: 0,
    lookY: 0,
    hiding: false,
    petting: false,
    blink: false,
  };
}
