import {
  PhoneBrand,
  PhoneModel,
  PlaystyleId,
  RamOption,
  ScaleMode,
  PLAYSTYLE_OPTIONS,
} from '../data/devices';

export interface SensitivityValues {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniperScope: number;
  freeLook: number;
}

export interface SensitivityResult {
  base100: SensitivityValues;
  scaled200: SensitivityValues;
  fireButtonMin: number;
  fireButtonMax: number;
  fireButtonIdeal: number;
  recommendedDpi: string;
  dpiNumeric: number | null;
  dpiNote: string;
  isIOS: boolean;
  tip: string;
}

const RAM_MODIFIER: Record<RamOption, number> = {
  '2GB': 1.06,
  '3GB': 1.04,
  '4GB': 1.02,
  '6GB': 0.99,
  '8GB+': 0.96,
};

const PLAYSTYLE_BASE: Record<PlaystyleId, SensitivityValues> = {
  'one-tap': {
    general: 96,
    redDot: 90,
    scope2x: 78,
    scope4x: 68,
    sniperScope: 52,
    freeLook: 72,
  },
  drag: {
    general: 94,
    redDot: 92,
    scope2x: 84,
    scope4x: 74,
    sniperScope: 48,
    freeLook: 68,
  },
  'no-recoil': {
    general: 86,
    redDot: 80,
    scope2x: 70,
    scope4x: 58,
    sniperScope: 42,
    freeLook: 60,
  },
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(value)));
}

/** Deterministic micro-offset so different models from the same brand feel uniquely tuned */
function modelHashOffset(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 1000;
  }
  return ((hash % 5) - 2) * 0.7; // -1.4 to +1.4
}

