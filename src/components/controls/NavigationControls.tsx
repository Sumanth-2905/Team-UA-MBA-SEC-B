import { motion } from "motion/react";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight, Play, Cpu, Brain } from "lucide-react";

interface NavigationControlsProps {
  currentSlide: number;
  totalSlides: number;
  presentationMode: boolean;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onTogglePresentationMode: () => void;
}

export const NavigationControls = ({ 
  currentSlide, 
  totalSlides, 
  presentationMode, 
  onPrevSlide, 
  onNextSlide, 
  onTogglePresentationMode 
}: NavigationControlsProps) => {
  return (
    <>
      {/* Slide Navigation Controls - Bottom corners */}
      <motion.div 
        className={`fixed bottom-6 left-6 z-50 flex gap-3 ${presentationMode ? 'opacity-30 hover:opacity-100' : ''} transition-all duration-300`}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant="outline"
            size="sm"
            onClick={onPrevSlide}
            disabled={currentSlide === 0}
            className="bg-card/80 border-primary/30 backdrop-blur-md cyber-border neon-glow hover:bg-primary/20 transition-all duration-300"
          >
            <ChevronLeft className="h-4 w-4 text-primary" />
          </Button>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant="outline"
            size="sm"
            onClick={onNextSlide}
            disabled={currentSlide === totalSlides - 1}
            className="bg-card/80 border-primary/30 backdrop-blur-md cyber-border neon-glow hover:bg-primary/20 transition-all duration-300"
          >
            <ChevronRight className="h-4 w-4 text-primary" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Presentation Mode Controls */}
      {presentationMode && (
        <>
          {/* Exit Presentation Button */}
          <motion.div 
            className="fixed top-6 right-6 z-50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={onTogglePresentationMode}
                className="bg-card/80 border-primary/30 backdrop-blur-md cyber-border neon-glow hover:bg-primary/20 transition-all duration-300"
              >
                <Play className="h-4 w-4 mr-2 text-primary" />
                <span className="text-primary">Exit</span>
              </Button>
            </motion.div>
          </motion.div>

          {/* AI Progress Indicator */}
          <motion.div 
            className="fixed bottom-6 right-6 z-50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="bg-card/80 border border-primary/30 backdrop-blur-md rounded-lg px-4 py-2 cyber-border neon-glow">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Cpu className="h-4 w-4 text-primary" />
                </motion.div>
                <span className="text-sm text-primary font-mono">
                  {String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                </span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Brain className="h-4 w-4 text-primary" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
};