import { Archive, Lock, Rocket, Move, ShoppingCart, RefreshCw, Layers, Info, BrainCircuit, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { InteractiveQuestion } from '../components/InteractiveQuestion';
import { Modal } from '../components/Modal';
import Markdown from 'react-markdown';

const sevenRs = [
  {
    icon: <Archive />,
    title: 'Retire',
    desc: 'Eliminar aplicaciones que ya no agregan valor al negocio.',
    details: 'La estrategia Retire implica identificar y apagar sistemas que ya no son necesarios para la operación actual. Esto reduce significativamente la superficie de ataque y el costo de mantenimiento de infraestructura zombi.',
    example: 'Legacy HR system replaced by Workday.',
    complex: 'Baja',
    color: 'bg-red-50',
    borderColor: 'border-red-200',
    image: 'https://k21academy.com/wp-content/uploads/2023/07/Cloud-Computing-blogg-image-9_result.webp'
  },
  {
    icon: <Lock />,
    title: 'Retain',
    desc: 'Mantener en premisa por cumplimiento legal o costo prohibitivo.',
    details: 'Se utiliza para aplicaciones que, por razones técnicas, comerciales o de cumplimiento (soberanía de datos), deben permanecer en su entorno actual. Es una decisión estratégica de "no migrar ahora".',
    example: 'Mainframe with strict regulatory data.',
    complex: 'Baja',
    color: 'bg-amber-50',
    borderColor: 'border-amber-200',
    image: 'https://k21academy.com/wp-content/uploads/2023/07/Cloud-Computing-blogg-image-5_result.webp'
  },
  {
    icon: <Rocket />,
    title: 'Rehost',
    desc: 'Migración rápida "Lift and Shift" sin cambios de código.',
    details: 'Es la vía más rápida para salir de un centro de datos. Consiste en mover la carga de trabajo tal cual está a instancias de nube. Muy útil para planes de evacuación de datacenters en plazos cortos.',
    example: 'Moving web servers to EC2 instances.',
    complex: 'Media',
    color: 'bg-blue-50',
    borderColor: 'border-blue-200',
    image: 'https://k21academy.com/wp-content/uploads/2023/07/Cloud-Computing-blogg-image-8_result-e1718961266425.webp'
  },
  {
    icon: <Move />,
    title: 'Relocate',
    desc: 'Mover racks virtualizados sin cambiar arquitectura.',
    details: 'Específico para entornos VMware. Permite mover máquinas virtuales directamente a AWS sin necesidad de convertir el formato de disco o cambiar la red interna, manteniendo la operatividad intacta.',
    example: 'VMware Cloud on AWS.',
    complex: 'Baja',
    color: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    image: 'https://k21academy.com/wp-content/uploads/2023/07/Cloud-Computing-blogg-image-7_result-e1718961313521.webp'
  },
  {
    icon: <ShoppingCart />,
    title: 'Repurchase',
    desc: 'Cambiar a un modelo SaaS o COTS.',
    details: 'Implica abandonar el software artesanal o legado en favor de un servicio empaquetado (SaaS). El valor reside en reducir la carga de administración del sistema y enfocarse puramente en el consumo del servicio.',
    example: 'Moving from local CRM to Salesforce.',
    complex: 'Media',
    color: 'bg-purple-50',
    borderColor: 'border-purple-200',
    image: 'https://k21academy.com/wp-content/uploads/2023/07/Cloud-Computing-blogg-image-6_result-e1718961354477.webp'
  },
  {
    icon: <RefreshCw />,
    title: 'Replatform',
    desc: 'Ajustar la plataforma para servicios gestionados.',
    details: 'Se realizan cambios mínimos para aprovechar beneficios de nube, como mover bases de datos a Amazon RDS o servidores de aplicaciones a contenedores administrados sin cambiar la lógica de negocio.',
    example: 'Moving local MySQL to Amazon RDS.',
    complex: 'Media-Alta',
    color: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    image: 'https://k21academy.com/wp-content/uploads/2023/07/Cloud-Computing-blogg-image-10_result-e1718961389951.webp'
  },
  {
    icon: <Layers />,
    title: 'Refactor',
    desc: 'Rediseño total hacia arquitectura cloud-native.',
    details: 'Es la estrategia de más alto valor y complejidad. Implica reescribir la aplicación para que sea Cloud-Native (Serverless, Microservicios), logrando escalabilidad infinita y agilidad máxima.',
    example: 'Breaking monolith into Lambda functions.',
    complex: 'Alta',
    color: 'bg-blue-600/10',
    borderColor: 'border-blue-600/20',
    image: 'https://k21academy.com/wp-content/uploads/2023/07/Cloud-Computing-blogg-image-4_result.webp'
  },
];

export function SevenRs() {
  const [selectedR, setSelectedR] = useState<typeof sevenRs[0] | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleOpenR = (r: typeof sevenRs[0]) => {
    setSelectedR(r);
    setAiAnalysis(null);
  };

  const getAiAnalysis = async (r: typeof sevenRs[0]) => {
    setIsAiLoading(true);
    try {
      const response = await fetch('/api/ai/analyze-phase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phaseTitle: `Estrategia de Migración: ${r.title}`, phaseDesc: r.desc }),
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
    <div className="flex flex-col gap-20">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          04. Framework de Migración AWS
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Las <span className="text-blue-600">7 Estrategias</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          Haz clic en cada estrategia para profundizar con <span className="text-blue-600 font-bold">Inteligencia Artificial</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sevenRs.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => handleOpenR(r)}
            whileHover={{ y: -8, scale: 1.02 }}
            className={`p-8 rounded-[2.5rem] border ${r.borderColor} ${r.color} cursor-pointer transition-all duration-300 flex flex-col h-full group relative overflow-hidden`}
          >
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-sm mb-6 group-hover:rotate-12 transition-transform">
              {r.icon}
            </div>
            <h3 className="text-2xl font-black mb-3 text-slate-900 uppercase tracking-tighter">{r.title}</h3>
            <p className="text-sm text-slate-600 font-light mb-6 flex-1 line-clamp-3">{r.desc}</p>

            <div className="space-y-4 pt-4 border-t border-black/5">
              <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                <Info size={12} /> Ejemplo: {r.example}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <InteractiveQuestion
        question="¿Cuál de estas estrategias elegirían para un Banco que necesita migrar su core (COBOL) con urgencia?"
        options={["Refactor (Rehacer todo)", "Rehost (Mover tal cual)", "Retire (Eliminarlo)", "Replatform (Ajustar base de datos)"]}
        correctIndex={1}
        explanation="Para una migración urgente de un sistema crítico, se suele elegir Rehost para salir del datacenter físico rápidamente, y luego se planifica un Refactor por fases."
      />

      <Modal
        isOpen={!!selectedR}
        onClose={() => setSelectedR(null)}
        title={`Estrategia: ${selectedR?.title}`}
      >
        <div className="space-y-8">
          <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl">
            <img
              src={selectedR?.image}
              alt={selectedR?.title}
              className="w-full h-full object-cover"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                {selectedR?.icon}
              </div>
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Concepto Avanzado</h4>
            </div>
            <p className="text-slate-700 text-lg leading-relaxed font-light italic">
              "{selectedR?.details}"
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Análisis Gemini AI</h4>
              {!aiAnalysis && !isAiLoading && (
                <button
                  onClick={() => selectedR && getAiAnalysis(selectedR)}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-200"
                >
                  <BrainCircuit size={16} /> Generar Guía Técnica
                </button>
              )}
            </div>

            {isAiLoading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-blue-600">
                <Loader2 size={40} className="animate-spin" />
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold">IA analizando estrategia...</p>
              </div>
            ) : aiAnalysis ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="markdown-body p-10 bg-blue-50/50 rounded-[3rem] border border-blue-100/50 text-slate-700 prose prose-slate max-w-none shadow-inner"
              >
                <Markdown>{aiAnalysis}</Markdown>
              </motion.div>
            ) : (
              <p className="text-center text-slate-400 text-xs italic py-12 border-2 border-dashed border-slate-100 rounded-[3rem]">
                Haz clic en el botón para recibir consejos de arquitectura personalizados para esta estrategia.
              </p>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}

