import { AlertTriangle, Lock, UserX, ZapOff, ShieldAlert, CheckCircle2, BrainCircuit, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { InteractiveQuestion } from '../components/InteractiveQuestion';
import { Modal } from '../components/Modal';
import Markdown from 'react-markdown';

const risks = [
  { 
    icon: <Lock />, 
    title: 'Vendor Lock-in', 
    level: 'Crítico', 
    color: 'text-red-500', 
    bg: 'bg-red-50',
    desc: 'Dependencia de APIs propietarias que impiden la portabilidad.',
    details: 'El riesgo de quedar atrapado con un solo proveedor puede limitar la negociación de precios y la agilidad futura. Mitigamos esto mediante el uso de estándares abiertos (Kubernetes, Terraform) y diseños multi-cloud.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop'
  },
  { 
    icon: <AlertTriangle />, 
    title: 'Hidden Debt', 
    level: 'Alto', 
    color: 'text-amber-500', 
    bg: 'bg-amber-50',
    desc: 'Dependencias no documentadas en el código legacy monolítico.',
    details: 'La arquitectura "spaghetti" suele esconder integraciones críticas que fallan al ser movidas. Utilizamos herramientas de descubrimiento automático e inspección profunda de paquetes para mapear redes invisibles.',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=800&auto=format&fit=crop'
  },
  { 
    icon: <UserX />, 
    title: 'Skill Gap', 
    level: 'Medio', 
    color: 'text-blue-500', 
    bg: 'bg-blue-50',
    desc: 'Falta de talento capacitado en la cultura DevOps y Cloud.',
    details: 'La tecnología avanza más rápido que las personas. Implementamos programas de "Enablement" y laboratorios de experimentación para que el equipo interno pierda el miedo a la nube y adopte automatización.',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop'
  },
  { 
    icon: <ZapOff />, 
    title: 'Downtime', 
    level: 'Crítico', 
    color: 'text-rose-600', 
    bg: 'bg-rose-50',
    desc: 'Riesgos de interrupción durante procesos de corte Big Bang.',
    details: 'Un fallo en producción durante la migración puede costar millones. Preferimos el "Blue/Green deployment" y el tráfico progresivo para asegurar que siempre haya una vía de retorno inmediata si surge un error.',
    image: 'https://images.unsplash.com/photo-1542382257-80dedb725088?q=80&w=800&auto=format&fit=crop'
  },
];

export function RiskMatrix() {
  const [selectedRisk, setSelectedRisk] = useState<typeof risks[0] | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleOpenRisk = (risk: typeof risks[0]) => {
    setSelectedRisk(risk);
    setAiAnalysis(null);
  };

  const getAiAnalysis = async (risk: typeof risks[0]) => {
    setIsAiLoading(true);
    try {
      const response = await fetch('/api/ai/analyze-phase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phaseTitle: `Análisis de Riesgo: ${risk.title}`, phaseDesc: risk.details }),
      });
      const data = await response.json();
      setAiAnalysis(data.analysis);
    } catch (error) {
      console.error("AI Error:", error);
      setAiAnalysis("Error conectando con Gemini.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-24">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          11. Gestión de Riesgos
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Matriz de <br />
          <span className="text-red-600">Mitigación</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          Haz clic en cada riesgo para descubrir cómo la <span className="text-red-600 font-bold underline decoration-red-200">IA de Gemini</span> sugiere mitigarlos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {risks.map((risk, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => handleOpenRisk(risk)}
            whileHover={{ y: -10 }}
            className="p-10 bg-white rounded-[3rem] border border-slate-200 shadow-sm relative overflow-hidden cursor-pointer group"
          >
             <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <BrainCircuit className="text-red-600 animate-pulse" size={16} />
             </div>
            <div className={`w-14 h-14 ${risk.bg} ${risk.color} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:rotate-6`}>
              {risk.icon}
            </div>
            <span className={`inline-block px-3 py-1 rounded-full ${risk.bg} ${risk.color} text-[10px] font-black uppercase tracking-tighter mb-4`}>
              Impacto {risk.level}
            </span>
            <h4 className="text-xl font-black uppercase tracking-tight mb-4">{risk.title}</h4>
            <p className="text-sm text-slate-500 font-light leading-relaxed mb-4 line-clamp-2">{risk.desc}</p>
            <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-2 text-[10px] font-bold text-red-600 uppercase tracking-widest">
               Ver Mitigación 
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[4rem] p-12 lg:p-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <ShieldAlert size={200} />
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <h3 className="text-4xl font-black uppercase tracking-tighter mb-6">Estrategia de Blindaje</h3>
          <p className="text-xl text-slate-400 font-light leading-relaxed mb-12">
            "La mitigación no es opcional. Implementamos <span className="text-white font-bold italic underline decoration-blue-500">Service Mesh</span> y <span className="text-white font-bold italic underline decoration-blue-500">Multi-AZ</span> por defecto para garantizar que un fallo en un componente no derribe todo el ecosistema."
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {[
               "Despliegues Canarios Progresivos",
               "Automated Rollback (Health Checks)",
               "Aislamiento de Cargas Críticas",
               "Inyección de Caos (Chaos Engineering)"
             ].map((m, i) => (
               <div key={i} className="flex items-center gap-3 text-sm font-medium">
                 <CheckCircle2 size={16} className="text-emerald-400" /> {m}
               </div>
             ))}
          </div>
        </div>
      </div>

      <InteractiveQuestion 
        question="¿Qué pasaría si nuestro proveedor cloud principal sufre una caída total de región?"
        options={["Perdemos todo el servicio", "El tráfico se desvía a otra región (DR)", "Esperamos a que suba", "Llamamos al soporte"]}
        correctIndex={1}
        explanation="Diseñamos con redundancia Multi-Región. Si una región cae, el tráfico se redirige automáticamente mediante Route53 o Global Accelerator."
      />

      <Modal 
        isOpen={!!selectedRisk} 
        onClose={() => setSelectedRisk(null)} 
        title={`Riesgo Detectado: ${selectedRisk?.title}`}
      >
        <div className="space-y-8">
          <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl relative">
            <img 
              src={selectedRisk?.image} 
              alt={selectedRisk?.title}
              className="w-full h-full object-cover"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="absolute top-4 left-4">
               <span className={`px-4 py-2 rounded-full border border-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest ${selectedRisk?.bg.replace('bg-', 'bg-opacity-80 bg-')}`}>
                  IMPACTO {selectedRisk?.level}
               </span>
            </div>
          </div>

          <div className="p-8 bg-red-50/30 rounded-[2.5rem] border border-red-100">
             <div className="flex items-center gap-4 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedRisk?.bg} ${selectedRisk?.color}`}>
                  {selectedRisk?.icon}
                </div>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Contexto Operativo</h4>
             </div>
            <p className="text-slate-700 text-lg leading-relaxed font-light italic">
              "{selectedRisk?.details}"
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Análisis Predictivo Gemini</h4>
              {!aiAnalysis && !isAiLoading && (
                <button 
                  onClick={() => selectedRisk && getAiAnalysis(selectedRisk)}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-red-200"
                >
                  <BrainCircuit size={16} /> Ver Plan de Mitigación
                </button>
              )}
            </div>

            {isAiLoading ? (
               <div className="flex flex-col items-center justify-center py-12 gap-4 text-red-600">
                <Loader2 size={40} className="animate-spin" />
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold">Simulando respuesta ante incidentes...</p>
              </div>
            ) : aiAnalysis ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="markdown-body p-10 bg-red-50/50 rounded-[3rem] border border-red-100/50 text-slate-700 prose prose-red max-w-none shadow-inner"
              >
                <Markdown>{aiAnalysis}</Markdown>
              </motion.div>
            ) : (
              <p className="text-center text-slate-400 text-xs italic py-12 border-2 border-dashed border-slate-100 rounded-[3rem]">
                Haz clic para obtener una guía estratégica detallada sobre cómo neutralizar este riesgo técnico.
              </p>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}

