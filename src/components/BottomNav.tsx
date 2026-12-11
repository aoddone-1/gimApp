import { TabType } from "../types";
import { Dumbbell, TrendingUp, Clock, Settings } from "lucide-react";

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
  { id: "workout", label: "Entrenar", icon: <Dumbbell size={24} /> },
  { id: "progress", label: "Progreso", icon: <TrendingUp size={24} /> },
  { id: "history", label: "Historial", icon: <Clock size={24} /> },
  { id: "settings", label: "Ajustes", icon: <Settings size={24} /> },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="nav-safe fixed bottom-0 left-0 right-0 z-50" style={{ background: "var(--bg-primary)", borderTop: "1px solid var(--border-subtle)" }}>
      <div className="flex items-center justify-around px-2 pt-2 pb-1 max-w-lg mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all-smooth"
            style={{
              color: activeTab === tab.id ? "var(--accent)" : "var(--text-tertiary)",
              background: activeTab === tab.id ? "var(--accent-glow)" : "transparent",
            }}
          >
            <div className="transition-all-smooth" style={{ transform: activeTab === tab.id ? "scale(1.1)" : "scale(1)" }}>
              {tab.icon}
            </div>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
