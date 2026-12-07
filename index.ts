export type Goal =
  | 'perder_gordura'
  | 'ganhar_massa'
  | 'definir'
  | 'fortalecer_abdomen'
  | 'pernas_gluteos'
  | 'condicionamento'
  | 'saude_mobilidade';

export type ExperienceLevel = 'iniciante' | 'intermediario' | 'avancado';

export type TrainingLocation = 'casa' | 'academia' | 'ambos';

export type MuscleGroup =
  | 'abdomen'
  | 'pernas'
  | 'gluteos'
  | 'bracos'
  | 'peito'
  | 'costas'
  | 'corpo_inteiro';

export interface BodyMeasures {
  waist: number;      // cintura
  abdomen: number;
  hips: number;       // quadril
  arms: number;       // braços
  thighs: number;     // coxas
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  height: number;     // cm
  weight: number;     // kg
  targetWeight?: number;
  measures: BodyMeasures;
  goal: Goal;
  experience: ExperienceLevel;
  daysPerWeek: number;
  sessionDuration: number; // minutes
  location: TrainingLocation;
  hasEquipment: boolean;
  injuries: string;
  freeWorkoutUsed: boolean;
  isPremium: boolean;
  createdAt: string;
  points: number;
  streak: number;
  lastActiveDate?: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscle: MuscleGroup;
  sets: number;
  reps: string;           // "12-15" or "30s"
  rest: number;           // seconds
  instructions: string;
  tips?: string;
  equipment: 'none' | 'dumbbell' | 'bodyweight' | 'household';
  level: ExperienceLevel[];
  videoUrl?: string;
}

export interface Workout {
  id: string;
  title: string;
  muscle: MuscleGroup;
  duration: number;       // minutes
  level: ExperienceLevel;
  exercises: Exercise[];
  isFree: boolean;
  location: TrainingLocation[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'caminhada' | 'corrida' | 'bicicleta' | 'agachamentos' | 'prancha' | 'alongamento' | 'agua' | 'forca';
  difficulty: 'leve' | 'moderado' | 'desafiador' | 'intenso';
  target: number;
  unit: string;
  points: number;
  completed: boolean;
  date: string;
}

export interface ProgressEntry {
  id: string;
  date: string;
  weight?: number;
  measures?: Partial<BodyMeasures>;
  notes?: string;
}

export interface WorkoutLog {
  id: string;
  workoutId: string;
  workoutTitle: string;
  date: string;
  duration: number;
  completed: boolean;
  exercisesCompleted: number;
}
