import { RefreshCw, Layers, Workflow, Scissors, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { InteractiveQuestion } from '../components/InteractiveQuestion';

export function ReplatformVsRefactor() {
  return (
    <div className="flex flex-col gap-24">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-100 text-cyan-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          08. Estrategias de Profundidad
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Cloud <br />
          <span className="text-cyan-500">Optimization</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          ¿Ajustar la base o reconstruir el motor? Diferencias críticas entre Replatform y Refactor.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-10">
            <h3 className="text-3xl font-black uppercase tracking-tighter text-slate-900">Replatform</h3>
            <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center">
              <RefreshCw />
            </div>
          </div>
          
          <p className="text-slate-500 mb-8 font-light italic">"Ajustes mínimos para aprovechar servicios gestionados."</p>
          
          <ul className="space-y-4 mb-10">
            {[
              { t: 'Esfuerzo:', v: 'Medio', c: 'text-amber-600' },
              { t: 'Cambios en código:', v: 'Mínimos', c: 'text-slate-900' },
              { t: 'Infraestructura:', v: 'PaaS / Managed Services', c: 'text-blue-600' },
            ].map((st, i) => (
              <li key={i} className="flex justify-between items-center text-sm border-b border-slate-100 pb-4">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">{st.t}</span>
                <span className={`font-black ${st.c}`}>{st.v}</span>
              </li>
            ))}
          </ul>

          <div className="bg-cyan-50 p-6 rounded-2xl border border-cyan-100 text-cyan-700 text-xs font-medium">
             Ejemplo: Mover una base de datos Oracle local a Amazon RDS para automatizar backups y escalado.
          </div>
        </div>

        <div className="bg-blue-600 text-white p-12 rounded-[3.5rem] shadow-2xl shadow-blue-200 relative overflow-hidden group">
          <div className="flex justify-between items-start mb-10">
            <h3 className="text-3xl font-black uppercase tracking-tighter">Refactor</h3>
            <div className="w-12 h-12 bg-white/20 text-white rounded-2xl flex items-center justify-center">
              <Layers />
            </div>
          </div>
          
          <p className="text-blue-100 mb-8 font-light italic">"Reinvención total hacia arquitectura Cloud-Native."</p>
          
          <ul className="space-y-4 mb-10">
            {[
              { t: 'Esfuerzo:', v: 'Muy Alto', c: 'text-white' },
              { t: 'Cambios en código:', v: 'Totales', c: 'text-white' },
              { t: 'Infraestructura:', v: 'Serverless / Microservicios', c: 'text-blue-200' },
            ].map((st, i) => (
              <li key={i} className="flex justify-between items-center text-sm border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] text-blue-200 uppercase tracking-widest">{st.t}</span>
                <span className={`font-black ${st.c}`}>{st.v}</span>
              </li>
            ))}
          </ul>

          <div className="bg-white/10 p-6 rounded-2xl border border-white/20 text-blue-50 text-xs font-medium">
             Ejemplo: Rediseñar un sistema monolítico de facturación a una serie de servicios AWS Lambda conectados por APIs.
          </div>
        </div>
      </div>

      <InteractiveQuestion 
        question="Si el presupuesto es limitado pero necesitamos dejar de administrar servidores, ¿qué estrategia elegirían?"
        options={["Refactor", "Replatform", "Retain", "Rehost"]}
        correctIndex={1}
        explanation="Replatform es el 'término medio' ideal. Obtienes los beneficios de la nube (managed services) sin el costo masivo de reescribir todo el código."
      />
    </div>
  );
}

