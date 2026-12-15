/**
 * Print presets config with physical dimensions (inches) and 300 DPI calculations.
 */

export const DEFAULT_DPI = 300;

// ---------------------------------------------------------------------------
// Black Teo (XBLACK) vape name tag decals
// ---------------------------------------------------------------------------
// Shared outer size. Authored wide (4.808 x 3.092) with the cutout on the
// bottom = "native" orientation.
const NAME_TAG_BASE = {
  wIn: 4.808,
  hIn: 3.092,
  wCm: 12.21,
  hCm: 7.85,
  isPolaroid: false,
  aspectRatio: 4.808 / 3.092,
};

// V2-V4: notch that opens onto the bottom edge.
// Hand-measured: notch depth = height 3.092 - notch top to top edge 2.309.
const NAME_TAG_NOTCH = {
  edge: "bottom",
  depthIn: 0.783,
  widthIn: 1.265,
  radiusIn: 0.133,
  centered: true,
};

// ---------------------------------------------------------------------------
// Black Teo V5 & V6 exact template dimensions & cutouts (from vector PDF template)
// ---------------------------------------------------------------------------
const V5_V6_BASE = {
  wIn: 4.980,
  hIn: 3.332,
  wCm: 12.65,
  hCm: 8.46,
  isPolaroid: false,
  aspectRatio: 4.980 / 3.332,
  isNameTag: true,
  hasDieCutContour: true,
};

const V5_V6_HOLE = {
  xIn: 1.820,
  yIn: 2.362,
  widthIn: 1.340,
  heightIn: 0.855,
  radiusIn: 0.104,
};

/**
 * 3-up layout for V5/V6 on ONE A4 LANDSCAPE sheet (11.693 x 8.267 in):
 * one sticker centered on top, two side by side below.
 * xIn: null means "center horizontally on the sheet".
 * Each entry is the sticker's top-left corner in inches.
 */
export const V5_V6_SHEET_LAYOUT = [
  { xIn: 0.817, yIn: 0.652 }, // top-left
  { xIn: 5.897, yIn: 0.652 }, // top-right
  { xIn: 0.817, yIn: 4.284 }, // bottom-left
  { xIn: 5.897, yIn: 4.284 }, // bottom-right
];

