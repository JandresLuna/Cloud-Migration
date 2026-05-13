import { Box, Code2, Cloud, Terminal, Globe, Shield, Layers, Network, Database, Zap, BrainCircuit, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Modal } from '../components/Modal';
import Markdown from 'react-markdown';

const tools = [
  { 
    name: 'Migration Evaluator', 
    platform: 'AWS Inventory', 
    icon: <Globe size={24} />, 
    color: 'text-blue-500',
    details: 'Herramienta gratuita para crear un business case para la migración a AWS. Proporciona una vista clara del inventario y los costos proyectados.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
  },
  { 
    name: 'Azure Migrate', 
    platform: 'Discovery', 
    icon: <Cloud size={24} />, 
    color: 'text-cyan-500',
    details: 'Un centro unificado para simplificar la detección, la evaluación y la migración a la nube de Microsoft Azure.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop'
  },
  { 
    name: 'Terraform', 
    platform: 'IaC Engine', 
    icon: <Code2 size={24} />, 
    color: 'text-purple-500',
    details: 'HashiCorp Terraform es una herramienta de software de infraestructura como código de código abierto que permite crear infraestructura mediante código.',
    image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=800&auto=format&fit=crop'
  },
  { 
    name: 'Docker', 
    platform: 'Containerization', 
    icon: <Box size={24} />, 
    color: 'text-blue-600',
    details: 'Plataforma para que desarrolladores y administradores de sistemas desarrollen, envíen y ejecuten aplicaciones en contenedores.',
    image: 'https://images.unsplash.com/photo-1566737662506-9d25287e98c2?q=80&w=800&auto=format&fit=crop'
  },
  { 
    name: 'Kubernetes', 
    platform: 'Orchestration', 
    icon: <Layers size={24} />, 
    color: 'text-blue-400',
    details: 'Sistema de código abierto para automatizar el despliegue, el escalado y la gestión de aplicaciones en contenedores.',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=800&auto=format&fit=crop'
  },
  { 
    name: 'CloudEndure', 
    platform: 'BCP/DR', 
    icon: <Shield size={24} />, 
    color: 'text-rose-500',
    details: 'Ofrece recuperación ante desastres y migración continua para proteger las cargas de trabajo contra el tiempo de inactividad.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop'
  },
];

export function TechStack() {
  const [selectedTool, setSelectedTool] = useState<typeof tools[0] | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleOpenTool = (tool: typeof tools[0]) => {
    setSelectedTool(tool);
    setAiAnalysis(null);
  };

  const getAiAnalysis = async (tool: typeof tools[0]) => {
    setIsAiLoading(true);
    try {
      const response = await fetch('/api/ai/analyze-phase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phaseTitle: `Ecosistema Tecnológico: ${tool.name}`, phaseDesc: tool.details }),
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
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          13. Herramientas & Ecosistema
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Modern <br />
          <span className="text-slate-400">Toolkit</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          No usamos herramientas aisladas. Haz clic en cada una para ver su <span className="text-blue-600 font-bold">Potencial IA</span>.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {tools.map((tool, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => handleOpenTool(tool)}
            whileHover={{ y: -5, scale: 1.05 }}
            className="p-8 bg-white border border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center text-center shadow-sm hover:shadow-xl transition-all group cursor-pointer"
          >
            <div className={`${tool.color} mb-6 group-hover:scale-110 transition-transform`}>
              {tool.icon}
            </div>
            <h4 className="font-black text-sm uppercase tracking-tight mb-1">{tool.name}</h4>
            <p className="text-[10px] font-mono uppercase tracking-widest opacity-40">{tool.platform}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[4rem] p-12 lg:p-20 text-white relative overflow-hidden">
        {/* IaC Segment Code... kept the same for space */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 relative z-10">
            <h3 className="text-4xl font-black uppercase tracking-tighter">Infraestructura <br />como Código (IaC)</h3>
            <p className="text-xl text-slate-400 font-light leading-relaxed">
              Eliminamos el error humano. Definimos redes, servidores y políticas de seguridad en archivos de texto, permitiendo recrear todo un centro de datos en minutos.
            </p>
            <div className="flex gap-4">
               {['CLI', 'VPC', 'RDS'].map((label, i) => (
                  <div key={i} className="flex flex-col gap-1 items-center">
                     <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                        {i === 0 ? <Terminal size={20} /> : i === 1 ? <Network size={20} /> : <Database size={20} />}
                     </div>
                     <span className="text-[8px] font-mono uppercase opacity-50">{label}</span>
                  </div>
               ))}
            </div>
          </div>

          <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 font-mono text-xs text-blue-400 relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 font-black">HCL CONFIG</div>
            <pre className="overflow-x-auto">
              <code>{`resource "aws_eks_cluster" "main" {
  name     = "exhibition-prod"
  role_arn = aws_iam_role.eks.arn

  vpc_config {
    subnet_ids = [aws_subnet.private.id]
    endpoint_private_access = true
  }

  tags = {
    Modernization = "Level-Cloud-Native"
  }
}`}</code>
            </pre>
            <div className="mt-4 flex items-center gap-2 text-emerald-400 text-[10px] animate-pulse">
               <Zap size={10} /> DEPLOYING INFRASTRUCTURE...
            </div>
          </div>
        </div>
      </div>

      <Modal 
        isOpen={!!selectedTool} 
        onClose={() => setSelectedTool(null)} 
        title={`Herramienta: ${selectedTool?.name}`}
      >
        <div className="space-y-8">
          <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl">
            <img 
              src={selectedTool?.image} 
              alt={selectedTool?.name}
              className="w-full h-full object-cover"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 text-center">
             <div className={`mx-auto w-16 h-16 rounded-2xl bg-white border border-slate-100 flex items-center justify-center ${selectedTool?.color} mb-6 shadow-sm`}>
                {selectedTool?.icon}
             </div>
             <p className="text-slate-700 text-lg leading-relaxed font-light">
              "{selectedTool?.details}"
             </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Análisis Gemini AI</h4>
              {!aiAnalysis && !isAiLoading && (
                <button 
                  onClick={() => selectedTool && getAiAnalysis(selectedTool)}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-200"
                >
                  <BrainCircuit size={16} /> Ver Estrategia de Uso
                </button>
              )}
            </div>

            {isAiLoading ? (
               <div className="flex flex-col items-center justify-center py-12 gap-4 text-blue-600">
                <Loader2 size={40} className="animate-spin" />
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold">Consultando Gemini AI...</p>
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
                Genera una guía rápida sobre cómo integrar esta herramienta en el roadmap del proyecto.
              </p>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}

