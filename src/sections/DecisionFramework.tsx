import { Scale, Clock, ShieldAlert, TrendingUp, Cpu, Landmark, BrainCircuit, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Modal } from '../components/Modal';
import Markdown from 'react-markdown';

const decisionCards = [
  {
    title: "Modernización",
    desc: "Replatform / Refactor",
    use: "Cuando la app es el núcleo del negocio.",
    benefit: "Máxima escalabilidad",
    details: "Esta es la ruta para aplicaciones que diferencian a la empresa del mercado. Implica invertir en arquitectura Cloud-Native para lograr agilidad extrema.",
    image: 'https://www.questionpro.com/blog/wp-content/uploads/2024/04/2710-Portada-arbol-de-decision.jpg'
  },
  {
    title: "Costo Eficiencia",
    desc: "Repurchase / SaaS",
    use: "Cuando existen soluciones de mercado superiores.",
    benefit: "Menor mantenimiento",
    details: "Si la aplicación no es núcleo, delega la complejidad a un tercero (Salesforce, ServiceNow) y enfoca a tu equipo en lo que sí genera valor diferencial.",
    image: 'https://www.datocms-assets.com/50397/1712831666-reducircostos.webp?auto=format'
  },
  {
    title: "Velocidad",
    desc: "Rehost / Relocate",
    use: "Cierre de datacenters urgente.",
    benefit: "Migración rápida",
    details: "La prioridad aquí es el tiempo. Se mueve la carga a la nube con cambios mínimos para salir de infraestructuras obsoletas o contratos de leasing por expirar.",
    image: 'https://storage.googleapis.com/medium-feed.appspot.com/images%2F9353691196%2Fbd4fa633ed683-Metricas-de-teste-de-software-definidas-com-tipos-e-exemplos.jpg'
  },
  {
    title: "Seguridad",
    desc: "Retain",
    use: "Cumplimiento legal o Air-gapped apps.",
    benefit: "Máximo control",
    details: "Algunas cargas simplemente no deben ir a la nube pública todavía por regulaciones de soberanía o latencias físicas extremas que requieren cómputo local.",
    image: 'https://static.vecteezy.com/system/resources/previews/027/875/834/original/software-security-concept-flat-illustration-vector.jpg'
  },
];

export function DecisionFramework() {
  const [selectedCard, setSelectedCard] = useState<typeof decisionCards[0] | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleOpenCard = (card: typeof decisionCards[0]) => {
    setSelectedCard(card);
    setAiAnalysis(null);
  };

  const getAiAnalysis = async (card: typeof decisionCards[0]) => {
    setIsAiLoading(true);
    try {
      const response = await fetch('/api/ai/analyze-phase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phaseTitle: `Matriz de Decisión: ${card.title}`, phaseDesc: card.details }),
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
          05. Enterprise Decision Matrix
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Framework <br />
          <span className="text-blue-600">de Decisión</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          Haz clic en cada pilar para ver el <span className="text-blue-600 font-bold">Criterio Técnico IA</span> para la toma de decisiones.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-xl shadow-slate-100">
          <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-10 flex items-center gap-4">
            <Scale className="text-blue-600" /> Scoring del App
          </h3>
          <div className="space-y-10">
            {[
              { label: 'Valor Estratégico', val: 'Alto', score: 90, color: 'bg-blue-600' },
              { label: 'Criticidad Operativa', val: 'Crítico', score: 95, color: 'bg-red-500' },
              { label: 'Deuda Técnica', val: 'Media-Alta', score: 75, color: 'bg-amber-500' },
              { label: 'Facilidad de Cambio', val: 'Baja', score: 20, color: 'bg-slate-400' },
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-black uppercase text-slate-700 tracking-tight">{item.label}</span>
                  <span className="text-[10px] font-mono text-slate-400">{item.val}</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden p-1">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.score}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`h-full rounded-full ${item.color} shadow-sm`}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 bg-blue-50 rounded-3xl border border-blue-100 italic text-blue-700 text-sm font-light">
            "Si el valor estratégico es alto pero la facilidad de cambio es baja, la estrategia recomendada suele ser Replatform o gradual Refactor."
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {decisionCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => handleOpenCard(card)}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-200 hover:border-blue-300 transition-all shadow-sm cursor-pointer group"
            >
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-2">{card.title}</h4>
              <p className="text-xl font-black text-slate-900 mb-4">{card.desc}</p>
              <p className="text-xs text-slate-500 font-light leading-relaxed mb-4 line-clamp-2">{card.use}</p>
              <div className="flex items-center justify-between">
                <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[9px] font-bold uppercase tracking-tight">
                  {card.benefit}
                </div>
                <BrainCircuit size={14} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={!!selectedCard}
        onClose={() => setSelectedCard(null)}
        title={`Pilar de Decisión: ${selectedCard?.title}`}
      >
        <div className="space-y-8">
          <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl">
            <img
              src={selectedCard?.image}
              alt={selectedCard?.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="p-8 bg-blue-50/30 rounded-[2.5rem] border border-blue-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Justificación Técnica</h4>
            </div>
            <p className="text-slate-700 text-lg leading-relaxed font-light italic">
              "{selectedCard?.details}"
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Análisis Gemini AI</h4>
              {!aiAnalysis && !isAiLoading && (
                <button
                  onClick={() => selectedCard && getAiAnalysis(selectedCard)}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-200"
                >
                  <BrainCircuit size={16} /> Consultar Viabilidad
                </button>
              )}
            </div>

            {isAiLoading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-blue-600">
                <Loader2 size={40} className="animate-spin" />
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold">Gemini calculando matrices...</p>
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
                Genera un informe rápido sobre cuándo elegir esta estrategia específica sobre las demás.
              </p>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
