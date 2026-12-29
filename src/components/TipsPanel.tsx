import { Crosshair, Gauge, Lightbulb } from 'lucide-react';
import { SensitivityResult } from '../utils/sensitivity';

interface TipsPanelProps {
  result: SensitivityResult;
  onJumpToDpiCalc: () => void;
}

export function TipsPanel({ result, onJumpToDpiCalc }: TipsPanelProps) {
  // Position fire button size on the 45% to 55% pro range bar
  const minBound = 44;
  const maxBound = 56;
  const markerPct = Math.min(
    100,
    Math.max(0, ((result.fireButtonIdeal - minBound) / (maxBound - minBound)) * 100)
  );
  // Visual diameter preview (scaled nicely between 36px and 52px)
  const previewDiameter = Math.round(32 + ((result.fireButtonIdeal - 44) / 12) * 20);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Best Fire Button Size */}
        <div className="rounded-2xl bg-[#101016] border border-white/[0.08] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#b5b5c4]">
                <Crosshair className="w-3.5 h-3.5 text-[#ff2442] shrink-0" aria-hidden="true" />
                <span>Best Fire Button Size</span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span
                  className="text-3xl font-bold text-white tabular-nums leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {result.fireButtonIdeal}%
                </span>
                <span className="text-xs text-[#9191a3] tabular-nums">
                  range {result.fireButtonMin}%–{result.fireButtonMax}%
                </span>
              </div>
            </div>

            {/* Interactive scale preview circle */}
            <div
              className="w-14 h-14 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <div
                style={{ width: `${previewDiameter}px`, height: `${previewDiameter}px` }}
                className="rounded-full border-2 border-[#ff2442] bg-[#ff2442]/15 flex items-center justify-center transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-[#ff2e93]" />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="relative h-1.5 w-full rounded-full bg-white/[0.08]">
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#ff2442] to-[#ff2e93] border border-white/80 transition-all duration-200"
                style={{ left: `${markerPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-[#7c7c8e] tabular-nums">
              <span>44%</span>
              <span>Pro zone 45%–55%</span>
              <span>56%</span>
            </div>
          </div>
        </div>

        {/* Recommended DPI */}
        <div className="rounded-2xl bg-[#101016] border border-white/[0.08] p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#b5b5c4]">
              <Gauge className="w-3.5 h-3.5 text-[#ff2e93] shrink-0" aria-hidden="true" />
              <span>Recommended DPI</span>
            </div>
            <div className="mt-2">
              <span
                className="text-3xl font-bold text-white tabular-nums leading-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {result.recommendedDpi}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#9191a3] leading-relaxed">
              {result.dpiNote}
            </p>
          </div>

          {!result.isIOS && (
            <button
              type="button"
              onClick={onJumpToDpiCalc}
              className="self-start text-xs font-semibold text-[#ff5c8a] hover:text-[#ff85a8] transition-colors cursor-pointer underline underline-offset-4 whitespace-nowrap"
            >
              Fine-tune by screen resolution
            </button>
          )}
        </div>
      </div>

      {/* Playstyle quick tip */}
      <div className="rounded-2xl bg-[#121017] border border-[#ff2442]/20 px-4 py-3 flex items-start gap-3">
        <Lightbulb className="w-4 h-4 text-[#f5b942] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-[13px] text-[#d6d6e2] leading-relaxed">
          <span className="font-semibold text-white">Pro Tip: </span>
          {result.tip}
        </p>
      </div>
    </div>
  );
}
