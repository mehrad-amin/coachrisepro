/**
 * Coach Rise — Beyond the Fog: Living Condensation & Finger-Written Typography Engine
 *
 * Pure JS HTML5 2D Canvas rendering engine.
 * Preserves the realistic procedural condensation, uneven mist clouds, and
 * 3-tier refractive water droplets, while fundamentally transforming the
 * content relationship:
 *
 * - Typography (Hero headline, Section headings) and the original CR logo are
 *   physically formed ON the glass by clearing condensation along their exact
 *   letterform & logo geometry as organic fingertip strokes sweep across them.
 * - Each cleared letterform carries a subtle beaded moisture meniscus rim and
 *   directional wet-glass luminance so it never reads as flat text under fog.
 * - Supports varied architectural glass atmospheres across all 9 sections
 *   (dark twilight mist, cool misty daylight, warm architectural light,
 *   neutral silver-gray, charcoal studio, and cobalt dusk).
 */

/** Deterministic PRNG (Mulberry32) */
function createSeededRandom(seed = 42019) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth cubic ease-in-out for natural human hand/finger acceleration */
export function easeInOutCubic(t) {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}

/**
 * Architectural Glass Atmosphere Themes across the 9-section journey.
 * Each theme defines the glass polarity ("dark" or "light"), condensation tint,
 * cloud colors, specular light angle, droplet density multiplier, and the
 * wet-glass cleared-letter luminance/ink gradient.
 */