export const PHOTO_PRESETS = [
  {
    id: "polaroidClassic",
    name: "Polaroid Classic",
    description: "3.5 × 4.2 in frame (square 3.1 × 3.1 in image area)",
    wIn: 3.5,
    hIn: 4.2,
    wCm: 8.9,
    hCm: 10.7,
    isPolaroid: true,
    polaroidStyle: "classic", // thicker bottom border
    aspectRatio: 3.5 / 4.2,
    imageArea: {
      leftRatio: 0.057,
      topRatio: 0.048,
      rightRatio: 0.057,
      bottomRatio: 0.214,
    }
  },
  {
    id: "polaroidMini",
    name: "Polaroid Mini (2×3)",
    description: "2 × 3 in (5.1 × 7.6 cm) mini print (10 per A4 sheet in 2×5 grid)",
    wIn: 2.0,
    hIn: 3.0,
    wCm: 5.1,
    hCm: 7.6,
    isPolaroid: true,
    polaroidStyle: "mini",
    aspectRatio: 2.0 / 3.0,
    imageArea: {
      leftRatio: 0.06,
      topRatio: 0.06,
      rightRatio: 0.06,
      bottomRatio: 0.18,
    }
  },
  {
    id: "instaxMini",
    name: "Instax Mini (54×86mm)",
    description: "54 × 86 mm (2.1 × 3.4 in) standard film spec (10 per A4 sheet in 2×5 grid)",
    wIn: 2.1,
    hIn: 3.35,
    wCm: 5.4,
    hCm: 8.6,
    isPolaroid: true,
    polaroidStyle: "mini",
    aspectRatio: 2.1 / 3.35,
    imageArea: {
      leftRatio: 0.074,
      topRatio: 0.058,
      rightRatio: 0.074,
      bottomRatio: 0.22,
    }
  },
  {
    id: "idSquare",
    name: "Passport / ID (2×2)",
    description: "2 × 2 in (5.1 × 5.1 cm) standard square ID",
    wIn: 2.0,
    hIn: 2.0,
    wCm: 5.1,
    hCm: 5.1,
    isPolaroid: false,
    aspectRatio: 1.0,
  },
  {
    id: "passportFormal",
    name: "Passport (Formal)",
    description: "1.4 × 1.8 in (3.5 × 4.5 cm) official spec",
    wIn: 1.378,
    hIn: 1.772,
    wCm: 3.5,
    hCm: 4.5,
    isPolaroid: false,
    aspectRatio: 3.5 / 4.5,
  },
  {
    id: "wallet2R",
    name: "Wallet (2R)",
    description: "2.5 × 3.5 in (6.4 × 8.9 cm)",
    wIn: 2.5,
    hIn: 3.5,
    wCm: 6.4,
    hCm: 8.9,
    isPolaroid: false,
    aspectRatio: 2.5 / 3.5,
  },
  {
    id: "r3",
    name: "3R",
    description: "3.5 × 5 in (8.9 × 12.7 cm)",
    wIn: 3.5,
    hIn: 5.0,
    wCm: 8.9,
    hCm: 12.7,
    isPolaroid: false,
    aspectRatio: 3.5 / 5.0,
  },
  {
    id: "r4",
    name: "4R",
    description: "4 × 6 in (10.2 × 15.2 cm) standard photo",
    wIn: 4.0,
    hIn: 6.0,
    wCm: 10.2,
    hCm: 15.2,
    isPolaroid: false,
    aspectRatio: 4.0 / 6.0,
  },
  {
    id: "r5",
    name: "5R",
    description: "5 × 7 in (12.7 × 17.8 cm)",
    wIn: 5.0,
    hIn: 7.0,
    wCm: 12.7,
    hCm: 17.8,
    isPolaroid: false,
    aspectRatio: 5.0 / 7.0,
  },
  {
    id: "r6",
    name: "6R",
    description: "6 × 8 in (15.2 × 20.3 cm)",
    wIn: 6.0,
    hIn: 8.0,
    wCm: 15.2,
    hCm: 20.3,
    isPolaroid: false,
    aspectRatio: 6.0 / 8.0,
  },
  {
    // Keep this id: existing code may compare against "nametag-notch".
    ...NAME_TAG_BASE,
    id: "nametag-notch",
    name: "BLCK V2-V4 Name Tag",
    description: "4.808 × 3.092 in wrap-around decal with bottom notch (V2, V3, V4)",
    notch: NAME_TAG_NOTCH,
  },
  {
    ...V5_V6_BASE,
    id: "nametag-hole-v5",
    name: "BLCK V5 Name Tag",
    description: "4.980 × 3.332 in die-cut wrap decal with window hole (3 per A4 landscape)",
    hole: V5_V6_HOLE,
    hasDieCutContour: true,
  },
    {
    // ATM / debit card (ISO/IEC 7810 ID-1): 85.60 x 53.98 mm, corner radius 3.18 mm
    id: "atm-card",
    name: "ATM Card Sticker",
    description: "85.6 × 54 mm card skin with rounded corners and chip window",
    wIn: mmToIn(85.6),
    hIn: mmToIn(53.98),
    wCm: 8.56,
    hCm: 5.4,
    isPolaroid: false,
    aspectRatio: 85.6 / 53.98,
    shape: "rounded",
    cornerRadiusIn: mmToIn(3.18),
    // Chip window. Placeholder values: measure your Maribank card and edit these.
    // Positions are from the card's top-left corner. Includes ~0.5 mm margin.
   hole: {
      xIn: 0.38,        // PLACEHOLDER: card's left edge to the hole's left edge
      yIn: 0.72,        // PLACEHOLDER: card's top edge to the hole's top edge
      widthIn: 0.431,
      heightIn: 0.327,
      radiusIn: 0.04,   // curvy corners: raise for rounder, lower for squarer
    },
  },
  {
    // ATM / debit card (ISO/IEC 7810 ID-1): 85.60 x 53.98 mm, corner radius 3.18 mm
    id: "beep-card",
    name: "ATM Card Sticker",
    description: "85.6 × 54 mm card skin with rounded corners and chip window",
    wIn: mmToIn(85.6),
    hIn: mmToIn(53.98),
    wCm: 8.56,
    hCm: 5.4,
    isPolaroid: false,
    aspectRatio: 85.6 / 53.98,
    shape: "rounded",
    cornerRadiusIn: mmToIn(3.18),
    // Chip window. Placeholder values: measure your Maribank card and edit these.
    // Positions are from the card's top-left corner. Includes ~0.5 mm margin.
  
  },
  {
    ...V5_V6_BASE,
    id: "nametag-hole-v6",
    name: "BLCK V6 Name Tag",
    description: "4.980 × 3.332 in die-cut wrap decal with window hole (3 per A4 landscape)",
    hole: V5_V6_HOLE,
    hasDieCutContour: true,
  },
  // -------------------------------------------------------------------------
  // Badminton racket / pickleball paddle freebie stickers
  // -------------------------------------------------------------------------
  // Sized for the spots that stay out of play and within the rules:
  //  - USA Pickleball 2.E.5.b: decals no more than 1.0 in above the top of the
  //    grip, or 0.5 in inside the edge guard
  //  - BWF Law 4.3: no attached objects or protrusions (a thin flat decal is fine)
  // Badminton handle end with grip is ~26-28 mm across (G4-G5), shaft 6.5-7 mm.
  {
    id: "racket-buttcap",
    name: "Racket Butt Cap (Ø20 mm)",
    description: "20 mm dot for the handle end: badminton butt cap or pickleball end cap",
    wIn: mmToIn(20),
    hIn: mmToIn(20),
    wCm: 2.0,
    hCm: 2.0,
    isPolaroid: false,
    aspectRatio: 1,
    shape: "circle",
  },
  {
    // 20 mm tall: sits inside the 1 in (25.4 mm) zone above the grip with room to spare
    id: "paddle-throat",
    name: "Paddle Throat (40×20 mm)",
    description: "40 × 20 mm badge for the pickleball throat, right above the grip (rule: within 1 in of the grip)",
    wIn: mmToIn(40),
    hIn: mmToIn(20),
    wCm: 4.0,
    hCm: 2.0,
    isPolaroid: false,
    aspectRatio: 40 / 20,
    shape: "rounded",
    cornerRadiusIn: mmToIn(4),
  },
  {
    // 8 mm wide: curls about 135° round a 7 mm shaft without lifting, and fits
    // the 0.5 in (12.7 mm) band inside a pickleball edge guard
    id: "racket-strip",
    name: "Shaft / Edge Strip (8×60 mm)",
    description: "8 × 60 mm pill: along a badminton shaft, or inside a pickleball paddle's edge guard",
    wIn: mmToIn(60),
    hIn: mmToIn(8),
    wCm: 6.0,
    hCm: 0.8,
    isPolaroid: false,
    aspectRatio: 60 / 8,
    shape: "rounded",
    cornerRadiusIn: mmToIn(4),
  },
  {
    // Placeholder: App builds the real preset (outline, camera + button
    // cut-outs) from the chosen phone model, see lib/phoneSkin.js
    id: "phoneSkin",
    name: "Phone Skin",
    description: "Die-cut back skin for a phone model: back + side wrap with camera, button and port cut-outs",
    wIn: 3.8,
    hIn: 7.2,
    wCm: 9.65,
    hCm: 18.29,
    isPolaroid: false,
    aspectRatio: 3.8 / 7.2,
    isPhoneSkin: true,
  },
 {
  id: "custom",
  name: "Custom Size...",
  description: "User-defined width & height, with optional rounded or circle shape",
  wIn: 3.0,
  hIn: 4.0,
  wCm: 7.62,
  hCm: 10.16,
  isPolaroid: false,
  aspectRatio: 0.75,
  isCustom: true,
  shape: "rect",        // "rect" | "rounded" | "circle"
  cornerRadiusIn: 0.5,  // only used when shape is "rounded"
}
];

