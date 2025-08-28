import { motion } from "motion/react";
import { ParticleSystem } from "./ParticleSystem";
import { MatrixRain } from "./MatrixRain";

export const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 z-0 bg-background">
      <ParticleSystem />
      <MatrixRain />
      
      {/* Enhanced Holographic Grid Lines */}
      <motion.div 
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
        animate={{
          backgroundPosition: ['0px 0px', '60px 60px'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Multiple Scanning Lines */}
      <motion.div
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent"
        animate={{ y: [0, typeof window !== 'undefined' ? window.innerHeight : 1080] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
          delay: 1
        }}
      />
      <motion.div
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-chart-2 to-transparent"
        animate={{ y: [0, typeof window !== 'undefined' ? window.innerHeight : 1080] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "linear",
          delay: 3
        }}
      />
      
      {/* Pulsing Corner Elements */}
      <motion.div
        className="absolute top-4 left-4 w-8 h-8 border-2 border-primary/50"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-4 right-4 w-8 h-8 border-2 border-chart-2/50 rounded-full"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-4 left-4 w-6 h-6 bg-chart-3/30"
        animate={{ 
          rotate: [0, 180, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-4 right-4 w-6 h-6 border border-primary/40 rotate-45"
        animate={{ 
          rotate: [45, 225, 45],
          borderColor: ['rgba(0, 212, 255, 0.4)', 'rgba(100, 255, 218, 0.6)', 'rgba(0, 212, 255, 0.4)']
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </div>
  );
};