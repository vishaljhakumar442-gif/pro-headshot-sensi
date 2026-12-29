export type RamOption = '2GB' | '3GB' | '4GB' | '6GB' | '8GB+';

export type PlaystyleId = 'one-tap' | 'drag' | 'no-recoil';

export type ScaleMode = 100 | 200;

export interface PhoneModel {
  id: string;
  name: string;
  refreshHz: number;
  widthPx: number;
  heightPx: number;
  screenInches: number;
  /** Subtle tuning multiplier representing display touch response & weight (0.94 - 1.05) */
  touchFactor: number;
  /** Typical stock smallest width in Android Developer Options (or base equivalent for iOS) */
  stockDpi: number;
}

export interface PhoneBrand {
  id: string;
  name: string;
  isIOS?: boolean;
  models: PhoneModel[];
}

export interface PlaystyleOption {
  id: PlaystyleId;
  label: string;
  shortDesc: string;
  tip: string;
}

export const RAM_OPTIONS: RamOption[] = ['2GB', '3GB', '4GB', '6GB', '8GB+'];

export const PLAYSTYLE_OPTIONS: PlaystyleOption[] = [
  {
    id: 'one-tap',
    label: 'One-Tap Headshot',
    shortDesc: 'Crisp single-shot flicks for M1887, Desert Eagle & Woodpecker',
    tip: 'Keep the crosshair slightly above chest level before flicking straight up with a quick J-drag release.',
  },
  {
    id: 'drag',
    label: 'Drag Headshot',
    shortDesc: 'Smooth upward drag tracking for SMG & AR close-mid fights',
    tip: 'Pull the fire button steadily toward the enemy shoulder line when firing MP40, UMP, or M1014.',
  },
  {
    id: 'no-recoil',
    label: 'No-Recoil',
    shortDesc: 'Stable laser spray control for mid & long-range scopes',
    tip: 'Use controlled 5–7 bullet bursts and crouch briefly while holding 2x or 4x scopes for tighter grouping.',
  },
];

