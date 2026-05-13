import { motion } from 'motion/react';
import { ArrowRight, Cloud, Database, Cpu, Globe } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative min-h-[60vh] flex flex-col items-center md:items-start justify-center">
      {/* Absolute Decorative elements */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute top-1/2 -left-20 w-64 h-64 bg-cyan-600/5 rounded-full blur-[80px] animate-pulse-slow delay-1000"></div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-3 px-5 py-2 bg-blue-100 text-blue-600 rounded-full text-[12px] font-black tracking-widest uppercase mb-10 shadow-sm border border-blue-200"
      >
        <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-ping"></span>
        Tema 11
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        <h1 className="text-[72px] md:text-[140px] font-black leading-[0.8] tracking-tighter text-slate-900 uppercase text-center md:text-left">
          CLOUD<br/>
          <span className="text-blue-600 relative inline-block">
            MIGRATION
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 1, duration: 1.5 }}
              className="absolute -bottom-4 left-0 h-4 bg-blue-100 -z-10"
            />
          </span><br/>
          & LEGACY
        </h1>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex flex-col lg:flex-row items-start gap-12 mt-12 w-full"
      >
        <div className="max-w-xl">
          <p className="text-2xl md:text-3xl text-slate-500 font-light leading-snug mb-8 text-center md:text-left">
            "La transformación digital no es una opción de IT; es un <span className="text-slate-900 font-bold underline decoration-blue-500 decoration-4 underline-offset-8">imperativo estratégico</span> para la supervivencia empresarial."
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <button
              onClick={() => document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-blue-600 text-white px-12 py-6 rounded-2xl shadow-2xl shadow-blue-200 font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 flex items-center gap-4"
            >
              Comenzar Exploración
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-2 gap-4 flex-1">
          {[
            { icon: <Cloud />, label: "85%", desc: "Empresas en aceleración" },
            { icon: <Database />, label: "40%", desc: "Deuda técnica legacy" },
            { icon: <Cpu />, label: "10x", desc: "Agilidad en microservicios" },
            { icon: <Globe />, label: "Global", desc: "Ecosistemas híbridos" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + (i * 0.1) }}
              className="bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 mb-2">{stat.icon}</div>
              <p className="text-3xl font-black text-slate-800 tracking-tighter">{stat.label}</p>
              <p className="text-[10px] font-mono uppercase text-slate-400 tracking-widest">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
