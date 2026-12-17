import { create } from "zustand";
import { clamp } from "@/lib/utils";
import { DEFAULT_STATE, FOODS, MAX_BOND, MAX_LOG, MAX_OFFLINE_SEC } from "./constants";
import { advanceNeeds } from "./logic";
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
  tick: () => void;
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
let pendingSave: PetState | null = null;
let lastPetRewardAt = 0;

function cancelScheduledSave() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
  pendingSave = null;
}

function writeImmediately(state: PetState) {
  cancelScheduledSave();
  writeSave(state);
}

function scheduleSave(state: PetState) {
  pendingSave = state;
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    const latest = pendingSave;
    pendingSave = null;
    if (latest) writeSave(latest);
  }, 3500);
}

function advanceFromLastTick(
  state: Pick<PetState, "lastTickAt" | "needs" | "sleeping">,
  now: number,
) {
  const elapsed = Math.min(MAX_OFFLINE_SEC, Math.max(0, (now - state.lastTickAt) / 1000));
  return { ...advanceNeeds(state.needs, state.sleeping, elapsed), lastTickAt: now };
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
      const advanced = advanceNeeds(loaded.needs, sleeping, elapsed);
      needs = advanced.needs;
      sleeping = advanced.sleeping;
    }
    const merged: PetState = {
      ...loaded,
      needs,
      sleeping,
      lastTickAt: now,
    };
    const awayHours = loaded.lastTickAt ? (now - loaded.lastTickAt) / 3600_000 : 0;
    const phrase = loaded.started && awayHours > 1 ? phraseWelcomeBack() : pickIdlePhrase(merged);
    petAudio.setEnabled(merged.sound);
    set({
      ...merged,
      hydrated: true,
      clock: now,
      phrase,
      phraseAt: now,
      overlay: "none",
    });
    if (merged.started) writeImmediately(merged);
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
    writeImmediately(next);
  },

  tick: () => {
    const s = get();
    if (!s.started || !s.hydrated) return;
    const now = Date.now();
    const { needs, sleeping } = advanceFromLastTick(s, now);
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
    const current = advanceFromLastTick(s, now);
    const needs: Needs = {
      hunger: clamp(current.needs.hunger + food.hunger),
      mood: clamp(current.needs.mood + food.mood),
      energy: clamp(current.needs.energy + food.energy),
      hygiene: clamp(current.needs.hygiene + food.hygiene),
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
    writeImmediately(persistable(get()));
    return true;
  },

  beginPlay: () => {
    const s = get();
    const now = Date.now();
    const current = advanceFromLastTick(s, now);
    if (current.needs.energy < 16) {
      set({ ...current, phrase: "Más tarde. Ahora, el sofá.", phraseAt: now });
      return false;
    }
    petAudio.unlock();
    petAudio.tap();
    set({ ...current, overlay: "play", sleeping: false });
    return true;
  },

  endPlay: (hits, rounds) => {
    const s = get();
    const now = Date.now();
    const current = advanceFromLastTick(s, now);
    const coins = 2 + hits * 2;
    const mood = hits * 5;
    const energy = -(8 + hits * 2);
    const bond = 8 + hits * 3;
    set({
      overlay: "none",
      coins: s.coins + coins,
      bond: clamp(s.bond + bond, 0, MAX_BOND),
      needs: {
        hunger: clamp(current.needs.hunger - hits * 1.2),
        mood: clamp(current.needs.mood + mood),
        energy: clamp(current.needs.energy + energy),
        hygiene: clamp(current.needs.hygiene - 3),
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
    writeImmediately(persistable(get()));
  },

  pulsePet: () => {
    const s = get();
    const now = Date.now();
    if (now - lastPetRewardAt < 7000) return;
    lastPetRewardAt = now;
    const current = advanceFromLastTick(s, now);
    petAudio.purr(0.9);
    set({
      needs: {
        ...current.needs,
        mood: clamp(current.needs.mood + 2),
        energy: clamp(current.needs.energy - 0.2),
      },
      bond: clamp(s.bond + 1, 0, MAX_BOND),
      phrase: phraseForPet(),
      phraseAt: now,
      lastTickAt: now,
      sleeping: false,
    });
    scheduleSave(persistable({ ...get() }));
  },

  setPetting: (on) => set({ petting: on }),

  groom: () => {
    const s = get();
    const now = Date.now();
    if (now < s.busyUntil) return false;
    const current = advanceFromLastTick(s, now);
    petAudio.unlock();
    petAudio.purr(1.1);
    const bonus = current.needs.hygiene < 35 ? 12 : 0;
    set({
      needs: {
        hunger: current.needs.hunger,
        mood: clamp(current.needs.mood + 10 + bonus),
        energy: clamp(current.needs.energy - 3),
        hygiene: clamp(current.needs.hygiene + 46),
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
    writeImmediately(persistable(get()));
    return true;
  },

  toggleSleep: () => {
    const s = get();
    const now = Date.now();
    const current = advanceFromLastTick(s, now);
    petAudio.unlock();
    petAudio.tap();
    const sleeping = !current.sleeping;
    set({
      needs: current.needs,
      sleeping,
      lastTickAt: now,
      overlay: "none",
      phrase: sleeping ? "No existe el mundo. Solo esta manta." : "Ya. Estoy. No exageres.",
      phraseAt: now,
      log: pushLog(s.log, {
        at: now,
        kind: sleeping ? "sleep" : "wake",
        detail: sleeping ? "A dormir" : "Despertó",
      }),
    });
    writeImmediately(persistable(get()));
  },

  setSound: (on) => {
    petAudio.setEnabled(on);
    set({ sound: on });
    writeImmediately(persistable(get()));
  },

  reset: () => {
    cancelScheduledSave();
    clearSave();
    lastPetRewardAt = 0;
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
    if (s.started) writeImmediately(persistable(s));
  },

  say: (text) => set({ phrase: text, phraseAt: Date.now() }),
}));

export { isHiding };
