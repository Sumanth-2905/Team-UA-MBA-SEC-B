import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { motion } from "motion/react";
import { Brain, Zap, Activity } from "lucide-react";

interface NavigationProps {
  slides: Array<{ id: string; title: string; component: any }>;
  currentSlide: number;
  onNavigate: (index: number) => void;
}

export function Navigation({ slides, currentSlide, onNavigate }: NavigationProps) {
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-primary/15"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.0, ease: [0.23, 1, 0.320, 1] }}
    >
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section - Progress */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>
          
          <div className="relative w-48">
            <Progress 
              value={progress} 
              className="h-1.5 bg-muted/20 border border-primary/15 rounded-full overflow-hidden" 
            />
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-chart-2 to-chart-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.320, 1] }}
              style={{
                boxShadow: '0 0 8px rgba(0, 212, 255, 0.3), inset 0 0 8px rgba(100, 255, 218, 0.2)'
              }}
            />
          </div>
        </div>
        
        {/* Center Section - Navigation Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          {slides.map((slide, index) => (
            <motion.div
              key={slide.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={index === currentSlide ? "default" : "ghost"}
                size="sm"
                onClick={() => onNavigate(index)}
                className={`text-xs transition-all duration-400 ${
                  index === currentSlide 
                    ? 'bg-primary/90 text-primary-foreground neon-glow-subtle border border-primary/40' 
                    : 'text-primary/60 hover:text-primary hover:bg-primary/8 border border-transparent hover:border-primary/20'
                }`}
              >
                <span className="font-medium">{slide.title}</span>
              </Button>
            </motion.div>
          ))}
        </div>
        
        {/* Right Section - Title */}
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-primary tracking-wide">
            AI PLANNING SYSTEM
          </span>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          >
            <Zap className="h-4 w-4 text-chart-2" />
          </motion.div>
        </div>
      </div>
      
      {/* Subtle Animated Border Line */}
      <motion.div
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent w-full"
        animate={{ 
          scaleX: [0, 1, 0],
          opacity: [0, 0.6, 0]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.div>
  );
}