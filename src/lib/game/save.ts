import { DEFAULT_STATE, SAVE_KEY, SAVE_VERSION } from "./constants";
import type { PetState } from "./types";

function isNeeds(value: unknown): value is PetState["needs"] {
  if (!value || typeof value !== "object") return false;
  const n = value as Record<string, unknown>;
  return (
    typeof n.hunger === "number" &&
    typeof n.mood === "number" &&
    typeof n.energy === "number" &&
    typeof n.hygiene === "number"
  );
}

function migrate(raw: unknown): PetState {
  const base = structuredClone(DEFAULT_STATE);
  if (!raw || typeof raw !== "object") return base;
  const s = raw as Partial<PetState> & { version?: number };
  const next: PetState = {
    ...base,
    ...s,
    version: SAVE_VERSION,
    needs: isNeeds(s.needs) ? { ...base.needs, ...s.needs } : base.needs,
    log: Array.isArray(s.log) ? s.log.slice(-12) : [],
  };
  return next;
}

export function loadSave(): PetState {
  if (typeof window === "undefined") return structuredClone(DEFAULT_STATE);
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return migrate(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function writeSave(state: PetState) {
  if (typeof window === "undefined") return;
  try {
    const payload: PetState = {
      version: SAVE_VERSION,
      started: state.started,
      bornAt: state.bornAt,
      lastTickAt: state.lastTickAt,
      needs: state.needs,
      bond: state.bond,
      coins: state.coins,
      sleeping: state.sleeping,
      sound: state.sound,
      log: state.log.slice(-12),
    };
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch {
    // private mode / quota — keep playing in memory
  }
}

export function clearSave() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    /* ignore */
  }
}