export const SHEET_PRESETS = [
  {
    id: "a4",
    name: "A4 Paper",
    description: "8.27 × 11.69 in (21 × 29.7 cm)",
    wIn: 8.267,
    hIn: 11.693,
    wCm: 21.0,
    hCm: 29.7,
  },
 // SHEET_PRESETS entry
{
  id: "a4-landscape",
  name: "A4 Landscape (4 stickers)",
  description: "11.69 × 8.27 in (29.7 × 21 cm), used for the V5/V6 2×2 layout",
  wIn: 11.693,
  hIn: 8.267,
  wCm: 29.7,
  hCm: 21.0,
},
  {
    id: "letter",
    name: "Short Bond (Letter)",
    description: "8.5 × 11.0 in (21.6 × 27.9 cm)",
    wIn: 8.5,
    hIn: 11.0,
    wCm: 21.59,
    hCm: 27.94,
  },
  {
    id: "long",
    name: "Long Bond",
    description: "8.5 × 13.0 in (21.6 × 33.0 cm), folio / long bond paper",
    wIn: 8.5,
    hIn: 13.0,
    wCm: 21.59,
    hCm: 33.02,
  },
  {
    id: "legal",
    name: "Legal",
    description: "8.5 × 14.0 in (21.6 × 35.6 cm)",
    wIn: 8.5,
    hIn: 14.0,
    wCm: 21.59,
    hCm: 35.56,
  },
  {
    id: "r4sheet",
    name: "4R Paper",
    description: "4.0 × 6.0 in (10.2 × 15.2 cm)",
    wIn: 4.0,
    hIn: 6.0,
    wCm: 10.16,
    hCm: 15.24,
  },
  {
    id: "r6sheet",
    name: "6R Paper",
    description: "6.0 × 8.0 in (15.2 × 20.3 cm)",
    wIn: 6.0,
    hIn: 8.0,
    wCm: 15.24,
    hCm: 20.32,
  },
  {
    id: "continuous",
    name: "Continuous Strip",
    description: "Single auto-expanding sheet",
    wIn: 8.267,
    hIn: 11.693,
    isContinuous: true,
  }
];

