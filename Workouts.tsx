import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { FREE_WORKOUTS, MUSCLE_LABELS } from '../data/workouts';
import type { Workout } from '../types';
import Button from '../components/Button';
import { Lock, Play, Clock, ChevronRight } from 'lucide-react';

export default function Workouts() {
  const { user, completeFreeWorkout, addWorkoutLog } = useUser();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Workout | null>(null);
  const [activeExercise, setActiveExercise] = useState(0);
  const [isTraining, setIsTraining] = useState(false);

  if (!user) return null;

  const canAccessFree = !user.freeWorkoutUsed;
  const isPremium = user.isPremium;

  const startWorkout = (workout: Workout) => {
    if (!workout.isFree && !isPremium) return;
    if (workout.isFree && !canAccessFree && !isPremium) return;
    setSelected(workout);
    setIsTraining(true);
    setActiveExercise(0);
  };

  const finishWorkout = () => {
    if (!selected) return;
    if (selected.isFree && !user.isPremium) {
      completeFreeWorkout();
    }
    addWorkoutLog({
      workoutId: selected.id,
      workoutTitle: selected.title,
      date: new Date().toISOString(),
      duration: selected.duration,
      completed: true,
      exercisesCompleted: selected.exercises.length,
    });
    setIsTraining(false);
    setSelected(null);
    navigate('/');
  };

  if (isTraining && selected) {
    const exercise = selected.exercises[activeExercise];
    const isLast = activeExercise === selected.exercises.length - 1;

    return (
      <div className="px-4 pt-6 pb-24 animate-fade-in min-h-screen">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => {
              setIsTraining(false);
              setSelected(null);
            }}
            className="text-neutral-400 text-sm"
          >
            ← Sair
          </button>
          <span className="text-sm text-neutral-400">
            {activeExercise + 1}/{selected.exercises.length}
          </span>
        </div>

        <h1 className="text-xl font-bold mb-1">{selected.title}</h1>
        <p className="text-neutral-400 text-sm mb-6">{MUSCLE_LABELS[selected.muscle]}</p>

        <div className="bg-[#141414] rounded-2xl p-5 border border-[#1f1f1f] mb-6">
          <h2 className="text-2xl font-bold text-[#a3e635] mb-2">{exercise.name}</h2>
          <div className="flex gap-4 text-sm text-neutral-300 mb-4">
            <span>{exercise.sets} séries</span>
            <span>{exercise.reps} reps</span>
            <span>{exercise.rest}s descanso</span>
          </div>
          <p className="text-neutral-300 text-sm leading-relaxed mb-3">
            {exercise.instructions}
          </p>
          {exercise.tips && (
            <p className="text-xs text-[#a3e635]/80 bg-[#a3e635]/10 rounded-lg p-2">
              💡 {exercise.tips}
            </p>
          )}
        </div>

        <div className="space-y-3">
          {!isLast ? (
            <Button fullWidth onClick={() => setActiveExercise((i) => i + 1)}>
              Próximo exercício
              <ChevronRight size={18} />
            </Button>
          ) : (
            <Button fullWidth onClick={finishWorkout}>
              Concluir treino 🎉
            </Button>
          )}
          <Button
            variant="ghost"
            fullWidth
            onClick={() => {
              setIsTraining(false);
              setSelected(null);
            }}
          >
            Cancelar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold mb-1">Treinos</h1>
      <p className="text-neutral-400 text-sm mb-6">
        {canAccessFree && !isPremium
          ? 'Escolha um grupo muscular para o seu treino gratuito'
          : isPremium
          ? 'Todos os treinos disponíveis'
          : 'Assine o Premium para liberar todos os treinos'}
      </p>

      <div className="space-y-3">
        {FREE_WORKOUTS.map((workout) => {
          const locked = !workout.isFree && !isPremium;
          const freeLocked = workout.isFree && !canAccessFree && !isPremium;

          return (
            <button
              key={workout.id}
              onClick={() => !locked && !freeLocked && startWorkout(workout)}
              disabled={locked || freeLocked}
              className={`w-full text-left p-4 rounded-2xl border transition-all ${
                locked || freeLocked
                  ? 'bg-[#141414]/50 border-[#1f1f1f] opacity-60'
                  : 'bg-[#141414] border-[#1f1f1f] hover:border-[#a3e635]/40 active:scale-[0.99]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    locked || freeLocked ? 'bg-[#262626]' : 'bg-[#a3e635]/15'
                  }`}
                >
                  {locked || freeLocked ? (
                    <Lock size={20} className="text-neutral-500" />
                  ) : (
                    <Play size={20} className="text-[#a3e635]" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{workout.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-neutral-400 mt-0.5">
                    <span>{MUSCLE_LABELS[workout.muscle]}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {workout.duration} min
                    </span>
                    {workout.isFree && (
                      <span className="text-[#a3e635] font-medium">GRÁTIS</span>
                    )}
                  </div>
                </div>
                {!locked && !freeLocked && (
                  <ChevronRight size={18} className="text-neutral-500" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {!isPremium && (
        <div className="mt-8 p-4 rounded-2xl bg-[#1a2e0a]/50 border border-[#a3e635]/20 text-center">
          <p className="text-sm text-neutral-300 mb-2">
            Quer acesso a todos os grupos musculares, planos semanais e progressão?
          </p>
          <p className="text-[#a3e635] font-bold text-lg mb-3">R$ 19,90 / mês</p>
          <Button variant="outline" size="sm" onClick={() => navigate('/perfil')}>
            Assinar Premium
          </Button>
        </div>
      )}
    </div>
  );
}
