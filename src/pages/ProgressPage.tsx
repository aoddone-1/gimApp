import { useState, useMemo } from "react";
import { Search, TrendingUp, Trophy, Dumbbell } from "lucide-react";
import { getAllExercises, getPersonalRecord, getExerciseHistory } from "../store";
import { MUSCLE_GROUP_COLORS } from "../types";

interface ProgressPageProps {
  onExerciseSelect: (exerciseId: string) => void;
}

export default function ProgressPage({ onExerciseSelect }: ProgressPageProps) {
  const [query, setQuery] = useState("");

  const allExercises = useMemo(() => getAllExercises(), []);

  const exercisesWithData = useMemo(() => {
    return allExercises
      .map((ex) => {
        const history = getExerciseHistory(ex.id);
        const pr = getPersonalRecord(ex.id);
        return {
          ...ex,
          historyCount: history.length,
          maxWeight: pr.maxWeight,
          estimated1RM: pr.estimated1RM,
        };
      })
      .filter((ex) => ex.historyCount > 0)
      .filter((ex) => {
        if (!query.trim()) return true;
        return ex.name.toLowerCase().includes(query.toLowerCase());
      })
      .sort((a, b) => b.maxWeight - a.maxWeight);
  }, [query, allExercises]);

  const topPRs = useMemo(() => {
    return [...exercisesWithData]
      .filter((e) => e.maxWeight > 0)
      .sort((a, b) => b.estimated1RM - a.estimated1RM)
      .slice(0, 5);
  }, [exercisesWithData]);

  return (
    <div className="flex flex-col safe-top min-h-full">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-2xl font-bold mb-1">Progreso</h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Tu evolución en el gimnasio
        </p>
      </div>

      {/* Search */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-3 px-4 py-3.5 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
          <Search size={18} color="var(--text-tertiary)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar ejercicio..."
            className="flex-1 bg-transparent outline-none text-base"
            style={{ color: "var(--text-primary)" }}
          />
        </div>
      </div>

      {/* Top PRs */}
      {!query && topPRs.length > 0 && (
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 mb-3">
            <Trophy size={16} color="var(--accent)" />
            <h2 className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>TOP RÉCORDS (1RM)</h2>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            {topPRs.map((ex, i) => (
              <button
                key={ex.id}
                onClick={() => onExerciseSelect(ex.id)}
                className="flex-shrink-0 w-40 card-elevated flex flex-col gap-2 p-4 transition-all-smooth"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: MUSCLE_GROUP_COLORS[ex.muscleGroup] }} />
                  <span className="text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>
                    #{i + 1}
                  </span>
                </div>
                <p className="text-sm font-semibold truncate">{ex.name}</p>
                <p className="text-2xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>
                  {ex.estimated1RM}
                  <span className="text-xs font-normal ml-1" style={{ color: "var(--text-tertiary)" }}>kg</span>
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Exercise list */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <Dumbbell size={16} color="var(--text-tertiary)" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--text-tertiary)" }}>
            {query ? `${exercisesWithData.length} resultados` : "TODOS LOS EJERCICIOS"}
          </h2>
        </div>

        {exercisesWithData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <TrendingUp size={40} color="var(--text-tertiary)" />
            <p className="text-sm text-center" style={{ color: "var(--text-secondary)" }}>
              {query ? "No se encontraron ejercicios" : "Completa un entrenamiento para ver tu progreso"}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {exercisesWithData.map((ex) => (
              <button
                key={ex.id}
                onClick={() => onExerciseSelect(ex.id)}
                className="w-full card flex items-center gap-4 transition-all-smooth text-left"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${MUSCLE_GROUP_COLORS[ex.muscleGroup]}15` }}
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: MUSCLE_GROUP_COLORS[ex.muscleGroup] }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{ex.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
                    {ex.historyCount} sesiones • PR: {ex.maxWeight}kg
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-lg font-bold tabular-nums" style={{ color: "var(--accent)" }}>
                    {ex.maxWeight}
                  </p>
                  <p className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>kg máx</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
