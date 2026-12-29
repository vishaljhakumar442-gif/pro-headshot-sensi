import { useMemo, useState } from 'react';
import { Check, Copy, MonitorSmartphone, RotateCcw, ShieldAlert, Smartphone } from 'lucide-react';
import { COMMON_RESOLUTIONS, PhoneBrand, PhoneModel } from '../data/devices';
import { DpiIntensity, calculateCustomDpi } from '../utils/dpi';

interface CustomDpiCalculatorProps {
  selectedBrand: PhoneBrand;
  selectedModel: PhoneModel;
  onNotify: (message: string) => void;
}

const INTENSITY_OPTIONS: { id: DpiIntensity; label: string; desc: string }[] = [
  { id: 'safe', label: 'Safe', desc: 'Daily-friendly' },
  { id: 'balanced', label: 'Balanced', desc: 'Best all-round' },
  { id: 'aggressive', label: 'Aggressive', desc: 'Max drag speed' },
];

export function CustomDpiCalculator({
  selectedBrand,
  selectedModel,
  onNotify,
}: CustomDpiCalculatorProps) {
  const [widthInput, setWidthInput] = useState<string>(String(selectedModel.widthPx));
  const [heightInput, setHeightInput] = useState<string>(String(selectedModel.heightPx));
  const [inchesInput, setInchesInput] = useState<string>(String(selectedModel.screenInches));
  const [stockDpiInput, setStockDpiInput] = useState<string>('');
  const [intensity, setIntensity] = useState<DpiIntensity>('balanced');
  const [copied, setCopied] = useState(false);

  const width = Number(widthInput);
  const height = Number(heightInput);
  const inches = Number(inchesInput);
  const stockOverride = stockDpiInput.trim() === '' ? null : Number(stockDpiInput);

  const result = useMemo(
    () =>
      calculateCustomDpi({
        width,
        height,
        screenInches: inches,
        stockDpiOverride: stockOverride,
        intensity,
      }),
    [width, height, inches, stockOverride, intensity]
  );

  const applySelectedPhone = () => {
    setWidthInput(String(selectedModel.widthPx));
    setHeightInput(String(selectedModel.heightPx));
    setInchesInput(String(selectedModel.screenInches));
    setStockDpiInput(selectedBrand.isIOS ? '' : String(selectedModel.stockDpi));
    onNotify(`Loaded ${selectedBrand.name} ${selectedModel.name} display specs`);
  };

  const applyMyScreen = () => {
    const dpr = window.devicePixelRatio || 1;
    const detectedW = Math.round(window.screen.width * dpr);
    const detectedH = Math.round(window.screen.height * dpr);
    const minDim = Math.min(detectedW, detectedH);
    const maxDim = Math.max(detectedW, detectedH);

    // Clamp sensible portrait resolution defaults
    const finalW = minDim >= 320 ? minDim : 1080;
    const finalH = maxDim >= 480 ? maxDim : 2400;
    setWidthInput(String(finalW));
    setHeightInput(String(finalH));
    onNotify(`Detected screen: ${finalW}×${finalH} px`);
  };

  const handleReset = () => {
    setWidthInput('1080');
    setHeightInput('2400');
    setInchesInput('6.67');
    setStockDpiInput('');
    setIntensity('balanced');
  };

  const handleCopyDpi = async () => {
    if (!result.valid) return;
    const text = `Pro Headshot Sensi — Custom DPI\nResolution: ${width}×${height} px (${inches}")\nEstimated Stock: ${result.estimatedStockDp} dp\nSuggested DPI: ${result.suggestedDpi} dp (${result.safeRangeMin}–${result.safeRangeMax})\nMode: ${intensity.charAt(0).toUpperCase() + intensity.slice(1)}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    onNotify(`Copied DPI ${result.suggestedDpi} dp`);
    window.setTimeout(() => setCopied(false), 1800);
  };

  // Gauge scale mapping (300 dp to maxSafeLimit + 60)
  const gaugeMin = 300;
  const gaugeMax = result.maxSafeLimit + 60;
  const toGaugePct = (val: number) =>
    Math.min(100, Math.max(0, ((val - gaugeMin) / (gaugeMax - gaugeMin)) * 100));

  const stockPct = toGaugePct(result.estimatedStockDp);
  const suggestedPct = toGaugePct(result.suggestedDpi);
  const safeLimitPct = toGaugePct(result.maxSafeLimit);

  return (
    <section
      id="dpi-calculator"
      aria-labelledby="dpi-calc-heading"
      className="scroll-mt-20 pt-8 sm:pt-12 border-t border-white/[0.08]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2
            id="dpi-calc-heading"
            className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Custom DPI Calculator
          </h2>
          <p className="mt-2 text-sm text-[#9c9cac] max-w-2xl leading-relaxed">
            Enter your phone&apos;s exact screen resolution and display size to calculate a safe, custom smallest-width DPI tailored for Free Fire drag headshots.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={applySelectedPhone}
            className="min-h-[40px] px-3.5 rounded-xl bg-[#16161e] border border-white/[0.1] hover:border-[#ff2442]/60 text-xs font-semibold text-[#e6e6ef] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#ff2442]" aria-hidden="true" />
            Use {selectedModel.name.split(' ')[0]}
          </button>
          <button
            type="button"
            onClick={applyMyScreen}
            className="min-h-[40px] px-3.5 rounded-xl bg-[#16161e] border border-white/[0.1] hover:border-[#ff2e93]/60 text-xs font-semibold text-[#e6e6ef] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <MonitorSmartphone className="w-3.5 h-3.5 text-[#ff2e93]" aria-hidden="true" />
            Detect My Screen
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Inputs */}
        <div className="lg:col-span-6 rounded-2xl bg-[#0f0f15] border border-white/[0.08] p-5 sm:p-6 space-y-5">
          {/* Quick resolution presets */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#d4d4dc]">
                Quick Resolution Presets
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs text-[#8f8fa0] hover:text-white flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Reset
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {COMMON_RESOLUTIONS.map((preset) => {
                const isActive =
                  Number(widthInput) === preset.width && Number(heightInput) === preset.height;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setWidthInput(String(preset.width));
                      setHeightInput(String(preset.height));
                      setInchesInput(String(preset.inches));
                    }}
                    className={`min-h-[44px] rounded-xl border px-2.5 py-2 text-center transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#ff2442]/20 to-[#ff2e93]/20 border-[#ff2e93] text-white'
                        : 'bg-[#16161e] border-white/[0.08] text-[#b4b4c4] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className="block text-xs font-bold whitespace-nowrap">{preset.label}</span>
                    <span className="block text-[10px] font-mono text-[#8d8d9e] tabular-nums whitespace-nowrap">
                      {preset.width}×{preset.height}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Numeric Inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="dpi-width"
                className="block text-[11px] font-medium text-[#9c9cac] mb-1.5"
              >
                Screen Width (px)
              </label>
              <input
                id="dpi-width"
                type="number"
                inputMode="numeric"
                min={320}
                max={4000}
                value={widthInput}
                onChange={(e) => setWidthInput(e.target.value)}
                placeholder="1080"
                className="w-full min-h-[48px] rounded-xl bg-[#16161e] border border-white/[0.1] focus:border-[#ff2442] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2442]/40 px-3.5 text-sm font-mono font-semibold text-white tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="dpi-height"
                className="block text-[11px] font-medium text-[#9c9cac] mb-1.5"
              >
                Screen Height (px)
              </label>
              <input
                id="dpi-height"
                type="number"
                inputMode="numeric"
                min={480}
                max={5000}
                value={heightInput}
                onChange={(e) => setHeightInput(e.target.value)}
                placeholder="2400"
                className="w-full min-h-[48px] rounded-xl bg-[#16161e] border border-white/[0.1] focus:border-[#ff2442] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2442]/40 px-3.5 text-sm font-mono font-semibold text-white tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="dpi-inches"
                className="block text-[11px] font-medium text-[#9c9cac] mb-1.5"
              >
                Display Size (inches)
              </label>
              <input
                id="dpi-inches"
                type="number"
                inputMode="decimal"
                step="0.01"
                min={4}
                max={14}
                value={inchesInput}
                onChange={(e) => setInchesInput(e.target.value)}
                placeholder="6.67"
                className="w-full min-h-[48px] rounded-xl bg-[#16161e] border border-white/[0.1] focus:border-[#ff2e93] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e93]/40 px-3.5 text-sm font-mono font-semibold text-white tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="dpi-stock"
                className="block text-[11px] font-medium text-[#9c9cac] mb-1.5"
              >
                Current DPI (optional)
              </label>
              <input
                id="dpi-stock"
                type="number"
                inputMode="numeric"
                min={260}
                max={960}
                value={stockDpiInput}
                onChange={(e) => setStockDpiInput(e.target.value)}
                placeholder={`Auto (~${result.estimatedStockDp})`}
                className="w-full min-h-[48px] rounded-xl bg-[#16161e] border border-white/[0.1] focus:border-[#ff2e93] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e93]/40 px-3.5 text-sm font-mono font-semibold text-white placeholder:text-[#666678] tabular-nums"
              />
            </div>
          </div>

          {/* Intensity Selector */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#d4d4dc]">
              DPI Response Mode
            </span>
            <div className="grid grid-cols-3 gap-2">
              {INTENSITY_OPTIONS.map((opt) => {
                const active = intensity === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setIntensity(opt.id)}
                    className={`min-h-[48px] rounded-xl border px-2.5 py-2 text-center transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#ff2442] to-[#ff2e93] border-transparent text-white shadow-[0_6px_18px_rgba(255,36,66,0.3)]'
                        : 'bg-[#16161e] border-white/[0.08] text-[#b4b4c4] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className="block text-xs font-bold whitespace-nowrap">{opt.label}</span>
                    <span
                      className={`block text-[10px] mt-0.5 whitespace-nowrap ${
                        active ? 'text-white/85' : 'text-[#848496]'
                      }`}
                    >
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Tailored Output */}
        <div className="lg:col-span-6 rounded-2xl bg-[#0f0f15] border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between gap-5">
          {result.valid ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-[#9c9cac]">
                    Tailored Free Fire DPI
                  </span>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span
                      className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white tabular-nums leading-none"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {result.suggestedDpi}
                    </span>
                    <span className="text-sm font-mono font-semibold text-[#ff5c8a] tabular-nums">
                      dp (+{result.percentIncrease}%)
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#a5a5b5] tabular-nums">
                    Sweet spot: {result.safeRangeMin}–{result.safeRangeMax} dp · {result.tierLabel} · {result.aspectRatioLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyDpi}
                  className="min-h-[44px] px-4 rounded-xl bg-[#1a1a24] border border-white/[0.12] hover:border-[#ff2e93]/60 text-xs font-semibold text-white flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#f5b942]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#ff2e93]" aria-hidden="true" />
                      Copy DPI
                    </>
                  )}
                </button>
              </div>

              {/* Clean numeric readout strip */}
              <div className="grid grid-cols-3 gap-3 py-3 border-y border-white/[0.08]">
                <div>
                  <span className="block text-[11px] text-[#8d8d9e]">Native PPI</span>
                  <span className="mt-0.5 block font-mono text-base sm:text-lg font-bold text-white tabular-nums">
                    {result.nativePpi}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#8d8d9e]">Stock Width</span>
                  <span className="mt-0.5 block font-mono text-base sm:text-lg font-bold text-white tabular-nums">
                    {result.estimatedStockDp} dp
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#8d8d9e]">Safe Ceiling</span>
                  <span className="mt-0.5 block font-mono text-base sm:text-lg font-bold text-[#ff5c8a] tabular-nums">
                    {result.maxSafeLimit} dp
                  </span>
                </div>
              </div>

              {/* Visual DPI safety gauge */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[#8f8fa0]">
                  <span>Stock vs Suggested DPI</span>
                  <span className="tabular-nums">Max safe {result.maxSafeLimit} dp</span>
                </div>
                <div className="relative h-3 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  {/* Suggested fill from stock to target */}
                  <div
                    className="absolute top-0 bottom-0 left-0 rounded-full bg-gradient-to-r from-[#ff2442] to-[#ff2e93] transition-all duration-300"
                    style={{ width: `${suggestedPct}%` }}
                  />
                  {/* Stock marker */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white/90"
                    style={{ left: `${stockPct}%` }}
                    title={`Stock DPI: ${result.estimatedStockDp} dp`}
                  />
                  {/* Safe limit marker */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#f5b942]"
                    style={{ left: `${safeLimitPct}%` }}
                    title={`Max safe limit: ${result.maxSafeLimit} dp`}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#7c7c8e] tabular-nums">
                  <span>{gaugeMin}</span>
                  <span>Stock {result.estimatedStockDp}</span>
                  <span className="text-[#f5b942]">Limit {result.maxSafeLimit}</span>
                </div>
              </div>

              {/* Guidance / warning */}
              <div className="space-y-2">
                <p className="text-xs text-[#c7c7d6] leading-relaxed">
                  {result.guidance}
                </p>
                {result.warning && (
                  <div className="flex items-start gap-2 rounded-xl bg-[#ff2442]/10 border border-[#ff2442]/30 px-3 py-2 text-xs text-[#ff99ad]">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#ff2442]" aria-hidden="true" />
                    <span>{result.warning}</span>
                  </div>
                )}
                {selectedBrand.isIOS && (
                  <p className="text-[11px] text-[#f5b942]/90">
                    Note: Android &ldquo;Smallest width&rdquo; DPI only applies to Android devices. On iPhone, adjust Gliding Cursor Speed inside AssistiveTouch instead.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center gap-3 p-4">
              <ShieldAlert className="w-8 h-8 text-[#ff2442]" aria-hidden="true" />
              <p className="text-sm font-semibold text-white">Check your resolution numbers</p>
              <p className="text-xs text-[#9c9cac] max-w-xs">{result.warning}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
