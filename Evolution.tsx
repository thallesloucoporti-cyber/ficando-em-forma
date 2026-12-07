import { useState } from 'react';
import { useUser } from '../context/UserContext';
import Button from '../components/Button';
import { Scale, Ruler, Plus } from 'lucide-react';

export default function Evolution() {
  const { user, progress, addProgress, workoutLogs } = useUser();
  const [showForm, setShowForm] = useState(false);
  const [weight, setWeight] = useState('');
  const [waist, setWaist] = useState('');

  if (!user) return null;

  const handleAdd = () => {
    if (!weight && !waist) return;
    addProgress({
      date: new Date().toISOString().slice(0, 10),
      weight: weight ? parseFloat(weight) : undefined,
      measures: waist ? { waist: parseFloat(waist) } : undefined,
    });
    setWeight('');
    setWaist('');
    setShowForm(false);
  };

  return (
    <div className="px-4 pt-6 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold mb-1">Minha Evolução</h1>
      <p className="text-neutral-400 text-sm mb-6">Acompanhe seu progresso</p>

      {/* Current stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-[#141414] rounded-2xl p-4 border border-[#1f1f1f]">
          <Scale className="text-[#a3e635] mb-2" size={20} />
          <p className="text-2xl font-bold">{user.weight} <span className="text-sm font-normal text-neutral-400">kg</span></p>
          <p className="text-xs text-neutral-400">Peso atual</p>
          {user.targetWeight && (
            <p className="text-xs text-[#a3e635] mt-1">Meta: {user.targetWeight} kg</p>
          )}
        </div>
        <div className="bg-[#141414] rounded-2xl p-4 border border-[#1f1f1f]">
          <Ruler className="text-[#a3e635] mb-2" size={20} />
          <p className="text-2xl font-bold">{user.height} <span className="text-sm font-normal text-neutral-400">cm</span></p>
          <p className="text-xs text-neutral-400">Altura</p>
        </div>
      </div>

      {/* Measures */}
      <div className="bg-[#141414] rounded-2xl p-4 border border-[#1f1f1f] mb-6">
        <h3 className="font-semibold mb-3">Medidas corporais (cm)</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex justify-between"><span className="text-neutral-400">Cintura</span><span>{user.measures.waist || '—'}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">Abdômen</span><span>{user.measures.abdomen || '—'}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">Quadril</span><span>{user.measures.hips || '—'}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">Braços</span><span>{user.measures.arms || '—'}</span></div>
          <div className="flex justify-between"><span className="text-neutral-400">Coxas</span><span>{user.measures.thighs || '—'}</span></div>
        </div>
      </div>

      {/* Add progress */}
      <Button fullWidth variant="secondary" className="mb-4" onClick={() => setShowForm(!showForm)}>
        <Plus size={18} /> Registrar progresso
      </Button>

      {showForm && (
        <div className="bg-[#141414] rounded-2xl p-4 border border-[#1f1f1f] mb-6 space-y-3">
          <div>
            <label className="text-xs text-neutral-400">Peso (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full mt-1 bg-[#0a0a0a] border border-[#262626] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#a3e635]"
              placeholder="Ex: 75.5"
            />
          </div>
          <div>
            <label className="text-xs text-neutral-400">Cintura (cm)</label>
            <input
              type="number"
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
              className="w-full mt-1 bg-[#0a0a0a] border border-[#262626] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#a3e635]"
              placeholder="Ex: 82"
            />
          </div>
          <Button fullWidth onClick={handleAdd}>Salvar</Button>
        </div>
      )}

      {/* History */}
      <h3 className="font-semibold mb-3">Histórico recente</h3>
      {progress.length === 0 && workoutLogs.length === 0 ? (
        <p className="text-neutral-500 text-sm text-center py-8">
          Nenhum registro ainda. Complete treinos e registre suas medidas!
        </p>
      ) : (
        <div className="space-y-2">
          {progress.slice(0, 5).map((p) => (
            <div key={p.id} className="bg-[#141414] rounded-xl p-3 border border-[#1f1f1f] text-sm">
              <p className="text-neutral-400 text-xs">{p.date}</p>
              {p.weight && <p>Peso: <span className="text-[#a3e635]">{p.weight} kg</span></p>}
              {p.measures?.waist && <p>Cintura: {p.measures.waist} cm</p>}
            </div>
          ))}
          {workoutLogs.slice(0, 5).map((l) => (
            <div key={l.id} className="bg-[#141414] rounded-xl p-3 border border-[#1f1f1f] text-sm">
              <p className="text-neutral-400 text-xs">{l.date.slice(0, 10)}</p>
              <p className="text-white">{l.workoutTitle}</p>
              <p className="text-xs text-neutral-400">{l.duration} min · concluído</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
