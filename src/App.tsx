import React, { useState, useEffect } from 'react';
import { Lock, Unlock, MessageCircle, Smartphone, Zap, CheckCircle, ShieldCheck } from 'lucide-react';

// --- आपकी पेमेंट और अनलॉक डिटेल्स ---
const UNLOCK_CODE = "Vishu11";
const WHATSAPP_NUMBER = "918383984480";
const UPI_ID = "8743885542";
const UNLOCK_PRICE = "20";

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [inputCode, setInputCode] = useState("");
  const [error, setError] = useState("");
  const [device, setDevice] = useState("Redmi");
  const [ram, setRam] = useState("6GB");
  const [playstyle, setPlaystyle] = useState("One-Tap");

  useEffect(() => {
    const savedUnlock = localStorage.getItem("pro_sensi_unlocked");
    if (savedUnlock === "true") {
      setIsUnlocked(true);
    }
  }, []);

  const handleUnlock = () => {
    if (inputCode.trim() === UNLOCK_CODE) {
      setIsUnlocked(true);
      localStorage.setItem("pro_sensi_unlocked", "true");
      setError("");
    } else {
      setError("गलत कोड! कृपया सही अनलॉक कोड डालें।");
    }
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi! Maine Pro Headshot Sensi ke liye ₹${UNLOCK_PRICE} payment kar diya hai. Mera device ${device} hai, please unlock code bhejo.`
  )}`;

  const upiLink = `upi://pay?pa=${UPI_ID}&pn=ProHeadshotSensi&am=${UNLOCK_PRICE}&cu=INR`;

  // डिवाइस के हिसाब से सेंसिटिविटी सेटिंग्स
  const getSensitivity = () => {
    if (device === "iPhone") {
      return { general: 98, redDot: 95, scope2x: 88, scope4x: 82, sniper: 50, freeLook: 70, dpi: "Default", fireButton: "48%" };
    } else if (device === "Samsung") {
      return { general: 100, redDot: 96, scope2x: 90, scope4x: 85, sniper: 55, freeLook: 75, dpi: "600", fireButton: "45%" };
    }
    return { general: 100, redDot: 98, scope2x: 92, scope4x: 86, sniper: 60, freeLook: 80, dpi: "720", fireButton: "42%" };
  };

  const sensi = getSensitivity();

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 font-sans">
      <div className="max-w-md mx-auto bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-orange-600 p-5 text-center">
          <h1 className="text-2xl font-black tracking-wide flex items-center justify-center gap-2">
            <Zap className="w-6 h-6" /> PRO HEADSHOT SENSI
          </h1>
          <p className="text-xs text-red-100 mt-1">v2.0 • Free Fire Max & India Sensitivity Generator</p>
        </div>

        <div className="p-5 space-y-5">
          {/* Device & Settings Selector */}
          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold flex items-center gap-1 mb-1">
                <Smartphone className="w-4 h-4" /> Select Device
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Redmi", "Samsung", "iPhone"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDevice(d)}
                    className={`py-2 rounded-lg text-sm font-bold transition ${
                      device === d ? "bg-red-600 text-white" : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 uppercase font-bold mb-1 block">RAM</label>
                <select
                  value={ram}
                  onChange={(e) => setRam(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm"
                >
                  <option>4GB</option>
                  <option>6GB</option>
                  <option>8GB+</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 uppercase font-bold mb-1 block">Playstyle</label>
                <select
                  value={playstyle}
                  onChange={(e) => setPlaystyle(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm"
                >
                  <option>One-Tap</option>
                  <option>Spray / Rush</option>
                  <option>All-Rounder</option>
                </select>
              </div>
            </div>
          </div>

          {/* Free Preview (Trust build करने के लिए) */}
          <div className="bg-slate-800/70 rounded-xl p-4 border border-slate-700">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-bold text-green-400 flex items-center gap-1">
                <CheckCircle className="w-4 h-4" /> Free Preview ({device})
              </span>
              <span className="text-xs bg-slate-700 px-2 py-0.5 rounded">{ram}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-slate-900 p-2.5 rounded-lg flex justify-between">
                <span className="text-slate-400">General:</span>
                <span className="font-bold text-white">{sensi.general}</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg flex justify-between">
                <span className="text-slate-400">Red Dot:</span>
                <span className="font-bold text-white">{sensi.redDot}</span>
              </div>
            </div>
          </div>

          {/* Locked / Unlocked Section */}
          {!isUnlocked ? (
            <div className="bg-slate-950 border border-red-500/40 rounded-xl p-4 text-center space-y-4">
              <div className="flex flex-col items-center">
                <Lock className="w-8 h-8 text-red-500 mb-2" />
                <h2 className="font-bold text-lg">Full Pro Settings Locked</h2>
                <p className="text-xs text-slate-400">
                  2x, 4x, Sniper, Free Look, DPI और Fire Button साइज़ देखने के लिए अनलॉक करें।
                </p>
              </div>

              <div className="space-y-2">
                <a
                  href={upiLink}
                  className="block w-full bg-blue-600 hover:bg-blue-700 py-2.5 rounded-lg font-bold text-sm transition"
                >
                  Pay ₹{UNLOCK_PRICE} via UPI ({UPI_ID})

  
                          
                        
