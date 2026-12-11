import { useMemo } from "react";
import { Calendar, Clock, Dumbbell, ChevronRight } from "lucide-react";
import { getSessions } from "../store";
import { format, parseISO, differenceInMinutes } from "date-fns";
import { es } from "date-fns/locale";

export default function HistoryPage() {
  const sessions = useMemo(() => {
    return getSessions().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  const formatDate = (dateStr: string) => {
    try {
      const date = parseISO(dateStr);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const target = new Date(date);
      target.setHours(0, 0, 0, 0);
      const diffDays = differenceInMinutes(today, target) / (60 * 24);

      if (diffDays < 1) return "Hoy";
      if (diffDays < 2) return "Ayer";
      return format(date, "d 'de' MMMM", { locale: es });
    } catch {
      return dateStr;
    }
  };

  const getDuration = (session: typeof sessions[0]) => {
    if (!session.endTime || !session.startTime) return "—";
    const mins = Math.round((session.endTime - session.startTime) / 60000);
    if (mins < 60) return `${mins} min`;
    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  };

  const getTotalVolume = (session: typeof sessions[0]) => {
    return session.exercises.reduce((acc, ex) => {
      return acc + ex.sets.filter((s) => s.completed).reduce((a, s) => a + s.weight * s.reps, 0);
    }, 0);
  };

  const getTotalSets = (session: typeof sessions[0]) => {
    return session.exercises.reduce((acc, ex) => acc + ex.sets.filter((s) => s.completed).length, 0);
  };

  // Group sessions by month
  const grouped = useMemo(() => {
    const groups: Record<string, typeof sessions> = {};
    for (const session of sessions) {
      try {
        const monthKey = format(parseISO(session.date), "MMMM yyyy", { locale: es });
        if (!groups[monthKey]) groups[monthKey] = [];
        groups[monthKey].push(session);
      } catch {
        const key = session.date.substring(0, 7);
        if (!groups[key]) groups[key] = [];
        groups[key].push(session);
      }
    }
    return groups;
  }, [sessions]);

  return (
    <div className="flex flex-col safe-top min-h-full">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-2xl font-bold mb-1">Historial</h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {sessions.length} entrenamientos registrados
        </p>
      </div>

      {/* Sessions */}
      <div className="px-4 pb-4 space-y-6">
        {Object.keys(grouped).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <Calendar size={40} color="var(--text-tertiary)" />
            <p className="text-sm text-center" style={{ color: "var(--text-secondary)" }}>
              Aún no hay entrenamientos registrados
            </p>
          </div>
        ) : (
          Object.entries(grouped).map(([month, monthSessions]) => (
            <div key={month}>
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-3 px-1" style={{ color: "var(--text-tertiary)" }}>
                {month}
              </h3>
              <div className="space-y-2">
                {monthSessions.map((session) => (
                  <div key={session.id} className="card transition-all-smooth">
                    <div className="flex items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-base font-semibold truncate">{session.name}</h3>
                        </div>
                        <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>
                          {formatDate(session.date)}
                        </p>

                        {/* Stats row */}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5">
                            <Dumbbell size={12} color="var(--text-tertiary)" />
                            <span className="text-xs tabular-nums" style={{ color: "var(--text-secondary)" }}>
                              {session.exercises.length} ejercicios
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock size={12} color="var(--text-tertiary)" />
                            <span className="text-xs tabular-nums" style={{ color: "var(--text-secondary)" }}>
                              {getDuration(session)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs tabular-nums" style={{ color: "var(--text-secondary)" }}>
                              {getTotalSets(session)} series
                            </span>
                          </div>
                        </div>

                        {/* Volume */}
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "var(--accent-glow)", color: "var(--accent)" }}>
                            Vol: {(getTotalVolume(session) / 1000).toFixed(1)}t
                          </span>
                        </div>

                        {/* Exercise names */}
                        <div className="mt-2 flex flex-wrap gap-1">
                          {session.exercises.map((ex) => (
                            <span
                              key={ex.id}
                              className="text-[10px] px-2 py-0.5 rounded-full"
                              style={{ background: "var(--bg-elevated)", color: "var(--text-tertiary)" }}
                            >
                              {ex.exerciseName}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
