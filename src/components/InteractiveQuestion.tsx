import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface InteractiveQuestionProps {
  question: string;
  options: string[];
  correctIndex?: number;
  explanation?: string;
  className?: string;
}

export function InteractiveQuestion({ question, options, correctIndex, explanation, className }: InteractiveQuestionProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  return (
    <div className={cn("bg-white rounded-3xl p-8 border border-slate-200 shadow-sm", className)}>
      <div className="flex items-start gap-4 mb-6">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
          <MessageSquare size={20} />
        </div>
        <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight leading-tight">
          Pregunta para la Audiencia: <br />
          <span className="text-blue-600">{question}</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => {
              setSelected(index);
              if (correctIndex !== undefined) setShowExplanation(true);
            }}
            className={cn(
              "p-4 rounded-2xl text-left text-sm font-bold transition-all border-2",
              selected === index
                ? (correctIndex === undefined || index === correctIndex ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100" : "bg-red-50 text-red-600 border-red-200")
                : "bg-slate-50 text-slate-600 border-transparent hover:border-slate-200"
            )}
          >
            <div className="flex justify-between items-center">
              <span>{option}</span>
              {selected === index && correctIndex === index && <CheckCircle2 size={16} />}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 pt-6 border-t border-slate-100"
          >
            <p className="text-sm text-slate-500 italic font-light">
              <span className="font-black text-blue-600 uppercase mr-2 text-[10px]">Explicación:</span>
              {explanation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