/**
 * Adjusts preset dimensions according to chosen orientation ('portrait' or 'landscape')
 */
export function getOrientedPreset(preset, orientation = "portrait") {
  if (!preset) return preset;

  const baseW = preset.customWidthIn || preset.wIn || 3.0;
  const baseH = preset.customHeightIn || preset.hIn || 4.0;

  const isCurrentLandscape = baseW > baseH;
  const targetLandscape = orientation === "landscape";

  if (isCurrentLandscape === targetLandscape) {
    return { ...preset, wIn: baseW, hIn: baseH, orientation };
  }

  // Swap width & height for new orientation
  const orientedW = baseH;
  const orientedH = baseW;

  let imageArea = preset.imageArea;
  if (preset.isPolaroid && imageArea) {
    if (targetLandscape) {
      imageArea = {
        leftRatio: imageArea.topRatio,
        topRatio: imageArea.leftRatio,
        rightRatio: imageArea.bottomRatio, // thick border on right side when landscape
        bottomRatio: imageArea.rightRatio,
      };
    } else {
      imageArea = { ...preset.imageArea };
    }
  }

  return {
    ...preset,
    wIn: orientedW,
    hIn: orientedH,
    aspectRatio: orientedW / orientedH,
    imageArea,
    // A notched shape turns with the sticker: bottom edge -> right edge
    ...(preset.notch ? { notch: { ...preset.notch, edge: "right" } } : {}),
    // A hole turns the same way (90° counter-clockwise, like bottom -> right).
    // Point (x, y) in the wide layout becomes (y, baseW - x) in the turned one,
    // so the hole's top-left corner is (yIn, baseW - xIn - widthIn) and its
    // width and height swap.
    ...(preset.hole
      ? {
          hole: {
            ...preset.hole,
            xIn: preset.hole.yIn,
            yIn: baseW - preset.hole.xIn - preset.hole.widthIn,
            widthIn: preset.hole.heightIn,
            heightIn: preset.hole.widthIn,
          },
        }
      : {}),
    // A die-cut outline (phone skin) turns the same way as the hole
    ...(preset.cutShapeMm
      ? { cutShapeMm: rotateCutShape(preset.cutShapeMm, baseW * 25.4) }
      : {}),
    orientation,
  };
}

