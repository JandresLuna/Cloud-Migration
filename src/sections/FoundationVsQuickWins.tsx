import { Star, Anchor, Shield, CloudLightning, ChevronRight } from 'lucide-react';

export function FoundationVsQuickWins() {
  return (
    <div className="flex flex-col gap-24">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          10. Ejecución Paralela
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Valor <br />
          <span className="text-amber-500">Inmediato</span> VS <span className="text-blue-600">Bases</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          No esperes a tener la base perfecta para entregar valor. Ejecutamos proyectos tácticos mientras construimos el cimiento.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-white p-12 rounded-[4rem] border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-amber-100">
            <Star size={100} fill="currentColor" className="opacity-20" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center">
                <Star size={32} fill="currentColor" />
              </div>
              <div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">Tactical Wins</h3>
                <p className="text-xs font-mono text-amber-600 uppercase tracking-widest">Impacto: 2-4 Semanas</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                "Backups Cloud Automatizados",
                "Monitoreo & Alerting Unificado",
                "Ambientes de QA en Nube",
                "Migración de Correo SaaS"
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl group/item hover:bg-amber-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <CloudLightning size={20} className="text-amber-400" />
                    <span className="font-bold text-slate-700">{item}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover/item:translate-x-1 transition-transform" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-12 rounded-[4rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-white opacity-5">
            <Anchor size={100} />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 bg-white/10 text-blue-400 rounded-3xl flex items-center justify-center">
                <Anchor size={32} />
              </div>
              <div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">Foundation</h3>
                <p className="text-xs font-mono text-blue-400 uppercase tracking-widest">Impacto: 3-6 Meses</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                "Cloud Landing Zone (IAAC)",
                "Identity & Access Management (IAM)",
                "Redes Híbridas & DirectConnect",
                "Framework DevSecOps Enterprise"
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-3xl group/item hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <Shield size={20} className="text-blue-400" />
                    <span className="font-bold text-slate-200">{item}</span>
                  </div>
                  <ChevronRight size={16} className="text-white/20 group-hover/item:translate-x-1 transition-transform" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
