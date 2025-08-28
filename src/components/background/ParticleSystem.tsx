import { motion } from "motion/react";

export const ParticleSystem = () => {
  const particles = Array.from({ length: 80 }, (_, i) => (
    <motion.div
      key={i}
      className="absolute w-1 h-1 bg-primary rounded-full"
      initial={{ 
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
        y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
        opacity: 0.1 + Math.random() * 0.4
      }}
      animate={{
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
        y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
        opacity: [0.1, 0.8, 0.1],
        scale: [1, 1.5, 1],
      }}
      transition={{
        duration: 12 + Math.random() * 25,
        repeat: Infinity,
        ease: "linear"
      }}
    />
  ));
  
  return <div className="fixed inset-0 pointer-events-none z-0">{particles}</div>;
};