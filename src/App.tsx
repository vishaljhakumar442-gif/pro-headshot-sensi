import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Crosshair,
  MessageCircle,
  Zap,
} from 'lucide-react';
import {
  PHONE_BRANDS,
  PLAYSTYLE_OPTIONS,
  PlaystyleId,
  RAM_OPTIONS,
  RamOption,
  ScaleMode,
  findBrandAndModel,
} from './data/devices';
import {
  buildShareText,
  generateSensitivity,
} from './utils/sensitivity';
import { DeviceSelector } from './components/DeviceSelector';
import { SensitivityCard } from './components/SensitivityCard';
import { TipsPanel } from './components/TipsPanel';
import { CustomDpiCalculator } from './components/CustomDpiCalculator';
import { SavedPreset, SavedPresets } from './components/SavedPresets';

const STORAGE_LAST_KEY = 'pro_headshot_sensi_last_v1';
const STORAGE_PRESETS_KEY = 'pro_headshot_sensi_presets_v1';
const LOGO_SRC = '/assets/aistudio/1798441766949_63beb045.png';
const UNLOCK_CODE = 'Vishu11';
const WHATSAPP_NUMBER = '918383984480';
const UPI_ID = '8743885542@fam';
const UNLOCK_PRICE = 25;



interface StoredSelection {
  brandId: string;
  modelId: string;
  ram: RamOption;
  playstyle: PlaystyleId;
  scaleMode: ScaleMode;
}

