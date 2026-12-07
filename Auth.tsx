import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Button from '../components/Button';
import type { Goal, ExperienceLevel, TrainingLocation } from '../types';
import { GOAL_LABELS } from '../data/workouts';

type Step = 'welcome' | 'login' | 'register' | 'assessment';

export default function Auth() {
  const { login, register } = useUser();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('welcome');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [goal, setGoal] = useState<Goal>('condicionamento');
  const [experience, setExperience] = useState<ExperienceLevel>('iniciante');
  const [daysPerWeek, setDaysPerWeek] = useState(3);
  const [sessionDuration, setSessionDuration] = useState(30);
  const [location, setLocation] = useState<TrainingLocation>('casa');
  const [hasEquipment, setHasEquipment] = useState(false);
  const [injuries, setInjuries] = useState('');
  const [waist, setWaist] = useState('');
  const [abdomen, setAbdomen] = useState('');
  const [hips, setHips] = useState('');
  const [arms, setArms] = useState('');
  const [thighs, setThighs] = useState('');

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) navigate('/');
    else setError('Email ou senha incorretos. Use demo@ficandoemforma.com para testar.');
  };

  const handleRegister = async () => {
    if (!name || !email || !password || !age || !height || !weight) {
      setError('Preencha os campos obrigatórios.');
      return;
    }
    setError('');
    setLoading(true);
    const ok = await register({
      email,
      password,
      name,
      age: parseInt(age),
      height: parseFloat(height),
      weight: parseFloat(weight),
      targetWeight: targetWeight ? parseFloat(targetWeight) : undefined,
      goal,
      experience,
      daysPerWeek,
      sessionDuration,
      location,
      hasEquipment,
      injuries,
      measures: {
        waist: waist ? parseFloat(waist) : 0,
        abdomen: abdomen ? parseFloat(abdomen) : 0,
        hips: hips ? parseFloat(hips) : 0,
        arms: arms ? parseFloat(arms) : 0,
        thighs: thighs ? parseFloat(thighs) : 0,
      },
    });
    setLoading(false);
    if (ok) navigate('/');
    else setError('Erro ao criar conta.');
  };

  if (step === 'welcome') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#0a0a0a]">
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-3xl bg-[#a3e635]/20 flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">💪</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Ficando em Forma</h1>
          <p className="text-neutral-400">Seu personal trainer virtual</p>
        </div>
        <div className="w-full max-w-sm space-y-3">
          <Button fullWidth size="lg" onClick={() => setStep('register')}>
            Criar conta grátis
          </Button>
          <Button fullWidth size="lg" variant="secondary" onClick={() => setStep('login')}>
            Já tenho conta
          </Button>
          <button
            className="w-full text-center text-sm text-neutral-500 mt-4"
            onClick={async () => {
              await login('demo@ficandoemforma.com', 'demo');
              navigate('/');
            }}
          >
            Entrar como demo
          </button>
        </div>
      </div>
    );
  }

  if (step === 'login') {
    return (
      <div className="min-h-screen flex flex-col justify-center px-6 bg-[#0a0a0a]">
        <button onClick={() => setStep('welcome')} className="text-neutral-400 text-sm mb-6 self-start">
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold mb-6">Entrar</h1>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-neutral-400">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a3e635]"
              placeholder="seu@email.com"
            />
          </div>
          <div>
            <label className="text-xs text-neutral-400">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a3e635]"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <Button fullWidth onClick={handleLogin} disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </div>
      </div>
    );
  }

  // Register + Assessment (combined for Stage 1)
  return (
    <div className="min-h-screen px-6 py-8 bg-[#0a0a0a] pb-24">
      <button onClick={() => setStep('welcome')} className="text-neutral-400 text-sm mb-4">
        ← Voltar
      </button>
      <h1 className="text-2xl font-bold mb-1">Criar conta</h1>
      <p className="text-neutral-400 text-sm mb-6">Vamos personalizar sua experiência</p>

      <div className="space-y-4">
        <div>
          <label className="text-xs text-neutral-400">Nome *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a3e635]"
            placeholder="Seu nome"
          />
        </div>
        <div>
          <label className="text-xs text-neutral-400">Email *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a3e635]"
            placeholder="seu@email.com"
          />
        </div>
        <div>
          <label className="text-xs text-neutral-400">Senha *</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a3e635]"
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-neutral-400">Idade *</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-3 py-3 text-white focus:outline-none focus:border-[#a3e635]"
            />
          </div>
          <div>
            <label className="text-xs text-neutral-400">Altura (cm) *</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-3 py-3 text-white focus:outline-none focus:border-[#a3e635]"
            />
          </div>
          <div>
            <label className="text-xs text-neutral-400">Peso (kg) *</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-3 py-3 text-white focus:outline-none focus:border-[#a3e635]"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-neutral-400">Peso desejado (opcional)</label>
          <input
            type="number"
            value={targetWeight}
            onChange={(e) => setTargetWeight(e.target.value)}
            className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a3e635]"
          />
        </div>

        <div>
          <label className="text-xs text-neutral-400 mb-2 block">Qual seu objetivo?</label>
          <div className="grid grid-cols-1 gap-2">
            {(Object.keys(GOAL_LABELS) as Goal[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGoal(g)}
                className={`text-left px-4 py-2.5 rounded-xl text-sm border transition-colors ${
                  goal === g
                    ? 'bg-[#a3e635]/15 border-[#a3e635] text-[#a3e635]'
                    : 'bg-[#141414] border-[#262626] text-neutral-300'
                }`}
              >
                {GOAL_LABELS[g]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-neutral-400 mb-2 block">Nível de experiência</label>
          <div className="flex gap-2">
            {(['iniciante', 'intermediario', 'avancado'] as ExperienceLevel[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setExperience(l)}
                className={`flex-1 py-2 rounded-xl text-sm capitalize border ${
                  experience === l
                    ? 'bg-[#a3e635]/15 border-[#a3e635] text-[#a3e635]'
                    : 'bg-[#141414] border-[#262626] text-neutral-300'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-neutral-400 mb-2 block">Onde treina?</label>
          <div className="flex gap-2">
            {(['casa', 'academia', 'ambos'] as TrainingLocation[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocation(l)}
                className={`flex-1 py-2 rounded-xl text-sm capitalize border ${
                  location === l
                    ? 'bg-[#a3e635]/15 border-[#a3e635] text-[#a3e635]'
                    : 'bg-[#141414] border-[#262626] text-neutral-300'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-neutral-400">Dores, lesões ou restrições (opcional)</label>
          <textarea
            value={injuries}
            onChange={(e) => setInjuries(e.target.value)}
            className="w-full mt-1 bg-[#141414] border border-[#262626] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#a3e635] min-h-[80px]"
            placeholder="Ex: dor no joelho esquerdo..."
          />
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <Button fullWidth size="lg" onClick={handleRegister} disabled={loading}>
          {loading ? 'Criando conta...' : 'Começar agora'}
        </Button>
      </div>
    </div>
  );
}
