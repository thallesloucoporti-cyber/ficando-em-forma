import { useUser } from '../context/UserContext';
import Button from '../components/Button';
import { Check, Trophy } from 'lucide-react';

const DIFFICULTY_COLORS: Record<string, string> = {
  leve: 'text-green-400',
  moderado: 'text-yellow-400',
  desafiador: 'text-orange-400',
  intenso: 'text-red-400',
};

export default function Challenges() {
  const { challenges, completeChallenge, user } = useUser();

  if (!user) return null;

  const completed = challenges.filter((c) => c.completed).length;

  return (
    <div className="px-4 pt-6 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold mb-1">Desafios</h1>
      <p className="text-neutral-400 text-sm mb-2">
        Complete desafios diários e ganhe pontos
      </p>
      <p className="text-sm text-[#a3e635] mb-6">
        {completed}/{challenges.length} concluídos hoje · {user.points} pontos totais
      </p>

      <div className="space-y-3">
        {challenges.map((c) => (
          <div
            key={c.id}
            className={`p-4 rounded-2xl border ${
              c.completed
                ? 'bg-[#a3e635]/10 border-[#a3e635]/30'
                : 'bg-[#141414] border-[#1f1f1f]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  c.completed ? 'bg-[#a3e635] text-black' : 'bg-[#262626] text-neutral-400'
                }`}
              >
                {c.completed ? <Check size={18} /> : <Trophy size={18} />}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`font-semibold ${c.completed ? 'text-[#a3e635]' : 'text-white'}`}>
                  {c.title}
                </h3>
                <p className="text-sm text-neutral-400 mt-0.5">{c.description}</p>
                <div className="flex items-center gap-2 mt-2 text-xs">
                  <span className={DIFFICULTY_COLORS[c.difficulty] || 'text-neutral-400'}>
                    {c.difficulty}
                  </span>
                  <span className="text-neutral-500">·</span>
                  <span className="text-neutral-400">
                    {c.target} {c.unit}
                  </span>
                  <span className="text-neutral-500">·</span>
                  <span className="text-[#a3e635] font-medium">+{c.points} pts</span>
                </div>
              </div>
            </div>
            {!c.completed && (
              <Button
                size="sm"
                className="mt-3 w-full"
                onClick={() => completeChallenge(c.id)}
              >
                Marcar como concluído
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
