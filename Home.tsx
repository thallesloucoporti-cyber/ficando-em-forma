import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Flame, Trophy, Dumbbell, ChevronRight, Zap } from 'lucide-react';
import Button from '../components/Button';
import { GOAL_LABELS } from '../data/workouts';

export default function Home() {
  const { user, challenges } = useUser();

  if (!user) return null;

  const completedToday = challenges.filter((c) => c.completed).length;
  const totalToday = challenges.length;

  return (
    <div className="px-4 pt-6 pb-24 animate-fade-in">
      {/* Header */}
      <header className="mb-6">
        <p className="text-neutral-400 text-sm">Olá,</p>
        <h1 className="text-2xl font-bold text-white">
          {user.name.split(' ')[0]} 💪
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Objetivo: {GOAL_LABELS[user.goal] || user.goal}
        </p>
      </header>

      {/* Stats cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-[#141414] rounded-2xl p-3 text-center border border-[#1f1f1f]">
          <Flame className="mx-auto text-[#a3e635] mb-1" size={20} />
          <p className="text-xl font-bold">{user.streak}</p>
          <p className="text-[10px] text-neutral-400">Sequência</p>
        </div>
        <div className="bg-[#141414] rounded-2xl p-3 text-center border border-[#1f1f1f]">
          <Trophy className="mx-auto text-[#a3e635] mb-1" size={20} />
          <p className="text-xl font-bold">{user.points}</p>
          <p className="text-[10px] text-neutral-400">Pontos</p>
        </div>
        <div className="bg-[#141414] rounded-2xl p-3 text-center border border-[#1f1f1f]">
          <Zap className="mx-auto text-[#a3e635] mb-1" size={20} />
          <p className="text-xl font-bold">{completedToday}/{totalToday}</p>
          <p className="text-[10px] text-neutral-400">Desafios</p>
        </div>
      </div>

      {/* Free workout CTA */}
      {!user.freeWorkoutUsed && !user.isPremium && (
        <div className="bg-gradient-to-br from-[#1a2e0a] to-[#141414] border border-[#a3e635]/30 rounded-2xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <div className="bg-[#a3e635]/20 p-2 rounded-xl">
              <Dumbbell className="text-[#a3e635]" size={24} />
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-lg text-white">Seu treino gratuito</h2>
              <p className="text-sm text-neutral-300 mt-1">
                Escolha um grupo muscular e realize seu primeiro treino completo agora.
              </p>
              <Link to="/treinos">
                <Button className="mt-4" size="sm">
                  Começar treino grátis
                  <ChevronRight size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {user.freeWorkoutUsed && !user.isPremium && (
        <div className="bg-[#141414] border border-[#1f1f1f] rounded-2xl p-5 mb-6">
          <h2 className="font-bold text-white">Desbloqueie o Premium</h2>
          <p className="text-sm text-neutral-400 mt-1 mb-3">
            Você já usou seu treino gratuito. Assine por R$ 19,90/mês e tenha acesso a todos os treinos, planos e recursos.
          </p>
          <Link to="/perfil">
            <Button variant="outline" size="sm" fullWidth>
              Ver planos Premium
            </Button>
          </Link>
        </div>
      )}

      {/* Quick challenges */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-white">Desafios de hoje</h2>
          <Link to="/desafios" className="text-sm text-[#a3e635]">
            Ver todos
          </Link>
        </div>
        <div className="space-y-2">
          {challenges.slice(0, 3).map((c) => (
            <div
              key={c.id}
              className={`flex items-center gap-3 p-3 rounded-xl border ${
                c.completed
                  ? 'bg-[#a3e635]/10 border-[#a3e635]/30'
                  : 'bg-[#141414] border-[#1f1f1f]'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  c.completed ? 'bg-[#a3e635] text-black' : 'bg-[#262626] text-neutral-400'
                }`}
              >
                {c.completed ? '✓' : c.points}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`font-medium truncate ${c.completed ? 'text-[#a3e635]' : 'text-white'}`}>
                  {c.title}
                </p>
                <p className="text-xs text-neutral-400">
                  {c.target} {c.unit} · {c.difficulty}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Motivation */}
      <div className="bg-[#141414] rounded-2xl p-4 border border-[#1f1f1f] text-center">
        <p className="text-sm text-neutral-300 italic">
          "A consistência supera a intensidade. Mostre-se todos os dias."
        </p>
      </div>
    </div>
  );
}
