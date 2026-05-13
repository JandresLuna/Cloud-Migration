import { useState } from 'react';
import { Flag, Target, Rocket, ShieldCheck, Zap, Users, BrainCircuit, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Modal } from '../components/Modal';
import Markdown from 'react-markdown';

const phases = [
  { 
    id: '01', 
    title: 'Discovery', 
    time: 'Día 1-15', 
    icon: <Users />, 
    color: 'bg-slate-100',
    desc: 'Inventario de apps, evaluación de dependencias y skill gap analysis.',
    details: 'En esta etapa se realiza un relevamiento exhaustivo de todas las aplicaciones del ecosistema. Se identifican dependencias críticas, obsolescencia tecnológica y el nivel de capacitación del equipo técnico para afrontar el cambio hacia Cloud-Native.',
    image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '02', 
    title: 'Foundation', 
    time: 'Día 16-45', 
    icon: <ShieldCheck />, 
    color: 'bg-blue-50',
    desc: 'Configuración de Landing Zone, IAM, Redes y Seguridad (Landing Zone).',
    details: 'Construcción del cimiento digital. Se implementa la Landing Zone automatizada (IaC), se definen políticas de gobernanza multicuenta, jerarquías de IAM y la conectividad híbrida (VPN/DirectConnect) para asegurar un entorno productivo blindado.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '03', 
    title: 'Migration', 
    time: 'Día 46-75', 
    icon: <Rocket />, 
    color: 'bg-blue-600', 
    textColor: 'text-white',
    desc: 'Migración de Quick Wins y primeras cargas de producción (Wave 1).',
    details: 'Ejecución de la primera ola migratoria. Se priorizan los "Quick Wins" para demostrar valor rápido. Se aplican estrategias de Rehost y Replatform asistidas por herramientas de automatización, validando la integridad de datos en cada paso.',
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: '04', 
    title: 'Optimization', 
    time: 'Día 76-90', 
    icon: <Zap />, 
    color: 'bg-cyan-500',
    textColor: 'text-white',
    desc: 'Refactorización de apps críticas y optimización de costos fina.',
    details: 'Evolución hacia la eficiencia total. Se abordan las aplicaciones que requieren Refactor (Serverless/Microservicios). Se implementan mecanismos de FinOps para optimizar el gasto y se escala el modelo DevOps a toda la organización.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop'
  },
];

export function Roadmap() {
  const [selectedPhase, setSelectedPhase] = useState<typeof phases[0] | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleOpenPhase = (phase: typeof phases[0]) => {
    setSelectedPhase(phase);
    setAiAnalysis(null);
  };

  const getAiAnalysis = async (phase: typeof phases[0]) => {
    setIsAiLoading(true);
    try {
      const response = await fetch('/api/ai/analyze-phase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phaseTitle: phase.title, phaseDesc: phase.desc }),
      });
      const data = await response.json();
      setAiAnalysis(data.analysis);
    } catch (error) {
      console.error("AI Error:", error);
      setAiAnalysis("Hubo un error al conectar con Gemini. Por favor intenta de nuevo.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-24 max-w-7xl mx-auto px-4">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          09. Hoja de Ruta Evolutiva
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Roadmap <br />
          <span className="text-blue-600">Estratégico</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          Haz clic en cada fase para ver el detalle y activar el <span className="text-blue-600 font-bold">Análisis IA de Gemini</span>.
        </p>
      </div>

      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 xl:gap-12">
          {phases.map((phase, i) => (
            <motion.div 
              key={phase.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
              onClick={() => handleOpenPhase(phase)}
              className="relative group cursor-pointer"
            >
              <div className={`p-1 bg-gradient-to-br from-slate-200 to-transparent rounded-[3.5rem] p-[2px] group-hover:from-blue-600 group-hover:to-cyan-400 transition-all duration-500`}>
                <div className={`p-10 lg:p-14 rounded-[3.4rem] bg-white transition-all shadow-xl group-hover:shadow-blue-200/50 flex flex-col md:flex-row gap-8 items-center h-full`}>
                  <div className={`w-24 h-24 lg:w-32 lg:h-32 rounded-3xl flex items-center justify-center shrink-0 shadow-inner ${phase.color} ${phase.textColor || 'text-blue-600'}`}>
                    <div className="scale-125 md:scale-150">{phase.icon}</div>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                       <span className="font-mono text-xs font-black text-blue-600 uppercase tracking-widest">{phase.time}</span>
                       <div className="h-px flex-1 bg-slate-100" />
                    </div>
                    <h3 className="text-3xl lg:text-4xl font-black mb-4 uppercase tracking-tighter text-slate-900 group-hover:text-blue-600 transition-colors">{phase.title}</h3>
                    <p className="text-sm font-light text-slate-500 leading-relaxed line-clamp-2">
                      {phase.desc}
                    </p>
                  </div>

                  <div className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Zap size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Roadmap Modal */}
      <Modal 
        isOpen={!!selectedPhase} 
        onClose={() => setSelectedPhase(null)} 
        title={`Fase ${selectedPhase?.id}: ${selectedPhase?.title}`}
      >
        <div className="space-y-8">
          <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl">
            <img 
              src={selectedPhase?.image} 
              alt={selectedPhase?.title}
              className="w-full h-full object-cover"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Rocket size={14} /> Objetivo Táctico
            </h4>
            <p className="text-slate-700 text-lg leading-relaxed font-light italic">
              "{selectedPhase?.details}"
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Análisis Predictivo</h4>
              {!aiAnalysis && !isAiLoading && (
                <button 
                  onClick={() => selectedPhase && getAiAnalysis(selectedPhase)}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-black transition-colors shadow-xl shadow-blue-200 animate-pulse"
                >
                  <BrainCircuit size={16} /> Consultar Gemini AI
                </button>
              )}
            </div>

            {isAiLoading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-blue-600">
                <Loader2 size={40} className="animate-spin" />
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold">Procesando con Gemini AI...</p>
              </div>
            ) : aiAnalysis ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="markdown-body p-10 bg-blue-50/50 rounded-[3rem] border border-blue-100/50 text-slate-700 prose prose-slate prose-lg max-w-none shadow-inner"
              >
                <Markdown>{aiAnalysis}</Markdown>
              </motion.div>
            ) : (
              <p className="text-center text-slate-400 text-xs italic py-12 border-2 border-dashed border-slate-100 rounded-[3rem]">
                Presiona el botón para generar un análisis estratégico basado en IA.
              </p>
            )}
          </div>
        </div>
      </Modal>

      <div className="bg-slate-900 p-12 lg:p-20 rounded-[4rem] text-center relative overflow-hidden text-white mt-12 shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10 text-white rotate-12 scale-150">
           <Target size={200} />
        </div>
        <div className="relative z-10">
          <h3 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter mb-8 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Meta Final: Cloud Native</h3>
          <p className="text-xl lg:text-2xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
            "Para el día 90, la organización habrá transformado no solo su tecnología, sino su <span className="text-white font-bold italic underline decoration-blue-500">velocidad de innovación</span>."
          </p>
        </div>
      </div>
    </div>
  );
}


