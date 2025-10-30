'use client';
import React, { useState } from "react";

export default function App() {
  const [activeLobe, setActiveLobe] = useState("");
  const [activePart, setActivePart] = useState(null);


  const LOBES = [
    "Frontal",
    "Parietal",
    "Temporal",
    "Occipital",
    "Cerebellum",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white flex flex-col items-center font-[Inter] overflow-x-hidden">
      {/* Header */}
      <header className="mt-10 mb-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-violet-400 to-indigo-400 drop-shadow-[0_0_12px_rgba(236,72,153,0.3)]">
          Interactive Brain Explorer
        </h1>
        <p className="text-slate-300 text-sm sm:text-base">
          Explore the lobes of the human brain in 3D — click a lobe below for details.
        </p>
      </header>

      {/* Viewer */}
      <div className="w-full max-w-6xl px-6">
        <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(236,72,153,0.2)] border border-white/10 backdrop-blur-sm">
          <iframe
            title="Lobes of the Brain"
            frameBorder="0"
            allowFullScreen
            mozallowfullscreen="true"
            webkitallowfullscreen="true"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            src="https://sketchfab.com/models/c1518abfd4d64539b0cf093716e25d4c/embed?autospin=1&autostart=1&preload=1&ui_infos=0&ui_inspector=0&ui_watermark_link=0&ui_watermark=0&ui_help=0&ui_settings=0&ui_theme=dark"
            className="w-full aspect-[16/9] border-0"
          ></iframe>
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
        </div>
      </div>

      {/* Fancy buttons */}
      <div className="flex flex-wrap justify-center gap-4 mt-10">
        {LOBES.map((lobe) => (
          <button
            key={lobe}
            onClick={() => setActiveLobe(lobe)}
            className={`relative px-6 py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 border ${
              activeLobe === lobe
                ? "bg-gradient-to-r from-pink-500 to-purple-600 border-transparent scale-105 shadow-[0_0_15px_rgba(236,72,153,0.5)]"
                : "bg-white/10 border-white/20 hover:bg-white/20 hover:scale-105"
            }`}
          >
            {lobe} Lobe
            {activeLobe === lobe && (
              <span className="absolute inset-0 rounded-full animate-ping bg-pink-500/20"></span>
            )}
          </button>
        ))}
      </div>

      {/* Info box */}
      <div className="mt-12 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 p-6 max-w-2xl text-center shadow-[0_0_30px_rgba(255,255,255,0.05)]">
        {activeLobe ? (
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            <span className="font-semibold text-pink-400">{activeLobe} Lobe:</span>{" "}
            {activeLobe === "Frontal" && "Responsible for planning, movement, speech, and decision-making."}
            {activeLobe === "Parietal" && "Processes touch, pressure, and spatial orientation."}
            {activeLobe === "Temporal" && "Handles hearing, memory, and understanding language."}
            {activeLobe === "Occipital" && "Main center for visual processing and recognition."}
            {activeLobe === "Cerebellum" && "Controls balance, posture, and coordination."}
          </p>
        ) : (
          <p className="text-slate-400 text-sm">
            Select a lobe above to learn more about its function.
          </p>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-12 text-xs text-slate-500 text-center pb-8">
        3D brain model courtesy of Briana Johnson
        <a
          href="https://sketchfab.com/models/c1518abfd4d64539b0cf093716e25d4c"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-pink-400 transition"
        >
         
        </a>
      </footer>
{/* === INTERACTIVE LEGEND === */}
<div className="p-8 bg-slate-900 text-slate-100">
  <h2 className="text-2xl font-bold mb-4 text-center">Explore Brain Regions</h2>
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
    {[
      { id: "frontal", name: "Frontal Lobe", icon: "🧭", color: "#ff6b6b", function: "Planning, decision-making, voluntary movement, speech (Broca)." },
      { id: "parietal", name: "Parietal Lobe", icon: "🖐️", color: "#ffd166", function: "Touch, spatial awareness, processing body sensations." },
      { id: "somatosensory", name: "Somatosensory Cortex", icon: "🧩", color: "#fff3b0", function: "Maps touch, pressure, temperature from the body." },
      { id: "motor", name: "Motor Cortex", icon: "🏃", color: "#f4978e", function: "Initiates voluntary movement commands." },
      { id: "temporal", name: "Temporal Lobe", icon: "🎧", color: "#06d6a0", function: "Hearing, language, memory integration (Wernicke)." },
      { id: "occipital", name: "Occipital Lobe", icon: "👁️", color: "#118ab2", function: "Primary visual processing." },
      { id: "cerebellum", name: "Cerebellum", icon: "🤸", color: "#ef476f", function: "Balance, coordination, fine-tuning movement." },
      { id: "thalamus", name: "Thalamus", icon: "🚦", color: "#b5179e", function: "Relay hub routing sensory info to cortex." },
      { id: "hypothalamus", name: "Hypothalamus", icon: "🌡️", color: "#e76f51", function: "Homeostasis: hunger, thirst, temperature, hormones." },
      { id: "pituitary", name: "Pituitary Gland", icon: "🧪", color: "#7209b7", function: "Master endocrine gland releasing hormones." },
      { id: "amygdala", name: "Amygdala", icon: "😨", color: "#ff9f1c", function: "Emotion processing, fear/anger, threat detection." },
      { id: "hippocampus", name: "Hippocampus", icon: "🧠", color: "#43aa8b", function: "Forms new memories and aids spatial navigation." },
      { id: "medulla", name: "Medulla", icon: "💓", color: "#9d4edd", function: "Controls breathing, heart rate, and reflexes." },
      { id: "pons", name: "Pons", icon: "😴", color: "#3a86ff", function: "Regulates sleep/awake cycles and breathing rhythm." },
    ].map((part) => (
      <button
        key={part.id}
        onClick={() => setActivePart(part)}
        className="p-3 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition"
      >
        <div className="text-2xl">{part.icon}</div>
        <div className="font-semibold mt-1">{part.name}</div>
      </button>
    ))}
  </div>

  {/* MODAL */}
  {activePart && (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={() => setActivePart(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="rounded-xl shadow-2xl p-6 max-w-md mx-4 animate-fadeIn border-[2px]"
        style={{
  borderColor: activePart.color,
  boxShadow: `0 0 25px ${activePart.color}66`,
  backgroundColor: "rgba(17, 24, 39, 0.95)",
  animation: "glowPulse 2.5s infinite ease-in-out"
}}

      >
        <div className="text-4xl mb-2">{activePart.icon}</div>
        <h3
          className="text-xl font-bold mb-2"
          style={{ color: activePart.color }}
        >
          {activePart.name}
        </h3>
        <p className="text-sm opacity-90 mb-4">{activePart.function}</p>
        <button
          onClick={() => setActivePart(null)}
          className="mt-2 px-4 py-2 rounded-md border border-white/30 hover:bg-white/10 transition"
          style={{ color: activePart.color }}
        >
          Close
        </button>
      </div>
    </div>
  )}
  </div>
   </div>
     );
}