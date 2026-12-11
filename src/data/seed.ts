import { WorkoutSession } from "../types";

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

export const SEED_DATA: WorkoutSession[] = [
  {
    id: "seed-1",
    name: "Pecho y Tríceps",
    date: daysAgo(14),
    startTime: Date.now() - 14 * 86400000,
    endTime: Date.now() - 14 * 86400000 + 3600000,
    exercises: [
      {
        id: "e1",
        exerciseId: "ex-000",
        exerciseName: "Press de Banca con Barra",
        sets: [
          { id: "s1", weight: 80, reps: 8, completed: true },
          { id: "s2", weight: 80, reps: 8, completed: true },
          { id: "s3", weight: 85, reps: 6, completed: true },
          { id: "s4", weight: 85, reps: 5, completed: true },
        ],
      },
      {
        id: "e2",
        exerciseId: "ex-002",
        exerciseName: "Press Inclinado con Barra",
        sets: [
          { id: "s5", weight: 60, reps: 10, completed: true },
          { id: "s6", weight: 60, reps: 8, completed: true },
          { id: "s7", weight: 65, reps: 7, completed: true },
        ],
      },
      {
        id: "e3",
        exerciseId: "ex-005",
        exerciseName: "Aperturas con Mancuernas",
        sets: [
          { id: "s8", weight: 16, reps: 12, completed: true },
          { id: "s9", weight: 16, reps: 12, completed: true },
          { id: "s10", weight: 18, reps: 10, completed: true },
        ],
      },
      {
        id: "e4",
        exerciseId: "ex-040",
        exerciseName: "Press Francés",
        sets: [
          { id: "s11", weight: 30, reps: 10, completed: true },
          { id: "s12", weight: 30, reps: 10, completed: true },
          { id: "s13", weight: 32.5, reps: 8, completed: true },
        ],
      },
      {
        id: "e5",
        exerciseId: "ex-041",
        exerciseName: "Extensión de Tríceps en Polea",
        sets: [
          { id: "s14", weight: 35, reps: 12, completed: true },
          { id: "s15", weight: 35, reps: 12, completed: true },
          { id: "s16", weight: 40, reps: 10, completed: true },
        ],
      },
    ],
  },
  {
    id: "seed-2",
    name: "Espalda y Bíceps",
    date: daysAgo(12),
    startTime: Date.now() - 12 * 86400000,
    endTime: Date.now() - 12 * 86400000 + 3900000,
    exercises: [
      {
        id: "e6",
        exerciseId: "ex-010",
        exerciseName: "Dominadas",
        sets: [
          { id: "s17", weight: 0, reps: 10, completed: true },
          { id: "s18", weight: 0, reps: 8, completed: true },
          { id: "s19", weight: 10, reps: 7, completed: true },
          { id: "s20", weight: 10, reps: 6, completed: true },
        ],
      },
      {
        id: "e7",
        exerciseId: "ex-012",
        exerciseName: "Remo con Barra",
        sets: [
          { id: "s21", weight: 70, reps: 8, completed: true },
          { id: "s22", weight: 70, reps: 8, completed: true },
          { id: "s23", weight: 75, reps: 7, completed: true },
          { id: "s24", weight: 75, reps: 6, completed: true },
        ],
      },
      {
        id: "e8",
        exerciseId: "ex-011",
        exerciseName: "Jalón al Pecho",
        sets: [
          { id: "s25", weight: 55, reps: 10, completed: true },
          { id: "s26", weight: 60, reps: 9, completed: true },
          { id: "s27", weight: 60, reps: 8, completed: true },
        ],
      },
      {
        id: "e9",
        exerciseId: "ex-039",
        exerciseName: "Curl con Barra",
        sets: [
          { id: "s28", weight: 30, reps: 10, completed: true },
          { id: "s29", weight: 30, reps: 9, completed: true },
          { id: "s30", weight: 32.5, reps: 8, completed: true },
        ],
      },
      {
        id: "e10",
        exerciseId: "ex-041",
        exerciseName: "Curl Martillo",
        sets: [
          { id: "s31", weight: 14, reps: 12, completed: true },
          { id: "s32", weight: 14, reps: 10, completed: true },
          { id: "s33", weight: 16, reps: 8, completed: true },
        ],
      },
    ],
  },
  {
    id: "seed-3",
    name: "Pierna",
    date: daysAgo(10),
    startTime: Date.now() - 10 * 86400000,
    endTime: Date.now() - 10 * 86400000 + 4200000,
    exercises: [
      {
        id: "e11",
        exerciseId: "ex-020",
        exerciseName: "Sentadilla con Barra",
        sets: [
          { id: "s34", weight: 100, reps: 8, completed: true },
          { id: "s35", weight: 100, reps: 7, completed: true },
          { id: "s36", weight: 105, reps: 6, completed: true },
          { id: "s37", weight: 105, reps: 5, completed: true },
        ],
      },
      {
        id: "e12",
        exerciseId: "ex-023",
        exerciseName: "Prensa de Piernas",
        sets: [
          { id: "s38", weight: 180, reps: 10, completed: true },
          { id: "s39", weight: 200, reps: 8, completed: true },
          { id: "s40", weight: 200, reps: 8, completed: true },
          { id: "s41", weight: 220, reps: 6, completed: true },
        ],
      },
      {
        id: "e13",
        exerciseId: "ex-024",
        exerciseName: "Extensión de Cuádriceps",
        sets: [
          { id: "s42", weight: 50, reps: 12, completed: true },
          { id: "s43", weight: 55, reps: 10, completed: true },
          { id: "s44", weight: 55, reps: 10, completed: true },
        ],
      },
      {
        id: "e14",
        exerciseId: "ex-025",
        exerciseName: "Curl Femoral",
        sets: [
          { id: "s45", weight: 45, reps: 12, completed: true },
          { id: "s46", weight: 50, reps: 10, completed: true },
          { id: "s47", weight: 50, reps: 9, completed: true },
        ],
      },
      {
        id: "e15",
        exerciseId: "ex-029",
        exerciseName: "Elevación de Gemelos de Pie",
        sets: [
          { id: "s48", weight: 80, reps: 15, completed: true },
          { id: "s49", weight: 80, reps: 15, completed: true },
          { id: "s50", weight: 90, reps: 12, completed: true },
        ],
      },
    ],
  },
  {
    id: "seed-4",
    name: "Pecho y Tríceps",
    date: daysAgo(7),
    startTime: Date.now() - 7 * 86400000,
    endTime: Date.now() - 7 * 86400000 + 3800000,
    exercises: [
      {
        id: "e16",
        exerciseId: "ex-000",
        exerciseName: "Press de Banca con Barra",
        sets: [
          { id: "s51", weight: 82.5, reps: 8, completed: true },
          { id: "s52", weight: 82.5, reps: 7, completed: true },
          { id: "s53", weight: 87.5, reps: 6, completed: true },
          { id: "s54", weight: 87.5, reps: 5, completed: true },
        ],
      },
      {
        id: "e17",
        exerciseId: "ex-002",
        exerciseName: "Press Inclinado con Barra",
        sets: [
          { id: "s55", weight: 62.5, reps: 10, completed: true },
          { id: "s56", weight: 62.5, reps: 8, completed: true },
          { id: "s57", weight: 65, reps: 7, completed: true },
        ],
      },
      {
        id: "e18",
        exerciseId: "ex-005",
        exerciseName: "Aperturas con Mancuernas",
        sets: [
          { id: "s58", weight: 18, reps: 12, completed: true },
          { id: "s59", weight: 18, reps: 10, completed: true },
          { id: "s60", weight: 20, reps: 10, completed: true },
        ],
      },
      {
        id: "e19",
        exerciseId: "ex-040",
        exerciseName: "Press Francés",
        sets: [
          { id: "s61", weight: 32.5, reps: 10, completed: true },
          { id: "s62", weight: 32.5, reps: 9, completed: true },
          { id: "s63", weight: 35, reps: 8, completed: true },
        ],
      },
    ],
  },
  {
    id: "seed-5",
    name: "Espalda y Bíceps",
    date: daysAgo(5),
    startTime: Date.now() - 5 * 86400000,
    endTime: Date.now() - 5 * 86400000 + 3700000,
    exercises: [
      {
        id: "e20",
        exerciseId: "ex-010",
        exerciseName: "Dominadas",
        sets: [
          { id: "s64", weight: 5, reps: 10, completed: true },
          { id: "s65", weight: 5, reps: 9, completed: true },
          { id: "s66", weight: 10, reps: 7, completed: true },
          { id: "s67", weight: 10, reps: 6, completed: true },
        ],
      },
      {
        id: "e21",
        exerciseId: "ex-012",
        exerciseName: "Remo con Barra",
        sets: [
          { id: "s68", weight: 72.5, reps: 8, completed: true },
          { id: "s69", weight: 72.5, reps: 8, completed: true },
          { id: "s70", weight: 77.5, reps: 7, completed: true },
          { id: "s71", weight: 77.5, reps: 6, completed: true },
        ],
      },
      {
        id: "e22",
        exerciseId: "ex-011",
        exerciseName: "Jalón al Pecho",
        sets: [
          { id: "s72", weight: 57.5, reps: 10, completed: true },
          { id: "s73", weight: 62.5, reps: 9, completed: true },
          { id: "s74", weight: 62.5, reps: 8, completed: true },
        ],
      },
      {
        id: "e23",
        exerciseId: "ex-039",
        exerciseName: "Curl con Barra",
        sets: [
          { id: "s75", weight: 32.5, reps: 10, completed: true },
          { id: "s76", weight: 32.5, reps: 8, completed: true },
          { id: "s77", weight: 35, reps: 7, completed: true },
        ],
      },
    ],
  },
  {
    id: "seed-6",
    name: "Pierna",
    date: daysAgo(3),
    startTime: Date.now() - 3 * 86400000,
    endTime: Date.now() - 3 * 86400000 + 4000000,
    exercises: [
      {
        id: "e24",
        exerciseId: "ex-020",
        exerciseName: "Sentadilla con Barra",
        sets: [
          { id: "s78", weight: 102.5, reps: 8, completed: true },
          { id: "s79", weight: 102.5, reps: 7, completed: true },
          { id: "s80", weight: 107.5, reps: 6, completed: true },
          { id: "s81", weight: 107.5, reps: 5, completed: true },
        ],
      },
      {
        id: "e25",
        exerciseId: "ex-023",
        exerciseName: "Prensa de Piernas",
        sets: [
          { id: "s82", weight: 200, reps: 10, completed: true },
          { id: "s83", weight: 210, reps: 8, completed: true },
          { id: "s84", weight: 220, reps: 7, completed: true },
          { id: "s85", weight: 230, reps: 6, completed: true },
        ],
      },
      {
        id: "e26",
        exerciseId: "ex-024",
        exerciseName: "Extensión de Cuádriceps",
        sets: [
          { id: "s86", weight: 52.5, reps: 12, completed: true },
          { id: "s87", weight: 57.5, reps: 10, completed: true },
          { id: "s88", weight: 57.5, reps: 10, completed: true },
        ],
      },
      {
        id: "e27",
        exerciseId: "ex-025",
        exerciseName: "Curl Femoral",
        sets: [
          { id: "s89", weight: 47.5, reps: 12, completed: true },
          { id: "s90", weight: 52.5, reps: 10, completed: true },
          { id: "s91", weight: 52.5, reps: 9, completed: true },
        ],
      },
      {
        id: "e28",
        exerciseId: "ex-029",
        exerciseName: "Elevación de Gemelos de Pie",
        sets: [
          { id: "s92", weight: 85, reps: 15, completed: true },
          { id: "s93", weight: 85, reps: 15, completed: true },
          { id: "s94", weight: 95, reps: 12, completed: true },
        ],
      },
    ],
  },
  {
    id: "seed-7",
    name: "Hombros y Core",
    date: daysAgo(1),
    startTime: Date.now() - 1 * 86400000,
    endTime: Date.now() - 1 * 86400000 + 3000000,
    exercises: [
      {
        id: "e29",
        exerciseId: "ex-034",
        exerciseName: "Press Militar con Mancuernas",
        sets: [
          { id: "s95", weight: 24, reps: 10, completed: true },
          { id: "s96", weight: 24, reps: 8, completed: true },
          { id: "s97", weight: 26, reps: 7, completed: true },
          { id: "s98", weight: 26, reps: 6, completed: true },
        ],
      },
      {
        id: "e30",
        exerciseId: "ex-037",
        exerciseName: "Elevaciones Laterales",
        sets: [
          { id: "s99", weight: 10, reps: 15, completed: true },
          { id: "s100", weight: 10, reps: 12, completed: true },
          { id: "s101", weight: 12, reps: 12, completed: true },
          { id: "s102", weight: 12, reps: 10, completed: true },
        ],
      },
      {
        id: "e31",
        exerciseId: "ex-039",
        exerciseName: "Elevaciones Frontales",
        sets: [
          { id: "s103", weight: 10, reps: 12, completed: true },
          { id: "s104", weight: 12, reps: 10, completed: true },
          { id: "s105", weight: 12, reps: 10, completed: true },
        ],
      },
      {
        id: "e32",
        exerciseId: "ex-054",
        exerciseName: "Crunch en Polea",
        sets: [
          { id: "s106", weight: 30, reps: 15, completed: true },
          { id: "s107", weight: 35, reps: 12, completed: true },
          { id: "s108", weight: 35, reps: 12, completed: true },
        ],
      },
    ],
  },
];
