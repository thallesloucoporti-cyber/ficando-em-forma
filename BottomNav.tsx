import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, Trophy, TrendingUp, User } from 'lucide-react';

const tabs = [
  { to: '/', icon: Home, label: 'Início' },
  { to: '/treinos', icon: Dumbbell, label: 'Treinos' },
  { to: '/desafios', icon: Trophy, label: 'Desafios' },
  { to: '/evolucao', icon: TrendingUp, label: 'Evolução' },
  { to: '/perfil', icon: User, label: 'Perfil' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0f0f0f]/95 backdrop-blur-md border-t border-[#1f1f1f] safe-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 w-16 h-full transition-colors ${
                isActive ? 'text-[#a3e635]' : 'text-neutral-500 hover:text-neutral-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
