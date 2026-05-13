import { ChevronRight, Layers, Workflow, Scissors, ShieldCheck, Box } from 'lucide-react';
import { motion } from 'motion/react';

const patterns = [
  { 
    icon: <Scissors />, 
    title: 'Strangler Fig Pattern', 
    desc: 'Extraer gradualmente funcionalidades del monolito hacia microservicios.',
    step: 'Funcionalidad x Funcionalidad'
  },
  { 
    icon: <ShieldCheck />, 
    title: 'Anti-Corruption Layer', 
    desc: 'Capa intermedia que traduce comunicaciones entre el legacy y lo nuevo.',
    step: 'Aislación de lógica'
  },
  { 
    icon: <Layers />, 
    title: 'Bounded Contexts', 
    desc: 'Dividir el dominio del negocio en limites claros para microservicios.',
    step: 'Diseño DDD'
  },
];

export function AppModernization() {
  return (
    <div className="flex flex-col gap-24">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          07. Patrones de Modernización
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Apps <br />
          <span className="text-blue-600">Evolution</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          No reemplazamos todo de un día para otro. Sometemos al monolito a un proceso de estrangulamiento controlado.
        </p>
      </div>

      <div className="relative p-12 lg:p-20 bg-slate-50 rounded-[4rem] border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center relative z-10">
          <div className="flex flex-col items-center gap-6 p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
            <div className="w-24 h-24 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
              <Box size={40} />
            </div>
            <p className="font-black uppercase tracking-widest text-xs text-slate-500 text-center">Monolito Legacy (Rigid)</p>
          </div>

          <div className="flex flex-col items-center gap-4 text-blue-600">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center animate-pulse">
              <ChevronRight size={24} />
            </div>
            <p className="text-[10px] font-mono font-black uppercase text-center tracking-widest">Estrangulamiento Progresivo</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(i => (
              <motion.div 
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: i * 0.2 }}
                className="w-20 h-20 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-200"
              >
                <div className="w-6 h-6 border-2 border-white/20 rounded-md"></div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="absolute inset-0 frosted-lattice pointer-events-none opacity-10"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {patterns.map((item, i) => (
          <div key={i} className="flex flex-col p-10 bg-white rounded-[3rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all">
            <div className="text-blue-600 mb-6 bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center">
              {item.icon}
            </div>
            <h4 className="font-black text-xl uppercase tracking-tight mb-4">{item.title}</h4>
            <p className="text-sm text-slate-500 font-light leading-relaxed mb-6">{item.desc}</p>
            <div className="mt-auto pt-6 border-t border-slate-50 flex items-center gap-2 text-[10px] font-mono text-blue-600 uppercase tracking-widest">
              <Workflow size={12} /> {item.step}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