export function generateSensitivity(
  brand: PhoneBrand,
  model: PhoneModel,
  ram: RamOption,
  playstyle: PlaystyleId
): SensitivityResult {
  const base = PLAYSTYLE_BASE[playstyle];
  const ramMult = RAM_MODIFIER[ram];
  const deviceMult = model.touchFactor;
  const micro = modelHashOffset(model.id);

  // Compute 100-scale values
  const general100 = clamp(base.general * ramMult * deviceMult + micro, 72, 100);
  const redDot100 = clamp(base.redDot * ramMult * deviceMult + micro * 0.8, 66, 100);
  const scope2x100 = clamp(base.scope2x * (0.5 + ramMult * 0.5) * deviceMult + micro * 0.6, 54, 100);
  const scope4x100 = clamp(base.scope4x * (0.55 + ramMult * 0.45) * deviceMult + micro * 0.5, 44, 96);
  const sniper100 = clamp(base.sniperScope * (0.65 + deviceMult * 0.35) + micro * 0.4, 28, 78);
  const freeLook100 = clamp(base.freeLook * (0.6 + ramMult * 0.4) + micro * 0.6, 48, 96);

  // Free Fire OB44+ 200-scale uses higher precision rather than a raw multiply-by-2
  const to200 = (val: number, boost: number) => clamp(val * 2 - 4 + boost, 40, 200);

  const scaled200: SensitivityValues = {
    general: clamp(general100 === 100 ? 196 + Math.round(micro) : general100 * 2 - 2 + Math.round(micro), 140, 200),
    redDot: to200(redDot100, playstyle === 'one-tap' ? 4 : 2),
    scope2x: to200(scope2x100, playstyle === 'drag' ? 4 : 0),
    scope4x: to200(scope4x100, playstyle === 'no-recoil' ? -2 : 2),
    sniperScope: to200(sniper100, 0),
    freeLook: to200(freeLook100, 2),
  };

  // Fire Button Size kept cleanly inside classic pro range (45% to 55%)
  const styleBtnBase = playstyle === 'one-tap' ? 47 : playstyle === 'drag' ? 50 : 53;
  const screenAdjust = model.screenInches >= 6.7 ? 1 : model.screenInches <= 6.2 ? -1 : 0;
  const ramAdjust = ram === '2GB' || ram === '3GB' ? 1 : ram === '8GB+' ? -1 : 0;
  const idealBtn = clamp(styleBtnBase + screenAdjust + ramAdjust, 45, 55);
  const btnMin = clamp(idealBtn - 2, 44, 53);
  const btnMax = clamp(idealBtn + 2, 47, 56);

  // DPI calculation (with iOS Cursor Speed note for iPhones)
  const isIOS = Boolean(brand.isIOS);
  let recommendedDpi: string;
  let dpiNumeric: number | null = null;
  let dpiNote: string;

  if (isIOS) {
    const cursorSpeed = playstyle === 'one-tap' ? 120 : playstyle === 'drag' ? 112 : 95;
    recommendedDpi = `Default (${cursorSpeed} Speed)`;
    dpiNote = 'iPhone uses Gliding Cursor Speed (Accessibility → Touch → AssistiveTouch) instead of Android DPI.';
  } else {
    const styleDpiBoost = playstyle === 'one-tap' ? 1.48 : playstyle === 'drag' ? 1.38 : 1.24;
    const ramDpiBonus = ram === '2GB' ? 35 : ram === '3GB' ? 25 : ram === '4GB' ? 15 : 0;
    const rawDpi = model.stockDpi * styleDpiBoost + ramDpiBonus + (model.refreshHz >= 120 ? -15 : 15);
    dpiNumeric = Math.min(720, Math.max(440, Math.round(rawDpi / 5) * 5));
    const low = Math.max(420, dpiNumeric - 20);
    const high = Math.min(760, dpiNumeric + 20);
    recommendedDpi = `${low} – ${high}`;
    dpiNote = `Safe jump from stock ~${model.stockDpi} dp for ${model.refreshHz}Hz display. Avoid going above 800 dp.`;
  }

  const tip =
    PLAYSTYLE_OPTIONS.find((p) => p.id === playstyle)?.tip ??
    PLAYSTYLE_OPTIONS[0].tip;

  return {
    base100: {
      general: general100,
      redDot: redDot100,
      scope2x: scope2x100,
      scope4x: scope4x100,
      sniperScope: sniper100,
      freeLook: freeLook100,
    },
    scaled200,
    fireButtonMin: btnMin,
    fireButtonMax: btnMax,
    fireButtonIdeal: idealBtn,
    recommendedDpi,
    dpiNumeric,
    dpiNote,
    isIOS,
    tip,
  };
}

export function buildShareText(params: {
  brandName: string;
  modelName: string;
  ram: RamOption;
  playstyleLabel: string;
  scaleMode: ScaleMode;
  values: SensitivityValues;
  fireButtonIdeal: number;
  fireButtonMin: number;
  fireButtonMax: number;
  recommendedDpi: string;
}): string {
  const {
    brandName,
    modelName,
    ram,
    playstyleLabel,
    scaleMode,
    values,
    fireButtonIdeal,
    fireButtonMin,
    fireButtonMax,
    recommendedDpi,
  } = params;

  const scaleLabel = scaleMode === 200 ? 'New Scale (0–200)' : 'Old Scale (0–100)';

  return [
    `PRO HEADSHOT SENSI — Free Fire`,
    `Phone: ${brandName} ${modelName} (${ram})`,
    `Style: ${playstyleLabel}`,
    `Scale: ${scaleLabel}`,
    ``,
    `General: ${values.general}`,
    `Red Dot: ${values.redDot}`,
    `2x Scope: ${values.scope2x}`,
    `4x Scope: ${values.scope4x}`,
    `Sniper Scope: ${values.sniperScope}`,
    `Free Look: ${values.freeLook}`,
    ``,
    `Best Fire Button Size: ${fireButtonIdeal}% (${fireButtonMin}%–${fireButtonMax}%)`,
    `Recommended DPI: ${recommendedDpi}`,
  ].join('\n');
}