export const PHONE_BRANDS: PhoneBrand[] = [
  {
    id: 'redmi',
    name: 'Redmi',
    models: [
      { id: 'redmi-note-13-pro', name: 'Note 13 Pro 5G', refreshHz: 120, widthPx: 1220, heightPx: 2712, screenInches: 6.67, touchFactor: 0.98, stockDpi: 392 },
      { id: 'redmi-note-13', name: 'Note 13 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.99, stockDpi: 392 },
      { id: 'redmi-note-12-pro', name: 'Note 12 Pro 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.99, stockDpi: 392 },
      { id: 'redmi-note-12', name: 'Note 12 4G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 1.0, stockDpi: 392 },
      { id: 'redmi-note-11', name: 'Note 11', refreshHz: 90, widthPx: 1080, heightPx: 2400, screenInches: 6.43, touchFactor: 1.01, stockDpi: 392 },
      { id: 'redmi-note-10-pro', name: 'Note 10 Pro', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.99, stockDpi: 392 },
      { id: 'redmi-13c', name: '13C / 13C 5G', refreshHz: 90, widthPx: 720, heightPx: 1600, screenInches: 6.74, touchFactor: 1.03, stockDpi: 360 },
      { id: 'redmi-12', name: '12 5G', refreshHz: 90, widthPx: 1080, heightPx: 2460, screenInches: 6.79, touchFactor: 1.02, stockDpi: 392 },
      { id: 'redmi-9-power', name: '9 Power / 9 Prime', refreshHz: 60, widthPx: 1080, heightPx: 2340, screenInches: 6.53, touchFactor: 1.04, stockDpi: 392 },
      { id: 'redmi-a3', name: 'A3 / A2', refreshHz: 90, widthPx: 720, heightPx: 1650, screenInches: 6.71, touchFactor: 1.04, stockDpi: 360 },
    ],
  },
  {
    id: 'realme',
    name: 'Realme',
    models: [
      { id: 'realme-gt-6t', name: 'GT 6T / GT 6', refreshHz: 120, widthPx: 1264, heightPx: 2780, screenInches: 6.78, touchFactor: 0.96, stockDpi: 411 },
      { id: 'realme-narzo-70-pro', name: 'Narzo 70 Pro 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.98, stockDpi: 392 },
      { id: 'realme-narzo-60', name: 'Narzo 60 / 60x', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.72, touchFactor: 0.99, stockDpi: 392 },
      { id: 'realme-p1', name: 'P1 / P1 Pro 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.98, stockDpi: 392 },
      { id: 'realme-12-pro', name: '12 Pro / 12 Pro+', refreshHz: 120, widthPx: 1080, heightPx: 2412, screenInches: 6.7, touchFactor: 0.98, stockDpi: 392 },
      { id: 'realme-11x', name: '11x / 11 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.72, touchFactor: 1.0, stockDpi: 392 },
      { id: 'realme-c67', name: 'C67 / C55', refreshHz: 90, widthPx: 1080, heightPx: 2400, screenInches: 6.72, touchFactor: 1.02, stockDpi: 360 },
      { id: 'realme-c53', name: 'C53 / C35', refreshHz: 90, widthPx: 720, heightPx: 1600, screenInches: 6.74, touchFactor: 1.03, stockDpi: 360 },
      { id: 'realme-9i', name: '9i / 8i', refreshHz: 90, widthPx: 1080, heightPx: 2412, screenInches: 6.6, touchFactor: 1.01, stockDpi: 360 },
    ],
  },
  {
    id: 'samsung',
    name: 'Samsung',
    models: [
      { id: 'samsung-s24-ultra', name: 'Galaxy S24 Ultra', refreshHz: 120, widthPx: 1440, heightPx: 3120, screenInches: 6.8, touchFactor: 0.95, stockDpi: 411 },
      { id: 'samsung-s23-fe', name: 'Galaxy S23 / S23 FE', refreshHz: 120, widthPx: 1080, heightPx: 2340, screenInches: 6.4, touchFactor: 0.96, stockDpi: 411 },
      { id: 'samsung-a55', name: 'Galaxy A55 / A54 5G', refreshHz: 120, widthPx: 1080, heightPx: 2340, screenInches: 6.6, touchFactor: 0.98, stockDpi: 411 },
      { id: 'samsung-a35', name: 'Galaxy A35 / A34 5G', refreshHz: 120, widthPx: 1080, heightPx: 2340, screenInches: 6.6, touchFactor: 0.99, stockDpi: 384 },
      { id: 'samsung-m34', name: 'Galaxy M34 / M35 5G', refreshHz: 120, widthPx: 1080, heightPx: 2340, screenInches: 6.5, touchFactor: 1.0, stockDpi: 384 },
      { id: 'samsung-f15', name: 'Galaxy F15 / A15 5G', refreshHz: 90, widthPx: 1080, heightPx: 2340, screenInches: 6.5, touchFactor: 1.01, stockDpi: 384 },
      { id: 'samsung-a14', name: 'Galaxy A14 / F14', refreshHz: 90, widthPx: 1080, heightPx: 2408, screenInches: 6.6, touchFactor: 1.02, stockDpi: 384 },
      { id: 'samsung-m12', name: 'Galaxy M12 / A12', refreshHz: 90, widthPx: 720, heightPx: 1600, screenInches: 6.5, touchFactor: 1.04, stockDpi: 360 },
      { id: 'samsung-a05', name: 'Galaxy A05 / A04s', refreshHz: 90, widthPx: 720, heightPx: 1600, screenInches: 6.7, touchFactor: 1.04, stockDpi: 360 },
    ],
  },
  {
    id: 'vivo',
    name: 'Vivo',
    models: [
      { id: 'vivo-v30-pro', name: 'V30 / V30 Pro', refreshHz: 120, widthPx: 1260, heightPx: 2800, screenInches: 6.78, touchFactor: 0.97, stockDpi: 411 },
      { id: 'vivo-t3-pro', name: 'T3 Pro / T3 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.98, stockDpi: 392 },
      { id: 'vivo-t2x', name: 'T2x / T2 5G', refreshHz: 90, widthPx: 1080, heightPx: 2408, screenInches: 6.58, touchFactor: 1.01, stockDpi: 392 },
      { id: 'vivo-y200', name: 'Y200 / Y200e 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.99, stockDpi: 392 },
      { id: 'vivo-y28', name: 'Y28 / Y27', refreshHz: 90, widthPx: 720, heightPx: 1612, screenInches: 6.56, touchFactor: 1.02, stockDpi: 360 },
      { id: 'vivo-y21', name: 'Y21 / Y22', refreshHz: 60, widthPx: 720, heightPx: 1600, screenInches: 6.51, touchFactor: 1.04, stockDpi: 360 },
      { id: 'vivo-y16', name: 'Y16 / Y15s', refreshHz: 60, widthPx: 720, heightPx: 1600, screenInches: 6.51, touchFactor: 1.05, stockDpi: 360 },
      { id: 'vivo-v29', name: 'V29 / V29e', refreshHz: 120, widthPx: 1260, heightPx: 2800, screenInches: 6.78, touchFactor: 0.97, stockDpi: 411 },
    ],
  },
  {
    id: 'oppo',
    name: 'Oppo',
    models: [
      { id: 'oppo-reno-12', name: 'Reno 12 / 12 Pro 5G', refreshHz: 120, widthPx: 1080, heightPx: 2412, screenInches: 6.7, touchFactor: 0.97, stockDpi: 392 },
      { id: 'oppo-reno-11', name: 'Reno 11 / 11F 5G', refreshHz: 120, widthPx: 1080, heightPx: 2412, screenInches: 6.7, touchFactor: 0.98, stockDpi: 392 },
      { id: 'oppo-f27-pro', name: 'F27 Pro+ / F25 Pro', refreshHz: 120, widthPx: 1080, heightPx: 2412, screenInches: 6.7, touchFactor: 0.98, stockDpi: 392 },
      { id: 'oppo-k12x', name: 'K12x / A79 5G', refreshHz: 120, widthPx: 720, heightPx: 1604, screenInches: 6.67, touchFactor: 1.01, stockDpi: 360 },
      { id: 'oppo-a78', name: 'A78 / A77s', refreshHz: 90, widthPx: 1080, heightPx: 2400, screenInches: 6.43, touchFactor: 1.01, stockDpi: 384 },
      { id: 'oppo-a59', name: 'A59 / A58 5G', refreshHz: 90, widthPx: 720, heightPx: 1612, screenInches: 6.56, touchFactor: 1.03, stockDpi: 360 },
      { id: 'oppo-a18', name: 'A18 / A17k', refreshHz: 90, widthPx: 720, heightPx: 1612, screenInches: 6.56, touchFactor: 1.04, stockDpi: 360 },
      { id: 'oppo-a3x', name: 'A3x / A3 5G', refreshHz: 90, widthPx: 720, heightPx: 1604, screenInches: 6.67, touchFactor: 1.03, stockDpi: 360 },
    ],
  },
  {
    id: 'poco',
    name: 'Poco',
    models: [
      { id: 'poco-f6', name: 'F6 / F6 Pro 5G', refreshHz: 120, widthPx: 1220, heightPx: 2712, screenInches: 6.67, touchFactor: 0.95, stockDpi: 411 },
      { id: 'poco-x6-pro', name: 'X6 Pro / X6 5G', refreshHz: 120, widthPx: 1220, heightPx: 2712, screenInches: 6.67, touchFactor: 0.96, stockDpi: 411 },
      { id: 'poco-x5-pro', name: 'X5 Pro / X5 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.98, stockDpi: 392 },
      { id: 'poco-f5', name: 'F5 / F4 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.96, stockDpi: 392 },
      { id: 'poco-m6-pro', name: 'M6 Pro / M6 5G', refreshHz: 90, widthPx: 1080, heightPx: 2460, screenInches: 6.79, touchFactor: 1.01, stockDpi: 392 },
      { id: 'poco-m5', name: 'M5 / M4 Pro', refreshHz: 90, widthPx: 1080, heightPx: 2408, screenInches: 6.58, touchFactor: 1.01, stockDpi: 392 },
      { id: 'poco-c65', name: 'C65 / C61 / C55', refreshHz: 90, widthPx: 720, heightPx: 1600, screenInches: 6.74, touchFactor: 1.03, stockDpi: 360 },
      { id: 'poco-x3-pro', name: 'X3 Pro / X3', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.98, stockDpi: 392 },
    ],
  },
  {
    id: 'iphone',
    name: 'iPhone',
    isIOS: true,
    models: [
      { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', refreshHz: 120, widthPx: 1320, heightPx: 2868, screenInches: 6.9, touchFactor: 0.94, stockDpi: 440 },
      { id: 'iphone-16', name: 'iPhone 16 / 16 Plus', refreshHz: 60, widthPx: 1179, heightPx: 2556, screenInches: 6.1, touchFactor: 0.96, stockDpi: 393 },
      { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro / Max', refreshHz: 120, widthPx: 1290, heightPx: 2796, screenInches: 6.7, touchFactor: 0.94, stockDpi: 430 },
      { id: 'iphone-15', name: 'iPhone 15 / 15 Plus', refreshHz: 60, widthPx: 1179, heightPx: 2556, screenInches: 6.1, touchFactor: 0.96, stockDpi: 393 },
      { id: 'iphone-14-pro', name: 'iPhone 14 Pro / Max', refreshHz: 120, widthPx: 1179, heightPx: 2556, screenInches: 6.1, touchFactor: 0.94, stockDpi: 393 },
      { id: 'iphone-14', name: 'iPhone 14 / 13', refreshHz: 60, widthPx: 1170, heightPx: 2532, screenInches: 6.1, touchFactor: 0.97, stockDpi: 390 },
      { id: 'iphone-12', name: 'iPhone 12 / 12 Mini', refreshHz: 60, widthPx: 1170, heightPx: 2532, screenInches: 6.1, touchFactor: 0.97, stockDpi: 390 },
      { id: 'iphone-11', name: 'iPhone 11 / XR', refreshHz: 60, widthPx: 828, heightPx: 1792, screenInches: 6.1, touchFactor: 0.99, stockDpi: 414 },
      { id: 'iphone-8-plus', name: 'iPhone 8 Plus / SE', refreshHz: 60, widthPx: 1080, heightPx: 1920, screenInches: 5.5, touchFactor: 0.98, stockDpi: 414 },
    ],
  },
  {
    id: 'infinix',
    name: 'Infinix',
    models: [
      { id: 'infinix-gt-20-pro', name: 'GT 20 Pro 5G', refreshHz: 144, widthPx: 1080, heightPx: 2436, screenInches: 6.78, touchFactor: 0.95, stockDpi: 411 },
      { id: 'infinix-gt-10-pro', name: 'GT 10 Pro 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.97, stockDpi: 392 },
      { id: 'infinix-note-40-pro', name: 'Note 40 / 40 Pro', refreshHz: 120, widthPx: 1080, heightPx: 2436, screenInches: 6.78, touchFactor: 0.99, stockDpi: 392 },
      { id: 'infinix-note-30', name: 'Note 30 5G', refreshHz: 120, widthPx: 1080, heightPx: 2460, screenInches: 6.78, touchFactor: 1.0, stockDpi: 392 },
      { id: 'infinix-hot-40-pro', name: 'Hot 40 Pro / 40i', refreshHz: 120, widthPx: 1080, heightPx: 2460, screenInches: 6.78, touchFactor: 1.01, stockDpi: 360 },
      { id: 'infinix-hot-30', name: 'Hot 30 / 30i', refreshHz: 90, widthPx: 1080, heightPx: 2460, screenInches: 6.78, touchFactor: 1.02, stockDpi: 360 },
      { id: 'infinix-smart-8', name: 'Smart 8 / Smart 7', refreshHz: 90, widthPx: 720, heightPx: 1612, screenInches: 6.6, touchFactor: 1.04, stockDpi: 360 },
    ],
  },
  {
    id: 'oneplus',
    name: 'OnePlus',
    models: [
      { id: 'oneplus-12r', name: '12 / 12R 5G', refreshHz: 120, widthPx: 1264, heightPx: 2780, screenInches: 6.78, touchFactor: 0.95, stockDpi: 411 },
      { id: 'oneplus-11r', name: '11 / 11R 5G', refreshHz: 120, widthPx: 1240, heightPx: 2772, screenInches: 6.74, touchFactor: 0.96, stockDpi: 411 },
      { id: 'oneplus-nord-4', name: 'Nord 4 / Nord CE 4', refreshHz: 120, widthPx: 1240, heightPx: 2772, screenInches: 6.74, touchFactor: 0.97, stockDpi: 411 },
      { id: 'oneplus-nord-ce-3-lite', name: 'Nord CE 3 Lite', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.72, touchFactor: 0.99, stockDpi: 392 },
      { id: 'oneplus-nord-2t', name: 'Nord 2T / Nord CE 2', refreshHz: 90, widthPx: 1080, heightPx: 2400, screenInches: 6.43, touchFactor: 0.99, stockDpi: 411 },
    ],
  },
  {
    id: 'iqoo',
    name: 'iQOO',
    models: [
      { id: 'iqoo-neo-9-pro', name: 'Neo 9 Pro / Neo 7 Pro', refreshHz: 144, widthPx: 1260, heightPx: 2800, screenInches: 6.78, touchFactor: 0.94, stockDpi: 411 },
      { id: 'iqoo-z9', name: 'Z9 / Z9s Pro 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.97, stockDpi: 392 },
      { id: 'iqoo-z7-pro', name: 'Z7 Pro / Z7s 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.78, touchFactor: 0.98, stockDpi: 392 },
      { id: 'iqoo-z9x', name: 'Z9x / Z6 Lite', refreshHz: 120, widthPx: 1080, heightPx: 2408, screenInches: 6.72, touchFactor: 1.0, stockDpi: 392 },
    ],
  },
  {
    id: 'motorola',
    name: 'Motorola',
    models: [
      { id: 'moto-edge-50-fusion', name: 'Edge 50 Fusion / Pro', refreshHz: 144, widthPx: 1080, heightPx: 2400, screenInches: 6.7, touchFactor: 0.96, stockDpi: 411 },
      { id: 'moto-g85', name: 'Moto G85 / G84 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.67, touchFactor: 0.98, stockDpi: 392 },
      { id: 'moto-g64', name: 'Moto G64 / G54 5G', refreshHz: 120, widthPx: 1080, heightPx: 2400, screenInches: 6.5, touchFactor: 0.99, stockDpi: 392 },
      { id: 'moto-g34', name: 'Moto G34 / G24 Power', refreshHz: 120, widthPx: 720, heightPx: 1600, screenInches: 6.5, touchFactor: 1.02, stockDpi: 360 },
    ],
  },
];

export const COMMON_RESOLUTIONS = [
  { label: 'HD+', width: 720, height: 1600, inches: 6.56 },
  { label: 'FHD+', width: 1080, height: 2400, inches: 6.67 },
  { label: '1.5K', width: 1220, height: 2712, inches: 6.67 },
  { label: 'QHD+', width: 1440, height: 3200, inches: 6.8 },
];

export function findBrandAndModel(brandId: string, modelId: string): {
  brand: PhoneBrand;
  model: PhoneModel;
} {
  const brand = PHONE_BRANDS.find((b) => b.id === brandId) ?? PHONE_BRANDS[0];
  const model = brand.models.find((m) => m.id === modelId) ?? brand.models[0];
  return { brand, model };
}