export const GLASS_THEMES = {
  "twilight-mist": {
    polarity: "dark",
    bgCss:
      "linear-gradient(155deg, #07101A 0%, #0D1928 45%, #122234 78%, #07101A 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 78% 18%, rgba(96, 165, 250, 0.16) 0%, rgba(30, 52, 78, 0.28) 42%, rgba(7, 16, 26, 0) 74%)",
    ambientSpotB:
      "radial-gradient(ellipse at 18% 68%, rgba(148, 178, 210, 0.12) 0%, rgba(18, 34, 52, 0.18) 48%, rgba(7, 16, 26, 0) 76%)",
    veilStops: [
      "rgba(188, 204, 222, 0.68)",
      "rgba(158, 178, 200, 0.58)",
      "rgba(138, 160, 186, 0.66)",
    ],
    depthStops: [
      "rgba(244, 247, 250, 0.14)",
      "rgba(30, 47, 66, 0.14)",
      "rgba(9, 18, 28, 0.24)",
    ],
    cloudWarm: "238, 242, 246",
    cloudCool: "162, 188, 218",
    frameFogColor: "228, 236, 244",
    frameFogAlpha: 0.38,
    sheenAngle: 0.42,
    sheenColor: "246, 247, 245",
    sheenAccent: "96, 165, 250",
    dropletScale: 1.0,
    clearedInkStart: "#F4F8FC",
    clearedInkMid: "#E6EEF6",
    clearedInkEnd: "#D3E2F2",
    rimHighlight: "rgba(255, 255, 255, 0.36)",
    rimShadow: "rgba(4, 10, 18, 0.42)",
    paneSoftClearAlpha: 0.42,
  },

  "cool-daylight": {
    polarity: "light",
    bgCss:
      "linear-gradient(160deg, #CFD9E2 0%, #DDE4EB 46%, #E5E9ED 82%, #D4DDE6 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 22% 16%, rgba(255, 255, 255, 0.58) 0%, rgba(226, 234, 242, 0.25) 48%, rgba(207, 217, 226, 0) 76%)",
    ambientSpotB:
      "radial-gradient(ellipse at 82% 76%, rgba(148, 176, 204, 0.22) 0%, rgba(200, 212, 224, 0.14) 50%, rgba(207, 217, 226, 0) 76%)",
    veilStops: [
      "rgba(244, 247, 250, 0.58)",
      "rgba(226, 233, 240, 0.46)",
      "rgba(210, 220, 230, 0.54)",
    ],
    depthStops: [
      "rgba(255, 255, 255, 0.16)",
      "rgba(184, 198, 212, 0.14)",
      "rgba(148, 164, 182, 0.24)",
    ],
    cloudWarm: "255, 255, 255",
    cloudCool: "194, 208, 222",
    frameFogColor: "248, 250, 252",
    frameFogAlpha: 0.34,
    sheenAngle: -0.34,
    sheenColor: "255, 255, 255",
    sheenAccent: "147, 197, 253",
    dropletScale: 0.85,
    clearedInkStart: "#0B1624",
    clearedInkMid: "#132336",
    clearedInkEnd: "#1A2E44",
    rimHighlight: "rgba(255, 255, 255, 0.78)",
    rimShadow: "rgba(15, 28, 44, 0.22)",
    paneSoftClearAlpha: 0.48,
  },

  "charcoal-studio": {
    polarity: "dark",
    bgCss:
      "linear-gradient(150deg, #12171D 0%, #19212A 48%, #1E2732 80%, #10151B 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 84% 26%, rgba(226, 232, 238, 0.11) 0%, rgba(56, 70, 86, 0.22) 45%, rgba(18, 23, 29, 0) 76%)",
    ambientSpotB:
      "radial-gradient(ellipse at 16% 78%, rgba(59, 130, 246, 0.09) 0%, rgba(30, 42, 56, 0.18) 46%, rgba(18, 23, 29, 0) 75%)",
    veilStops: [
      "rgba(188, 194, 202, 0.44)",
      "rgba(156, 164, 174, 0.38)",
      "rgba(136, 144, 156, 0.48)",
    ],
    depthStops: [
      "rgba(24, 30, 38, 0.16)",
      "rgba(16, 21, 27, 0.32)",
      "rgba(10, 14, 19, 0.46)",
    ],
    cloudWarm: "228, 228, 224",
    cloudCool: "162, 174, 188",
    frameFogColor: "218, 222, 228",
    frameFogAlpha: 0.26,
    sheenAngle: 0.36,
    sheenColor: "244, 244, 240",
    sheenAccent: "148, 178, 212",
    dropletScale: 0.85,
    clearedInkStart: "#F4F6F8",
    clearedInkMid: "#E6EBEF",
    clearedInkEnd: "#D6DFE8",
    rimHighlight: "rgba(255, 255, 255, 0.34)",
    rimShadow: "rgba(6, 10, 15, 0.44)",
    paneSoftClearAlpha: 0.45,
  },

  "warm-architectural": {
    polarity: "light",
    bgCss:
      "linear-gradient(155deg, #E6E3DC 0%, #ECEAE4 48%, #E1DFD8 84%, #DAD7CF 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 76% 18%, rgba(255, 253, 248, 0.62) 0%, rgba(235, 231, 222, 0.28) 46%, rgba(225, 223, 216, 0) 76%)",
    ambientSpotB:
      "radial-gradient(ellipse at 14% 72%, rgba(196, 192, 182, 0.26) 0%, rgba(214, 210, 202, 0.14) 50%, rgba(225, 223, 216, 0) 76%)",
    veilStops: [
      "rgba(252, 250, 246, 0.56)",
      "rgba(238, 235, 228, 0.44)",
      "rgba(222, 219, 212, 0.52)",
    ],
    depthStops: [
      "rgba(255, 254, 250, 0.14)",
      "rgba(198, 194, 186, 0.12)",
      "rgba(162, 158, 150, 0.22)",
    ],
    cloudWarm: "255, 254, 250",
    cloudCool: "212, 210, 204",
    frameFogColor: "250, 248, 244",
    frameFogAlpha: 0.32,
    sheenAngle: 0.48,
    sheenColor: "255, 254, 250",
    sheenAccent: "191, 219, 254",
    dropletScale: 0.78,
    clearedInkStart: "#101924",
    clearedInkMid: "#182534",
    clearedInkEnd: "#1F2E40",
    rimHighlight: "rgba(255, 255, 255, 0.80)",
    rimShadow: "rgba(20, 24, 30, 0.20)",
    paneSoftClearAlpha: 0.5,
  },

  "silver-mist": {
    polarity: "light",
    bgCss:
      "linear-gradient(162deg, #D5DCE2 0%, #E0E5EA 50%, #D8DFE6 85%, #CDD6DE 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 30% 22%, rgba(255, 255, 255, 0.52) 0%, rgba(224, 230, 236, 0.22) 48%, rgba(213, 220, 226, 0) 76%)",
    ambientSpotB:
      "radial-gradient(ellipse at 85% 65%, rgba(164, 180, 198, 0.22) 0%, rgba(196, 206, 216, 0.12) 52%, rgba(213, 220, 226, 0) 76%)",
    veilStops: [
      "rgba(246, 248, 250, 0.52)",
      "rgba(228, 234, 240, 0.42)",
      "rgba(214, 222, 230, 0.48)",
    ],
    depthStops: [
      "rgba(255, 255, 255, 0.12)",
      "rgba(182, 192, 204, 0.14)",
      "rgba(148, 160, 174, 0.22)",
    ],
    cloudWarm: "252, 253, 254",
    cloudCool: "196, 206, 218",
    frameFogColor: "244, 247, 250",
    frameFogAlpha: 0.28,
    sheenAngle: -0.4,
    sheenColor: "255, 255, 255",
    sheenAccent: "147, 197, 253",
    dropletScale: 0.72,
    clearedInkStart: "#0C1724",
    clearedInkMid: "#152436",
    clearedInkEnd: "#1B2E42",
    rimHighlight: "rgba(255, 255, 255, 0.76)",
    rimShadow: "rgba(14, 26, 39, 0.20)",
    paneSoftClearAlpha: 0.48,
  },

  "cobalt-dusk": {
    polarity: "dark",
    bgCss:
      "linear-gradient(155deg, #0B1522 0%, #122033 48%, #16283E 80%, #09121E 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 72% 16%, rgba(59, 130, 246, 0.18) 0%, rgba(29, 78, 216, 0.10) 42%, rgba(11, 21, 34, 0) 74%)",
    ambientSpotB:
      "radial-gradient(ellipse at 20% 78%, rgba(148, 180, 216, 0.12) 0%, rgba(20, 38, 58, 0.20) 48%, rgba(11, 21, 34, 0) 76%)",
    veilStops: [
      "rgba(176, 196, 220, 0.50)",
      "rgba(142, 166, 196, 0.42)",
      "rgba(118, 142, 174, 0.52)",
    ],
    depthStops: [
      "rgba(18, 32, 51, 0.18)",
      "rgba(11, 21, 34, 0.34)",
      "rgba(7, 14, 24, 0.48)",
    ],
    cloudWarm: "224, 232, 242",
    cloudCool: "136, 172, 218",
    frameFogColor: "212, 224, 238",
    frameFogAlpha: 0.28,
    sheenAngle: 0.44,
    sheenColor: "240, 246, 252",
    sheenAccent: "96, 165, 250",
    dropletScale: 0.85,
    clearedInkStart: "#F4F8FC",
    clearedInkMid: "#E4EEF8",
    clearedInkEnd: "#CFE0F4",
    rimHighlight: "rgba(255, 255, 255, 0.35)",
    rimShadow: "rgba(4, 10, 20, 0.44)",
    paneSoftClearAlpha: 0.44,
  },

  "paper-mist": {
    polarity: "light",
    bgCss:
      "linear-gradient(158deg, #ECECE8 0%, #E5E7E4 52%, #DFE3E1 86%, #E7E8E5 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 70% 20%, rgba(255, 255, 255, 0.60) 0%, rgba(236, 238, 236, 0.26) 46%, rgba(223, 227, 225, 0) 74%)",
    ambientSpotB:
      "radial-gradient(ellipse at 22% 76%, rgba(190, 198, 206, 0.20) 0%, rgba(214, 220, 224, 0.12) 50%, rgba(223, 227, 225, 0) 76%)",
    veilStops: [
      "rgba(252, 253, 252, 0.52)",
      "rgba(236, 239, 238, 0.40)",
      "rgba(224, 229, 228, 0.48)",
    ],
    depthStops: [
      "rgba(255, 255, 255, 0.14)",
      "rgba(196, 202, 204, 0.10)",
      "rgba(164, 172, 178, 0.20)",
    ],
    cloudWarm: "255, 255, 252",
    cloudCool: "208, 214, 218",
    frameFogColor: "248, 249, 248",
    frameFogAlpha: 0.28,
    sheenAngle: -0.36,
    sheenColor: "255, 255, 255",
    sheenAccent: "147, 197, 253",
    dropletScale: 0.68,
    clearedInkStart: "#0D1825",
    clearedInkMid: "#152536",
    clearedInkEnd: "#1D2F42",
    rimHighlight: "rgba(255, 255, 255, 0.78)",
    rimShadow: "rgba(15, 24, 36, 0.18)",
    paneSoftClearAlpha: 0.5,
  },

  "nocturnal-glass": {
    polarity: "dark",
    bgCss:
      "linear-gradient(155deg, #09121C 0%, #101D2D 48%, #142437 82%, #070F18 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 22% 20%, rgba(96, 165, 250, 0.13) 0%, rgba(28, 48, 72, 0.24) 44%, rgba(9, 18, 28, 0) 76%)",
    ambientSpotB:
      "radial-gradient(ellipse at 82% 76%, rgba(148, 178, 212, 0.10) 0%, rgba(16, 30, 46, 0.18) 48%, rgba(9, 18, 28, 0) 76%)",
    veilStops: [
      "rgba(176, 194, 214, 0.48)",
      "rgba(144, 166, 190, 0.40)",
      "rgba(118, 140, 166, 0.50)",
    ],
    depthStops: [
      "rgba(16, 29, 44, 0.16)",
      "rgba(9, 18, 28, 0.34)",
      "rgba(6, 13, 20, 0.50)",
    ],
    cloudWarm: "224, 230, 236",
    cloudCool: "142, 174, 210",
    frameFogColor: "216, 226, 236",
    frameFogAlpha: 0.28,
    sheenAngle: 0.38,
    sheenColor: "244, 247, 250",
    sheenAccent: "96, 165, 250",
    dropletScale: 0.78,
    clearedInkStart: "#F4F8FC",
    clearedInkMid: "#E6EEF6",
    clearedInkEnd: "#D4E2F2",
    rimHighlight: "rgba(255, 255, 255, 0.34)",
    rimShadow: "rgba(4, 10, 18, 0.44)",
    paneSoftClearAlpha: 0.52,
  },

  "deep-night": {
    polarity: "dark",
    bgCss: "linear-gradient(180deg, #070E17 0%, #0A1420 60%, #060C13 100%)",
    ambientSpotA:
      "radial-gradient(ellipse at 50% 0%, rgba(59, 130, 246, 0.08) 0%, rgba(16, 29, 44, 0.18) 45%, rgba(6, 12, 19, 0) 75%)",
    ambientSpotB:
      "radial-gradient(ellipse at 85% 85%, rgba(148, 178, 212, 0.07) 0%, rgba(10, 20, 32, 0.12) 48%, rgba(6, 12, 19, 0) 74%)",
    veilStops: [
      "rgba(164, 182, 202, 0.36)",
      "rgba(132, 152, 176, 0.30)",
      "rgba(108, 128, 152, 0.38)",
    ],
    depthStops: [
      "rgba(12, 22, 34, 0.20)",
      "rgba(7, 14, 23, 0.38)",
      "rgba(5, 10, 16, 0.56)",
    ],
    cloudWarm: "212, 220, 228",
    cloudCool: "136, 164, 196",
    frameFogColor: "204, 216, 228",
    frameFogAlpha: 0.22,
    sheenAngle: 0.32,
    sheenColor: "238, 244, 250",
    sheenAccent: "96, 165, 250",
    dropletScale: 0.55,
    clearedInkStart: "#EEF4FA",
    clearedInkMid: "#DCE6F0",
    clearedInkEnd: "#C8D8E8",
    rimHighlight: "rgba(255, 255, 255, 0.28)",
    rimShadow: "rgba(3, 8, 14, 0.42)",
    paneSoftClearAlpha: 0.45,
  },
};

