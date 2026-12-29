import { Trash2 } from 'lucide-react';
import { PlaystyleId, RamOption, ScaleMode } from '../data/devices';

export interface SavedPreset {
  id: string;
  brandId: string;
  brandName: string;
  modelId: string;
  modelName: string;
  ram: RamOption;
  playstyle: PlaystyleId;
  playstyleLabel: string;
  scaleMode: ScaleMode;
  general: number;
  redDot: number;
  fireButtonIdeal: number;
  savedAt: string;
}

interface SavedPresetsProps {
  presets: SavedPreset[];
  onLoad: (preset: SavedPreset) => void;
  onDelete: (id: string) => void;
}

export function SavedPresets({ presets, onLoad, onDelete }: SavedPresetsProps) {
  return (
    <section
      id="saved-setups"
      aria-labelledby="saved-setups-heading"
      className="scroll-mt-20 pt-8 sm:pt-12 border-t border-white/[0.08]"
    >
      <div className="flex items-baseline justify-between gap-4 mb-5">
        <div>
          <h2
            id="saved-setups-heading"
            className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Saved Setups
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#9c9cac]">
            Quickly switch between saved phone configurations stored locally on your device.
          </p>
        </div>
        <span className="text-xs font-mono text-[#8d8d9e] tabular-nums whitespace-nowrap">
          {presets.length} / 6
        </span>
      </div>

      {presets.length === 0 ? (
        <div className="rounded-2xl bg-[#0f0f15] border border-dashed border-white/[0.1] px-5 py-8 text-center">
          <p className="text-sm font-medium text-[#c7c7d6]">
            No saved sensitivity setups yet.
          </p>
          <p className="mt-1 text-xs text-[#8d8d9e]">
            Tap Save Setup after generating your settings to compare multiple phones or playstyles.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {presets.map((preset) => (
            <div
              key={preset.id}
              className="rounded-2xl bg-[#0f0f15] border border-white/[0.08] hover:border-[#ff2e93]/40 p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white truncate">
                    {preset.brandName} {preset.modelName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#9191a3] truncate">
                    {preset.ram} · {preset.playstyleLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDelete(preset.id)}
                  aria-label={`Remove ${preset.brandName} ${preset.modelName} setup`}
                  className="min-w-[36px] min-h-[36px] -mr-1.5 -mt-1.5 rounded-lg flex items-center justify-center text-[#7f7f91] hover:text-[#ff2442] hover:bg-white/[0.05] transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-between text-xs text-[#b5b5c4] tabular-nums pt-2 border-t border-white/[0.06]">
                <span>
                  Gen <strong className="text-white">{preset.general}</strong> · Red{' '}
                  <strong className="text-white">{preset.redDot}</strong>
                </span>
                <span>
                  Fire <strong className="text-[#ff5c8a]">{preset.fireButtonIdeal}%</strong>
                </span>
              </div>

              <button
                type="button"
                onClick={() => onLoad(preset)}
                className="min-h-[40px] w-full rounded-xl bg-[#181822] hover:bg-[#ff2442] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Load Setup ({preset.scaleMode} Scale)
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
