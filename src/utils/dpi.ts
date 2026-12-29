export type DpiIntensity = 'safe' | 'balanced' | 'aggressive';

export interface CustomDpiResult {
  valid: boolean;
  nativePpi: number;
  estimatedStockDp: number;
  suggestedDpi: number;
  safeRangeMin: number;
  safeRangeMax: number;
  maxSafeLimit: number;
  percentIncrease: number;
  aspectRatioLabel: string;
  tierLabel: string;
  warning: string | null;
  guidance: string;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x || 1;
}

const INTENSITY_MULTIPLIER: Record<DpiIntensity, number> = {
  safe: 1.28,
  balanced: 1.48,
  aggressive: 1.72,
};

export function calculateCustomDpi(params: {
  width: number;
  height: number;
  screenInches: number;
  stockDpiOverride?: number | null;
  intensity: DpiIntensity;
}): CustomDpiResult {
  const { width, height, screenInches, stockDpiOverride, intensity } = params;

  const isValid =
    Number.isFinite(width) &&
    Number.isFinite(height) &&
    width >= 320 &&
    width <= 4000 &&
    height >= 480 &&
    height <= 5000 &&
    Number.isFinite(screenInches) &&
    screenInches >= 4.0 &&
    screenInches <= 14.0;

  if (!isValid) {
    return {
      valid: false,
      nativePpi: 0,
      estimatedStockDp: 360,
      suggestedDpi: 0,
      safeRangeMin: 0,
      safeRangeMax: 0,
      maxSafeLimit: 800,
      percentIncrease: 0,
      aspectRatioLabel: '—',
      tierLabel: 'Invalid',
      warning: 'Enter valid width (320–4000 px), height (480–5000 px), and screen size (4.0–14.0").',
      guidance: 'Check Settings → About Phone → Display to verify your exact screen resolution.',
    };
  }

  const minPx = Math.min(width, height);
  const maxPx = Math.max(width, height);
  const diagonalPx = Math.sqrt(minPx * minPx + maxPx * maxPx);
  const nativePpi = Math.round(diagonalPx / screenInches);

  // Android smallest-width dp approximation based on pixel density bucket
  const densityFactor = Math.max(1.5, Math.min(4.5, nativePpi / 160));
  const rawStockDp = Math.round(minPx / densityFactor);
  const estimatedStockDp =
    stockDpiOverride && Number.isFinite(stockDpiOverride) && stockDpiOverride >= 260 && stockDpiOverride <= 960
      ? Math.round(stockDpiOverride)
      : Math.max(320, Math.min(460, rawStockDp));

  // Resolution tier adjustment: higher-res panels feel slightly slower on default touch scaling
  const tierMult = minPx <= 760 ? 1.06 : minPx <= 1120 ? 1.0 : minPx <= 1280 ? 0.96 : 0.92;
  const maxSafeLimit = minPx <= 760 ? 680 : minPx <= 1120 ? 780 : 880;

  const targetRaw = estimatedStockDp * INTENSITY_MULTIPLIER[intensity] * tierMult;
  const suggestedDpi = Math.min(maxSafeLimit, Math.max(estimatedStockDp + 40, Math.round(targetRaw / 5) * 5));
  const safeRangeMin = Math.max(estimatedStockDp + 25, suggestedDpi - 25);
  const safeRangeMax = Math.min(maxSafeLimit, suggestedDpi + 25);
  const percentIncrease = Math.round(((suggestedDpi - estimatedStockDp) / estimatedStockDp) * 100);

  const divisor = gcd(minPx, maxPx);
  const rW = Math.round(maxPx / divisor);
  const rH = Math.round(minPx / divisor);
  const aspectRatioLabel = rW > 30 ? `${(maxPx / minPx).toFixed(2)}:1` : `${rW}:${rH}`;

  const tierLabel =
    minPx <= 760 ? 'HD / HD+' : minPx <= 1120 ? 'FHD / FHD+' : minPx <= 1280 ? '1.5K' : 'QHD+ / 2K';

  let warning: string | null = null;
  if (suggestedDpi >= maxSafeLimit - 40) {
    warning = `High DPI near ${maxSafeLimit} dp limit — test in steps of +40 dp so icons and text stay readable.`;
  } else if (estimatedStockDp > 600) {
    warning = 'Your entered current DPI is already very high. Resetting closer to 360–411 dp before tuning is safer.';
  }

  const guidance =
    intensity === 'safe'
      ? 'Gentle bump for smooth everyday usage while adding snappier drag headshots.'
      : intensity === 'balanced'
      ? 'Optimal tournament balance between crisp one-tap flicks and readable Android UI.'
      : 'Fastest swipe rotation for close-range shotgun & desert eagle flicks. Revert after gaming if text feels small.';

  return {
    valid: true,
    nativePpi,
    estimatedStockDp,
    suggestedDpi,
    safeRangeMin,
    safeRangeMax,
    maxSafeLimit,
    percentIncrease,
    aspectRatioLabel,
    tierLabel,
    warning,
    guidance,
  };
}
