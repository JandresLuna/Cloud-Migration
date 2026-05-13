import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign, TrendingDown, Zap, ShieldCheck } from 'lucide-react';

const costData = [
  { name: 'Legacy (On-Prem)', cost: 100, color: '#94a3b8' },
  { name: 'Cloud Native', cost: 40, color: '#2563eb' },
];

export function BusinessValue() {
  return (
    <div className="flex flex-col gap-24">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          06. Valor de Negocio & ROI
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          ROI de la <br />
          <span className="text-emerald-500">Transformación</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          Migrar a la nube no es solo un gasto; es un cambio de CAPEX a OPEX que libera capital para la innovación.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-xl shadow-slate-100">
          <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-8 flex items-center gap-3">
            <TrendingDown className="text-emerald-500" /> Reducción de TCO
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} width={120} />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="cost" radius={[0, 10, 10, 0]} barSize={40}>
                  {costData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-slate-500 font-light text-center mt-6">
            La infraestructura cloud reduce hasta un <span className="font-black text-emerald-600">60%</span> el costo total de propiedad en 3 años.
          </p>
        </div>

        <div className="bg-slate-900 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-12 relative z-10">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">Inversión vs Innovación</h3>
              <p className="text-xs text-slate-400 font-mono uppercase tracking-widest">Distribución del Presupuesto IT</p>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400">
              <DollarSign size={24} />
            </div>
          </div>
          
          <div className="space-y-8 relative z-10">
            {[
              { label: 'Time-to-Market', val: '5x más rápido', icon: <Zap size={18} /> },
              { icon: <ShieldCheck size={18} />, label: 'Resiliencia', val: '99.99% Availability' },
              { icon: <TrendingDown size={18} />, label: 'Costos Variables', val: 'Pay-as-you-go' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-emerald-400">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-xl font-bold">{item.val}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]"></div>
        </div>
      </div>
    </div>
  );
}
