import { WorkoutSession, Exercise } from "./types";
import { DEFAULT_EXERCISES } from "./data/exercises";
import { SEED_DATA } from "./data/seed";

const SESSIONS_KEY = "ironlog_sessions";
const EXERCISES_KEY = "ironlog_custom_exercises";
const SEEDED_KEY = "ironlog_seeded";

export function getSessions(): WorkoutSession[] {
  const raw = localStorage.getItem(SESSIONS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveSessions(sessions: WorkoutSession[]) {
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
}

export function addSession(session: WorkoutSession) {
  const sessions = getSessions();
  sessions.unshift(session);
  saveSessions(sessions);
}

export function updateSession(session: WorkoutSession) {
  const sessions = getSessions();
  const idx = sessions.findIndex((s) => s.id === session.id);
  if (idx >= 0) {
    sessions[idx] = session;
  } else {
    sessions.unshift(session);
  }
  saveSessions(sessions);
}

export function deleteSession(id: string) {
  const sessions = getSessions().filter((s) => s.id !== id);
  saveSessions(sessions);
}

export function getCustomExercises(): Exercise[] {
  const raw = localStorage.getItem(EXERCISES_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveCustomExercise(exercise: Exercise) {
  const customs = getCustomExercises();
  customs.push(exercise);
  localStorage.setItem(EXERCISES_KEY, JSON.stringify(customs));
}

export function getAllExercises(): Exercise[] {
  return [...DEFAULT_EXERCISES, ...getCustomExercises()];
}

export function initSeedData() {
  const seeded = localStorage.getItem(SEEDED_KEY);
  if (!seeded) {
    saveSessions(SEED_DATA);
    localStorage.setItem(SEEDED_KEY, "true");
  }
}

export function clearSeedData() {
  localStorage.removeItem(SESSIONS_KEY);
  localStorage.removeItem(SEEDED_KEY);
}

export function exportData(): string {
  const data = {
    sessions: getSessions(),
    customExercises: getCustomExercises(),
    exportDate: new Date().toISOString(),
    version: "1.0",
  };
  return JSON.stringify(data, null, 2);
}

export function importData(json: string): boolean {
  try {
    const data = JSON.parse(json);
    if (data.sessions && Array.isArray(data.sessions)) {
      saveSessions(data.sessions);
    }
    if (data.customExercises && Array.isArray(data.customExercises)) {
      localStorage.setItem(EXERCISES_KEY, JSON.stringify(data.customExercises));
    }
    return true;
  } catch {
    return false;
  }
}

export function getLastSessionForExercise(exerciseId: string): WorkoutSession | undefined {
  const sessions = getSessions();
  for (const session of sessions) {
    const ex = session.exercises.find((e) => e.exerciseId === exerciseId);
    if (ex) return session;
  }
  return undefined;
}

export function getExerciseHistory(exerciseId: string) {
  const sessions = getSessions();
  const history: { date: string; sets: { weight: number; reps: number }[]; sessionName: string }[] = [];
  
  for (const session of sessions) {
    const ex = session.exercises.find((e) => e.exerciseId === exerciseId);
    if (ex) {
      history.push({
        date: session.date,
        sessionName: session.name,
        sets: ex.sets.filter((s) => s.completed).map((s) => ({ weight: s.weight, reps: s.reps })),
      });
    }
  }
  return history.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPersonalRecord(exerciseId: string): { maxWeight: number; estimated1RM: number } {
  const history = getExerciseHistory(exerciseId);
  let maxWeight = 0;
  let best1RM = 0;

  for (const session of history) {
    for (const set of session.sets) {
      if (set.weight > maxWeight) maxWeight = set.weight;
      // Epley formula for 1RM
      const estimated1RM = set.weight * (1 + set.reps / 30);
      if (estimated1RM > best1RM) best1RM = estimated1RM;
    }
  }

  return { maxWeight, estimated1RM: Math.round(best1RM * 10) / 10 };
}

export function getLastExerciseData(exerciseId: string): { weight: number; reps: number } | null {
  const history = getExerciseHistory(exerciseId);
  if (history.length === 0) return null;
  const lastSession = history[0];
  const lastSet = lastSession.sets[lastSession.sets.length - 1];
  return lastSet || null;
}