/**
 * Turns a die-cut shape ({ outer, holes }, mm) 90° the same way as
 * getOrientedPreset turns holes: (x, y) -> (y, widthMm - x).
 */
export function rotateCutShape(shapeMm, widthMm) {
  const f = (p) => ({ x: p.y, y: +(widthMm - p.x).toFixed(4) });
  return {
    outer: shapeMm.outer.map(f),
    holes: (shapeMm.holes || []).map((h) => h.map(f)),
  };
}

const cutPathCache = new WeakMap();

/**
 * SVG path (in inches) of a die-cut shape: the outline plus every hole as its
 * own sub-path. Fill or clip it with the "evenodd" rule so the holes stay open.
 */
export function cutShapeToSvgPath(shapeMm) {
  if (!shapeMm?.outer?.length) return "";
  if (cutPathCache.has(shapeMm)) return cutPathCache.get(shapeMm);
  const k = 1 / 25.4;
  const sub = (poly) =>
    `M${poly.map((p) => `${+(p.x * k).toFixed(5)} ${+(p.y * k).toFixed(5)}`).join("L")}Z`;
  const d = [shapeMm.outer, ...(shapeMm.holes || [])].filter((p) => p.length >= 3).map(sub).join("");
  cutPathCache.set(shapeMm, d);
  return d;
}

/**
 * SVG path string (in inches) for a rounded rectangle.
 */
export function roundedRectPath(x, y, w, h, r = 0) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  if (rr === 0) return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
  return (
    `M${x + rr} ${y}H${x + w - rr}` +
    `A${rr} ${rr} 0 0 1 ${x + w} ${y + rr}V${y + h - rr}` +
    `A${rr} ${rr} 0 0 1 ${x + w - rr} ${y + h}H${x + rr}` +
    `A${rr} ${rr} 0 0 1 ${x} ${y + h - rr}V${y + rr}` +
    `A${rr} ${rr} 0 0 1 ${x + rr} ${y}Z`
  );
}
export function isShapedPreset(preset) {
  return (
    preset?.shape === "circle" ||
    preset?.shape === "rounded" ||
    (preset?.shape === "path" && Boolean(preset.cutShapeMm?.outer?.length))
  );
}

/**
 * SVG path (inches, top-left at 0,0) of a shaped preset's cut line. Die-cut
 * ("path") shapes include their holes: draw or clip with "evenodd".
 */
export function getPresetShapePath(preset, wIn, hIn) {
  if (preset?.shape === "path" && preset.cutShapeMm) return cutShapeToSvgPath(preset.cutShapeMm);
  return getShapePath(preset?.shape, wIn, hIn, preset?.cornerRadiusIn || 0);
}

/**
 * SVG path (in inches) for a custom photo shape, with the top-left at 0,0.
 * circle  -> ellipse that touches all four sides (a circle when w === h)
 * rounded -> rectangle with rounded corners (radius is clamped to fit)
 */