/**
 * Cached reusable water droplet sprites (keyed by polarity: "dark" | "light").
 * Replaces hundreds of per-droplet createRadialGradient() calls with fast
 * drawImage() stamping while preserving exact visual fidelity.
 */
const DROPLET_SPRITE_CACHE = new Map();

function getDropletSprites(isLight) {
  const key = isLight ? "light" : "dark";
  if (DROPLET_SPRITE_CACHE.has(key)) return DROPLET_SPRITE_CACHE.get(key);

  // Medium refractive droplet sprite (64x64)
  const medSize = 64;
  const medCanvas = document.createElement("canvas");
  medCanvas.width = medSize;
  medCanvas.height = medSize;
  const mCtx = medCanvas.getContext("2d");
  if (mCtx) {
    const cx = medSize * 0.48;
    const cy = medSize * 0.46;
    const r = medSize * 0.34;

    mCtx.fillStyle = isLight ? "rgba(24, 38, 54, 0.16)" : "rgba(6, 13, 20, 0.24)";
    mCtx.beginPath();
    mCtx.arc(cx + r * 0.18, cy + r * 0.28, r * 1.04, 0, Math.PI * 2);
    mCtx.fill();

    const dome = mCtx.createRadialGradient(
      cx - r * 0.3,
      cy - r * 0.3,
      r * 0.1,
      cx,
      cy,
      r
    );
    dome.addColorStop(
      0,
      isLight ? "rgba(255, 255, 255, 0.65)" : "rgba(255, 255, 255, 0.36)"
    );
    dome.addColorStop(
      0.65,
      isLight ? "rgba(220, 228, 236, 0.24)" : "rgba(226, 229, 224, 0.15)"
    );
    dome.addColorStop(
      1,
      isLight ? "rgba(42, 58, 76, 0.14)" : "rgba(30, 47, 66, 0.20)"
    );
    mCtx.fillStyle = dome;
    mCtx.beginPath();
    mCtx.arc(cx, cy, r, 0, Math.PI * 2);
    mCtx.fill();

    mCtx.fillStyle = isLight ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0.66)";
    mCtx.beginPath();
    mCtx.arc(
      cx - r * 0.32,
      cy - r * 0.32,
      Math.max(1.2, r * 0.24),
      0,
      Math.PI * 2
    );
    mCtx.fill();
  }

  // Hero elongated teardrop sprite (72x92)
  const heroW = 72;
  const heroH = 92;
  const heroCanvas = document.createElement("canvas");
  heroCanvas.width = heroW;
  heroCanvas.height = heroH;
  const hCtx = heroCanvas.getContext("2d");
  if (hCtx) {
    const cx = heroW * 0.48;
    const cy = heroH * 0.48;
    const rx = heroW * 0.3;
    const ry = heroH * 0.34;

    hCtx.fillStyle = isLight ? "rgba(18, 30, 44, 0.22)" : "rgba(6, 13, 20, 0.34)";
    hCtx.beginPath();
    hCtx.ellipse(
      cx + rx * 0.18,
      cy + ry * 0.24,
      rx * 1.05,
      ry * 1.02,
      0,
      0,
      Math.PI * 2
    );
    hCtx.fill();

    const body = hCtx.createRadialGradient(
      cx - rx * 0.28,
      cy - ry * 0.32,
      rx * 0.1,
      cx,
      cy,
      ry * 1.05
    );
    body.addColorStop(
      0,
      isLight ? "rgba(255, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.44)"
    );
    body.addColorStop(
      0.55,
      isLight ? "rgba(224, 232, 240, 0.28)" : "rgba(226, 229, 224, 0.18)"
    );
    body.addColorStop(
      0.88,
      isLight ? "rgba(38, 52, 68, 0.18)" : "rgba(16, 29, 44, 0.28)"
    );
    body.addColorStop(1, "rgba(255, 255, 255, 0.34)");
    hCtx.fillStyle = body;
    hCtx.beginPath();
    hCtx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    hCtx.fill();

    hCtx.fillStyle = isLight ? "rgba(255, 255, 255, 0.92)" : "rgba(255, 255, 255, 0.80)";
    hCtx.beginPath();
    hCtx.ellipse(
      cx - rx * 0.28,
      cy - ry * 0.3,
      rx * 0.28,
      ry * 0.2,
      -0.35,
      0,
      Math.PI * 2
    );
    hCtx.fill();
  }

  const sprites = { medCanvas, heroCanvas };
  DROPLET_SPRITE_CACHE.set(key, sprites);
  return sprites;
}

