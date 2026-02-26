/* eslint-disable react-hooks/purity */
import { useState, useEffect, useCallback } from "react";

const DHIKR_LIST = [
  {
    arabic: "سُبْحَانَ اللَّهِ",
    transliteration: "Subhanallah",
    meaning: "Glory be to Allah",
    target: 33,
  },
  {
    arabic: "الْحَمْدُ لِلَّهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 33,
  },
  {
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 34,
  },
  {
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
    transliteration: "La ilaha illallah",
    meaning: "There is no god but Allah",
    target: 100,
  },
  {
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    transliteration: "Astaghfirullah",
    meaning: "I seek forgiveness from Allah",
    target: 100,
  },
];

const Tasbih = () => {
  const [selectedDhikr, setSelectedDhikr] = useState(0);
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [isPressed, setIsPressed] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [ripples, setRipples] = useState([]);

  const dhikr = DHIKR_LIST[selectedDhikr];
  const progress = Math.min((count / dhikr.target) * 100, 100);

  const handleCount = useCallback(() => {
    if (count >= dhikr.target) return;

    const newCount = count + 1;
    setCount(newCount);
    setTotalCount((prev) => prev + 1);
    setIsPressed(true);

    // Add ripple
    const id = Date.now();
    setRipples((prev) => [...prev, id]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r !== id)), 800);

    setTimeout(() => setIsPressed(false), 150);

    if (newCount === dhikr.target) {
      setCompleted(true);
      setTimeout(() => setCompleted(false), 2000);
    }
  }, [count, dhikr.target]);

  const handleReset = () => {
    setCount(0);
    setCompleted(false);
  };

  const handleSelectDhikr = (index) => {
    setSelectedDhikr(index);
    setCount(0);
    setCompleted(false);
  };

  // Keyboard support
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        handleCount();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleCount]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-between py-8 px-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0f1b2d 0%, #1a2d4a 40%, #0d2235 100%)",
      }}
    >
      {/* Stars Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              opacity: Math.random() * 0.6 + 0.2,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + "s",
            }}
          />
        ))}
      </div>

      {/* Moon & Lantern Decoration */}
      <div className="absolute top-6 right-8 pointer-events-none">
        <div
          className="w-14 h-14 rounded-full opacity-80"
          style={{
            background: "radial-gradient(circle at 35% 35%, #fde68a, #f59e0b)",
            boxShadow: "0 0 30px rgba(245,158,11,0.4)",
          }}
        />
      </div>

      {/* Header */}
      <div className="text-center z-10 w-full max-w-md">
        <p
          className="text-amber-400 text-sm font-medium tracking-widest uppercase mb-1"
          style={{ fontFamily: "Georgia, serif" }}
        >
          ✦ Ramadan Kareem ✦
        </p>
        <h1
          className="text-white text-3xl font-bold tracking-wide"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Digital Tasbih
        </h1>
        <p className="text-blue-300 text-xs mt-1 opacity-70">
          Press the bead • Spacebar • Enter
        </p>
      </div>

      {/* Dhikr Selector */}
      <div className="z-10 w-full max-w-md">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap">
          {DHIKR_LIST.map((d, i) => (
            <button
              key={i}
              onClick={() => handleSelectDhikr(i)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 border ${
                selectedDhikr === i
                  ? "bg-amber-500 text-white border-amber-400 shadow-lg shadow-amber-500/30"
                  : "bg-white/5 text-blue-200 border-white/10 hover:bg-white/10"
              }`}
            >
              {d.transliteration}
            </button>
          ))}
        </div>
      </div>

      {/* Main Card */}
      <div className="z-10 w-full max-w-md flex flex-col items-center gap-6">
        {/* Dhikr Display */}
        <div
          className="w-full rounded-2xl p-6 text-center"
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <p
            className="text-white text-4xl leading-relaxed mb-3"
            style={{ fontFamily: "Amiri, Georgia, serif" }}
          >
            {dhikr.arabic}
          </p>
          <p
            className="text-amber-300 text-lg font-semibold mb-1"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {dhikr.transliteration}
          </p>
          <p className="text-blue-300 text-sm opacity-80">{dhikr.meaning}</p>
        </div>

        {/* Counter Display */}
        <div className="text-center">
          <div
            className={`text-8xl font-bold transition-all duration-150 ${isPressed ? "scale-95" : "scale-100"}`}
            style={{
              fontFamily: "Georgia, serif",
              color: completed ? "#fbbf24" : "#ffffff",
              textShadow: completed
                ? "0 0 30px rgba(251,191,36,0.8)"
                : "0 0 20px rgba(255,255,255,0.2)",
            }}
          >
            {count}
          </div>
          <p className="text-blue-300 text-sm mt-1">of {dhikr.target}</p>
          {completed && (
            <p className="text-amber-400 text-sm font-medium mt-2 animate-bounce">
              ✓ Mashallah! Completed!
            </p>
          )}
        </div>

        {/* Progress Ring */}
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
            <circle
              cx="48"
              cy="48"
              r="40"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="6"
            />
            <circle
              cx="48"
              cy="48"
              r="40"
              fill="none"
              stroke={completed ? "#fbbf24" : "#60a5fa"}
              strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 40}`}
              strokeDashoffset={`${2 * Math.PI * 40 * (1 - progress / 100)}`}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset 0.3s ease" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-sm font-semibold">
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Tasbih Bead Button */}
        <button
          onClick={handleCount}
          disabled={count >= dhikr.target}
          className="relative w-44 h-44 rounded-full flex items-center justify-center transition-all duration-150 select-none overflow-hidden"
          style={{
            background: isPressed
              ? "radial-gradient(circle at 40% 35%, #1e40af, #1e3a8a)"
              : "radial-gradient(circle at 35% 30%, #3b82f6, #1d4ed8)",
            boxShadow: isPressed
              ? "0 4px 20px rgba(59,130,246,0.4), inset 0 2px 10px rgba(0,0,0,0.3)"
              : "0 8px 40px rgba(59,130,246,0.5), 0 0 0 4px rgba(59,130,246,0.15), inset 0 1px 0 rgba(255,255,255,0.2)",
            transform: isPressed
              ? "scale(0.95) translateY(3px)"
              : "scale(1) translateY(0)",
            cursor: count >= dhikr.target ? "not-allowed" : "pointer",
            opacity: count >= dhikr.target ? 0.5 : 1,
          }}
        >
          {/* Ripples */}
          {ripples.map((id) => (
            <span
              key={id}
              className="absolute inset-0 rounded-full border-2 border-white/30 animate-ping"
            />
          ))}

          {/* Inner design */}
          <div className="flex flex-col items-center gap-1 pointer-events-none">
            <span className="text-white text-3xl">📿</span>
            <span className="text-white/90 text-sm font-medium tracking-wider uppercase">
              Tap
            </span>
          </div>
        </button>

        {/* Action Buttons */}
        <div className="flex gap-4 w-full max-w-xs">
          <button
            onClick={handleReset}
            className="flex-1 py-3 rounded-xl text-sm font-medium text-white transition-all duration-200 hover:scale-105"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            ↺ Reset
          </button>
          <div
            className="flex-1 py-3 rounded-xl text-sm font-medium text-center"
            style={{
              background: "rgba(251,191,36,0.1)",
              border: "1px solid rgba(251,191,36,0.2)",
              color: "#fbbf24",
            }}
          >
            Total: {totalCount}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="z-10 text-center">
        <p className="text-blue-400 text-xs opacity-50">رَمَضَان مُبَارَك</p>
      </div>

      {/* CSS Animations */}
      {/* <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.3); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style> */}
    </div>
  );
};

export default Tasbih;
