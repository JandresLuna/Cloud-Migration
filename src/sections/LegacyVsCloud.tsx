import { Server, Database, Cloud, Terminal, Workflow, Activity, Cpu, AlertCircle, Users, HardDrive } from 'lucide-react';

export function LegacyVsCloud() {
  return (
    <div className="flex flex-col gap-24">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          03. El Peso del Pasado
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Legacy <br />
          <span className="text-red-500">vs Modern</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          No es solo hardware viejo; es una barrera para la innovación y un riesgo operativo latente.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { 
            icon: <Terminal />, 
            title: "COBOL & Mainframes", 
            desc: "Sistemas diseñados en los 70s que aún procesan millones de transacciones bancarias diariamente.",
            impact: "Falta de talento"
          },
          { 
            icon: <AlertCircle />, 
            title: "Deuda Técnica", 
            desc: "Parches sobre parches que hacen que un cambio simple tarde meses en implementarse.",
            impact: "Lento Time-to-Market"
          },
          { 
            icon: <Users />, 
            title: "Conocimiento Silo", 
            desc: "Expertos jubilándose sin haber documentado la lógica crítica del negocio.",
            impact: "Riesgo Operativo"
          },
        ].map((item, i) => (
          <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4">{item.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-light mb-6">{item.desc}</p>
            <div className="bg-red-50 text-red-700 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest inline-block">
              {item.impact}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-slate-900 text-white p-12 rounded-[3.5rem] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 opacity-5 text-white group-hover:scale-110 transition-transform">
            <HardDrive size={150} />
          </div>
          <span className="font-mono text-[10px] text-slate-400 mb-6 block uppercase tracking-widest">Sistemas Legacy</span>
          <h3 className="text-4xl font-black mb-8 uppercase tracking-tighter">El Ecosistema Monolítico</h3>
          
          <ul className="space-y-6">
            {[
              { icon: <Database size={18} />, text: 'Data Bases Propietarias / Silos' },
              { icon: <Server size={18} />, text: 'Hardware On-Premise Rígido' },
              { icon: <Workflow size={18} />, text: 'Acoplamiento Estricto de Código' },
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-6 text-slate-300">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500">
                  {item.icon}
                </div>
                <span className="text-lg font-light">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-blue-600 text-white p-12 rounded-[3.5rem] relative overflow-hidden group shadow-2xl shadow-blue-200">
          <div className="absolute top-0 right-0 p-12 opacity-10 text-white group-hover:scale-110 transition-transform">
            <Cloud size={150} />
          </div>
          <span className="font-mono text-[10px] text-blue-200 mb-6 block uppercase tracking-widest">Cloud Native</span>
          <h3 className="text-4xl font-black mb-8 uppercase tracking-tighter">Arquitectura Distribuida</h3>
          
          <ul className="space-y-6">
            {[
              { icon: <Cpu size={18} />, text: 'Microservicios Independientes' },
              { icon: <Activity size={18} />, text: 'Escalabilidad Automática' },
              { icon: <Workflow size={18} />, text: 'DevOps & Entrega Continua CI/CD' },
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-6 text-blue-100">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                  {item.icon}
                </div>
                <span className="text-lg font-light">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

