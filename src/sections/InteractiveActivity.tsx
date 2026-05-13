import { motion } from 'motion/react';
import { InteractiveQuestion } from '../components/InteractiveQuestion';
import { Crossword } from '../components/Crossword';
import { Gamepad2, Brain, Zap, Target } from 'lucide-react';

export function InteractiveActivity() {
  return (
    <div className="w-full flex flex-col gap-24">
      <div className="text-center w-full space-y-4 px-6 lg:px-0">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
          Actividad Interactiva
        </div>
        <h2 className="text-[48px] md:text-[84px] font-black leading-[0.9] tracking-tighter text-slate-900 uppercase">
          Actividad <br />
          <span className="text-purple-600">Interactiva</span>
        </h2>
        <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
          Es momento de poner a prueba lo aprendido. ¿Están listos para liderar la transformación?
        </p>
      </div>

      <div className="w-full grid grid-cols-1 gap-12">
        <Crossword />
      </div>
    </div>
  );
}
