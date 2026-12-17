import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_NEEDS, MAX_OFFLINE_SEC } from "./constants.ts";
import { advanceNeeds, SLEEP_WAKE_THRESHOLD } from "./logic.ts";

describe("virtual pet time", () => {
  it("decays needs at the gentle awake pace", () => {
    const result = advanceNeeds(DEFAULT_NEEDS, false, 3600);

    assert.ok(result.needs.hunger < DEFAULT_NEEDS.hunger);
    assert.ok(result.needs.energy < DEFAULT_NEEDS.energy);
    assert.equal(result.sleeping, false);
  });

  it("keeps Mandy asleep until she reaches the wake threshold", () => {
    const result = advanceNeeds({ ...DEFAULT_NEEDS, energy: 40 }, true, 60);

    assert.equal(result.sleeping, true);
    assert.ok(result.needs.energy > 40);
  });

  it("switches to awake decay after a sleep cycle ends", () => {
    const result = advanceNeeds({ ...DEFAULT_NEEDS, energy: 98 }, true, 3600);

    assert.equal(result.sleeping, false);
    assert.ok(result.needs.energy < SLEEP_WAKE_THRESHOLD);
    assert.ok(result.needs.hunger < DEFAULT_NEEDS.hunger);
  });

  it("caps offline progress and never lets a need leave its range", () => {
    const result = advanceNeeds(DEFAULT_NEEDS, false, MAX_OFFLINE_SEC * 5);

    assert.ok(result.needs.hunger >= 0 && result.needs.hunger <= 100);
    assert.ok(result.needs.mood >= 0 && result.needs.mood <= 100);
    assert.ok(result.needs.energy >= 0 && result.needs.energy <= 100);
    assert.ok(result.needs.hygiene >= 0 && result.needs.hygiene <= 100);
  });
});
