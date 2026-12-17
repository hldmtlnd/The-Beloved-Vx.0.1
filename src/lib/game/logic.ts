import { AWAKE_RATES, MAX_OFFLINE_SEC, SLEEP_RATES } from "./constants.ts";
import type { Needs } from "./types.ts";

export const SLEEP_WAKE_THRESHOLD = 99;

function clampNeed(value: number) {
  return Math.max(0, Math.min(100, value));
}

function applyRates(needs: Needs, rates: Needs | typeof SLEEP_RATES, seconds: number): Needs {
  return {
    hunger: clampNeed(needs.hunger - rates.hunger * seconds),
    mood: clampNeed(needs.mood - rates.mood * seconds),
    energy: clampNeed(needs.energy - rates.energy * seconds),
    hygiene: clampNeed(needs.hygiene - rates.hygiene * seconds),
  };
}

export function advanceNeeds(
  needs: Needs,
  sleeping: boolean,
  elapsedSeconds: number,
): { needs: Needs; sleeping: boolean } {
  const elapsed = Math.min(
    MAX_OFFLINE_SEC,
    Math.max(0, Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0),
  );

  if (!sleeping || elapsed === 0) {
    return { needs: applyRates(needs, AWAKE_RATES, elapsed), sleeping };
  }

  const secondsUntilWake = Math.max(0, (SLEEP_WAKE_THRESHOLD - needs.energy) / -SLEEP_RATES.energy);

  if (secondsUntilWake > elapsed) {
    return { needs: applyRates(needs, SLEEP_RATES, elapsed), sleeping: true };
  }

  const rested = applyRates(needs, SLEEP_RATES, secondsUntilWake);
  rested.energy = SLEEP_WAKE_THRESHOLD;
  return {
    needs: applyRates(rested, AWAKE_RATES, elapsed - secondsUntilWake),
    sleeping: false,
  };
}
