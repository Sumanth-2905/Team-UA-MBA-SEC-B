import { motion, AnimatePresence } from "motion/react";
import { glitchVariants, hologramVariants } from "../../constants/slideVariants";

interface TransitionEffectsProps {
  isTransitioning: boolean;
  slideDirection: 'next' | 'prev';
}

export const TransitionEffects = ({ isTransitioning, slideDirection }: TransitionEffectsProps) => {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          {/* Holographic Sweep */}
          <motion.div
            className="absolute inset-0"
            variants={hologramVariants}
            initial="initial"
            animate="animate"
            exit="initial"
          />
          
          {/* Digital Glitch Lines */}
          {Array.from({ length: 8 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
              style={{ 
                top: `${(i / 8) * 100}%`,
                opacity: 0.7
              }}
              initial={{ 
                scaleX: 0, 
                x: slideDirection === 'next' ? '100%' : '-100%' 
              }}
              animate={{ 
                scaleX: [0, 1, 0], 
                x: 0,
                opacity: [0, 0.8, 0]
              }}
              transition={{ 
                duration: 0.6, 
                delay: i * 0.05,
                ease: "easeInOut" 
              }}
            />
          ))}
          
          {/* Particle Burst */}
          <div className="absolute inset-0">
            {Array.from({ length: 20 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                }}
                initial={{ 
                  scale: 0, 
                  opacity: 0,
                  x: 0,
                  y: 0
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 0.8, 0],
                  x: (Math.random() - 0.5) * 800,
                  y: (Math.random() - 0.5) * 600,
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.02,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>
          
          {/* Digital Grid Flash */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '30px 30px'
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scale: [0.8, 1.2, 0.8],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
          
          {/* Scanning Beam */}
          <motion.div
            className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-chart-2 to-transparent"
            initial={{ 
              y: slideDirection === 'next' ? '-100%' : '100vh',
              opacity: 0 
            }}
            animate={{ 
              y: slideDirection === 'next' ? '100vh' : '-100%',
              opacity: [0, 1, 1, 0]
            }}
            transition={{ 
              duration: 0.8, 
              ease: "linear",
              times: [0, 0.2, 0.8, 1]
            }}
          />
          
          {/* Corner Energy Bursts */}
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner, i) => (
            <motion.div
              key={corner}
              className={`absolute w-20 h-20 border-2 border-primary/50 ${
                corner === 'top-left' ? 'top-4 left-4' :
                corner === 'top-right' ? 'top-4 right-4' :
                corner === 'bottom-left' ? 'bottom-4 left-4' : 'bottom-4 right-4'
              }`}
              initial={{ 
                scale: 0, 
                rotate: 0, 
                opacity: 0 
              }}
              animate={{
                scale: [0, 1.5, 0],
                rotate: [0, 180, 360],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 1,
                delay: i * 0.1,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
};