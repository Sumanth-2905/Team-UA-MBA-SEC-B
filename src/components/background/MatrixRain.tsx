import { motion } from "motion/react";

export const MatrixRain = () => {
  const columns = Array.from({ length: 30 }, (_, i) => (
    <motion.div
      key={i}
      className="absolute top-0 text-primary/15 text-xs font-mono select-none"
      style={{ left: `${(i / 30) * 100}%` }}
      initial={{ y: -200 }}
      animate={{ y: (typeof window !== 'undefined' ? window.innerHeight : 1080) + 200 }}
      transition={{
        duration: 2 + Math.random() * 6,
        repeat: Infinity,
        delay: Math.random() * 3,
        ease: "linear"
      }}
    >
      {Array.from({ length: 25 }, () => 
        String.fromCharCode(0x30A0 + Math.random() * 96)
      ).join('\n')}
    </motion.div>
  ));
  
  return <div className="fixed inset-0 pointer-events-none z-0 opacity-20">{columns}</div>;
};