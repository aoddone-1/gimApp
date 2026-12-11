export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  custom?: boolean;
}

export type MuscleGroup =
  | "Pecho"
  | "Espalda"
  | "Piernas"
  | "Hombros"
  | "Bíceps"
  | "Tríceps"
  | "Core"
  | "Glúteos"
  | "Antebrazos"
  | "Trapecios"
  | "Cardio"
  | "Cuerpo completo";

export interface WorkoutSet {
  id: string;
  weight: number;
  reps: number;
  completed: boolean;
  timestamp?: number;
}

export interface ExerciseInWorkout {
  id: string;
  exerciseId: string;
  exerciseName: string;
  sets: WorkoutSet[];
}

export interface WorkoutSession {
  id: string;
  name: string;
  date: string; // ISO date
  startTime: number;
  endTime?: number;
  exercises: ExerciseInWorkout[];
  notes?: string;
}

export interface ExerciseHistory {
  exerciseId: string;
  exerciseName: string;
  date: string;
  sets: { weight: number; reps: number }[];
}

export type TabType = "workout" | "progress" | "history" | "settings";

export const MUSCLE_GROUP_COLORS: Record<MuscleGroup, string> = {
  Pecho: "#FF6D00",
  Espalda: "#00E676",
  Piernas: "#2979FF",
  Hombros: "#AA00FF",
  Bíceps: "#FF1744",
  "Tríceps": "#00B0FF",
  Core: "#FFD600",
  Glúteos: "#F50057",
  Antebrazos: "#76FF03",
  Trapecios: "#FF9100",
  Cardio: "#00E5FF",
  "Cuerpo completo": "#E0E0E0",
};

export const MUSCLE_GROUP_ICONS: Record<MuscleGroup, string> = {
  Pecho: "🫁",
  Espalda: "🔙",
  Piernas: "🦵",
  Hombros: "💪",
  Bíceps: "💪",
  "Tríceps": "💪",
  Core: "🎯",
  Glúteos: "🍑",
  Antebrazos: "🤲",
  Trapecios: "🏔️",
  Cardio: "❤️",
  "Cuerpo completo": "🏋️",
};
