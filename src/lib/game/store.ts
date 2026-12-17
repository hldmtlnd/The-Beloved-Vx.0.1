import { create } from "zustand";
import { clamp } from "@/lib/utils";
import {
  AWAKE_RATES,
  DEFAULT_STATE,
  FOODS,
  MAX_BOND,
  MAX_LOG,
  MAX_OFFLINE_SEC,
  SLEEP_RATES,
} from "./constants";
import {
  isHiding,
  phraseForFeed,
  phraseForGroom,
  phraseForPet,
  phraseForPlay,
  phraseWelcomeBack,
  pickIdlePhrase,
} from "./phrases";
import { clearSave, loadSave, writeSave } from "./save";
import { petAudio } from "./audio";
import type { Acting, CareEvent, FoodId, Needs, Overlay, PetState } from "./types";

type PetStore = PetState & {
  overlay: Overlay;
  phrase: string;
  phraseAt: number;
  clock: number;
  hydrated: boolean;
  busyUntil: number;
  petting: boolean;
  acting: Acting;
  actingUntil: number;
  hydrate: () => void;
  start: () => void;
  tick: (dt: number) => void;
  setOverlay: (overlay: Overlay) => void;
  feed: (id: FoodId) => boolean;
  beginPlay: () => boolean;
  endPlay: (hits: number, rounds: number) => void;
  pulsePet: () => void;
  setPetting: (on: boolean) => void;
  groom: () => boolean;
  toggleSleep: () => void;
  setSound: (on: boolean) => void;
  reset: () => void;
  flushSave: () => void;
  say: (text: string) => void;
};

let saveTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleSave(state: PetState) {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    writeSave(state);
  }, 3500);
}

function applyDecay(needs: Needs, sleeping: boolean, dt: number): Needs {
  const rates = sleeping ? SLEEP_RATES : AWAKE_RATES;
  return {
    hunger: clamp(needs.hunger - rates.hunger * dt),
    mood: clamp(needs.mood - rates.mood * dt),
    energy: clamp(needs.energy - rates.energy * dt),
    hygiene: clamp(needs.hygiene - rates.hygiene * dt),
  };
}

function pushLog(log: CareEvent[], event: CareEvent): CareEvent[] {
  return [...log, event].slice(-MAX_LOG);
}

function persistable(s: PetStore): PetState {
  return {
    version: 1,
    started: s.started,
    bornAt: s.bornAt,
    lastTickAt: s.lastTickAt,
    needs: s.needs,
    bond: s.bond,
    coins: s.coins,
    sleeping: s.sleeping,
    sound: s.sound,
    log: s.log,
  };
}

