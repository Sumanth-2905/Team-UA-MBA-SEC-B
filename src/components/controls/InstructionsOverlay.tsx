import { motion } from "motion/react";
import { Zap, Cpu, Brain } from "lucide-react";

export const InstructionsOverlay = () => {
  return (
    <motion.div 
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.5 }}
    >
      <div className="bg-card/80 border border-primary/30 backdrop-blur-md rounded-lg px-6 py-3 cyber-border">
        <div className="flex items-center gap-6 text-xs font-mono">
          <motion.div 
            className="flex items-center gap-2"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Zap className="h-3 w-3 text-primary" />
            <span className="text-primary">← → Navigate</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            <Cpu className="h-3 w-3 text-chart-2" />
            <span className="text-primary">F5 Present</span>
          </motion.div>
          <motion.div 
            className="flex items-center gap-2"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            <Brain className="h-3 w-3 text-chart-3" />
            <span className="text-primary">AI Enhanced</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};