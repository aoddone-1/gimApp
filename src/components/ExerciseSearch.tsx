import { useState, useMemo } from "react";
import { Search, X, Plus } from "lucide-react";
import { Exercise, MuscleGroup, MUSCLE_GROUP_COLORS } from "../types";
import { getAllExercises, saveCustomExercise } from "../store";

interface ExerciseSearchProps {
  onSelect: (exercise: Exercise) => void;
  onClose: () => void;
}

export default function ExerciseSearch({ onSelect, onClose }: ExerciseSearchProps) {
  const [query, setQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<MuscleGroup | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newGroup, setNewGroup] = useState<MuscleGroup>("Pecho");

  const allExercises = useMemo(() => getAllExercises(), []);

  const filtered = useMemo(() => {
    let result = allExercises;
    if (selectedGroup) {
      result = result.filter((e) => e.muscleGroup === selectedGroup);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter((e) => e.name.toLowerCase().includes(q));
    }
    return result.sort((a, b) => a.name.localeCompare(b.name));
  }, [query, selectedGroup, allExercises]);

  const muscleGroups: MuscleGroup[] = [
    "Pecho", "Espalda", "Piernas", "Hombros", "Bíceps", "Tríceps", "Core", "Glúteos", "Cardio", "Cuerpo completo"
  ];

  const handleCreate = () => {
    if (newName.trim()) {
      const exercise: Exercise = {
        id: `custom-${Date.now()}`,
        name: newName.trim(),
        muscleGroup: newGroup,
        custom: true,
      };
      saveCustomExercise(exercise);
      onSelect(exercise);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex flex-col" style={{ background: "var(--bg-primary)" }}>
      {/* Header */}
      <div className="safe-top px-4 pt-4 pb-3 flex items-center gap-3" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
        <button onClick={onClose} className="p-2 rounded-full" style={{ background: "var(--bg-elevated)" }}>
          <X size={20} />
        </button>
        <h2 className="text-lg font-semibold">Agregar Ejercicio</h2>
      </div>

      {/* Search */}
      <div className="px-4 pt-3 pb-2">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
          <Search size={18} color="var(--text-tertiary)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar ejercicio..."
            className="flex-1 bg-transparent outline-none text-base"
            style={{ color: "var(--text-primary)" }}
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X size={16} color="var(--text-tertiary)" />
            </button>
          )}
        </div>
      </div>

      {/* Muscle group filter */}
      <div className="px-4 pb-2 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        <button
          onClick={() => setSelectedGroup(null)}
          className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all-smooth"
          style={{
            background: !selectedGroup ? "var(--accent-glow)" : "var(--bg-card)",
            color: !selectedGroup ? "var(--accent)" : "var(--text-secondary)",
            border: `1px solid ${!selectedGroup ? "rgba(0,230,118,0.3)" : "var(--border-subtle)"}`,
          }}
        >
          Todos
        </button>
        {muscleGroups.map((group) => (
          <button
            key={group}
            onClick={() => setSelectedGroup(selectedGroup === group ? null : group)}
            className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all-smooth"
            style={{
              background: selectedGroup === group ? `${MUSCLE_GROUP_COLORS[group]}20` : "var(--bg-card)",
              color: selectedGroup === group ? MUSCLE_GROUP_COLORS[group] : "var(--text-secondary)",
              border: `1px solid ${selectedGroup === group ? `${MUSCLE_GROUP_COLORS[group]}40` : "var(--border-subtle)"}`,
            }}
          >
            {group}
          </button>
        ))}
      </div>

      {/* Create new exercise */}
      {showCreate ? (
        <div className="px-4 py-3 animate-slide-up" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nombre del ejercicio"
            className="w-full px-4 py-3 rounded-xl bg-transparent outline-none text-base mb-2"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-primary)" }}
            autoFocus
          />
          <select
            value={newGroup}
            onChange={(e) => setNewGroup(e.target.value as MuscleGroup)}
            className="w-full px-4 py-3 rounded-xl text-sm mb-3 outline-none"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-primary)" }}
          >
            {muscleGroups.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <button onClick={() => setShowCreate(false)} className="btn-secondary flex-1">Cancelar</button>
            <button onClick={handleCreate} className="btn-primary flex-1" disabled={!newName.trim()}>Crear</button>
          </div>
        </div>
      ) : null}

      {/* Exercise list */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        {filtered.length === 0 && !showCreate ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <p style={{ color: "var(--text-secondary)" }}>No se encontraron ejercicios</p>
            <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2">
              <Plus size={18} /> Crear ejercicio
            </button>
          </div>
        ) : (
          <>
            {filtered.map((exercise) => (
              <button
                key={exercise.id}
                onClick={() => onSelect(exercise)}
                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl mb-1 transition-all-smooth text-left"
                style={{ background: "transparent" }}
                onTouchStart={(e) => (e.currentTarget.style.background = "var(--bg-card)")}
                onTouchEnd={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <div
                  className="w-2 h-8 rounded-full"
                  style={{ background: MUSCLE_GROUP_COLORS[exercise.muscleGroup] }}
                />
                <div className="flex-1">
                  <p className="text-[15px] font-medium">{exercise.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{exercise.muscleGroup}</p>
                </div>
                {exercise.custom && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "var(--accent-glow)", color: "var(--accent)" }}>
                    Custom
                  </span>
                )}
              </button>
            ))}
            {!showCreate && (
              <button
                onClick={() => setShowCreate(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-4 rounded-xl mt-2 transition-all-smooth"
                style={{ border: "1px dashed var(--border-active)", color: "var(--text-secondary)" }}
              >
                <Plus size={18} />
                <span className="text-sm font-medium">Crear ejercicio personalizado</span>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
