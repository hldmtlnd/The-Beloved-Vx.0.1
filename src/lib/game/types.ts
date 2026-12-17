export type NeedKey = "hunger" | "mood" | "energy" | "hygiene";

export type Needs = Record<NeedKey, number>;

export type FoodId = "salmon" | "kibble" | "treat" | "catmilk";

export type ActionKind = "feed" | "play" | "pet" | "groom" | "sleep" | "wake";

export type CareEvent = {
  at: number;
  kind: ActionKind;
  detail: string;
};

export type Acting = "none" | "eat" | "groom";

export type Overlay = "none" | "feed" | "play" | "settings";

export type PetState = {
  version: 1;
  started: boolean;
  bornAt: number;
  lastTickAt: number;
  needs: Needs;
  bond: number;
  coins: number;
  sleeping: boolean;
  sound: boolean;
  log: CareEvent[];
};

export type Food = {
  id: FoodId;
  name: string;
  desc: string;
  cost: number;
  hunger: number;
  mood: number;
  energy: number;
  hygiene: number;
};

export type FxBit = {
  id: number;
  x: number;
  y: number;
  label: string;
  kind: "heart" | "stat" | "zzz";
};
