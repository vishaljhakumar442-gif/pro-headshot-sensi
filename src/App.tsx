import React, { useState, useEffect } from 'react';

const UNLOCK_CODE = 'Vishu11';
const WHATSAPP_NUMBER = '918383984480';
const UPI_ID = '8743885542@fam';

const BRANDS = ['Redmi', 'Realme', 'Vivo', 'Oppo', 'Samsung', 'Poco', 'OnePlus', 'iPhone', 'Other'];
const RAM_OPTIONS = ['2GB', '3GB', '4GB', '6GB', '8GB', '12GB+'];
const PLAYSTYLES = ['One-Tap Headshot', 'Close Range Rush', 'Balanced / All-Rounder'];

interface Preset {
  brand: string;
  model: string;
  ram: string;
  playstyle: string;
  scale: 100 | 200;
  dpi: number;
  fireButton: number;
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniper: number;
  freelook: number;
}

const loadLastSelection = () => {
  try {
    const saved = localStorage.getItem('sensi_last_selection');
    return saved
      ? JSON.parse(saved)
      : { brand: 'Redmi', model: '', ram: '4GB', playstyle: 'One-Tap Headshot', scale: 200, dpi: 450, fireButton: 48 };
  } catch {
    return { brand: 'Redmi', model: '', ram: '4GB', playstyle: 'One-Tap Headshot', scale: 200, dpi: 450, fireButton: 48 };
  }
};

