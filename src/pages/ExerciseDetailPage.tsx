import { useMemo } from "react";
import { ArrowLeft, Trophy, Target, TrendingUp, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { getExerciseHistory, getPersonalRecord, getAllExercises } from "../store";
import { MUSCLE_GROUP_COLORS } from "../types";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";

interface ExerciseDetailPageProps {
  exerciseId: string;
  onBack: () => void;
}

export default function ExerciseDetailPage({ exerciseId, onBack }: ExerciseDetailPageProps) {
  const exercise = useMemo(() => {
    return getAllExercises().find((e) => e.id === exerciseId);
  }, [exerciseId]);

  const history = useMemo(() => {
    return getExerciseHistory(exerciseId).reverse(); // oldest first for chart
  }, [exerciseId]);

  const pr = useMemo(() => {
    return getPersonalRecord(exerciseId);
  }, [exerciseId]);

  const lastData = useMemo(() => {
    if (history.length === 0) return null;
    const last = history[history.length - 1];
    const lastSet = last.sets[last.sets.length - 1];
    return lastSet;
  }, [history]);

  const chartData = useMemo(() => {
    return history.map((h) => {
      const maxWeight = Math.max(...h.sets.map((s) => s.weight));
      return {
        date: h.date,
        dateLabel: format(parseISO(h.date), "d MMM", { locale: es }),
        weight: maxWeight,
        totalVolume: h.sets.reduce((acc, s) => acc + s.weight * s.reps, 0),
      };
    });
  }, [history]);

  if (!exercise) {
    return (
      <div className="flex items-center justify-center min-h-full">
        <p style={{ color: "var(--text-secondary)" }}>Ejercicio no encontrado</p>
      </div>
    );
  }

  const color = MUSCLE_GROUP_COLORS[exercise.muscleGroup];

  return (
    <div className="flex flex-col safe-top min-h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
        <button onClick={onBack} className="p-2 rounded-full" style={{ background: "var(--bg-elevated)" }}>
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold">{exercise.name}</h1>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: color }} />
            <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{exercise.muscleGroup}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card-elevated text-center">
            <Trophy size={18} color="var(--accent)" className="mx-auto mb-2" />
            <p className="text-xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>
              {pr.maxWeight}
            </p>
            <p className="text-[10px] mt-0.5" style={{ color: "var(--text-tertiary)" }}>PR Peso</p>
          </div>
          <div className="card-elevated text-center">
            <Target size={18} color={color} className="mx-auto mb-2" />
            <p className="text-xl font-bold tabular-nums" style={{ color }}>
              {lastData?.weight || 0}
            </p>
            <p className="text-[10px] mt-0.5" style={{ color: "var(--text-tertiary)" }}>Último</p>
          </div>
          <div className="card-elevated text-center">
            <TrendingUp size={18} color="var(--warning)" className="mx-auto mb-2" />
            <p className="text-xl font-bold tabular-nums" style={{ color: "var(--warning)" }}>
              {pr.estimated1RM}
            </p>
            <p className="text-[10px] mt-0.5" style={{ color: "var(--text-tertiary)" }}>1RM Est.</p>
          </div>
        </div>

        {/* Chart */}
        {chartData.length > 1 && (
          <div className="card">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <TrendingUp size={14} style={{ color }} /> Evolución del Peso
            </h3>
            <div style={{ width: "100%", height: 200 }}>
              <ResponsiveContainer>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                  <XAxis
                    dataKey="dateLabel"
                    tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
                    axisLine={false}
                    tickLine={false}
                    domain={["dataMin - 5", "dataMax + 5"]}
                    width={35}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="custom-tooltip">
                            <p className="text-xs font-medium mb-1" style={{ color: "var(--text-primary)" }}>{label}</p>
                            <p className="text-sm font-bold tabular-nums" style={{ color: "var(--accent)" }}>
                              {payload[0].value} kg
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="var(--accent)"
                    strokeWidth={2.5}
                    dot={{ fill: "var(--accent)", r: 4, strokeWidth: 0 }}
                    activeDot={{ fill: "var(--accent)", r: 6, stroke: "var(--accent)", strokeWidth: 2, strokeOpacity: 0.3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* History */}
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2 px-1">
            <Calendar size={14} style={{ color: "var(--text-tertiary)" }} /> Historial de Sesiones
          </h3>
          <div className="space-y-2">
            {[...history].reverse().map((session, i) => (
              <div key={`${session.date}-${i}`} className="card">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">
                    {format(parseISO(session.date), "d 'de' MMM", { locale: es })}
                  </p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "var(--bg-elevated)", color: "var(--text-tertiary)" }}>
                    {session.sessionName}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {session.sets.map((set, j) => (
                    <span
                      key={j}
                      className="text-xs px-2.5 py-1 rounded-lg tabular-nums font-medium"
                      style={{ background: "var(--bg-elevated)", color: "var(--text-secondary)" }}
                    >
                      {set.weight}kg × {set.reps}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
