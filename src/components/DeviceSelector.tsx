import { ChevronDown, Smartphone } from 'lucide-react';
import { PHONE_BRANDS, PhoneBrand, PhoneModel } from '../data/devices';

interface DeviceSelectorProps {
  selectedBrand: PhoneBrand;
  selectedModel: PhoneModel;
  onBrandChange: (brandId: string) => void;
  onModelChange: (modelId: string) => void;
}

export function DeviceSelector({
  selectedBrand,
  selectedModel,
  onBrandChange,
  onModelChange,
}: DeviceSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="brand-select"
          className="text-xs font-semibold tracking-wide text-[#d4d4dc]"
        >
          1. Phone Brand &amp; Model
        </label>
        <span className="text-xs text-[#8f8fa0] tabular-nums">
          {selectedModel.refreshHz}Hz · {selectedModel.screenInches}&quot;
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Brand Select */}
        <div className="relative">
          <span className="block text-[11px] font-medium text-[#8f8fa0] mb-1.5">
            Brand
          </span>
          <div className="relative">
            <select
              id="brand-select"
              value={selectedBrand.id}
              onChange={(e) => onBrandChange(e.target.value)}
              className="w-full min-h-[48px] appearance-none rounded-xl bg-[#16161e] border border-white/[0.1] hover:border-[#ff2442]/50 focus:border-[#ff2e93] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e93]/40 px-4 pr-10 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              {PHONE_BRANDS.map((brand) => (
                <option key={brand.id} value={brand.id} className="bg-[#121218] text-white">
                  {brand.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ff2e93]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Model Select */}
        <div className="relative">
          <span className="block text-[11px] font-medium text-[#8f8fa0] mb-1.5">
            Model
          </span>
          <div className="relative">
            <select
              id="model-select"
              aria-label="Phone model"
              value={selectedModel.id}
              onChange={(e) => onModelChange(e.target.value)}
              className="w-full min-h-[48px] appearance-none rounded-xl bg-[#16161e] border border-white/[0.1] hover:border-[#ff2442]/50 focus:border-[#ff2e93] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2e93]/40 px-4 pr-10 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              {selectedBrand.models.map((model) => (
                <option key={model.id} value={model.id} className="bg-[#121218] text-white">
                  {model.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ff2442]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Selected device compact readout line */}
      <div className="flex items-center gap-2 text-xs text-[#9c9cac]">
        <Smartphone className="w-3.5 h-3.5 text-[#ff2442] shrink-0" aria-hidden="true" />
        <span className="truncate">
          {selectedBrand.name} {selectedModel.name} · {selectedModel.widthPx}×{selectedModel.heightPx} px
        </span>
      </div>
    </div>
  );
}
