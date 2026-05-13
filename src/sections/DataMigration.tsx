import { Database, Zap, RefreshCw, Layers, ShieldCheck, ServerCrash } from 'lucide-react';
import { motion } from 'motion/react';

export function DataMigration() {
  return (
    <div className="flex flex-col gap-24">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          12. Integridad de Datos
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Data <br />
          <span className="text-emerald-500">Gravity</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          Los datos tienen masa. Mover petabytes requiere estrategias de sincronización sin pérdida de integridad ni downtime.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          {[
            { 
              type: 'Big Bang', 
              icon: <Zap className="text-rose-500" />, 
              desc: 'Migración total en una sola ventana. Rápido pero con máximo riesgo empresarial.',
              tag: 'Alto Riesgo',
              tagColor: 'bg-rose-100 text-rose-600'
            },
            { 
              type: 'Trickle Pipeline', 
              icon: <RefreshCw className="text-blue-500" />, 
              desc: 'Migración por fases granulares. Ejecución paralela que minimiza riesgos operativos.',
              tag: 'Recomendado',
              tagColor: 'bg-blue-100 text-blue-600'
            },
            { 
              type: 'CDC Sincronizado', 
              icon: <Database className="text-emerald-500" />, 
              desc: 'Sincronización en tiempo real mediante Change Data Capture (CDC).',
              tag: 'Zero Downtime',
              tagColor: 'bg-emerald-100 text-emerald-600'
            },
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex gap-8 items-start relative group hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-black text-xl uppercase tracking-tighter">{item.type}</h4>
                  <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${item.tagColor}`}>
                    {item.tag}
                  </span>
                </div>
                <p className="text-sm text-slate-500 font-light leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative p-12 bg-slate-900 rounded-[4rem] text-white overflow-hidden aspect-[4/5] flex flex-col">
          <div className="flex-1 flex flex-col justify-center items-center gap-12 relative z-10">
             <div className="flex flex-col items-center gap-4">
                <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center border border-white/20">
                  <ServerCrash size={40} className="text-slate-400" />
                </div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Legacy Server</p>
             </div>

             <div className="h-32 w-[2px] bg-gradient-to-b from-blue-500 via-emerald-500 to-transparent relative">
                <motion.div 
                  animate={{ y: [0, 128] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-0 -left-[4px] w-[10px] h-4 bg-emerald-400 rounded-full blur-[4px]"
                />
             </div>

             <div className="flex flex-col items-center gap-4">
                <div className="w-24 h-24 bg-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/20">
                  <Database size={40} className="text-white" />
                </div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">Cloud RDS</p>
             </div>
          </div>

          <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10 text-xs font-light text-slate-400 flex items-center gap-4">
             <ShieldCheck className="text-emerald-400 shrink-0" />
             Protección mediante cifrado AES-256 en tránsito y en reposo.
          </div>
          
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        </div>
      </div>
    </div>
  );
}