export function getShapePath(shape, wIn, hIn, radiusIn = 0) {
  if (shape === "circle") {
    const rx = wIn / 2;
    const ry = hIn / 2;
    return (
      `M0 ${ry}` +
      `A${rx} ${ry} 0 1 1 ${wIn} ${ry}` +
      `A${rx} ${ry} 0 1 1 0 ${ry}Z`
    );
  }
  return roundedRectPath(0, 0, wIn, hIn, shape === "rounded" ? radiusIn : 0);
}

/**
 * SVG path string (in inches) for the Black Teo V5/V6 die-cut outline,
 * matching the vector template:
 *  - full-height tabs at both ends (square outer corner, rounded inner corner)
 *  - low shoulders with a shallow circular dip each
 *  - a center tab with both top corners rounded
 * Tweak `depth` / `halfChord` / `dipX` if the dips look off against the template.
 */
export function getV5V6OutlinePath(wIn = 4.980, hIn = 3.332) {
  const r = 0.13;            // rounded tab corners
  const shoulderY = 0.19;    // how far the shoulders sit below the top
  const sideTab = 0.866;     // width of each end tab
  const centerL = 1.794;     // center tab left edge
  const centerR = wIn - centerL; // symmetric
  const dipX = 1.33;         // x of the dip center from each side
  const halfChord = 0.17;    // half the dip's width
  const depth = 0.09;        // how deep the dip bites down

  // radius of a circular arc from its half-width and depth
  const R = (halfChord ** 2 + depth ** 2) / (2 * depth);

  const d1L = dipX - halfChord, d1R = dipX + halfChord;
  const d2L = wIn - dipX - halfChord, d2R = wIn - dipX + halfChord;
  const rightTab = wIn - sideTab;

  return [
    `M 0 0`,
    `H ${sideTab - r}`,
    `A ${r} ${r} 0 0 1 ${sideTab} ${r}`,
    `V ${shoulderY}`,
    `H ${d1L}`,
    `A ${R} ${R} 0 0 0 ${d1R} ${shoulderY}`,
    `H ${centerL}`,
    `V ${r}`,
    `A ${r} ${r} 0 0 1 ${centerL + r} 0`,
    `H ${centerR - r}`,
    `A ${r} ${r} 0 0 1 ${centerR} ${r}`,
    `V ${shoulderY}`,
    `H ${d2L}`,
    `A ${R} ${R} 0 0 0 ${d2R} ${shoulderY}`,
    `H ${rightTab}`,
    `V ${r}`,
    `A ${r} ${r} 0 0 1 ${rightTab + r} 0`,
    `H ${wIn}`,
    `V ${hIn}`,
    `H 0`,
    `Z`,
  ].join(" ");
}

/**
 * Path for a decal that has an enclosed hole: the outer outline plus the hole.
 * Draw or clip it with the "evenodd" fill rule so the hole is see-through:
 *   <path d={getHoleCutoutPath(orientedPreset)} fillRule="evenodd" />
 *   ctx.clip(new Path2D(d), "evenodd")  // canvas version (scale first)
 * Pass an oriented preset (from getOrientedPreset). Returns null when the
 * preset has no hole.
 */
export function getHoleCutoutPath(orientedPreset) {
  const hole = orientedPreset?.hole;
  if (!hole) return null;
  const isNativeWide = (orientedPreset.wIn || 0) >= (orientedPreset.hIn || 0);
  const outer = orientedPreset.hasDieCutContour && isNativeWide
    ? getV5V6OutlinePath(orientedPreset.wIn, orientedPreset.hIn)
    : roundedRectPath(0, 0, orientedPreset.wIn, orientedPreset.hIn, 0);
  const inner = roundedRectPath(
    hole.xIn,
    hole.yIn,
    hole.widthIn,
    hole.heightIn,
    hole.radiusIn
  );
  return `${outer}${inner}`;
}

export function inToPx(inches, dpi = DEFAULT_DPI) {
  return Math.round(inches * dpi);
}

export function cmToIn(cm) {
  return cm / 2.54;
}

export function mmToIn(mm) {
  return mm / 25.4;
}

export function inToCm(inches) {
  return (inches * 2.54).toFixed(2);
}