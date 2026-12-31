import React, { useState, useEffect } from 'react';

const UNLOCK_CODE = 'Vishu11';
const WHATSAPP_NUMBER = '918383984480';
const UPI_ID = '8743885542';

const BRANDS = ['Redmi', 'Realme', 'Vivo', 'Oppo', 'Samsung', 'Poco', 'OnePlus', 'iPhone', 'Other'];
const RAM_OPTIONS = ['2GB', '3GB', '4GB', '6GB', '8GB', '12GB+'];
const PLAYSTYLES = ['One-Tap Headshot', 'Close Range Rush', 'Balanced / All-Rounder'];

interface Preset {
  brand: string;
  model: string;
  ram: string;
  playstyle: string;
  scale: 100 | 200;
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniper: number;
  freeLook: number;
}

const loadLastSelection = () => {
  try {
    const saved = localStorage.getItem('sensi_last_selection');
    return saved ? JSON.parse(saved) : { brand: 'Redmi', model: '', ram: '4GB', playstyle: 'One-Tap Headshot', scale: 100 };
  } catch {
    return { brand: 'Redmi', model: '', ram: '4GB', playstyle: 'One-Tap Headshot', scale: 100 };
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
  const [scale, setScale] = useState<100 | 200>(initial.scale || 100);

  const [result, setResult] = useState<Preset | null>(null);
  const [savedPresets, setSavedPresets] = useState<Preset[]>(loadSavedPresets);

  // Unlock state
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => localStorage.getItem('pro_sensi_unlocked') === 'true');
  const [codeInput, setCodeInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    localStorage.setItem('sensi_last_selection', JSON.stringify({ brand, model, ram, playstyle, scale }));
  }, [brand, model, ram, playstyle, scale]);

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

    const clamp = (val: number) => Math.min(100 * multiplier, Math.max(50 * multiplier, val));

    const newResult: Preset = {
      brand,
      model: model.trim() || `${brand} Device`,
      ram,
      playstyle,
      scale,
      general: clamp((94 + ramBoost + styleBoost) * multiplier),
      redDot: clamp((88 + ramBoost + styleBoost) * multiplier),
      scope2x: clamp((79 + ramBoost) * multiplier),
      scope4x: clamp((69 + ramBoost) * multiplier),
      sniper: clamp(50 * multiplier),
      freeLook: clamp(65 * multiplier),
    };
    setResult(newResult);
  };

  const saveCurrentPreset = () => {
    if (!result) return;
    const updated = [result, ...savedPresets].slice(0, 5);
    setSavedPresets(updated);
    localStorage.setItem('sensi_presets', JSON.stringify(updated));
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, maine Pro Headshot Sensi ke liye payment kar diya hai. Mujhe Unlock Code chahiye.')}`;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 font-sans flex flex-col items-center">
      <div className="w-full max-w-md bg-slate-900 rounded-2xl p-5 shadow-xl border border-slate-800 relative">
        <h1 className="text-2xl font-bold text-center text-orange-500 mb-1">
          Pro Headshot Sensi
        </h1>
        <p className="text-xs text-slate-400 text-center mb-5">
          Free Fire Device-Specific Sensitivity Generator
        </p>

        {/* Form */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-slate-300 mb-1">Phone Brand</label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
            >
              {BRANDS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">Phone Model (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Redmi 15A 5G"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-300 mb-1">RAM</label>
              <select
                value={ram}
                onChange={(e) => setRam(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
              >
                {RAM_OPTIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Sensi Scale</label>
              <select
                value={scale}
                onChange={(e) => setScale(Number(e.target.value) as 100 | 200)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
              >
                <option value={100}>100 Scale (Old)</option>
                <option value={200}>200 Scale (New)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">Playstyle</label>
            <select
              value={playstyle}
              onChange={(e) => setPlaystyle(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
            >
              {PLAYSTYLES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <button
            onClick={generateSensi}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-semibold py-2.5 rounded-lg transition mt-2"
          >
            Generate Sensitivity
          </button>
        </div>

        {/* Result Box */}
        {result && (
          <div className="mt-5 p-4 bg-slate-800 rounded-xl border border-slate-700">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-sm text-orange-400">
                {result.model} ({result.ram})
              </h2>
              <button
                onClick={saveCurrentPreset}
                className="text-xs bg-slate-700 hover:bg-slate-600 px-2.5 py-1 rounded"
              >
                Save
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-slate-900 p-2 rounded flex justify-between">
                <span className="text-slate-400">General</span>
                <span className="font-bold">{result.general}</span>
              </div>
              <div className="bg-slate-900 p-2 rounded flex justify-between">
                <span className="text-slate-400">Red Dot</span>
                <span className="font-bold">{result.redDot}</span>
              </div>
              <div className="bg-slate-900 p-2 rounded flex justify-between">
                <span className="text-slate-400">2x Scope</span>
                <span className="font-bold">{result.scope2x}</span>
              </div>
              <div className="bg-slate-900 p-2 rounded flex justify-between">
                <span className="text-slate-400">4x Scope</span>
                <span className="font-bold">{result.scope4x}</span>
              </div>
              <div className="bg-slate-900 p-2 rounded flex justify-between">
                <span className="text-slate-400">Sniper</span>
                <span className="font-bold">{result.sniper}</span>
              </div>
              <div className="bg-slate-900 p-2 rounded flex justify-between">
                <span className="text-slate-400">Free Look</span>
                <span className="font-bold">{result.freeLook}</span>
              </div>
            </div>
          </div>
        )}

        {/* Saved Presets */}
        {savedPresets.length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-semibold text-slate-400 uppercase mb-2">Saved Presets</h3>
            <div className="space-y-2">
              {savedPresets.map((p, idx) => (
                <div key={idx} className="text-xs bg-slate-800/70 p-2.5 rounded-lg flex justify-between items-center border border-slate-700/50">
                  <span>{p.model} ({p.ram})</span>
                  <span className="text-orange-400 font-semibold">Gen: {p.general} | RD: {p.redDot}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locked Overlay */}
        {!isUnlocked && (
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-sm rounded-2xl p-6 flex flex-col justify-center items-center text-center z-10">
            <h2 className="text-xl font-bold text-orange-500 mb-2">App Locked hai</h2>
            <p className="text-xs text-slate-300 mb-4">
              Unlock code lene ke liye UPI par payment karein aur WhatsApp par screenshot bhejein.
            </p>

            <div className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 mb-4 text-xs">
              <p className="text-slate-400 mb-1">UPI ID / PhonePe / Paytm:</p>
              <p className="text-base font-bold text-green-400 tracking-wider">{UPI_ID}</p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold py-2 rounded-lg text-sm mb-4 transition"
            >
              WhatsApp par Code Lein
            </a>

            <form onSubmit={handleUnlock} className="w-full space-y-2">
              <input
                type="text"
                placeholder="Unlock Code dalein"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-center"
              />
              {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}
              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-500 text-white font-semibold py-2 rounded-lg text-sm transition"
              >
                Unlock App
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
