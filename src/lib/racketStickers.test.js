import { describe, it, expect } from "vitest";
import { PHOTO_PRESETS, getOrientedPreset, isShapedPreset } from "./presets";
import { getPresetCutPolygon, polygonBounds } from "./bleedGeometry";
import { PER_PHOTO_SIZES } from "./photoSizes";

const preset = (id) => PHOTO_PRESETS.find((p) => p.id === id);

// Cut line size in mm, from the same polygon the cut files use
function cutSizeMm(p) {
  const b = polygonBounds(getPresetCutPolygon(p).outer);
  return { w: b.width, h: b.height };
}

describe("racket / paddle freebie stickers", () => {
  it.each([
    ["racket-buttcap", 20, 20],
    ["paddle-throat", 40, 20],
    ["racket-strip", 60, 8],
  ])("%s cuts at %i × %i mm", (id, w, h) => {
    const p = preset(id);
    expect(isShapedPreset(p)).toBe(true);
    const size = cutSizeMm(p);
    expect(size.w).toBeCloseTo(w, 1);
    expect(size.h).toBeCloseTo(h, 1);
  });

  it("throat badge fits USA Pickleball's 1 in zone above the grip", () => {
    expect(preset("paddle-throat").hIn).toBeLessThan(1.0);
  });

  it("strip fits the 0.5 in band inside a pickleball edge guard", () => {
    expect(preset("racket-strip").hIn).toBeLessThan(0.5);
  });

  it("butt cap dot fits a badminton handle end (~26 mm across)", () => {
    expect(preset("racket-buttcap").wIn * 25.4).toBeLessThanOrEqual(22);
  });

  it("strip turns upright in portrait and keeps its round ends", () => {
    const p = getOrientedPreset(preset("racket-strip"), "portrait");
    const size = cutSizeMm(p);
    expect(size.w).toBeCloseTo(8, 1);
    expect(size.h).toBeCloseTo(60, 1);
  });

  it("can be picked per photo to mix them on one freebie sheet", () => {
    const ids = PER_PHOTO_SIZES.map((p) => p.id);
    expect(ids).toEqual(expect.arrayContaining(["racket-buttcap", "paddle-throat", "racket-strip"]));
  });
});
