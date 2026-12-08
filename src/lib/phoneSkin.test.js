import { describe, it, expect } from "vitest";
import {
  PHONE_MODELS,
  buildPhoneSkinShape,
  buildPhoneSkinPreset,
  findPhoneModel,
  defaultWrapMm,
  defaultCornerGapMm,
  DEFAULT_PHONE_SKIN,
} from "./phoneSkin";
import { getOrientedPreset, isShapedPreset } from "./presets";
import { polygonBounds, getPresetCutPolygon, getBleedShape } from "./bleedGeometry";
import { PER_PHOTO_SIZES, phoneSizeId, resolvePhotoPreset, presetKey, hasMixedSizes } from "./photoSizes";

const note17 = findPhoneModel("redmi-note-17-5g");

describe("phone skin geometry", () => {
  it("full wrap = back panel + a wrap flap on every side", () => {
    const s = buildPhoneSkinShape(note17, { style: "full" });
    const D = defaultWrapMm(8.45);
    expect(s.wrapMm).toBe(D);
    expect(s.widthMm).toBeCloseTo(79.14 + 2 * D, 3);
    expect(s.heightMm).toBeCloseTo(169.7 + 2 * D, 3);
    const b = polygonBounds(s.outer);
    expect(b.minX).toBeCloseTo(0, 2);
    expect(b.minY).toBeCloseTo(0, 2);
    expect(b.maxX).toBeCloseTo(s.widthMm, 2);
    expect(b.maxY).toBeCloseTo(s.heightMm, 2);
  });

  it("default wrap stops 1 mm short of the screen and keeps the buttons as closed slots", () => {
    expect(defaultWrapMm(8.45)).toBeCloseTo(7.45, 5);
    const s = buildPhoneSkinShape(note17, { style: "full" });
    const slots = s.holes.map(polygonBounds).filter((b) => b.maxX < s.back.x);
    expect(slots.map((b) => +(b.minY - s.back.y).toFixed(1)).sort((a, b) => a - b)).toEqual([37.7, 65.2]);
  });

  it("full wrap: side strips carry on round the corners for the length of the corner arc", () => {
    const iphone = findPhoneModel("iphone-13-pro"); // R = 10
    const s = buildPhoneSkinShape(iphone, { style: "full" });
    const ys = s.outer.filter((p) => p.x < s.back.x - 2).map((p) => p.y - s.back.y);
    // side tail + top strip together cover the whole quarter-circle (10 * pi/2)
    const tail = (Math.PI / 2) * 10 - (10 - defaultCornerGapMm(10)) - 0.5;
    expect(Math.min(...ys)).toBeCloseTo(10 - tail, 1);
    expect(Math.max(...ys)).toBeCloseTo(146.7 - 10 + tail, 1);
    const plain = buildPhoneSkinShape(iphone, { style: "full", wrapCorners: false });
    const py = plain.outer.filter((p) => p.x < plain.back.x - 2).map((p) => p.y - plain.back.y);
    expect(Math.min(...py)).toBeCloseTo(10, 0);
  });

  it("cuts the camera window and the side holes", () => {
    const s = buildPhoneSkinShape(note17, { style: "full", wrapMm: 8 });
    // camera + volume + power + speaker + USB-C + top hole + mic and SIM tray
    // (under 1 mm apart, so they share one opening)
    expect(s.holes.length).toBe(7);
    const cam = polygonBounds(s.holes.find((h) => polygonBounds(h).width > 20 && polygonBounds(h).height > 20));
    const c = note17.cameras[0];
    expect(cam.minX).toBeCloseTo(s.back.x + c.x - 0.5, 1);
    expect(cam.width).toBeCloseTo(c.w + 1, 1);
  });

  it("back only = the plain back panel with just the camera window", () => {
    const s = buildPhoneSkinShape(note17, { style: "back" });
    expect(s.widthMm).toBeCloseTo(79.14, 3);
    expect(s.heightMm).toBeCloseTo(169.7, 3);
    expect(s.holes.length).toBe(1);
  });

  it("a cut-out near the flap edge opens into a notch instead of leaving a sliver", () => {
    const model = {
      ...note17,
      cameras: [],
      edges: [{ label: "Fat button", edge: "left", from: 50, len: 20, h: 6 }],
    };
    // wrap 6 mm, button centred at 4.2 mm and 6 mm tall: would leave < 1 mm of vinyl
    const s = buildPhoneSkinShape(model, { style: "full", wrapMm: 6 });
    expect(s.holes.length).toBe(0);
    // the notch is part of the outline: some outline point sits inside the flap
    const inNotch = s.outer.some((p) => p.x > 0.5 && p.x < 6 && p.y > 50 + 6 && p.y < 70 + 6);
    expect(inNotch).toBe(true);
  });

  it("every catalogue model builds one clean piece", () => {
    for (const m of PHONE_MODELS) {
      for (const style of ["full", "sides", "back"]) {
        const s = buildPhoneSkinShape(m, { style });
        expect(s.outer.length, `${m.id} ${style}`).toBeGreaterThan(8);
        const b = polygonBounds(s.outer);
        expect(b.width, `${m.id} ${style}`).toBeCloseTo(s.widthMm, 1);
        expect(b.height, `${m.id} ${style}`).toBeCloseTo(s.heightMm, 1);
        // A camera window inside the back panel stays a closed hole; a
        // full-width plateau (iPhone 17 / 18 Pro Max) opens to the edges
        const insideWindow = m.cameras.some((c) => c.x > 0 && c.y > 0);
        if (insideWindow) expect(s.holes.length, `${m.id} ${style}`).toBeGreaterThanOrEqual(1);
      }
    }
  });
});

