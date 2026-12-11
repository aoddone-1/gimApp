import { Exercise, MuscleGroup } from "../types";

interface ExDef {
  name: string;
  muscleGroup: MuscleGroup;
}

const exerciseDB: ExDef[] = [
  // Pecho
  { name: "Press de Banca con Barra", muscleGroup: "Pecho" },
  { name: "Press de Banca con Mancuernas", muscleGroup: "Pecho" },
  { name: "Press Inclinado con Barra", muscleGroup: "Pecho" },
  { name: "Press Inclinado con Mancuernas", muscleGroup: "Pecho" },
  { name: "Press Declinado", muscleGroup: "Pecho" },
  { name: "Aperturas con Mancuernas", muscleGroup: "Pecho" },
  { name: "Cruce de Poleas", muscleGroup: "Pecho" },
  { name: "Flexiones", muscleGroup: "Pecho" },
  { name: "Press en Máquina Smith", muscleGroup: "Pecho" },
  { name: "Pec Deck", muscleGroup: "Pecho" },

  // Espalda
  { name: "Dominadas", muscleGroup: "Espalda" },
  { name: "Jalón al Pecho", muscleGroup: "Espalda" },
  { name: "Remo con Barra", muscleGroup: "Espalda" },
  { name: "Remo con Mancuerna", muscleGroup: "Espalda" },
  { name: "Remo en Polea Baja", muscleGroup: "Espalda" },
  { name: "Peso Muerto", muscleGroup: "Espalda" },
  { name: "Peso Muerto Rumano", muscleGroup: "Espalda" },
  { name: "Pull-Over", muscleGroup: "Espalda" },
  { name: "Remo T-Bar", muscleGroup: "Espalda" },
  { name: "Face Pull", muscleGroup: "Espalda" },

  // Piernas
  { name: "Sentadilla con Barra", muscleGroup: "Piernas" },
  { name: "Sentadilla Frontal", muscleGroup: "Piernas" },
  { name: "Sentadilla Hack", muscleGroup: "Piernas" },
  { name: "Prensa de Piernas", muscleGroup: "Piernas" },
  { name: "Extensión de Cuádriceps", muscleGroup: "Piernas" },
  { name: "Curl Femoral", muscleGroup: "Piernas" },
  { name: "Curl Femoral Sentado", muscleGroup: "Piernas" },
  { name: "Zancadas", muscleGroup: "Piernas" },
  { name: "Zancadas Búlgaras", muscleGroup: "Piernas" },
  { name: "Elevación de Gemelos de Pie", muscleGroup: "Piernas" },
  { name: "Elevación de Gemelos Sentado", muscleGroup: "Piernas" },
  { name: "Sentadilla Goblet", muscleGroup: "Piernas" },
  { name: "Step-Up", muscleGroup: "Piernas" },
  { name: "Sentadilla Sumo", muscleGroup: "Piernas" },

  // Hombros
  { name: "Press Militar con Barra", muscleGroup: "Hombros" },
  { name: "Press Militar con Mancuernas", muscleGroup: "Hombros" },
  { name: "Press Arnold", muscleGroup: "Hombros" },
  { name: "Elevaciones Laterales", muscleGroup: "Hombros" },
  { name: "Elevaciones Frontales", muscleGroup: "Hombros" },
  { name: "Pájaros (Rear Delt Fly)", muscleGroup: "Hombros" },
  { name: "Press en Máquina", muscleGroup: "Hombros" },
  { name: "Remo al Mentón", muscleGroup: "Hombros" },

  // Bíceps
  { name: "Curl con Barra", muscleGroup: "Bíceps" },
  { name: "Curl con Mancuernas", muscleGroup: "Bíceps" },
  { name: "Curl Martillo", muscleGroup: "Bíceps" },
  { name: "Curl Concentrado", muscleGroup: "Bíceps" },
  { name: "Curl en Banco Scott", muscleGroup: "Bíceps" },
  { name: "Curl en Polea", muscleGroup: "Bíceps" },
  { name: "Curl 21s", muscleGroup: "Bíceps" },

  // Tríceps
  { name: "Press Francés", muscleGroup: "Tríceps" },
  { name: "Extensión de Tríceps en Polea", muscleGroup: "Tríceps" },
  { name: "Fondos en Paralelas", muscleGroup: "Tríceps" },
  { name: "Fondos en Banco", muscleGroup: "Tríceps" },
  { name: "Patada de Tríceps", muscleGroup: "Tríceps" },
  { name: "Press Cerrado en Banca", muscleGroup: "Tríceps" },
  { name: "Skull Crushers", muscleGroup: "Tríceps" },
  { name: "Extensión sobre Cabeza", muscleGroup: "Tríceps" },

  // Core
  { name: "Crunch", muscleGroup: "Core" },
  { name: "Crunch en Polea", muscleGroup: "Core" },
  { name: "Plancha", muscleGroup: "Core" },
  { name: "Elevación de Piernas", muscleGroup: "Core" },
  { name: "Russian Twist", muscleGroup: "Core" },
  { name: "Ab Wheel", muscleGroup: "Core" },
  { name: "Cable Woodchop", muscleGroup: "Core" },

  // Glúteos
  { name: "Hip Thrust", muscleGroup: "Glúteos" },
  { name: "Hip Thrust con Máquina", muscleGroup: "Glúteos" },
  { name: "Puente de Glúteos", muscleGroup: "Glúteos" },
  { name: "Patada de Glúteo en Polea", muscleGroup: "Glúteos" },
  { name: "Abducción de Cadera", muscleGroup: "Glúteos" },

  // Antebrazos
  { name: "Curl de Muñeca", muscleGroup: "Antebrazos" },
  { name: "Curl de Muñeca Inverso", muscleGroup: "Antebrazos" },
  { name: "Farmer's Walk", muscleGroup: "Antebrazos" },

  // Trapecios
  { name: "Encogimientos con Barra", muscleGroup: "Trapecios" },
  { name: "Encogimientos con Mancuernas", muscleGroup: "Trapecios" },
  { name: "Remo Erguido", muscleGroup: "Trapecios" },

  // Cardio
  { name: "Cinta de Correr", muscleGroup: "Cardio" },
  { name: "Elíptica", muscleGroup: "Cardio" },
  { name: "Bicicleta Estática", muscleGroup: "Cardio" },
  { name: "Remo Ergómetro", muscleGroup: "Cardio" },
  { name: "Escaladora", muscleGroup: "Cardio" },
  { name: "Saltar la Cuerda", muscleGroup: "Cardio" },

  // Cuerpo completo
  { name: "Clean and Press", muscleGroup: "Cuerpo completo" },
  { name: "Snatch", muscleGroup: "Cuerpo completo" },
  { name: "Thruster", muscleGroup: "Cuerpo completo" },
  { name: "Burpees", muscleGroup: "Cuerpo completo" },
  { name: "Kettlebell Swing", muscleGroup: "Cuerpo completo" },
];

export const DEFAULT_EXERCISES: Exercise[] = exerciseDB.map((e, i) => ({
  id: `ex-${i.toString().padStart(3, "0")}`,
  name: e.name,
  muscleGroup: e.muscleGroup,
}));
