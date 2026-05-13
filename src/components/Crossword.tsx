import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Maximize2, ListChecks, CheckCircle2, Cloud, Cpu, Network, Layers, Terminal, Database, Workflow, ShieldCheck, X, Info, Trophy, Medal } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LabelList } from 'recharts';

export function Crossword() {
  const [selectedClue, setSelectedClue] = useState<any>(null);
  const [participants, setParticipants] = useState<any[]>([]);
  const [newParticipant, setNewParticipant] = useState('');
  const [ranking, setRanking] = useState('');
  const [isGeneratingRanking, setIsGeneratingRanking] = useState(false);

  const acrossClues = [
    { id: 2, text: 'Tecnología para crear contenedores.', icon: <Database className="w-4 h-4" />, hint: 'Permite empaquetar aplicaciones junto con todas sus dependencias.' },
    { id: 5, text: 'Interfaz que conecta aplicaciones.', icon: <Terminal className="w-4 h-4" />, hint: 'Hace posible que aplicaciones diferentes compartan información entre sí.' },
    { id: 6, text: 'Sistema antiguo que todavía usa una empresa.', icon: <Database className="w-4 h-4" />, hint: 'Normalmente está asociado con sistemas antiguos difíciles de actualizar.' },
    { id: 8, text: 'Lenguaje usado en sistemas bancarios legacy.', icon: <Terminal className="w-4 h-4" />, hint: 'Todavía se utiliza en bancos y sistemas financieros de muchos países.' },
    { id: 9, text: 'Optimización cloud con cambios mínimos.', icon: <Layers className="w-4 h-4" />, hint: 'Busca optimizar aplicaciones sin reconstruirlas completamente.' },
    { id: 12, text: 'Patrón de modernización gradual de sistemas legacy.', icon: <ShieldCheck className="w-4 h-4" />, hint: 'Su nombre está inspirado en una planta que crece rodeando otra estructura.' },
    { id: 13, text: 'Computador empresarial de alta capacidad.', icon: <Cpu className="w-4 h-4" />, hint: 'Grandes organizaciones financieras y gubernamentales todavía dependen de este tipo de computadoras.' },
    { id: 14, text: 'Arquitectura basada en servicios pequeños independientes.', icon: <Network className="w-4 h-4" />, hint: 'Netflix y Amazon utilizan este tipo de arquitectura.' },
  ];

  const downClues = [
    { id: 1, text: 'Rediseño de aplicaciones para cloud-native.', icon: <Cpu className="w-4 h-4" />, hint: 'Implica modificar el código para aprovechar completamente servicios cloud modernos.' },
    { id: 3, text: 'Modelo tecnológico que permite acceder a servicios y servidores por internet.', icon: <Cloud className="w-4 h-4" />, hint: 'Muchas empresas como Netflix y Spotify funcionan utilizando este modelo tecnológico.' },
    { id: 4, text: 'Estrategia lift and shift en migración cloud.', icon: <Layers className="w-4 h-4" />, hint: 'Se considera una de las formas más rápidas de migrar a la nube.' },
    { id: 7, text: 'Plataforma de orquestación de contenedores.', icon: <Network className="w-4 h-4" />, hint: 'Google fue una de las compañías que impulsó esta tecnología.' },
    { id: 10, text: 'Proveedor cloud conocido por las 7 R.', icon: <Cloud className="w-4 h-4" />, hint: 'Es propiedad de Amazon y lidera gran parte del mercado cloud.' },
    { id: 11, text: 'Proceso de mover aplicaciones hacia cloud.', icon: <Workflow className="w-4 h-4" />, hint: 'Es uno de los procesos más importantes en la transformación digital empresarial.' },
  ];

  const addParticipant = () => {
    if (newParticipant.trim()) {
      setParticipants([...participants, { id: Date.now(), name: newParticipant.trim(), points: 0 }]);
      setNewParticipant('');
    }
  };

  const addPoint = (id: number) => {
    setParticipants(participants.map(p => p.id === id ? { ...p, points: p.points + 1 } : p));
  };

  const generateRanking = async () => {
    if (participants.length === 0) return;
    setIsGeneratingRanking(true);
    try {
      const response = await fetch('/api/ai/generate-ranking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ participants: participants.map(p => ({ name: p.name, points: p.points })) })
      });
      const data = await response.json();
      setRanking(data.ranking);
    } catch (error) {
      console.error("Error generating ranking:", error);
    } finally {
      setIsGeneratingRanking(false);
    }
  };

  // Sorting participants for the chart
  const chartData = [...participants]
    .sort((a, b) => b.points - a.points)
    .slice(0, 5)
    .map((p, idx) => ({
      name: p.name,
      points: p.points,
      fill: idx === 0 ? '#6366f1' : idx === 1 ? '#818cf8' : idx === 2 ? '#a5b4fc' : '#e2e8f0'
    }));

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 p-4 pb-20">
      {/* Premium Header & Participant Management */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-indigo-50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Cloud Transformation Challenge</h1>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] opacity-80">Arquitectura Empresarial • 14 Conceptos</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => window.open('https://crosswordlabs.com/view/cloud-migration-legacy-transformation', '_blank')}
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 text-xs"
            >
              <Maximize2 className="w-4 h-4" />
              Pantalla Completa
            </button>
            <button 
              onClick={generateRanking}
              disabled={isGeneratingRanking || participants.length === 0}
              className="px-8 py-2.5 bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 rounded-xl font-bold transition-all hover:shadow-lg active:scale-95 text-xs shadow-xl shadow-indigo-100/50 flex items-center gap-2"
            >
              <Trophy className={`w-4 h-4 ${isGeneratingRanking ? 'animate-spin' : ''}`} />
              {isGeneratingRanking ? 'Analizando...' : 'Finalizar & Ranking IA'}
            </button>
          </div>
        </div>

        {/* Participant Control Panel (Exhibitor Only) */}
        <div className="bg-slate-900 rounded-[2.5rem] p-6 text-white shadow-2xl relative overflow-hidden group border border-slate-800">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
             <Network className="w-32 h-32" />
          </div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 space-y-4 border-r border-slate-800 pr-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                   <ListChecks className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-black uppercase tracking-widest text-sm italic">Consola Expositor</h3>
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newParticipant}
                  onChange={(e) => setNewParticipant(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addParticipant()}
                  placeholder="Nombre del participante..."
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
                />
                <button 
                  onClick={addParticipant}
                  className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all shadow-lg shadow-indigo-500/20"
                >
                  <CheckCircle2 className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="md:col-span-8 overflow-x-auto">
              <div className="flex gap-4 pb-2 scrollbar-hide">
                {participants.length === 0 ? (
                  <div className="flex items-center gap-4 py-4 opacity-50">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 border-2 border-dashed border-slate-700" />
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Esperando participantes...</p>
                  </div>
                ) : (
                  participants.map(p => (
                    <motion.div 
                      key={p.id}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="min-w-[150px] bg-slate-800 p-4 rounded-2xl border border-slate-700 flex flex-col items-center gap-2 group/card hover:border-indigo-500 transition-colors"
                    >
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-tighter truncate w-full text-center">{p.name}</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-white">{p.points}</span>
                        <span className="text-[10px] text-slate-500 font-bold">PTS</span>
                      </div>
                      <button 
                        onClick={() => addPoint(p.id)}
                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black rounded-lg transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
                      >
                        + PUNTO
                      </button>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: The Grid */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7 relative bg-white p-3 rounded-[3rem] shadow-2xl border border-slate-200 overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-100/30 rounded-full -ml-32 -mt-32 blur-3xl" />
          
          <div className="relative z-10 w-full overflow-hidden rounded-[2.5rem] bg-white aspect-square border border-slate-100 h-[620px]">
            <div className="w-full h-full relative overflow-hidden">
              <iframe 
                width="100%" 
                height="180%" 
                style={{ border: 'none', position: 'absolute', top: '0px', left: 0 }} 
                src="https://crosswordlabs.com/embed/cloud-migration-legacy-transformation"
                title="Cloud Migration Crossword"
                className="w-full"
              />
            </div>
          </div>

          <div className="p-4 flex items-center justify-center gap-8 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
             <span className="flex items-center gap-2">⌨️ Click para escribir</span>
             <span className="flex items-center gap-2">🖱️ Click para alternar dirección</span>
          </div>
        </motion.div>

        {/* Right Side: Custom Clues List */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-[3rem] shadow-xl border border-slate-200 overflow-hidden flex flex-col h-[620px] lg:h-[800px]">
            <div className="p-6 bg-slate-50/50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3 text-indigo-600 font-bold">
                <ListChecks className="w-6 h-6" />
                <h2 className="text-lg font-black text-slate-800 uppercase tracking-tighter">Pistas Técnicas</h2>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                 <Info className="w-4 h-4" />
                 <span className="text-[10px] font-bold uppercase tracking-widest">Click para pista extra</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-6">
              {/* Across Section */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] px-2 mb-4 flex items-center gap-2">
                  <div className="w-8 h-px bg-indigo-100" /> ACROSS <div className="w-full h-px bg-indigo-100" />
                </h3>
                {acrossClues.map((clue) => (
                  <button 
                    key={`across-${clue.id}`}
                    onClick={() => setSelectedClue({ ...clue, type: 'ACROSS' })}
                    className="w-full group p-4 bg-white hover:bg-indigo-50/30 border border-slate-100 hover:border-indigo-200 rounded-xl transition-all duration-300 shadow-sm hover:shadow-lg text-left relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-50 rounded-full translate-x-10 -translate-y-10 opacity-0 group-hover:opacity-40 transition-opacity blur-2xl" />
                    <div className="flex items-center justify-between mb-2 relative z-10">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-slate-100 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          {clue.icon}
                        </div>
                        <span className="text-[10px] font-black text-slate-400 group-hover:text-indigo-600 transition-colors uppercase tracking-widest">
                          #{clue.id}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-700 text-xs leading-relaxed font-bold relative z-10 group-hover:text-slate-900">
                      {clue.text}
                    </p>
                  </button>
                ))}
              </div>

              {/* Down Section */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] px-2 mb-4 flex items-center gap-2">
                  <div className="w-8 h-px bg-indigo-100" /> DOWN <div className="w-full h-px bg-indigo-100" />
                </h3>
                {downClues.map((clue) => (
                  <button 
                    key={`down-${clue.id}`}
                    onClick={() => setSelectedClue({ ...clue, type: 'DOWN' })}
                    className="w-full group p-4 bg-white hover:bg-indigo-50/30 border border-slate-100 hover:border-indigo-200 rounded-xl transition-all duration-300 shadow-sm hover:shadow-lg text-left relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-50 rounded-full translate-x-10 -translate-y-10 opacity-0 group-hover:opacity-40 transition-opacity blur-2xl" />
                    <div className="flex items-center justify-between mb-2 relative z-10">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-slate-100 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          {clue.icon}
                        </div>
                        <span className="text-[10px] font-black text-slate-400 group-hover:text-indigo-600 transition-colors uppercase tracking-widest">
                          #{clue.id}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-700 text-xs leading-relaxed font-bold relative z-10 group-hover:text-slate-900">
                      {clue.text}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Ranking Modal with CHART and MARKDOWN */}
      <AnimatePresence>
        {ranking && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRanking('')}
              className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl z-[200] flex items-center justify-center p-4 overflow-y-auto"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 100 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 100 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl bg-white rounded-[3.5rem] shadow-[0_0_100px_rgba(99,102,241,0.2)] z-[201] overflow-hidden border-2 border-indigo-100 h-[80vh] flex flex-col md:flex-row"
            >
              {/* Sidebar: Ranking Visual (The "Fotico") */}
              <div className="md:w-5/12 bg-slate-50 p-8 flex flex-col items-center justify-center border-r border-slate-100 relative">
                <div className="absolute inset-0 opacity-5 pointer-events-none">
                   <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500 to-transparent" />
                </div>
                
                <div className="relative z-10 text-center space-y-6 w-full">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-200">
                    <Medal className="w-3 h-3" />
                    Global Standings
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter leading-none">
                    Top performers
                  </h3>

                  {/* Chart Section (The "Bars") */}
                  <div className="h-64 w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 40, top: 20, bottom: 20 }}>
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" width={80} axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} />
                        <Bar dataKey="points" radius={[0, 10, 10, 0]} barSize={24}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                          <LabelList dataKey="points" position="right" style={{ fill: '#475569', fontSize: 12, fontWeight: 900 }} />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Actividad Finalizada</p>
                    <p className="text-slate-700 font-black text-lg">14/14 CONCEPTOS</p>
                  </div>
                </div>
              </div>

              {/* Main Content: AI Markdown Text */}
              <div className="flex-1 flex flex-col h-full bg-white relative">
                {/* Header Image */}
                <div className="h-32 bg-indigo-600 relative overflow-hidden flex items-center justify-center">
                   <div className="absolute inset-0 bg-indigo-900/40 z-10" />
                   <img 
                    src="/nano_banano_ranking_header_1778640729948.png" 
                    alt="Nano Banano Header" 
                    className="absolute inset-0 w-full h-full object-cover blur-[2px] opacity-60 scale-110" 
                   />
                   <div className="relative z-20 flex flex-col items-center">
                     <Sparkles className="w-8 h-8 text-white mb-1 animate-pulse" />
                     <h2 className="text-white font-black text-xl uppercase tracking-widest italic">Análisis de Nano Banano</h2>
                   </div>
                </div>

                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar prose prose-slate prose-indigo max-w-none">
                  <ReactMarkdown>{ranking}</ReactMarkdown>
                </div>

                <div className="p-8 border-t border-slate-50 flex gap-4">
                   <button 
                    onClick={() => { setParticipants([]); setRanking(''); }}
                    className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold hover:bg-slate-100 transition-all text-xs uppercase tracking-widest"
                  >
                    Nueva Sesión
                  </button>
                  <button 
                    onClick={() => setRanking('')}
                    className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl text-xs uppercase tracking-widest"
                  >
                    Continuar Exhibición
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Additional Hint Modal */}
      <AnimatePresence>
        {selectedClue && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedClue(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl z-[101] overflow-hidden border border-slate-100"
            >
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-200">
                      {selectedClue.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-indigo-600 uppercase tracking-widest">
                        {selectedClue.type} #{selectedClue.id}
                      </h4>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Pista Adicional</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedClue(null)}
                    className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-slate-500 text-xs font-bold mb-2 uppercase tracking-wide">Definición principal:</p>
                    <p className="text-slate-800 font-semibold leading-relaxed">{selectedClue.text}</p>
                  </div>

                  <div className="p-6 bg-indigo-50 rounded-[2rem] border border-indigo-100 relative overflow-hidden group">
                    <Sparkles className="absolute -right-4 -bottom-4 w-24 h-24 text-indigo-100 opacity-50 group-hover:scale-110 transition-transform" />
                    <p className="text-indigo-800 font-bold leading-relaxed relative z-10 italic">
                      "{selectedClue.hint}"
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedClue(null)}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl active:scale-95"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6366f1;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      ` }} />
    </div>
  );
}
