import { useState, useEffect, useRef } from "react";
import { X, Play, Pause, RotateCcw } from "lucide-react";

interface RestTimerProps {
  onClose: () => void;
}

const PRESETS = [60, 90, 120, 180];

export default function RestTimer({ onClose }: RestTimerProps) {
  const [duration, setDuration] = useState(90);
  const [remaining, setRemaining] = useState(90);
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            // Vibrate if available
            if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, remaining]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const progress = duration > 0 ? ((duration - remaining) / duration) * 100 : 0;
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const handlePreset = (secs: number) => {
    setDuration(secs);
    setRemaining(secs);
    setIsRunning(true);
  };

  const handleReset = () => {
    setRemaining(duration);
    setIsRunning(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}>
      <div className="animate-scale-in flex flex-col items-center gap-6 p-8">
        {/* Close button */}
        <button onClick={onClose} className="absolute top-4 right-4 p-3 rounded-full" style={{ background: "var(--bg-elevated)" }}>
          <X size={20} color="var(--text-secondary)" />
        </button>

        {/* Circular timer */}
        <div className="relative">
          <svg width="180" height="180" className="transform -rotate-90">
            <circle cx="90" cy="90" r="54" fill="none" stroke="var(--border-subtle)" strokeWidth="8" />
            <circle
              cx="90"
              cy="90"
              r="54"
              fill="none"
              stroke={remaining === 0 ? "var(--accent)" : "var(--accent)"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold tabular-nums" style={{ color: remaining === 0 ? "var(--accent)" : "var(--text-primary)" }}>
              {minutes}:{seconds.toString().padStart(2, "0")}
            </span>
            <span className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
              {remaining === 0 ? "¡Listo!" : "descanso"}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button onClick={handleReset} className="p-4 rounded-full" style={{ background: "var(--bg-elevated)" }}>
            <RotateCcw size={22} color="var(--text-secondary)" />
          </button>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-5 rounded-full glow-accent"
            style={{ background: "var(--accent)" }}
          >
            {isRunning ? <Pause size={26} color="#0B0D10" /> : <Play size={26} color="#0B0D10" />}
          </button>
          <div className="w-[54px]" /> {/* Spacer for centering */}
        </div>

        {/* Presets */}
        <div className="flex gap-3">
          {PRESETS.map((secs) => (
            <button
              key={secs}
              onClick={() => handlePreset(secs)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all-smooth"
              style={{
                background: duration === secs ? "var(--accent-glow)" : "var(--bg-elevated)",
                color: duration === secs ? "var(--accent)" : "var(--text-secondary)",
                border: `1px solid ${duration === secs ? "rgba(0,230,118,0.3)" : "var(--border-subtle)"}`,
              }}
            >
              {secs >= 60 ? `${secs / 60}m` : `${secs}s`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
