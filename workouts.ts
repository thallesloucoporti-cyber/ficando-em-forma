import type { Workout, Exercise } from '../types';

const createExercise = (
  id: string,
  name: string,
  muscle: Exercise['muscle'],
  sets: number,
  reps: string,
  rest: number,
  instructions: string,
  equipment: Exercise['equipment'] = 'bodyweight',
  tips?: string
): Exercise => ({
  id,
  name,
  muscle,
  sets,
  reps,
  rest,
  instructions,
  equipment,
  level: ['iniciante', 'intermediario', 'avancado'],
  tips,
});

export const FREE_WORKOUTS: Workout[] = [
  {
    id: 'free-abdomen',
    title: 'Abdômen Iniciante',
    muscle: 'abdomen',
    duration: 15,
    level: 'iniciante',
    isFree: true,
    location: ['casa', 'academia'],
    exercises: [
      createExercise(
        'ex1',
        'Prancha (Plank)',
        'abdomen',
        3,
        '30-45s',
        40,
        'Apoie os antebraços e pontas dos pés no chão. Mantenha o corpo reto como uma prancha, contraia o abdômen e não deixe o quadril cair.',
        'bodyweight',
        'Se for difícil, apoie os joelhos no chão.'
      ),
      createExercise(
        'ex2',
        'Crunch',
        'abdomen',
        3,
        '12-15',
        30,
        'Deitado de costas, joelhos flexionados. Eleve o tronco contraindo o abdômen, sem puxar o pescoço. Desça controlado.',
        'bodyweight'
      ),
      createExercise(
        'ex3',
        'Elevação de pernas',
        'abdomen',
        3,
        '10-12',
        40,
        'Deitado de costas, mãos sob o glúteo. Eleve as pernas estendidas até 90 graus e desça sem tocar o chão.',
        'bodyweight',
        'Dobre os joelhos se sentir dor na lombar.'
      ),
      createExercise(
        'ex4',
        'Mountain Climbers',
        'abdomen',
        3,
        '20s',
        30,
        'Posição de prancha alta. Alternadamente leve os joelhos em direção ao peito de forma rápida e controlada.',
        'bodyweight'
      ),
    ],
  },
  {
    id: 'free-pernas',
    title: 'Pernas & Glúteos em Casa',
    muscle: 'pernas',
    duration: 20,
    level: 'iniciante',
    isFree: true,
    location: ['casa'],
    exercises: [
      createExercise(
        'ex5',
        'Agachamento (Squat)',
        'pernas',
        3,
        '12-15',
        45,
        'Pés na largura dos ombros. Desça como se fosse sentar, mantendo joelhos alinhados com os pés e peito ereto. Suba empurrando o calcanhar.',
        'bodyweight',
        'Não deixe os joelhos passarem da ponta dos pés de forma exagerada.'
      ),
      createExercise(
        'ex6',
        'Afundo (Lunge)',
        'pernas',
        3,
        '10 cada perna',
        40,
        'Dê um passo à frente e desça o joelho de trás em direção ao chão. Alternar as pernas.',
        'bodyweight'
      ),
      createExercise(
        'ex7',
        'Elevação pélvica (Glute Bridge)',
        'gluteos',
        3,
        '15',
        30,
        'Deitado de costas, joelhos flexionados. Eleve o quadril contraindo os glúteos no topo. Desça controlado.',
        'bodyweight'
      ),
      createExercise(
        'ex8',
        'Panturrilha em pé',
        'pernas',
        3,
        '15-20',
        25,
        'Em pé, eleve os calcanhares o máximo possível e desça lentamente.',
        'bodyweight'
      ),
    ],
  },
  {
    id: 'free-bracos',
    title: 'Braços Sem Equipamento',
    muscle: 'bracos',
    duration: 18,
    level: 'iniciante',
    isFree: true,
    location: ['casa'],
    exercises: [
      createExercise(
        'ex9',
        'Flexão de braço (Push-up)',
        'bracos',
        3,
        '8-12',
        45,
        'Posição de prancha alta. Desça o peito em direção ao chão flexionando os cotovelos e empurre para cima.',
        'bodyweight',
        'Apoie os joelhos se ainda não conseguir a versão completa.'
      ),
      createExercise(
        'ex10',
        'Tríceps no sofá/cadeira',
        'bracos',
        3,
        '10-12',
        40,
        'Costas para o sofá, mãos apoiadas na borda. Desça o corpo flexionando os cotovelos e suba.',
        'household'
      ),
      createExercise(
        'ex11',
        'Superman (costas + braços)',
        'costas',
        3,
        '12',
        30,
        'Deitado de bruços, eleve braços e pernas simultaneamente, contraindo as costas. Segure 2s no topo.',
        'bodyweight'
      ),
    ],
  },
  {
    id: 'free-corpo',
    title: 'Corpo Inteiro Express',
    muscle: 'corpo_inteiro',
    duration: 22,
    level: 'iniciante',
    isFree: true,
    location: ['casa', 'academia'],
    exercises: [
      createExercise('ex12', 'Agachamento', 'pernas', 3, '12', 40, 'Pés na largura dos ombros, desça e suba controlado.', 'bodyweight'),
      createExercise('ex13', 'Flexão', 'peito', 3, '8-10', 40, 'Desça o peito e empurre para cima.', 'bodyweight'),
      createExercise('ex14', 'Prancha', 'abdomen', 3, '30s', 30, 'Mantenha o corpo alinhado.', 'bodyweight'),
      createExercise('ex15', 'Elevação pélvica', 'gluteos', 3, '15', 30, 'Eleve o quadril contraindo os glúteos.', 'bodyweight'),
      createExercise('ex16', 'Mountain Climbers', 'abdomen', 3, '20s', 30, 'Alterne os joelhos rapidamente.', 'bodyweight'),
    ],
  },
];

export const PREMIUM_WORKOUTS: Workout[] = [
  // Placeholder for premium content - will be expanded in later stages
  {
    id: 'prem-peito',
    title: 'Peito Avançado',
    muscle: 'peito',
    duration: 35,
    level: 'avancado',
    isFree: false,
    location: ['academia'],
    exercises: [],
  },
];

export const ALL_WORKOUTS = [...FREE_WORKOUTS, ...PREMIUM_WORKOUTS];

export const MUSCLE_LABELS: Record<string, string> = {
  abdomen: 'Abdômen',
  pernas: 'Pernas',
  gluteos: 'Glúteos',
  bracos: 'Braços',
  peito: 'Peito',
  costas: 'Costas',
  corpo_inteiro: 'Corpo Inteiro',
};

export const GOAL_LABELS: Record<string, string> = {
  perder_gordura: 'Perder gordura corporal',
  ganhar_massa: 'Ganhar massa muscular',
  definir: 'Definir o corpo',
  fortalecer_abdomen: 'Fortalecer o abdômen',
  pernas_gluteos: 'Desenvolver pernas e glúteos',
  condicionamento: 'Melhorar o condicionamento',
  saude_mobilidade: 'Melhorar saúde e mobilidade',
};
