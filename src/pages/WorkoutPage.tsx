import { useState, useEffect, useCallback } from "react";
import { Plus, Check, Timer, Trash2, ChevronDown, ChevronUp, Copy, Zap } from "lucide-react";
import { WorkoutSession, ExerciseInWorkout, WorkoutSet, Exercise } from "../types";
import { addSession, updateSession, getSessions, getLastExerciseData } from "../store";
import ExerciseSearch from "../components/ExerciseSearch";
import RestTimer from "../components/RestTimer";

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function WorkoutPage() {
  const [sessions] = useState(() => getSessions());
  const [activeSession, setActiveSession] = useState<WorkoutSession | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showTimer, setShowTimer] = useState(false);
  const [workoutName, setWorkoutName] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [expandedExercises, setExpandedExercises] = useState<Set<string>>(new Set());

  // Timer
  useEffect(() => {
    if (!activeSession) return;
    const interval = setInterval(() => {
      setElapsed(Date.now() - activeSession.startTime);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeSession]);

  const startWorkout = () => {
    const session: WorkoutSession = {
      id: generateId(),
      name: workoutName || "Entrenamiento",
      date: new Date().toISOString().split("T")[0],
      startTime: Date.now(),
      exercises: [],
    };
    setActiveSession(session);
    setElapsed(0);
  };

  const finishWorkout = () => {
    if (!activeSession) return;
    const finished = { ...activeSession, endTime: Date.now() };
    updateSession(finished);
    setActiveSession(null);
    setWorkoutName("");
    setElapsed(0);
  };

  const addExercise = useCallback((exercise: Exercise) => {
    if (!activeSession) return;
    const lastData = getLastExerciseData(exercise.id);
    const newExercise: ExerciseInWorkout = {
      id: generateId(),
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      sets: [
        {
          id: generateId(),
          weight: lastData?.weight || 0,
          reps: lastData?.reps || 8,
          completed: false,
        },
      ],
    };
    const updated = {
      ...activeSession,
      exercises: [...activeSession.exercises, newExercise],
    };
    setActiveSession(updated);
    setExpandedExercises(new Set([...expandedExercises, newExercise.id]));
    setShowSearch(false);
  }, [activeSession, expandedExercises]);

  const addSet = (exerciseIdx: number) => {
    if (!activeSession) return;
    const exercises = [...activeSession.exercises];
    const ex = { ...exercises[exerciseIdx] };
    const lastSet = ex.sets[ex.sets.length - 1];
    ex.sets = [
      ...ex.sets,
      {
        id: generateId(),
        weight: lastSet?.weight || 0,
        reps: lastSet?.reps || 8,
        completed: false,
      },
    ];
    exercises[exerciseIdx] = ex;
    setActiveSession({ ...activeSession, exercises });
  };

  const updateSet = (exerciseIdx: number, setIdx: number, field: "weight" | "reps", value: number) => {
    if (!activeSession) return;
    const exercises = [...activeSession.exercises];
    const ex = { ...exercises[exerciseIdx] };
    const sets = [...ex.sets];
    sets[setIdx] = { ...sets[setIdx], [field]: value };
    ex.sets = sets;
    exercises[exerciseIdx] = ex;
    setActiveSession({ ...activeSession, exercises });
  };

  const toggleSetComplete = (exerciseIdx: number, setIdx: number) => {
    if (!activeSession) return;
    const exercises = [...activeSession.exercises];
    const ex = { ...exercises[exerciseIdx] };
    const sets = [...ex.sets];
    sets[setIdx] = { ...sets[setIdx], completed: !sets[setIdx].completed };
    ex.sets = sets;
    exercises[exerciseIdx] = ex;
    setActiveSession({ ...activeSession, exercises });

    // Start rest timer if set was just completed
    if (!sets[setIdx].completed) {
      setShowTimer(true);
    }
  };

  const removeSet = (exerciseIdx: number, setIdx: number) => {
    if (!activeSession) return;
    const exercises = [...activeSession.exercises];
    const ex = { ...exercises[exerciseIdx] };
    if (ex.sets.length <= 1) return;
    ex.sets = ex.sets.filter((_, i) => i !== setIdx);
    exercises[exerciseIdx] = ex;
    setActiveSession({ ...activeSession, exercises });
  };

  const removeExercise = (exerciseIdx: number) => {
    if (!activeSession) return;
    const exercises = activeSession.exercises.filter((_, i) => i !== exerciseIdx);
    setActiveSession({ ...activeSession, exercises });
  };

  const copyPreviousSet = (exerciseIdx: number) => {
    if (!activeSession) return;
    const exercises = [...activeSession.exercises];
    const ex = { ...exercises[exerciseIdx] };
    const lastData = getLastExerciseData(ex.exerciseId);
    if (lastData) {
      ex.sets = [
        ...ex.sets,
        {
          id: generateId(),
          weight: lastData.weight,
          reps: lastData.reps,
          completed: false,
        },
      ];
      exercises[exerciseIdx] = ex;
      setActiveSession({ ...activeSession, exercises });
    }
  };

  const toggleExpand = (exId: string) => {
    const next = new Set(expandedExercises);
    if (next.has(exId)) next.delete(exId);
    else next.add(exId);
    setExpandedExercises(next);
  };

  // No active workout - show start screen
  if (!activeSession) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-12 safe-top min-h-full">
        <div className="w-full max-w-sm flex flex-col items-center gap-8">
          {/* Logo / Header */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center glow-accent" style={{ background: "var(--accent-glow)", border: "1px solid rgba(0,230,118,0.2)" }}>
              <Zap size={36} color="var(--accent)" />
            </div>
            <h1 className="text-2xl font-bold">IronLog</h1>
            <p className="text-sm text-center" style={{ color: "var(--text-secondary)" }}>
              Tu tracker de gimnasio personal
            </p>
          </div>

          {/* Workout name input */}
          <div className="w-full">
            <input
              type="text"
              value={workoutName}
              onChange={(e) => setWorkoutName(e.target.value)}
              placeholder="Nombre de rutina (opcional)"
              className="w-full px-5 py-4 rounded-2xl text-center text-base outline-none transition-all-smooth"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            />
          </div>

          {/* Start button */}
          <button onClick={startWorkout} className="btn-primary w-full py-5 text-lg font-bold rounded-2xl glow-accent">
            Iniciar Entrenamiento
          </button>

          {/* Quick templates */}
          <div className="w-full">
            <p className="text-xs font-medium mb-3 px-1" style={{ color: "var(--text-tertiary)" }}>
              INICIO RÁPIDO
            </p>
            <div className="grid grid-cols-2 gap-2">
              {["Pecho y Tríceps", "Espalda y Bíceps", "Pierna", "Hombros"].map((name) => (
                <button
                  key={name}
                  onClick={() => { setWorkoutName(name); }}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-left transition-all-smooth"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    color: workoutName === name ? "var(--accent)" : "var(--text-secondary)",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="w-full grid grid-cols-3 gap-3">
            <div className="card text-center">
              <p className="text-2xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>{sessions.length}</p>
              <p className="text-[10px] mt-1" style={{ color: "var(--text-tertiary)" }}>Sesiones</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>
                {sessions.reduce((acc, s) => acc + s.exercises.reduce((a, e) => a + e.sets.filter((st) => st.completed).length, 0), 0)}
              </p>
              <p className="text-[10px] mt-1" style={{ color: "var(--text-tertiary)" }}>Series</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>
                {new Set(sessions.flatMap((s) => s.exercises.map((e) => e.exerciseId))).size}
              </p>
              <p className="text-[10px] mt-1" style={{ color: "var(--text-tertiary)" }}>Ejercicios</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Active workout view
  return (
    <div className="flex flex-col safe-top min-h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
        <div>
          <h1 className="text-lg font-bold">{activeSession.name}</h1>
          <p className="text-xs tabular-nums" style={{ color: "var(--accent)" }}>
            {formatDuration(elapsed)}
          </p>
        </div>
        <button onClick={finishWorkout} className="btn-primary px-5 py-2.5 text-sm rounded-xl">
          Terminar
        </button>
      </div>

      {/* Exercises */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {activeSession.exercises.map((ex, exIdx) => {
          const lastData = getLastExerciseData(ex.exerciseId);
          const isExpanded = expandedExercises.has(ex.id);

          return (
            <div key={ex.id} className="card animate-slide-up" style={{ animationDelay: `${exIdx * 50}ms` }}>
              {/* Exercise header */}
              <div className="flex items-center justify-between mb-3">
                <button onClick={() => toggleExpand(ex.id)} className="flex items-center gap-2 flex-1">
                  <h3 className="text-base font-semibold">{ex.exerciseName}</h3>
                  {isExpanded ? <ChevronUp size={16} color="var(--text-tertiary)" /> : <ChevronDown size={16} color="var(--text-tertiary)" />}
                </button>
                <button onClick={() => removeExercise(exIdx)} className="p-2 rounded-lg" style={{ color: "var(--text-tertiary)" }}>
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Last session reference */}
              {lastData && (
                <div className="flex items-center gap-2 mb-3 px-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "var(--bg-elevated)", color: "var(--text-tertiary)" }}>
                    Última: {lastData.weight}kg × {lastData.reps}
                  </span>
                  <button
                    onClick={() => copyPreviousSet(exIdx)}
                    className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full"
                    style={{ background: "var(--accent-glow)", color: "var(--accent)" }}
                  >
                    <Copy size={10} /> Copiar
                  </button>
                </div>
              )}

              {/* Sets */}
              {isExpanded !== false && (
                <div className="space-y-2">
                  {/* Column headers */}
                  <div className="grid grid-cols-[40px_1fr_1fr_44px] gap-2 px-1">
                    <span className="text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>SET</span>
                    <span className="text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>PESO (kg)</span>
                    <span className="text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>REPS</span>
                    <span />
                  </div>

                  {ex.sets.map((set, setIdx) => (
                    <div
                      key={set.id}
                      className={`grid grid-cols-[40px_1fr_1fr_44px] gap-2 items-center px-1 py-2 rounded-xl transition-all-smooth ${set.completed ? "set-completed" : ""}`}
                      style={{
                        background: set.completed ? undefined : "var(--bg-elevated)",
                        border: `1px solid ${set.completed ? "rgba(0,230,118,0.3)" : "transparent"}`,
                      }}
                    >
                      <span className="text-xs font-medium tabular-nums text-center" style={{ color: "var(--text-tertiary)" }}>
                        {setIdx + 1}
                      </span>
                      <input
                        type="number"
                        inputMode="decimal"
                        value={set.weight || ""}
                        onChange={(e) => updateSet(exIdx, setIdx, "weight", parseFloat(e.target.value) || 0)}
                        className="w-full px-3 py-2.5 rounded-lg text-center text-base font-semibold tabular-nums outline-none"
                        style={{
                          background: set.completed ? "rgba(0,0,0,0.2)" : "var(--bg-card)",
                          border: "1px solid var(--border-subtle)",
                          color: "var(--text-primary)",
                        }}
                        placeholder="0"
                      />
                      <input
                        type="number"
                        inputMode="numeric"
                        value={set.reps || ""}
                        onChange={(e) => updateSet(exIdx, setIdx, "reps", parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2.5 rounded-lg text-center text-base font-semibold tabular-nums outline-none"
                        style={{
                          background: set.completed ? "rgba(0,0,0,0.2)" : "var(--bg-card)",
                          border: "1px solid var(--border-subtle)",
                          color: "var(--text-primary)",
                        }}
                        placeholder="0"
                      />
                      <button
                        onClick={() => toggleSetComplete(exIdx, setIdx)}
                        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all-smooth"
                        style={{
                          background: set.completed ? "var(--accent)" : "var(--bg-card)",
                          border: `1px solid ${set.completed ? "var(--accent)" : "var(--border-active)"}`,
                        }}
                      >
                        {set.completed ? (
                          <Check size={18} color="#0B0D10" className="animate-check-bounce" />
                        ) : (
                          <div className="w-5 h-5 rounded-full" style={{ border: "2px solid var(--text-tertiary)" }} />
                        )}
                      </button>
                    </div>
                  ))}

                  {/* Add set / remove set buttons */}
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => addSet(exIdx)}
                      className="flex-1 flex items-center justify-center gap-1 py-2.5 rounded-xl text-sm font-medium transition-all-smooth"
                      style={{ border: "1px dashed var(--border-active)", color: "var(--text-secondary)" }}
                    >
                      <Plus size={14} /> Agregar serie
                    </button>
                    {ex.sets.length > 1 && (
                      <button
                        onClick={() => removeSet(exIdx, ex.sets.length - 1)}
                        className="px-3 py-2.5 rounded-xl transition-all-smooth"
                        style={{ border: "1px solid var(--border-subtle)", color: "var(--text-tertiary)" }}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Add exercise button */}
        <button
          onClick={() => setShowSearch(true)}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-base font-medium transition-all-smooth"
          style={{
            border: "2px dashed var(--border-active)",
            color: "var(--accent)",
            background: "var(--accent-glow)",
          }}
        >
          <Plus size={20} /> Agregar Ejercicio
        </button>
      </div>

      {/* Floating timer button */}
      {!showTimer && (
        <button
          onClick={() => setShowTimer(true)}
          className="fixed bottom-24 right-4 w-14 h-14 rounded-full flex items-center justify-center z-40 glow-accent shadow-lg"
          style={{ background: "var(--accent)" }}
        >
          <Timer size={24} color="#0B0D10" />
        </button>
      )}

      {/* Modals */}
      {showSearch && <ExerciseSearch onSelect={addExercise} onClose={() => setShowSearch(false)} />}
      {showTimer && <RestTimer onClose={() => setShowTimer(false)} />}
    </div>
  );
}