describe("iPhone data from Apple's dimensional drawings", () => {
  it("button slots use the buttons' width, not the centre-line distance (half the thickness)", () => {
    for (const m of PHONE_MODELS.filter((x) => x.cutoutSource === "drawing")) {
      for (const e of m.edges.filter((x) => x.edge === "left" || x.edge === "right")) {
        expect(e.h, `${m.id} ${e.label}`).toBeLessThan(m.body.t / 2 - 0.3);
      }
    }
  });

  it("iPhone 13 Pro: plateau window sits 1.15 mm in, extends to 42.39 x 43.62 mm", () => {
    const s = buildPhoneSkinShape(findPhoneModel("iphone-13-pro"), { style: "back", clearanceMm: 0 });
    expect(s.holes.length).toBe(1);
    const b = polygonBounds(s.holes[0]);
    expect(b.minX).toBeCloseTo(1.15, 2);
    expect(b.minY).toBeCloseTo(1.15, 2);
    expect(b.maxX).toBeCloseTo(42.39, 2);
    expect(b.maxY).toBeCloseTo(43.62, 2);
  });

  it("buttons are centre ± half-length; bottom ports are mirrored into the back view", () => {
    const m = findPhoneModel("iphone-15");
    const vol = m.edges.find((e) => e.label === "Volume up");
    expect(vol.edge).toBe("right");
    expect(vol.from).toBeCloseTo(46.27 - 5.6, 2);
    expect(vol.len).toBeCloseTo(11.2, 2);
    const usb = m.edges.find((e) => e.label === "USB-C");
    expect(usb.from).toBeCloseTo(71.63 - 40.31, 2);
    expect(usb.len).toBeCloseTo(9, 2);
    expect(m.edges.find((e) => e.label === "Side button").edge).toBe("left");
  });

  it("iPhone XR: drawing body, camera / mic / flash windows and an off-centre Lightning port", () => {
    const m = findPhoneModel("iphone-xr");
    expect(m.body).toEqual({ w: 75.72, h: 150.91, t: 8.32, r: 12 });

    // Back only, no clearance: three round windows on one line 12.28 mm in
    const back = buildPhoneSkinShape(m, { style: "back", clearanceMm: 0 });
    expect(back.widthMm).toBeCloseTo(75.72, 2);
    expect(back.heightMm).toBeCloseTo(150.91, 2);
    const wins = back.holes.map(polygonBounds).sort((a, b) => a.minY - b.minY);
    expect(wins.length).toBe(3);
    [
      [12.28, 10.93], // camera turret
      [21.18, 1.5], // rear mic
      [26.29, 4], // flash
    ].forEach(([cy, d], i) => {
      // lens() rounds the window's corner to 0.01 mm, so centres can be 5 microns off
      expect((wins[i].minX + wins[i].maxX) / 2).toBeCloseTo(12.28, 1);
      expect((wins[i].minY + wins[i].maxY) / 2).toBeCloseTo(cy, 1);
      expect(wins[i].width).toBeCloseTo(d, 2);
    });

    const e = (label) => m.edges.find((x) => x.label === label);
    // Side button 42.65 ± 8.55 on the screen-right = back-view left
    expect(e("Side button")).toMatchObject({ edge: "left", from: 34.1, len: 17.1, h: 2.78 });
    expect(e("Ring/silent switch")).toMatchObject({ edge: "right", from: 20.58, len: 5.61, h: 2.01 });
    expect(e("Volume up")).toMatchObject({ edge: "right", from: 30.63, len: 10.92 });
    expect(e("Volume down")).toMatchObject({ edge: "right", from: 43.74, len: 10.92 });
    // Bottom: printed from the screen side's left, mirrored into the back view
    expect(e("Lightning")).toMatchObject({ edge: "bottom", from: 33.58, len: 8.55, h: 2.8, offset: 3.75 });
    expect(e("Speaker").from).toBeCloseTo(75.72 - 61.24 - 0.725, 2);
    expect(e("Mic").len).toBeCloseTo(27.21 - 14.48 + 1.45, 2);

    // Full wrap: the Lightning slot sits 3.75 mm (not 4.16) in from the back edge
    const full = buildPhoneSkinShape(m, { style: "full", clearanceMm: 0 });
    const usb = full.holes
      .map(polygonBounds)
      .find((b) => b.minY > full.back.y + 150.91 && b.width > 8 && b.width < 9);
    expect((usb.minY + usb.maxY) / 2 - (full.back.y + 150.91)).toBeCloseTo(3.75, 2);
    expect(usb.height).toBeCloseTo(2.8, 2);
  });

  it("iPhone 17 Pro Max: the full-width plateau takes the top strip, the template starts below it", () => {
    const m = findPhoneModel("iphone-17-pro-max");
    const s = buildPhoneSkinShape(m, { style: "back", clearanceMm: 0.5 });
    // Below the plateau (its rounded bottom corners leave a little panel at the sides)
    expect(s.heightMm).toBeGreaterThan(163.43 - 49.2);
    expect(s.heightMm).toBeLessThan(163.43 - 40);
    expect(s.widthMm).toBeCloseTo(77.98, 1);
  });
});