function loadLastSelection(): StoredSelection {
  const fallback: StoredSelection = {
    brandId: 'redmi',
    modelId: 'redmi-note-13-pro',
    ram: '6GB',
    playstyle: 'one-tap',
    scaleMode: 200,
  };
  try {
    const raw = localStorage.getItem(STORAGE_LAST_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredSelection>;
    const { brand, model } = findBrandAndModel(
      parsed.brandId ?? fallback.brandId,
      parsed.modelId ?? fallback.modelId
    );
    const ram = RAM_OPTIONS.includes(parsed.ram as RamOption)
      ? (parsed.ram as RamOption)
      : fallback.ram;
    const playstyle = PLAYSTYLE_OPTIONS.some((p) => p.id === parsed.playstyle)
      ? (parsed.playstyle as PlaystyleId)
      : fallback.playstyle;
    const scaleMode: ScaleMode = parsed.scaleMode === 100 ? 100 : 200;
    return { brandId: brand.id, modelId: model.id, ram, playstyle, scaleMode };
  } catch {
    return fallback;
  }
}

function loadSavedPresets(): SavedPreset[] {
  try {
    const raw = localStorage.getItem(STORAGE_PRESETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const initial = useMemo(() => loadLastSelection(), []);

  const [brandId, setBrandId] = useState<string>(initial.brandId);
  const [modelId, setModelId] = useState<string>(initial.modelId);
  const [ram, setRam] = useState<RamOption>(initial.ram);
  const [playstyle, setPlaystyle] = useState<PlaystyleId>(initial.playstyle);
  const [scaleMode, setScaleMode] = useState<ScaleMode>(initial.scaleMode);

  // Active generated snapshot (updates instantly when user clicks Generate Sensitivity)
  const [generatedSnapshot, setGeneratedSnapshot] = useState(() => {
    const { brand, model } = findBrandAndModel(initial.brandId, initial.modelId);
    return {
      brand,
      model,
      ram: initial.ram,
      playstyle: initial.playstyle,
      result: generateSensitivity(brand, model, initial.ram, initial.playstyle),
    };
  });

  const [animKey, setAnimKey] = useState<number>(1);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [logoError, setLogoError] = useState<boolean>(false);
  const [presets, setPresets] = useState<SavedPreset[]>(() => loadSavedPresets());
  const [toast, setToast] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const { brand: selectedBrand, model: selectedModel } = useMemo(
    () => findBrandAndModel(brandId, modelId),
    [brandId, modelId]
  );

  // Persist last selection locally
  useEffect(() => {
    try {
      const payload: StoredSelection = { brandId, modelId, ram, playstyle, scaleMode };
      localStorage.setItem(STORAGE_LAST_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [brandId, modelId, ram, playstyle, scaleMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PRESETS_KEY, JSON.stringify(presets));
    } catch {
      // Ignore storage quota errors
    }
  }, [presets]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2200);
  };

  const handleBrandChange = (nextBrandId: string) => {
    const nextBrand = PHONE_BRANDS.find((b) => b.id === nextBrandId) ?? PHONE_BRANDS[0];
    setBrandId(nextBrand.id);
    setModelId(nextBrand.models[0].id);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    const nextResult = generateSensitivity(selectedBrand, selectedModel, ram, playstyle);

    window.setTimeout(() => {
      setGeneratedSnapshot({
        brand: selectedBrand,
        model: selectedModel,
        ram,
        playstyle,
        result: nextResult,
      });
      setAnimKey((prev) => prev + 1);
      setIsGenerating(false);
      showToast(`Generated for ${selectedBrand.name} ${selectedModel.name}`);

      // Smoothly bring results into view on narrow mobile screens
      if (window.innerWidth < 1024 && resultsRef.current) {
        resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 160);
  };

  const isDirty =
    generatedSnapshot.brand.id !== selectedBrand.id ||
    generatedSnapshot.model.id !== selectedModel.id ||
    generatedSnapshot.ram !== ram ||
    generatedSnapshot.playstyle !== playstyle;

  const activeValues =
    scaleMode === 200
      ? generatedSnapshot.result.scaled200
      : generatedSnapshot.result.base100;

  const activePlaystyleLabel =
    PLAYSTYLE_OPTIONS.find((p) => p.id === generatedSnapshot.playstyle)?.label ??
    'One-Tap Headshot';

  const shareText = useMemo(
    () =>
      buildShareText({
        brandName: generatedSnapshot.brand.name,
        modelName: generatedSnapshot.model.name,
        ram: generatedSnapshot.ram,
        playstyleLabel: activePlaystyleLabel,
        scaleMode,
        values: activeValues,
        fireButtonIdeal: generatedSnapshot.result.fireButtonIdeal,
        fireButtonMin: generatedSnapshot.result.fireButtonMin,
        fireButtonMax: generatedSnapshot.result.fireButtonMax,
        recommendedDpi: generatedSnapshot.result.recommendedDpi,
      }),
    [generatedSnapshot, activePlaystyleLabel, scaleMode, activeValues]
  );

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleCopySettings = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedAll(true);
    showToast('Sensitivity copied! Ready to paste on WhatsApp');
    window.setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleSavePreset = () => {
    const newId = `${generatedSnapshot.brand.id}-${generatedSnapshot.model.id}-${generatedSnapshot.ram}-${generatedSnapshot.playstyle}-${scaleMode}`;
    const alreadyExists = presets.some((p) => p.id === newId);
    if (alreadyExists) {
      showToast('This setup is already in Saved Setups');
      return;
    }

    const nextPreset: SavedPreset = {
      id: newId,
      brandId: generatedSnapshot.brand.id,
      brandName: generatedSnapshot.brand.name,
      modelId: generatedSnapshot.model.id,
      modelName: generatedSnapshot.model.name,
      ram: generatedSnapshot.ram,
      playstyle: generatedSnapshot.playstyle,
      playstyleLabel: activePlaystyleLabel,
      scaleMode,
      general: activeValues.general,
      redDot: activeValues.redDot,
      fireButtonIdeal: generatedSnapshot.result.fireButtonIdeal,
      savedAt: new Date().toISOString(),
    };

    setPresets((prev) => [nextPreset, ...prev].slice(0, 6));
    showToast(`Saved ${generatedSnapshot.brand.name} ${generatedSnapshot.model.name}`);
  };

  const handleLoadPreset = (preset: SavedPreset) => {
    const { brand, model } = findBrandAndModel(preset.brandId, preset.modelId);
    setBrandId(brand.id);
    setModelId(model.id);
    setRam(preset.ram);
    setPlaystyle(preset.playstyle);
    setScaleMode(preset.scaleMode);
    setGeneratedSnapshot({
      brand,
      model,
      ram: preset.ram,
      playstyle: preset.playstyle,
      result: generateSensitivity(brand, model, preset.ram, preset.playstyle),
    });
    setAnimKey((prev) => prev + 1);
    showToast(`Loaded ${brand.name} ${model.name}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeletePreset = (id: string) => {
    setPresets((prev) => prev.filter((p) => p.id !== id));
    showToast('Removed saved setup');
  };

  const jumpToDpiCalc = () => {
    const el = document.getElementById('dpi-calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const sensitivityCards: {
    label: string;
    subtitle: string;
    value: number;
    accent: 'red' | 'pink' | 'blend';
  }[] = [
    {
      label: 'General',
      subtitle: 'Camera & fast 360° flicks',
      value: activeValues.general,
      accent: 'red',
    },
    {
      label: 'Red Dot',
      subtitle: 'Close-range headshot lock',
      value: activeValues.redDot,
      accent: 'pink',
    },
    {
      label: '2x Scope',
      subtitle: 'Mid-range SMG & AR drag',
      value: activeValues.scope2x,
      accent: 'blend',
    },
    {
      label: '4x Scope',
      subtitle: 'Long-range spray stability',
      value: activeValues.scope4x,
      accent: 'red',
    },
    {
      label: 'Sniper Scope',
      subtitle: 'AWM / M82B quick scope',
      value: activeValues.sniperScope,
      accent: 'pink',
    },
    {
      label: 'Free Look',
      subtitle: 'Sprint & enemy spotting',
      value: activeValues.freeLook,
      accent: 'blend',
    },
  ];

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Compact Sticky Top Bar (56px — well below 15% mobile height cap) */}
      <header className="sticky top-0 z-40 h-14 bg-[#060608]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 min-w-0 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e93]/50 rounded-lg"
          >
            {logoError ? (
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff2442] to-[#ff2e93] flex items-center justify-center shrink-0">
                <Crosshair className="w-4 h-4 text-white" aria-hidden="true" />
              </span>
            ) : (
              <img
                src={LOGO_SRC}
                alt="Pro Headshot Sensi logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-8 h-8 rounded-lg object-cover shrink-0 ring-1 ring-[#ff2442]/40"
              />
            )}
            <span
              className="text-xl font-extrabold tracking-tight text-white uppercase leading-none whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Pro Headshot Sensi
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#a3a3b4]">
            <a
              href="#generator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Generator
            </a>
            <a
              href="#dpi-calculator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              DPI Calculator
            </a>
            <a
              href="#saved-setups"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Saved Setups
            </a>
          </nav>

          <button
            type="button"
            onClick={handleCopySettings}
            className="min-h-[38px] px-3.5 rounded-xl bg-gradient-to-r from-[#ff2442] to-[#ff2e93] hover:brightness-110 active:scale-[0.97] text-xs font-bold text-white transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedAll ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-10 space-y-10 sm:space-y-14">
        {/* Compact Hero + Main Sensitivity Generator */}
        <section id="generator" className="scroll-mt-20">
          {/* Hero Header */}
          <div className="flex items-center gap-4 sm:gap-5 mb-6 sm:mb-8">
            <div className="hidden sm:block w-16 h-16 lg:w-20 lg:h-20 rounded-2xl overflow-hidden shrink-0 ring-1 ring-[#ff2442]/45 shadow-[0_10px_30px_rgba(255,36,66,0.22)]">
              {logoError ? (
                <div className="w-full h-full bg-gradient-to-br from-[#ff2442] to-[#ff2e93] flex items-center justify-center">
                  <Crosshair className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
              ) : (
                <img
                  src={LOGO_SRC}
                  alt="Sensi Pro icon"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="min-w-0">
              <h1
                className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-[0.95] text-balance"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Free Fire{' '}
                <span className="bg-gradient-to-r from-[#ff2442] to-[#ff2e93] bg-clip-text text-transparent">
                  Headshot Sensitivity
                </span>{' '}
                Generator
              </h1>
              <p className="mt-2 text-sm text-[#9c9cac] max-w-2xl leading-relaxed">
                Pick your phone model, RAM, and playstyle to get tuned sensitivity values for both the Old (100) and New (200) scales, plus Fire Button Size and DPI guidance.
              </p>
            </div>
          </div>

          {/* 2-Column Command Grid (Desktop) / Single Column Stack (Mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT: Configurator Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl bg-[#0f0f15] border border-white/[0.09] p-5 sm:p-6 space-y-6">
              {/* 1. Brand & Model Dropdowns */}
              <DeviceSelector
                selectedBrand={selectedBrand}
                selectedModel={selectedModel}
                onBrandChange={handleBrandChange}
                onModelChange={setModelId}
              />

              {/* 2. RAM Selection Buttons */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-[#d4d4dc]">
                    2. Phone RAM
                  </span>
                  <span className="text-xs text-[#8f8fa0]">Selected: {ram}</span>
                </div>
                <div
                  className="grid grid-cols-5 gap-2"
                  role="radiogroup"
                  aria-label="Phone RAM"
                >
                  {RAM_OPTIONS.map((option) => {
                    const active = ram === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setRam(option)}
                        className={`min-h-[46px] rounded-xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap px-1 ${
                          active
                            ? 'bg-gradient-to-br from-[#ff2442] to-[#ff2e93] text-white shadow-[0_6px_20px_rgba(255,36,66,0.35)]'
                            : 'bg-[#16161e] border border-white/[0.09] text-[#b4b4c4] hover:border-[#ff2442]/50 hover:text-white'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Playstyle Selection Buttons */}
              <div className="space-y-2.5">
                <span className="block text-xs font-semibold tracking-wide text-[#d4d4dc]">
                  3. Playstyle
                </span>
                <div
                  className="grid grid-cols-1 gap-2"
                  role="radiogroup"
                  aria-label="Playstyle"
                >
                  {PLAYSTYLE_OPTIONS.map((option) => {
                    const active = playstyle === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setPlaystyle(option.id)}
                        className={`min-h-[54px] w-full rounded-xl border px-4 py-2.5 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          active
                            ? 'bg-gradient-to-r from-[#ff2442]/20 to-[#ff2e93]/20 border-[#ff2e93] text-white'
                            : 'bg-[#16161e] border-white/[0.09] text-[#c7c7d6] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block text-sm font-bold leading-snug whitespace-nowrap">
                            {option.label}
                          </span>
                          <span className="block text-[11px] text-[#9191a3] leading-snug mt-0.5">
                            {option.shortDesc}
                          </span>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? 'border-[#ff2e93] bg-[#ff2e93]'
                              : 'border-white/25 bg-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          {active && <span className="w-2 h-2 rounded-full bg-white" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Primary Generate CTA Button */}
              <div className="pt-1 space-y-2">
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full min-h-[54px] rounded-xl bg-gradient-to-r from-[#ff2442] via-[#ff1f6b] to-[#ff2e93] hover:brightness-110 active:scale-[0.98] disabled:opacity-75 text-white font-extrabold uppercase tracking-wider text-base sm:text-lg shadow-[0_10px_28px_rgba(255,36,66,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <Zap className="w-5 h-5 fill-current" aria-hidden="true" />
                  {isGenerating ? 'Generating...' : 'Generate Sensitivity'}
                </button>
                {isDirty && (
                  <p className="text-center text-[11px] text-[#ff8aa8]">
                    Selection changed — tap Generate Sensitivity to update cards
                  </p>
                )}
              </div>
            </div>

            {/* RIGHT: Results Panel */}
            <div ref={resultsRef} className="lg:col-span-7 scroll-mt-20 space-y-5">
              {/* Active Setup Header + 100/200 Scale Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div className="min-w-0">
                  <h2
                    className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white leading-none truncate"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {generatedSnapshot.brand.name} {generatedSnapshot.model.name}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#9c9cac]">
                    {generatedSnapshot.ram} RAM · {activePlaystyleLabel} · Max {scaleMode}
                  </p>
                </div>

                {/* Purana Scale (100) / Naya Scale (200) Toggle */}
                <div
                  className="inline-flex items-center p-1 rounded-xl bg-[#14141c] border border-white/[0.09] self-start sm:self-auto shrink-0"
                  role="group"
                  aria-label="Sensitivity scale mode"
                >
                  <button
                    type="button"
                    onClick={() => setScaleMode(100)}
                    className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      scaleMode === 100
                        ? 'bg-[#ff2442] text-white shadow-[0_4px_14px_rgba(255,36,66,0.35)]'
                        : 'text-[#a3a3b4] hover:text-white'
                    }`}
                  >
                    Old Scale (100)
                  </button>
                  <button
                    type="button"
                    onClick={() => setScaleMode(200)}
                    className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      scaleMode === 200
                        ? 'bg-gradient-to-r from-[#ff2442] to-[#ff2e93] text-white shadow-[0_4px_14px_rgba(255,46,147,0.35)]'
                        : 'text-[#a3a3b4] hover:text-white'
                    }`}
                  >
                    New Scale (200)
                  </button>
                </div>
              </div>

              {/* 6 Sensitivity Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {sensitivityCards.map((card, index) => (
                  <SensitivityCard
                    key={card.label}
                    label={card.label}
                    subtitle={card.subtitle}
                    value={card.value}
                    scaleMode={scaleMode}
                    animKey={animKey}
                    index={index}
                    accent={card.accent}
                  />
                ))}
              </div>

              {/* Best Fire Button Size + Recommended DPI Tip Box */}
              <TipsPanel
                result={generatedSnapshot.result}
                onJumpToDpiCalc={jumpToDpiCalc}
              />

              {/* Copy Settings + WhatsApp Share + Save Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopySettings}
                  className="sm:col-span-5 min-h-[50px] rounded-xl bg-gradient-to-r from-[#ff2442] to-[#ff2e93] hover:brightness-110 active:scale-[0.98] text-sm font-bold text-white shadow-[0_8px_22px_rgba(255,36,66,0.32)] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  {copiedAll ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Copied All Settings
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copy Settings
                    </>
                  )}
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-4 min-h-[50px] rounded-xl bg-[#16161e] border border-[#25d366]/45 hover:bg-[#25d366]/15 hover:border-[#25d366] text-sm font-bold text-[#6df09c] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Share
                </a>

                <button
                  type="button"
                  onClick={handleSavePreset}
                  className="sm:col-span-3 min-h-[50px] rounded-xl bg-[#16161e] border border-white/[0.1] hover:border-[#f5b942]/60 text-sm font-semibold text-[#e6e6ef] transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Bookmark className="w-4 h-4 text-[#f5b942]" aria-hidden="true" />
                  Save
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Custom DPI Calculation Tool Section */}
        <CustomDpiCalculator
          selectedBrand={selectedBrand}
          selectedModel={selectedModel}
          onNotify={showToast}
        />

        {/* Saved Setups Section */}
        <SavedPresets
          presets={presets}
          onLoad={handleLoadPreset}
          onDelete={handleDeletePreset}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="mt-10 border-t border-white/[0.08] py-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7f7f91]">
          <span>Pro Headshot Sensi · Free Fire Sensitivity &amp; DPI Tool</span>
          <span>Tune ±5 in Training Ground to match your grip and screen guard.</span>
        </div>
      </footer>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#181822] border border-[#ff2e93]/50 text-xs font-semibold text-white shadow-[0_12px_32px_rgba(0,0,0,0.65)] whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