export const usePetStore = create<PetStore>((set, get) => ({
  ...structuredClone(DEFAULT_STATE),
  overlay: "none",
  phrase: "",
  phraseAt: 0,
  clock: 0,
  hydrated: false,
  busyUntil: 0,
  petting: false,
  acting: "none",
  actingUntil: 0,

  hydrate: () => {
    const loaded = loadSave();
    const now = Date.now();
    let needs = loaded.needs;
    let sleeping = loaded.sleeping;
    if (loaded.started && loaded.lastTickAt) {
      const elapsed = Math.min(MAX_OFFLINE_SEC, Math.max(0, (now - loaded.lastTickAt) / 1000));
      needs = applyDecay(loaded.needs, sleeping, elapsed);
      if (sleeping && needs.energy >= 96) sleeping = false;
    }
    const merged: PetState = {
      ...loaded,
      needs,
      sleeping,
      lastTickAt: now,
    };
    const awayHours = loaded.lastTickAt ? (now - loaded.lastTickAt) / 3600_000 : 0;
    const phrase =
      loaded.started && awayHours > 1 ? phraseWelcomeBack() : pickIdlePhrase(merged);
    petAudio.setEnabled(merged.sound);
    set({
      ...merged,
      hydrated: true,
      clock: now,
      phrase,
      phraseAt: now,
      overlay: "none",
    });
    if (merged.started) writeSave(merged);
  },

  start: () => {
    const now = Date.now();
    const next: PetState = {
      ...structuredClone(DEFAULT_STATE),
      started: true,
      bornAt: now,
      lastTickAt: now,
    };
    petAudio.unlock();
    petAudio.tap();
    set({
      ...next,
      hydrated: true,
      clock: now,
      phrase: "Te estaba esperando.",
      phraseAt: now,
      overlay: "none",
    });
    writeSave(next);
  },

  tick: (dt) => {
    const s = get();
    if (!s.started || !s.hydrated) return;
    const now = Date.now();
    const needs = applyDecay(s.needs, s.sleeping, dt);
    let sleeping = s.sleeping;
    if (sleeping && needs.energy >= 99) sleeping = false;
    let phrase = s.phrase;
    let phraseAt = s.phraseAt;
    if (now - phraseAt > 14_000 && s.overlay === "none" && !s.petting) {
      phrase = pickIdlePhrase({ ...s, needs, sleeping });
      phraseAt = now;
    }
    const acting = s.actingUntil && now > s.actingUntil ? "none" : s.acting;
    const actingUntil = acting === "none" ? 0 : s.actingUntil;
    set({ needs, sleeping, lastTickAt: now, clock: now, phrase, phraseAt, acting, actingUntil });
    scheduleSave(persistable({ ...get() }));
  },

  setOverlay: (overlay) => set({ overlay }),

  feed: (id) => {
    const s = get();
    if (Date.now() < s.busyUntil) return false;
    const food = FOODS.find((f) => f.id === id);
    if (!food) return false;
    if (s.coins < food.cost) return false;
    petAudio.unlock();
    petAudio.eat();
    const now = Date.now();
    const needs: Needs = {
      hunger: clamp(s.needs.hunger + food.hunger),
      mood: clamp(s.needs.mood + food.mood),
      energy: clamp(s.needs.energy + food.energy),
      hygiene: clamp(s.needs.hygiene + food.hygiene),
    };
    set({
      needs,
      coins: s.coins - food.cost,
      bond: clamp(s.bond + 10, 0, MAX_BOND),
      sleeping: false,
      overlay: "none",
      phrase: phraseForFeed(id),
      phraseAt: now,
      lastTickAt: now,
      busyUntil: now + 700,
      acting: "eat",
      actingUntil: now + 5200,
      log: pushLog(s.log, { at: now, kind: "feed", detail: food.name }),
    });
    writeSave(persistable(get()));
    return true;
  },

  beginPlay: () => {
    const s = get();
    if (s.needs.energy < 16) {
      set({ phrase: "Más tarde. Ahora, el sofá.", phraseAt: Date.now() });
      return false;
    }
    petAudio.unlock();
    petAudio.tap();
    set({ overlay: "play", sleeping: false });
    return true;
  },

  endPlay: (hits, rounds) => {
    const s = get();
    const now = Date.now();
    const coins = 2 + hits * 2;
    const mood = hits * 5;
    const energy = -(8 + hits * 2);
    const bond = 8 + hits * 3;
    set({
      overlay: "none",
      coins: s.coins + coins,
      bond: clamp(s.bond + bond, 0, MAX_BOND),
      needs: {
        hunger: clamp(s.needs.hunger - hits * 1.2),
        mood: clamp(s.needs.mood + mood),
        energy: clamp(s.needs.energy + energy),
        hygiene: clamp(s.needs.hygiene - 3),
      },
      phrase: hits === 0 ? "El puntero ganó. Inaceptable." : phraseForPlay(),
      phraseAt: now,
      lastTickAt: now,
      log: pushLog(s.log, {
        at: now,
        kind: "play",
        detail: `${hits}/${rounds} capturas`,
      }),
    });
    if (hits > 0) petAudio.success();
    writeSave(persistable(get()));
  },

  pulsePet: () => {
    const s = get();
    const now = Date.now();
    petAudio.purr(0.9);
    set({
      needs: {
        ...s.needs,
        mood: clamp(s.needs.mood + 4.2),
        energy: clamp(s.needs.energy - 0.6),
      },
      bond: clamp(s.bond + 5, 0, MAX_BOND),
      phrase: phraseForPet(),
      phraseAt: now,
      lastTickAt: now,
      sleeping: false,
    });
  },

  setPetting: (on) => set({ petting: on }),

  groom: () => {
    const s = get();
    const now = Date.now();
    if (now < s.busyUntil) return false;
    petAudio.unlock();
    petAudio.purr(1.1);
    const bonus = s.needs.hygiene < 35 ? 12 : 0;
    set({
      needs: {
        hunger: s.needs.hunger,
        mood: clamp(s.needs.mood + 10 + bonus),
        energy: clamp(s.needs.energy - 3),
        hygiene: clamp(s.needs.hygiene + 46),
      },
      bond: clamp(s.bond + 12, 0, MAX_BOND),
      sleeping: false,
      phrase: phraseForGroom(),
      phraseAt: now,
      lastTickAt: now,
      busyUntil: now + 900,
      acting: "groom",
      actingUntil: now + 1800,
      log: pushLog(s.log, { at: now, kind: "groom", detail: "Cepillado" }),
    });
    writeSave(persistable(get()));
    return true;
  },

  toggleSleep: () => {
    const s = get();
    const now = Date.now();
    petAudio.unlock();
    petAudio.tap();
    const sleeping = !s.sleeping;
    set({
      sleeping,
      overlay: "none",
      phrase: sleeping
        ? "No existe el mundo. Solo esta manta."
        : "Ya. Estoy. No exageres.",
      phraseAt: now,
      lastTickAt: now,
      log: pushLog(s.log, {
        at: now,
        kind: sleeping ? "sleep" : "wake",
        detail: sleeping ? "A dormir" : "Despertó",
      }),
    });
    writeSave(persistable(get()));
  },

  setSound: (on) => {
    petAudio.setEnabled(on);
    set({ sound: on });
    writeSave(persistable(get()));
  },

  reset: () => {
    clearSave();
    const now = Date.now();
    set({
      ...structuredClone(DEFAULT_STATE),
      hydrated: true,
      overlay: "none",
      phrase: "",
      phraseAt: 0,
      clock: now,
      busyUntil: 0,
      petting: false,
      acting: "none",
      actingUntil: 0,
    });
  },

  flushSave: () => {
    const s = get();
    if (s.started) writeSave(persistable(s));
  },

  say: (text) => set({ phrase: text, phraseAt: Date.now() }),
}));

export { isHiding };