describe("phone skin preset", () => {
  it("is a shaped preset sized to the template", () => {
    const p = buildPhoneSkinPreset(DEFAULT_PHONE_SKIN);
    expect(isShapedPreset(p)).toBe(true);
    expect(p.wIn * 25.4).toBeCloseTo(79.14 + 2 * defaultWrapMm(8.45), 3);
    expect(p.name).toMatch(/Redmi Note 17 5G/);
  });

  it("uses the user's fine-tuned copy of the model", () => {
    const edited = { ...note17, body: { ...note17.body, w: 80 } };
    const p = buildPhoneSkinPreset({ ...DEFAULT_PHONE_SKIN, style: "back", edits: { [note17.id]: edited } });
    expect(p.wIn * 25.4).toBeCloseTo(80, 3);
  });

  it("turns the outline with the photo orientation", () => {
    const p = buildPhoneSkinPreset({ ...DEFAULT_PHONE_SKIN, style: "back" });
    const land = getOrientedPreset(p, "landscape");
    expect(land.wIn).toBeCloseTo(p.hIn, 6);
    const b = polygonBounds(land.cutShapeMm.outer);
    expect(b.width).toBeCloseTo(169.7, 1);
    expect(b.height).toBeCloseTo(79.14, 1);
    expect(b.minX).toBeCloseTo(0, 2);
    expect(b.minY).toBeCloseTo(0, 2);
    expect(land.cutShapeMm.holes.length).toBe(1);
  });

  it("feeds the bleed / cut-file pipeline with outline + holes", () => {
    const p = buildPhoneSkinPreset({ ...DEFAULT_PHONE_SKIN, wrapMm: 8 });
    const cut = getPresetCutPolygon(p);
    expect(cut.holes.length).toBe(p.cutShapeMm.holes.length);
    const shape = getBleedShape(p, 1.5);
    expect(shape.footprint.widthMm).toBeCloseTo(p.wIn * 25.4 + 3, 1);
    expect(shape.cutHoles.length).toBe(p.cutShapeMm.holes.length);
  });

  it("is not offered as a plain per-photo size (phones are picked by model instead)", () => {
    expect(PER_PHOTO_SIZES.some((p) => p.id === "phoneSkin")).toBe(false);
  });
});

describe("per-photo phone models", () => {
  const batch = getOrientedPreset(buildPhoneSkinPreset(DEFAULT_PHONE_SKIN), "portrait");

  it("a photo set to phone:<model> prints that phone's skin with the panel settings", () => {
    const settings = { ...DEFAULT_PHONE_SKIN, style: "back" };
    const p = resolvePhotoPreset({ sizeId: phoneSizeId("iphone-13-pro") }, batch, "portrait", settings);
    expect(p.isPhoneSkin).toBe(true);
    expect(p.phoneModelId).toBe("iphone-13-pro");
    expect(p.wIn * 25.4).toBeCloseTo(71.52, 2); // back only = body width
    // cached: same object for the same settings
    expect(resolvePhotoPreset({ sizeId: phoneSizeId("iphone-13-pro") }, batch, "portrait", settings)).toBe(p);
  });

  it("the batch's own model returns the batch preset; unknown models fall back", () => {
    expect(resolvePhotoPreset({ sizeId: phoneSizeId("redmi-note-17-5g") }, batch)).toBe(batch);
    expect(resolvePhotoPreset({ sizeId: phoneSizeId("nope") }, batch)).toBe(batch);
  });

  it("two phones with the same template size still count as different sizes", () => {
    const a = resolvePhotoPreset({ sizeId: phoneSizeId("iphone-13") }, batch);
    const b = resolvePhotoPreset({ sizeId: phoneSizeId("iphone-13-pro") }, batch);
    expect(a.wIn).toBeCloseTo(b.wIn, 6);
    expect(presetKey(a)).not.toBe(presetKey(b));
    expect(hasMixedSizes([a, b])).toBe(true);
  });
});
