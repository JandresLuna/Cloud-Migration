import { Cloud, CheckCircle2, Zap, Shield, Cpu, Monitor, Workflow, Layers, Rocket } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { InteractiveQuestion } from '../components/InteractiveQuestion';

const timeline = [
  { era: 'Legacy', icon: <Monitor />, tech: 'Mainframe / COBOL', desc: 'Rígido, costoso, silos.', color: 'bg-slate-100' },
  { era: 'Virtual', icon: <Workflow />, tech: 'VMware / Hyper-V', desc: 'Consolidación de hardware.', color: 'bg-blue-50' },
  { era: 'Cloud', icon: <Cloud />, tech: 'IaaS / PaaS', desc: 'Elasticidad y Pago x Uso.', color: 'bg-blue-100' },
  { era: 'Native', icon: <Rocket />, tech: 'Microservicios / K8s', desc: 'Agilidad extrema.', color: 'bg-blue-600' },
];

export function Intro() {
  return (
    <div className="flex flex-col gap-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-[10px] font-bold tracking-widest uppercase">
            02. Estrategia Cloud-Native
          </div>
          <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
            Evolución <br />
            <span className="text-blue-600">Digital</span>
          </h2>
          <div className="space-y-6 text-xl text-slate-500 font-light leading-relaxed">
            <p>
              La modernización no es un evento aislado, es un viaje desde la rigidez de los mainframes 
              hasta la agilidad de los ecosistemas cloud-native distribuidos.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-12">
            {[
              { icon: <Zap size={20} />, title: 'Agilidad', desc: 'Despliegues rápidos' },
              { icon: <Shield size={20} />, title: 'Seguridad', desc: 'Zero Trust' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-blue-600 mb-3">{item.icon}</div>
                <h4 className="font-black text-sm uppercase tracking-tight">{item.title}</h4>
                <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group p-4 border border-slate-200 rounded-[3rem] bg-white shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200" 
            alt="Cloud Infrastructure" 
            className="rounded-[2rem] aspect-[4/3] object-cover"
          />
          <div className="absolute -bottom-8 -left-8 glass-card p-8 rounded-3xl z-20 hidden lg:block shadow-2xl border-blue-100">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200">
                <Layers size={24} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Capas de Modernización</p>
                <p className="text-xl font-black text-slate-800">4 NIVELES CLAVE</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Evolution */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-100 -z-10 hidden md:block"></div>
        {timeline.map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className={cn(
              "p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col items-center text-center transition-all",
              item.era === 'Native' ? "bg-blue-600 text-white border-blue-600" : "bg-white"
            )}
          >
            <div className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm",
              item.era === 'Native' ? "bg-white/20 text-white" : "bg-slate-100 text-blue-600"
            )}>
              {item.icon}
            </div>
            <p className={cn("font-mono text-[10px] uppercase tracking-widest mb-2", item.era === 'Native' ? "text-blue-200" : "text-slate-400")}>{item.era}</p>
            <h4 className="font-black text-lg mb-2">{item.tech}</h4>
            <p className={cn("text-xs leading-relaxed", item.era === 'Native' ? "text-blue-100" : "text-slate-500")}>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <InteractiveQuestion 
        question="¿Qué porcentaje de las empresas creen que todavía dependen de sistemas Legacy?"
        options={["Menos del 20%", "Aproximadamente el 40%", "Más del 70%", "Casi el 100%"]}
        correctIndex={2}
        explanation="Se estima que más del 70% de las transacciones corporativas globales todavía pasan por algún sistema legacy o mainframe en algún punto de su flujo."
      />
    </div>
  );
}

