import { useUser } from '../context/UserContext';
import Button from '../components/Button';
import { GOAL_LABELS } from '../data/workouts';
import { LogOut, Crown, User, Target, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, logout, updateProfile } = useUser();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Demo: activate premium for testing
  const activatePremiumDemo = () => {
    updateProfile({ isPremium: true });
  };

  return (
    <div className="px-4 pt-6 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold mb-6">Meu Perfil</h1>

      {/* User card */}
      <div className="bg-[#141414] rounded-2xl p-5 border border-[#1f1f1f] mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#a3e635]/20 flex items-center justify-center">
            <User size={28} className="text-[#a3e635]" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-sm text-neutral-400">{user.email}</p>
            {user.isPremium ? (
              <span className="inline-flex items-center gap-1 text-xs bg-[#a3e635]/20 text-[#a3e635] px-2 py-0.5 rounded-full mt-1">
                <Crown size={12} /> Premium
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs bg-neutral-700 text-neutral-300 px-2 py-0.5 rounded-full mt-1">
                Plano Gratuito
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="bg-[#141414] rounded-2xl p-4 border border-[#1f1f1f] mb-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-400">Idade</span>
          <span>{user.age} anos</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-400">Altura</span>
          <span>{user.height} cm</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-400">Peso</span>
          <span>{user.weight} kg</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-400">Objetivo</span>
          <span className="text-right max-w-[60%]">{GOAL_LABELS[user.goal]}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-400">Nível</span>
          <span className="capitalize">{user.experience}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-400">Treinos/semana</span>
          <span>{user.daysPerWeek} dias</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-400">Local</span>
          <span className="capitalize">{user.location}</span>
        </div>
      </div>

      {/* Premium */}
      {!user.isPremium && (
        <div className="bg-gradient-to-br from-[#1a2e0a] to-[#141414] border border-[#a3e635]/30 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Crown className="text-[#a3e635]" size={22} />
            <h3 className="font-bold text-lg">Ficando em Forma Premium</h3>
          </div>
          <p className="text-sm text-neutral-300 mb-3">
            Acesso ilimitado a todos os treinos, planos personalizados, desafios exclusivos e acompanhamento completo.
          </p>
          <p className="text-2xl font-bold text-[#a3e635] mb-4">R$ 19,90<span className="text-sm font-normal text-neutral-400">/mês</span></p>
          <Button fullWidth onClick={activatePremiumDemo}>
            Ativar Premium (demo)
          </Button>
          <p className="text-[10px] text-neutral-500 mt-2 text-center">
            * Na versão final o pagamento será real via gateway seguro
          </p>
        </div>
      )}

      {user.isPremium && (
        <div className="bg-[#a3e635]/10 border border-[#a3e635]/30 rounded-2xl p-4 mb-6 text-center">
          <Crown className="mx-auto text-[#a3e635] mb-1" size={24} />
          <p className="font-semibold text-[#a3e635]">Você é Premium!</p>
          <p className="text-xs text-neutral-400 mt-1">Aproveite todos os recursos</p>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-2">
        <Button variant="ghost" fullWidth className="justify-start" onClick={() => {}}>
          <Settings size={18} /> Configurações e lembretes
        </Button>
        <Button variant="danger" fullWidth className="justify-start" onClick={handleLogout}>
          <LogOut size={18} /> Sair da conta
        </Button>
      </div>
    </div>
  );
}
