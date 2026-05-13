import { motion } from 'motion/react';
import { Sparkles, ArrowRight, MessageCircle, Github, Globe } from 'lucide-react';

export function Conclusion() {
  return (
    <div className="flex flex-col items-center text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-[10px] font-black tracking-widest uppercase mb-12 shadow-sm"
      >
        <Sparkles size={14} className="animate-pulse" /> Conclusión Estratégica
      </motion.div>
      
      <h2 className="text-[48px] md:text-[100px] lg:text-[140px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase mb-12">
        EL FUTURO <br />
        <span className="text-blue-600">ES CLOUD-NATIVE</span>
      </h2>
      
      <p className="text-xl md:text-3xl text-slate-500 max-w-5xl font-light leading-relaxed mb-20 italic">
        "La modernización no es un proyecto de una sola vez; es el compromiso de construir una organización capaz de evolucionar a la velocidad del mercado."
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
        {[
          { label: 'Time-to-Market', val: 'ACELERADO' },
          { label: 'Escalabilidad', val: 'ELÁSTICA' },
          { label: 'Resiliencia', val: 'TOTAL' },
          { label: 'Costos', val: 'OPTIMIZADOS' },
        ].map((item, i) => (
          <motion.div 
            key={i} 
            whileHover={{ scale: 1.05 }}
            className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-100"
          >
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-4">{item.label}</p>
            <p className="font-black text-slate-900 text-2xl uppercase tracking-tighter">{item.val}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <div className="flex flex-col items-center text-center py-32 bg-slate-900 text-white w-full rounded-[4rem] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[300px] font-black uppercase tracking-tighter">FINISH</span>
      </div>
      
      <motion.div 
        animate={{ scale: [1, 1.2, 1] }} 
        transition={{ duration: 4, repeat: Infinity }}
        className="w-24 h-24 bg-blue-500/20 rounded-full flex items-center justify-center mb-12 relative z-10"
      >
        <MessageCircle size={48} className="text-blue-400" />
      </motion.div>
      
      <h2 className="text-6xl md:text-[140px] font-black mb-6 uppercase tracking-tighter relative z-10 leading-none">
        ¿PREGUNTAS?
      </h2>
      <p className="text-blue-400 font-mono text-sm tracking-[0.4em] mb-20 relative z-10 font-bold uppercase underline decoration-2 underline-offset-8">
        Sesión abierta para debate académico
      </p>

      <div className="flex gap-8 mb-20 relative z-10">
         <div className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
            <Github size={20} />
            <span className="text-[8px] font-mono uppercase">Source</span>
         </div>
         <div className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
            <Globe size={20} />
            <span className="text-[8px] font-mono uppercase">Lab</span>
         </div>
      </div>

      <div className="text-slate-500 text-[10px] font-mono uppercase tracking-[0.5em] relative z-10 px-8 max-w-2xl border-t border-white/5 pt-12">
        ARQUITECTURA EMPRESARIAL<br />
        <span className="opacity-40">DISEÑO & DESARROLLO INMERSIVO PARA EXPOSICIONES DINÁMICAS</span>
      </div>
    </div>
  );
}