/**
 * Generates an offscreen canvas containing the realistic fogged glass surface:
 * 1. Atmospheric condensation veil calibrated to the section's glass theme
 * 2. Uneven mottled condensation clouds (thicker near perimeter)
 * 3. Diagonal architectural window glass reflections
 * 4. Three tiers of condensation water droplets (micro-mist, medium domes,
 *    and elongated gravity teardrops with micro-trails)
 */
export function buildCondensationTexture(
  width,
  height,
  isMobile,
  themeName = "twilight-mist",
  seedOffset = 0
) {
  const theme = GLASS_THEMES[themeName] || GLASS_THEMES["twilight-mist"];
  const isLight = theme.polarity === "light";
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(width));
  canvas.height = Math.max(1, Math.floor(height));
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const rand = createSeededRandom(
    (Math.floor(width * 13 + height * 7) + seedOffset * 997) || 1337
  );

  // 1. Base condensation veil
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0, theme.veilStops[0]);
  baseGrad.addColorStop(0.45, theme.veilStops[1]);
  baseGrad.addColorStop(1, theme.veilStops[2]);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Atmospheric depth tinting
  const depthTint = ctx.createRadialGradient(
    width * 0.34,
    height * 0.36,
    width * 0.05,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.85
  );
  depthTint.addColorStop(0, theme.depthStops[0]);
  depthTint.addColorStop(0.55, theme.depthStops[1]);
  depthTint.addColorStop(1, theme.depthStops[2]);
  ctx.fillStyle = depthTint;
  ctx.fillRect(0, 0, width, height);

  // 2. Uneven organic fog density clouds
  const areaRatio = Math.min(1.8, Math.max(0.65, (width * height) / (1280 * 780)));
  const cloudCount = Math.round((isMobile ? 16 : 24) * areaRatio);
  for (let i = 0; i < cloudCount; i++) {
    const cx = rand() * width;
    const cy = rand() * height;
    const radius = (isMobile ? 75 : 130) + rand() * (isMobile ? 150 : 270);
    const edgeBias = Math.hypot(cx / width - 0.48, cy / height - 0.48) * 0.14;
    const alpha = (isLight ? 0.055 : 0.045) + rand() * 0.095 + edgeBias;

    const grad = ctx.createRadialGradient(cx, cy, radius * 0.06, cx, cy, radius);
    const isWarm = rand() > 0.42;
    if (isWarm) {
      grad.addColorStop(0, `rgba(${theme.cloudWarm}, ${alpha.toFixed(3)})`);
      grad.addColorStop(
        0.55,
        `rgba(${theme.cloudWarm}, ${(alpha * 0.45).toFixed(3)})`
      );
    } else {
      grad.addColorStop(0, `rgba(${theme.cloudCool}, ${alpha.toFixed(3)})`);
      grad.addColorStop(
        0.55,
        `rgba(${theme.cloudCool}, ${(alpha * 0.25).toFixed(3)})`
      );
    }
    grad.addColorStop(1, `rgba(${theme.cloudWarm}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Heavier perimeter condensation vignette
  const frameFog = ctx.createRadialGradient(
    width * 0.5,
    height * 0.48,
    Math.min(width, height) * 0.26,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.78
  );
  frameFog.addColorStop(0, `rgba(${theme.frameFogColor}, 0)`);
  frameFog.addColorStop(
    0.7,
    `rgba(${theme.frameFogColor}, ${(theme.frameFogAlpha * 0.48).toFixed(3)})`
  );
  frameFog.addColorStop(
    1,
    `rgba(${theme.frameFogColor}, ${theme.frameFogAlpha.toFixed(3)})`
  );
  ctx.fillStyle = frameFog;
  ctx.fillRect(0, 0, width, height);

  // 3. Diagonal architectural glass light reflections
  ctx.save();
  ctx.translate(width * 0.18, -height * 0.15);
  ctx.rotate(theme.sheenAngle);
  const sheen1 = ctx.createLinearGradient(0, 0, width * 0.26, 0);
  sheen1.addColorStop(0, `rgba(${theme.sheenColor}, 0)`);
  sheen1.addColorStop(
    0.5,
    `rgba(${theme.sheenColor}, ${isLight ? "0.14" : "0.068"})`
  );
  sheen1.addColorStop(1, `rgba(${theme.sheenColor}, 0)`);
  ctx.fillStyle = sheen1;
  ctx.fillRect(0, 0, width * 0.26, height * 1.9);

  const sheen2 = ctx.createLinearGradient(width * 0.52, 0, width * 0.66, 0);
  sheen2.addColorStop(0, `rgba(${theme.sheenAccent}, 0)`);
  sheen2.addColorStop(
    0.5,
    `rgba(${theme.sheenAccent}, ${isLight ? "0.075" : "0.048"})`
  );
  sheen2.addColorStop(1, `rgba(${theme.sheenAccent}, 0)`);
  ctx.fillStyle = sheen2;
  ctx.fillRect(width * 0.52, 0, width * 0.14, height * 1.9);
  ctx.restore();

  const density = (theme.dropletScale || 1) * Math.min(1.6, areaRatio);
  const { medCanvas, heroCanvas } = getDropletSprites(isLight);

  // 4. Tier 1: Fine micro-mist condensation beads (batched by alpha tier)
  const microCount = Math.round((isMobile ? 420 : 1280) * density);
  const baseRgb = isLight ? "255, 255, 255" : "244, 247, 250";
  const alphaBuckets = isLight ? [0.16, 0.26, 0.36] : [0.1, 0.18, 0.26];
  for (let b = 0; b < alphaBuckets.length; b++) {
    ctx.fillStyle = `rgba(${baseRgb}, ${alphaBuckets[b]})`;
    ctx.beginPath();
    const bucketCount = Math.floor(microCount / alphaBuckets.length);
    for (let i = 0; i < bucketCount; i++) {
      const x = rand() * width;
      const y = rand() * height;
      const r = 0.55 + rand() * 1.15;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  // 5. Tier 2: Medium refractive condensation droplets (cached sprite stamp)
  const mediumCount = Math.round((isMobile ? 115 : 340) * density);
  for (let i = 0; i < mediumCount; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 1.6 + rand() * 2.4;
    const drawSize = r * 2.95;
    ctx.drawImage(medCanvas, x - drawSize * 0.48, y - drawSize * 0.46, drawSize, drawSize);
  }

  // 6. Tier 3: Hero gravity droplets (elongated teardrops with micro-trails)
  const heroCount = Math.round((isMobile ? 14 : 40) * density);
  for (let i = 0; i < heroCount; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const rx = 2.7 + rand() * 2.5;
    const ry = rx * (1.18 + rand() * 0.35);

    if (rand() > 0.45) {
      const trailLen = 14 + rand() * 44;
      const trailGrad = ctx.createLinearGradient(x, y - trailLen, x, y);
      trailGrad.addColorStop(0, "rgba(226, 229, 224, 0)");
      trailGrad.addColorStop(
        1,
        isLight ? "rgba(255, 255, 255, 0.32)" : "rgba(244, 247, 250, 0.17)"
      );
      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = rx * 0.45;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x + (rand() - 0.5) * 2, y - trailLen);
      ctx.lineTo(x, y - ry * 0.4);
      ctx.stroke();
    }

    const drawW = rx * 3.35;
    const drawH = ry * 2.95;
    ctx.drawImage(heroCanvas, x - drawW * 0.48, y - drawH * 0.48, drawW, drawH);
  }

  return canvas;
}

/**
 * Cached organic fingertip-pad alpha brush sprite (128x128).
 * Eliminates 5 createRadialGradient() allocations per wipe stamp.
 */
let WIPE_BRUSH_SPRITE = null;

function getWipeBrushSprite() {
  if (WIPE_BRUSH_SPRITE) return WIPE_BRUSH_SPRITE;
  const size = 128;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const wCtx = c.getContext("2d");
  if (!wCtx) return c;

  const cx = size * 0.5;
  const cy = size * 0.5;
  const r = size * 0.42;

  const core = wCtx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
  core.addColorStop(0, "rgba(255, 255, 255, 1)");
  core.addColorStop(0.46, "rgba(255, 255, 255, 0.86)");
  core.addColorStop(0.76, "rgba(255, 255, 255, 0.42)");
  core.addColorStop(0.92, "rgba(255, 255, 255, 0.12)");
  core.addColorStop(1, "rgba(255, 255, 255, 0)");

  wCtx.fillStyle = core;
  wCtx.beginPath();
  wCtx.ellipse(cx, cy, r * 1.14, r * 0.88, 0, 0, Math.PI * 2);
  wCtx.fill();

  for (let i = 0; i < 4; i++) {
    const lobeAngle = i * 1.57 + 0.35;
    const dist = r * (0.22 + ((i * 17) % 10) * 0.022);
    const lx = cx + Math.cos(lobeAngle) * dist;
    const ly = cy + Math.sin(lobeAngle) * dist * 0.82;
    const lr = r * (0.48 + (i % 2) * 0.15);

    const lobe = wCtx.createRadialGradient(lx, ly, lr * 0.08, lx, ly, lr);
    lobe.addColorStop(0, "rgba(255, 255, 255, 0.5)");
    lobe.addColorStop(0.62, "rgba(255, 255, 255, 0.18)");
    lobe.addColorStop(1, "rgba(255, 255, 255, 0)");

    wCtx.fillStyle = lobe;
    wCtx.beginPath();
    wCtx.arc(lx, ly, lr, 0, Math.PI * 2);
    wCtx.fill();
  }

  WIPE_BRUSH_SPRITE = c;
  return c;
}

/**
 * Stamps a single organic finger-wipe cluster onto a mask context using
 * the cached soft fingertip brush sprite.
 */
export function stampFingerWipe(ctx, x, y, radius, strength = 0.94, angle = 0) {
  const sprite = getWipeBrushSprite();
  const drawSize = radius * 2.38;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = Math.max(0, Math.min(1, strength));
  ctx.drawImage(sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
  ctx.restore();
}

/**
 * Interpolates between two points and stamps smooth, gap-free finger wipes.
 */
export function drawWipeSegment(ctx, x0, y0, x1, y1, radius, strength = 0.95) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dist = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);
  const step = Math.max(4, radius * 0.24);
  const steps = Math.max(1, Math.ceil(dist / step));

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const px = x0 + dx * t;
    const py = y0 + dy * t;
    const wobble =
      1 +
      Math.sin(px * 0.032 + py * 0.024) * 0.075 +
      Math.cos(px * 0.017 - py * 0.029) * 0.04;
    stampFingerWipe(ctx, px, py, radius * wobble, strength, angle);
  }
}

/** Evaluates a quadratic Bezier point at parameter t in [0, 1]. */
export function sampleQuadraticStroke(stroke, t) {
  const u = 1 - t;
  const x = u * u * stroke.x0 + 2 * u * t * stroke.cx + t * t * stroke.x1;
  const y = u * u * stroke.y0 + 2 * u * t * stroke.cy + t * t * stroke.y1;
  return { x, y };
}

/**
 * Builds the exact letterform & logo alpha-mask canvas by measuring live DOM
 * positions of [data-glass-write] elements and [data-glass-word] spans.
 *
 * Returns { glyphCanvas, hasGlyphs, logoZone, textLines }.
 */
export function buildGlyphMaskFromDOM(sectionEl, width, height, dpr, logoImg) {
  const glyphCanvas = document.createElement("canvas");
  glyphCanvas.width = Math.max(1, Math.floor(width * dpr));
  glyphCanvas.height = Math.max(1, Math.floor(height * dpr));
  const ctx = glyphCanvas.getContext("2d");
  if (!ctx || !sectionEl) {
    return { glyphCanvas, hasGlyphs: false, logoZone: null, textLines: [] };
  }

  ctx.scale(dpr, dpr);
  const sectionRect = sectionEl.getBoundingClientRect();
  let hasGlyphs = false;
  let logoZone = null;

  // 1. Original Coach Rise Logo Mark + Wordmark ([data-glass-write="logo"])
  const logoContainer = sectionEl.querySelector('[data-glass-write="logo"]');
  if (logoContainer) {
    const imgEl = logoContainer.querySelector("img");
    const wordmarkEl = logoContainer.querySelector('[data-glass-wordmark="true"]');

    if (imgEl && logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
      const r = imgEl.getBoundingClientRect();
      const x = r.left - sectionRect.left;
      const y = r.top - sectionRect.top;
      if (r.width > 0 && r.height > 0) {
        // Subtle organic halo pass for condensation-wiped edge feel
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.drawImage(logoImg, x - 0.8, y - 0.6, r.width + 1.6, r.height + 1.2);
        ctx.globalAlpha = 1;
        ctx.drawImage(logoImg, x, y, r.width, r.height);
        ctx.restore();
        hasGlyphs = true;
      }
    }

    if (wordmarkEl) {
      const r = wordmarkEl.getBoundingClientRect();
      const cs = window.getComputedStyle(wordmarkEl);
      const fontSize = parseFloat(cs.fontSize) || 20;
      const fontWeight = cs.fontWeight || "600";
      const fontFamily = cs.fontFamily || "sans-serif";
      const text = (wordmarkEl.textContent || "").trim();
      if (text && r.width > 0) {
        const x = r.left - sectionRect.left;
        const y = r.top - sectionRect.top + r.height * 0.5;
        ctx.save();
        ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
        ctx.textBaseline = "middle";
        ctx.textAlign = "left";
        ctx.fillStyle = "#ffffff";
        if ("letterSpacing" in ctx && cs.letterSpacing && cs.letterSpacing !== "normal") {
          ctx.letterSpacing = cs.letterSpacing;
        }
        ctx.globalAlpha = 0.26;
        ctx.fillText(text, x + 0.6, y + 0.5);
        ctx.globalAlpha = 1;
        ctx.fillText(text, x, y);
        ctx.restore();
        hasGlyphs = true;
      }
    }

    const lr = logoContainer.getBoundingClientRect();
    logoZone = {
      left: lr.left - sectionRect.left,
      top: lr.top - sectionRect.top,
      right: lr.right - sectionRect.left,
      bottom: lr.bottom - sectionRect.top,
      width: lr.width,
      height: lr.height,
    };
  }

  // 2. Finger-written Headlines & Section Headings ([data-glass-word])
  const wordEls = sectionEl.querySelectorAll('[data-glass-word="true"]');
  const lineBuckets = [];

  wordEls.forEach((wordEl) => {
    const text = wordEl.textContent || "";
    if (!text.trim()) return;
    const r = wordEl.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;

    const cs = window.getComputedStyle(wordEl);
    const fontSize = parseFloat(cs.fontSize) || 36;
    const fontWeight = cs.fontWeight || "600";
    const fontFamily = cs.fontFamily || "sans-serif";
    const letterSpacing = cs.letterSpacing || "normal";

    const x = r.left - sectionRect.left;
    const yCenter = r.top - sectionRect.top + r.height * 0.52;

    ctx.save();
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff";
    if ("letterSpacing" in ctx && letterSpacing !== "normal") {
      ctx.letterSpacing = letterSpacing;
    }

    // Soft organic condensation-edge pass (simulates finger-wiped slight irregularity)
    ctx.globalAlpha = 0.22;
    ctx.fillText(text, x - 0.7, yCenter - 0.5);
    ctx.fillText(text, x + 0.8, yCenter + 0.6);

    // Crisp cleared-glass letterform core
    ctx.globalAlpha = 1;
    ctx.fillText(text, x, yCenter);
    ctx.restore();
    hasGlyphs = true;

    // Group into visual lines by vertical midpoint for natural left-to-right writing strokes
    const relRect = {
      left: x,
      top: r.top - sectionRect.top,
      right: r.right - sectionRect.left,
      bottom: r.bottom - sectionRect.top,
      width: r.width,
      height: r.height,
      cy: yCenter,
    };

    let bucket = lineBuckets.find(
      (b) => Math.abs(b.cy - relRect.cy) < Math.max(14, relRect.height * 0.55)
    );
    if (!bucket) {
      bucket = {
        left: relRect.left,
        right: relRect.right,
        top: relRect.top,
        bottom: relRect.bottom,
        cy: relRect.cy,
        height: relRect.height,
      };
      lineBuckets.push(bucket);
    } else {
      bucket.left = Math.min(bucket.left, relRect.left);
      bucket.right = Math.max(bucket.right, relRect.right);
      bucket.top = Math.min(bucket.top, relRect.top);
      bucket.bottom = Math.max(bucket.bottom, relRect.bottom);
      bucket.height = Math.max(bucket.height, relRect.height);
    }
  });

  lineBuckets.sort((a, b) => a.top - b.top);

  return {
    glyphCanvas,
    hasGlyphs,
    logoZone,
    textLines: lineBuckets,
  };
}

/**
 * Builds choreographed fingertip-writing strokes following the actual
 * logo geometry and headline/heading visual lines.
 *
 * Hero pacing (Beyond the Fog — Round 02):
 * - Fogged glass & droplets visible immediately (0.0s–0.35s).
 * - Logo condensation-clearing reveal: ~1.7s (0.35s–2.05s).
 * - Headline slow organic curved wipes: ~5.4s total (overlaps subtly with
 *   logo completion for one continuous cinematic gesture).
 */
export function buildWritingChoreography(logoZone, textLines, isHero) {
  const strokes = [];
  let cursorMs = isHero ? 350 : 120;

  // Phase 2 (Hero): Coach Rise CR logo traced along its actual C -> R -> arrow -> wordmark geometry
  if (logoZone) {
    const lh = Math.max(28, logoZone.height);
    const r = lh * 0.72;
    const logoStart = cursorMs;

    // Stroke A: Slow arc of the "C" and stem of the "R"
    strokes.push({
      id: "logo-mark-cr",
      startMs: logoStart,
      durationMs: isHero ? 920 : 460,
      radius: r,
      x0: logoZone.left + lh * 0.65,
      y0: logoZone.top + lh * 0.14,
      cx: logoZone.left - lh * 0.14,
      cy: logoZone.top + lh * 0.56,
      x1: logoZone.left + lh * 1.18,
      y1: logoZone.top + lh * 0.85,
    });

    // Stroke B: Rising arrow sweep of the CR mark into the wordmark
    strokes.push({
      id: "logo-arrow-wordmark",
      startMs: logoStart + (isHero ? 640 : 340),
      durationMs: isHero ? 1080 : 560,
      radius: r * 0.94,
      x0: logoZone.left + lh * 0.82,
      y0: logoZone.top + lh * 0.72,
      cx: logoZone.left + logoZone.width * 0.52,
      cy: logoZone.top + lh * 0.3,
      x1: logoZone.right + 18,
      y1: logoZone.top + lh * 0.5,
    });

    // Begin headline while the tail end of the wordmark settles (~1.45s mark)
    cursorMs += isHero ? 1120 : 820;
  }

  // Phase 3: Headline / Section Heading written smoothly line-by-line
  if (isHero && textLines.length > 0) {
    // Distribute ~5.4s smoothly across lines proportionally to line span
    const targetHeadlineSpanMs = 5400;
    const spans = textLines.map((line) => Math.max(80, line.right - line.left));
    const overlapFactor = 0.74;

    // Solve per-line duration so the final line completes right around targetHeadlineSpanMs
    const weightedTotal =
      spans.slice(0, -1).reduce((acc, s) => acc + s * overlapFactor, 0) +
      spans[spans.length - 1];
    const msPerPx = targetHeadlineSpanMs / Math.max(1, weightedTotal);

    textLines.forEach((line, idx) => {
      const lineSpan = spans[idx];
      const rawDuration = lineSpan * msPerPx;
      const duration = Math.round(
        Math.min(2300, Math.max(980, rawDuration))
      );
      const radius = Math.max(26, line.height * 0.78);
      const curveDirection = idx % 2 === 0 ? -1 : 1;
      const curveOffset = curveDirection * line.height * 0.16;

      strokes.push({
        id: `line-${idx}`,
        startMs: cursorMs,
        durationMs: duration,
        radius,
        x0: line.left - 22,
        y0: line.cy + curveDirection * 4,
        cx: line.left + lineSpan * (idx % 2 === 0 ? 0.46 : 0.54),
        cy: line.cy + curveOffset,
        x1: line.right + 26,
        y1: line.cy - curveDirection * 3,
      });

      cursorMs += Math.round(duration * overlapFactor);
    });

    const headlineEndMs = strokes.reduce(
      (max, s) => Math.max(max, s.startMs + s.durationMs),
      0
    );

    return {
      strokes,
      totalMs: headlineEndMs + 220,
      headlineEndMs,
    };
  }

  textLines.forEach((line, idx) => {
    const lineSpan = Math.max(80, line.right - line.left);
    const duration = Math.min(620, Math.max(380, lineSpan * 0.78));
    const radius = Math.max(26, line.height * 0.76);
    const curveOffset = idx % 2 === 0 ? -line.height * 0.14 : line.height * 0.12;

    strokes.push({
      id: `line-${idx}`,
      startMs: cursorMs,
      durationMs: duration,
      radius,
      x0: line.left - 18,
      y0: line.cy + (idx % 2 === 0 ? 3 : -3),
      cx: line.left + lineSpan * 0.5,
      cy: line.cy + curveOffset,
      x1: line.right + 22,
      y1: line.cy + (idx % 2 === 0 ? -2 : 4),
    });

    cursorMs += Math.round(duration * 0.78);
  });

  return {
    strokes,
    totalMs: cursorMs + 220,
    headlineEndMs: cursorMs,
  };
}

/**
 * Measures [data-glass-pane] regions so the condensation layer can subtly part
 * around supporting text, CTAs, and form controls for effortless readability
 * while keeping them integrated into the glass surface.
 */
export function measureGlassPanes(sectionEl) {
  if (!sectionEl) return [];
  const sectionRect = sectionEl.getBoundingClientRect();
  const nodes = sectionEl.querySelectorAll('[data-glass-pane="true"]');
  const panes = [];

  nodes.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    panes.push({
      x: r.left - sectionRect.left,
      y: r.top - sectionRect.top,
      w: r.width,
      h: r.height,
    });
  });

  return panes;
}

/** Immediately stamps all choreography strokes (for reduced motion & resize) */
export function stampAllStrokesImmediate(ctx, strokes) {
  for (const stroke of strokes) {
    const samples = 20;
    let prev = sampleQuadraticStroke(stroke, 0);
    for (let i = 1; i <= samples; i++) {
      const next = sampleQuadraticStroke(stroke, i / samples);
      drawWipeSegment(ctx, prev.x, prev.y, next.x, next.y, stroke.radius, 1);
      prev = next;
    }
  }
}
