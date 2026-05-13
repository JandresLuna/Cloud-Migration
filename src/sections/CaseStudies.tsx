import { ExternalLink, Target, TrendingUp, Quote, ArrowUpRight, BrainCircuit, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Modal } from '../components/Modal';
import Markdown from 'react-markdown';

const cases = [
  {
    company: 'Goldman Sachs',
    title: 'Precision Banking Modernization',
    desc: 'Migración masiva de workloads críticos para trading y gestión de riesgos hacia un modelo centrado en microservicios y Serverless.',
    result: '30% Ahorro Ops',
    impact: '70% menos incidentes',
    color: 'bg-blue-600',
    details: 'Implementaron el Strangler Fig pattern para no interrumpir el flujo de datos global de $Trillion USD. Esta estrategia permitió desacoplar incrementalmente funcionalidades sin tiempo de inactividad técnica.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop'
  },
  {
    company: 'General Electric',
    title: 'Predix Industrial IoT Evolution',
    desc: 'Escalado global de su plataforma analítica industrial para monitorizar turbinas y motores en tiempo real.',
    result: '10x Procesamiento',
    impact: 'ROI en 12 meses',
    color: 'bg-cyan-600',
    details: 'Uso de Edge Computing y Cloud para predicción de fallos mediante AI. Lograron centralizar petabytes de datos telemétricos en una arquitectura de Data Lake altamente eficiente.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop'
  },
  {
    company: 'Capital One',
    title: 'Full Cloud Transformation',
    desc: 'El primer banco de EE.UU. en cerrar todos sus centros de datos físicos y operar 100% en AWS.',
    result: '100% Cloud Native',
    impact: '$Billions en escala',
    color: 'bg-indigo-600',
    details: 'Rediseñaron su cultura corporativa para ser una empresa de tecnología liderada por software. Eliminaron la deuda técnica acumulada de décadas en solo 8 años de transformación intensiva.',
    image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=800&auto=format&fit=crop'
  }
];

export function CaseStudies() {
  const [selectedCase, setSelectedCase] = useState<typeof cases[0] | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleOpenCase = (cs: typeof cases[0]) => {
    setSelectedCase(cs);
    setAiAnalysis(null);
  };

  const getAiAnalysis = async (cs: typeof cases[0]) => {
    setIsAiLoading(true);
    try {
      const response = await fetch('/api/ai/analyze-phase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phaseTitle: `Caso de Estudio: ${cs.company}`, phaseDesc: cs.details }),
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
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          14. Casos de Éxito & Benchmarks
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          World Class <br />
          <span className="text-indigo-600">Transformations</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          No experimentamos. Haz clic en cada caso para ver el <span className="text-indigo-600 font-bold">Resumen Ejecutivo IA</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {cases.map((cs, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => handleOpenCase(cs)}
            whileHover={{ y: -10 }}
            className="flex flex-col bg-white rounded-[4rem] border border-slate-100 shadow-xl shadow-slate-100 overflow-hidden group h-full cursor-pointer"
          >
            <div className={`h-64 ${cs.color} p-12 text-white relative flex flex-col justify-between`}>
              <div className="flex justify-between items-start">
                 <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                   <Target size={24} />
                 </div>
                 <div className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-widest">
                   Live Success
                 </div>
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60 mb-1">{cs.company}</p>
                <h4 className="text-3xl font-black uppercase tracking-tighter leading-none">{cs.title}</h4>
              </div>
              
              <div className="absolute top-0 right-0 p-12 opacity-5 translate-x-1/4 -translate-y-1/4 scale-150 rotate-12 text-white">
                 <Quote size={200} />
              </div>
            </div>

            <div className="p-10 flex-1 flex flex-col">
              <p className="text-slate-500 text-sm font-light leading-relaxed mb-8 flex-1 italic">
                "{cs.desc}"
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="p-4 bg-slate-50 rounded-3xl">
                   <p className="text-[8px] font-mono text-slate-400 uppercase tracking-widest mb-1">Resultado Principal</p>
                   <p className="text-lg font-black text-indigo-600">{cs.result}</p>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-3xl">
                   <p className="text-[8px] font-mono text-slate-400 uppercase tracking-widest mb-1">Indicador Clave</p>
                   <p className="text-lg font-black text-emerald-600">{cs.impact}</p>
                 </div>
              </div>

              <div className="pt-8 border-t border-slate-100 flex items-center justify-between group-hover:text-indigo-600 transition-colors">
                 <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                    <ArrowUpRight size={14} /> Ver detalles IA
                 </div>
                 <ExternalLink size={14} className="opacity-20 translate-x-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal 
        isOpen={!!selectedCase} 
        onClose={() => setSelectedCase(null)} 
        title={`${selectedCase?.company}: Success Story`}
      >
        <div className="space-y-8">
          <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl relative">
            <img 
              src={selectedCase?.image} 
              alt={selectedCase?.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-10">
               <div className="text-white">
                  <h4 className="text-4xl font-black uppercase tracking-tighter mb-2">{selectedCase?.title}</h4>
                  <p className="text-white/80 font-light">{selectedCase?.company} Global Impact</p>
               </div>
            </div>
          </div>

          <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                  <TrendingUp size={20} />
                </div>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Estrategia Liderada</h4>
             </div>
            <p className="text-slate-700 text-lg leading-relaxed font-light italic">
              "{selectedCase?.details}"
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Lecciones Estratégicas</h4>
              {!aiAnalysis && !isAiLoading && (
                <button 
                  onClick={() => selectedCase && getAiAnalysis(selectedCase)}
                  className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-200"
                >
                  <BrainCircuit size={16} /> Aplicar a mi Organización
                </button>
              )}
            </div>

            {isAiLoading ? (
               <div className="flex flex-col items-center justify-center py-12 gap-4 text-indigo-600">
                <Loader2 size={40} className="animate-spin" />
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold">Analizando patrones de éxito...</p>
              </div>
            ) : aiAnalysis ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="markdown-body p-10 bg-indigo-50/30 rounded-[3rem] border border-indigo-100/50 text-slate-700 prose prose-slate max-w-none shadow-inner"
              >
                <Markdown>{aiAnalysis}</Markdown>
              </motion.div>
            ) : (
              <p className="text-center text-slate-400 text-xs italic py-12 border-2 border-dashed border-slate-100 rounded-[3rem]">
                Genera un análisis de cómo aplicar las lecciones aprendidas de este caso a una arquitectura similar.
              </p>
            )}
          </div>
        </div>
      </Modal>
      
      <div className="bg-slate-50 p-12 lg:p-20 rounded-[4rem] border border-slate-200 text-center relative overflow-hidden">
        <h3 className="text-3xl font-black uppercase tracking-tighter text-slate-900 mb-6">Lección Aprendida</h3>
        <p className="text-xl text-slate-500 font-light max-w-3xl mx-auto italic">
          "La modernización exitosa no es una meta tecnológica, es una meta de negocio disfrazada de software."
        </p>
      </div>
    </div>
  );
}

