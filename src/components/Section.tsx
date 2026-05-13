import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface SectionProps {
  children: ReactNode;
  id: string;
  className?: string;
  containerClassName?: string;
}

export function Section({ children, id, className, containerClassName }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden flex items-center justify-center py-24 px-10 md:px-20",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={cn("w-full max-w-7xl mx-auto z-10", containerClassName)}
      >
        {children}
      </motion.div>
    </section>
  );
}
