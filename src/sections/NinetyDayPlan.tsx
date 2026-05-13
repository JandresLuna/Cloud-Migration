import { motion } from 'motion/react';
import { Target, ShieldCheck, Rocket, ChevronRight, Zap } from 'lucide-react';

const phases = [
  {
    day: 'Días 01-30',
    title: 'Discovery & Analytics',
    tasks: ['Inventario Exhaustivo (Discovery)', 'Business Case & TCO', 'Aplicación de las 7 Rs'],
    focus: 'Claridad Estratégica',
    icon: <Target className="text-blue-500" />,
    color: 'border-blue-500'
  },
  {
    day: 'Días 31-60',
    title: 'Foundation Setup',
    tasks: ['Configuración Landing Zone', 'Identity & Security IAM', 'Connectivity & Hybrid Networking'],
    focus: 'Estructura Robusta',
    icon: <ShieldCheck className="text-emerald-500" />,
    color: 'border-emerald-500'
  },
  {
    day: 'Días 61-90',
    title: 'Migration Wave 1',
    tasks: ['Migración de Quick Wins', 'Modernización de Apps Core', 'Observabilidad 360°'],
    focus: 'Eficiencia Operativa',
    icon: <Rocket className="text-purple-500" />,
    color: 'border-purple-500'
  }
];

export function NinetyDayPlan() {
  return (
    <div className="flex flex-col gap-24">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          16. Plan Ejecutivo
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Estrategia <br />
          <span className="text-slate-400">90 Días</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          Un despliegue táctico masivo. No es solo migrar, es transformar el ADN operativo.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {phases.map((phase, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2 }}
            className={`p-12 bg-white rounded-[4rem] border-t-8 ${phase.color} shadow-xl shadow-slate-100 flex flex-col h-full hover:-translate-y-4 transition-all duration-500 group`}
          >
            <div className="flex justify-between items-start mb-8">
               <span className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">{phase.day}</span>
               <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-inner">
                 {phase.icon}
               </div>
            </div>

            <h3 className="text-3xl font-black uppercase tracking-tighter leading-none mb-10">{phase.title}</h3>
            
            <div className="space-y-4 mb-12 flex-1">
              {phase.tasks.map((task, j) => (
                <div key={j} className="flex gap-4 text-sm text-slate-500 font-light border-b border-slate-50 pb-4">
                  <ChevronRight size={14} className="text-slate-300 mt-0.5 shrink-0" />
                  {task}
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-slate-50">
               <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-900">
                  <Zap size={12} className="text-amber-500" /> Key Outcome: {phase.focus}
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

