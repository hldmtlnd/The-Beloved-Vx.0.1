import type { Food, Needs, PetState } from "./types";

export const SAVE_KEY = "mandy.pet.v1";
export const SAVE_VERSION = 1 as const;

export const DEFAULT_NEEDS: Needs = {
  hunger: 58,
  mood: 72,
  energy: 78,
  hygiene: 86,
};

export const DEFAULT_STATE: PetState = {
  version: 1,
  started: false,
  bornAt: 0,
  lastTickAt: 0,
  needs: { ...DEFAULT_NEEDS },
  bond: 120,
  coins: 18,
  sleeping: false,
  sound: true,
  log: [],
};

/** A gentle care rhythm that leaves room for real life between visits. */
export const AWAKE_RATES: Needs = {
  hunger: 100 / (18 * 3600),
  mood: 100 / (24 * 3600),
  energy: 100 / (22 * 3600),
  hygiene: 100 / (30 * 3600),
};

export const SLEEP_RATES = {
  hunger: 100 / (30 * 3600),
  mood: 100 / (40 * 3600),
  energy: -(100 / (4 * 3600)),
  hygiene: 100 / (36 * 3600),
};

export const MAX_OFFLINE_SEC = 8 * 3600;
export const MAX_BOND = 1000;
export const MAX_LOG = 12;

export const FOODS: readonly Food[] = [
  {
    id: "salmon",
    name: "Salmón",
    desc: "Lo único que reconoce como cena.",
    cost: 8,
    hunger: 42,
    mood: 14,
    energy: 6,
    hygiene: -4,
  },
  {
    id: "kibble",
    name: "Croquetas",
    desc: "Aceptable. Con reservas.",
    cost: 4,
    hunger: 28,
    mood: 4,
    energy: 2,
    hygiene: 0,
  },
  {
    id: "treat",
    name: "Premio",
    desc: "No es comida. Es política.",
    cost: 6,
    hunger: 10,
    mood: 24,
    energy: 4,
    hygiene: 0,
  },
  {
    id: "catmilk",
    name: "Leche para gatos",
    desc: "Un premio especial, en porción pequeña.",
    cost: 3,
    hunger: 12,
    mood: 10,
    energy: 8,
    hygiene: 0,
  },
];

export const BOND_TITLES = [
  { min: 0, title: "Distante" },
  { min: 90, title: "Curiosa" },
  { min: 220, title: "Cariñosa" },
  { min: 420, title: "Compañera" },
  { min: 700, title: "Familia" },
] as const;

export function bondTitle(bond: number) {
  let title: string = BOND_TITLES[0].title;
  for (const row of BOND_TITLES) {
    if (bond >= row.min) title = row.title;
  }
  return title;
}

export function daysTogether(bornAt: number, now: number) {
  if (!bornAt) return 1;
  return Math.floor((now - bornAt) / 86_400_000) + 1;
}