const loadSavedPresets = (): Preset[] => {
  try {
    const saved = localStorage.getItem('sensi_presets');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export default function App() {
  const initial = loadLastSelection();
  const [brand, setBrand] = useState<string>(initial.brand);
  const [model, setModel] = useState<string>(initial.model);
  const [ram, setRam] = useState<string>(initial.ram);
  const [playstyle, setPlaystyle] = useState<string>(initial.playstyle);
  const [scale, setScale] = useState<100 | 200>(initial.scale || 200);
  const [dpi, setDpi] = useState<number>(initial.dpi || 450);
  const [fireButton, setFireButton] = useState<number>(initial.fireButton || 48);

  const [result, setResult] = useState<Preset | null>(null);
  const [savedPresets, setSavedPresets] = useState<Preset[]>(loadSavedPresets);

  // Unlock state
  const [isUnlocked, setIsUnlocked] = useState<boolean>(
    () => localStorage.getItem('pro_sensi_unlocked') === 'true'
  );
  const [codeInput, setCodeInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    localStorage.setItem(
      'sensi_last_selection',
      JSON.stringify({ brand, model, ram, playstyle, scale, dpi, fireButton })
    );
  }, [brand, model, ram, playstyle, scale, dpi, fireButton]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (codeInput.trim() === UNLOCK_CODE) {
      setIsUnlocked(true);
      localStorage.setItem('pro_sensi_unlocked', 'true');
      setErrorMsg('');
    } else {
      setErrorMsg('Galat code hai! Sahi unlock code dalein.');
    }
  };

  const generateSensi = () => {
    const multiplier = scale === 200 ? 2 : 1;
    const ramBoost = ram === '2GB' || ram === '3GB' ? 4 : ram === '4GB' ? 2 : 0;
    const styleBoost = playstyle === 'One-Tap Headshot' ? 3 : playstyle === 'Close Range Rush' ? 1 : 0;
    const dpiAdjust = dpi >= 600 ? -4 : dpi >= 450 ? -2 : 0;

    const clamp = (val: number) =>
      Math.min(100 * multiplier, Math.max(50 * multiplier, Math.round(val)));

    const newResult: Preset = {
      brand,
      model: model.trim() || `${brand} Device`,
      ram,
      playstyle,
      scale,
      dpi,
      fireButton,
      general: clamp((94 + ramBoost + styleBoost + dpiAdjust) * multiplier),
      redDot: clamp((88 + ramBoost + styleBoost + dpiAdjust) * multiplier),
      scope2x: clamp((79 + ramBoost + styleBoost) * multiplier),
      scope4x: clamp((69 + ramBoost) * multiplier),
      sniper: clamp(50 * multiplier),
      freelook: clamp((65 + styleBoost) * multiplier),
    };

    setResult(newResult);
  };

  const savePreset = () => {
    if (!result) return;
    const updated = [result, ...savedPresets].slice(0, 10);
    setSavedPresets(updated);
    localStorage.setItem('sensi_presets', JSON.stringify(updated));
  };

  const deletePreset = (index: number) => {
    const updated = savedPresets.filter((_, i) => i !== index);
    setSavedPresets(updated);
    localStorage.setItem('sensi_presets', JSON.stringify(updated));
  };

  const copyUpi = () => {
    navigator.clipboard?.writeText(UPI_ID);
    alert(`UPI ID copied: ${UPI_ID}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2 py-4">
          <span className="inline-block px-3 py-1 text-xs font-bold tracking-wider uppercase rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
            Free Fire Pro Sensi
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-orange-400 to-rose-500 bg-clip-text text-transparent">
            Pro Headshot Sensitivity Generator
          </h1>
          <p className="text-sm text-slate-400">
            Device, RAM, DPI aur Fire Button ke hisaab se best headshot settings
          </p>
        </header>

        {/* Main Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Brand</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              >
                {BRANDS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Device Model</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. Redmi 15A 5G"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">RAM</label>
              <select
                value={ram}
                onChange={(e) => setRam(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              >
                {RAM_OPTIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Playstyle</label>
              <select
                value={playstyle}
                onChange={(e) => setPlaystyle(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              >
                {PLAYSTYLES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Custom DPI</label>
              <input
                type="number"
                value={dpi}
                min={320}
                max={1000}
                onChange={(e) => setDpi(Number(e.target.value) || 450)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Fire Button Size (%)</label>
              <input
                type="number"
                value={fireButton}
                min={30}
                max={80}
                onChange={(e) => setFireButton(Number(e.target.value) || 48)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          {/* Scale Switch */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">Sensitivity Scale</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setScale(100)}
                className={`py-2 rounded-xl text-sm font-bold border transition ${
                  scale === 100
                    ? 'bg-orange-500 border-orange-400 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                100 Scale (Old)
              </button>
              <button
                type="button"
                onClick={() => setScale(200)}
                className={`py-2 rounded-xl text-sm font-bold border transition ${
                  scale === 200
                    ? 'bg-orange-500 border-orange-400 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                200 Scale (New)
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={generateSensi}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 font-bold text-white shadow-lg transition active:scale-[0.98]"
          >
            Generate Best Sensitivity
          </button>
        </div>

        {/* Result Card */}
        {result && (
          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-hidden">
            {!isUnlocked && (
              <div className="absolute inset-0 z-10 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-4">
                <h2 className="text-xl font-bold text-orange-400">Premium Settings Locked</h2>
                <p className="text-xs text-slate-300 max-w-xs">
                  Unlock code lene ke liye UPI par payment karein aur WhatsApp par screenshot bhejein.
                </p>

                <div className="w-full max-w-xs bg-slate-900 border border-slate-700 rounded-xl p-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">UPI ID:</span>
                    <button
                      type="button"
                      onClick={copyUpi}
                      className="font-mono font-bold text-emerald-400 hover:underline"
                    >
                      {UPI_ID} (Copy)
                    </button>
                  </div>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20want%20Pro%20Headshot%20Sensi%20unlock%20code`}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-bold text-white transition"
                  >
                    WhatsApp par Code Lein
                  </a>
                </div>

                <form onSubmit={handleUnlock} className="w-full max-w-xs space-y-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Enter Unlock Code"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-center focus:outline-none focus:border-orange-500"
                  />
                  {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-sm font-bold text-white transition"
                  >
                    Unlock Now
                  </button>
                </form>
              </div>
            )}

            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg text-white">{result.model}</h3>
                <p className="text-xs text-slate-400">
                  {result.ram} • {result.playstyle} • {result.scale} Scale
                </p>
              </div>
              <button
                type="button"
                onClick={savePreset}
                className="px-3 py-1.5 text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-orange-400"
              >
                Save Preset
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'General', val: result.general },
                { label: 'Red Dot', val: result.redDot },
                { label: '2x Scope', val: result.scope2x },
                { label: '4x Scope', val: result.scope4x },
                { label: 'Sniper Scope', val: result.sniper },
                { label: 'Free Look', val: result.freelook },
                { label: 'DPI', val: result.dpi },
                { label: 'Fire Button', val: `${result.fireButton}%` },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-slate-800/80 border border-slate-700/70 rounded-xl p-3 text-center"
                >
                  <div className="text-[11px] text-slate-400 uppercase tracking-wide">{item.label}</div>
                  <div className="text-2xl font-extrabold text-orange-400 mt-1">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Saved Presets */}
        {savedPresets.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-sm text-slate-300 uppercase tracking-wider">Saved Presets</h3>
            <div className="space-y-2">
              {savedPresets.map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between bg-slate-800/60 border border-slate-700/60 rounded-xl p-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-200">
                      {p.model} ({p.ram}) — {p.playstyle}
                    </div>
                    <div className="text-slate-400 mt-0.5">
                      Gen: {p.general} | RD: {p.redDot} | DPI: {p.dpi} | Fire: {p.fireButton}%
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deletePreset(idx)}
                    className="text-rose-400 hover:text-rose-300 font-semibold px-2 py-1"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
