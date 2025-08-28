import { Building2, Brain, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";

export function TitleSlide() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-8">
      <div className="max-w-5xl mx-auto text-center px-8">
        {/* Team Name Section */}
        <motion.div 
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.23, 1, 0.320, 1] }}
        >
          <div className="flex items-center gap-3 px-6 py-3 glass-effect text-primary rounded-xl cyber-border-subtle neon-glow-subtle">
            <Users className="h-5 w-5" />
            <span className="text-base font-medium tracking-wide">Team: Unexpected Allies</span>
          </div>
        </motion.div>

        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.23, 1, 0.320, 1] }}
        >
          <div className="flex items-center gap-6 px-8 py-4 glass-effect rounded-2xl cyber-border-subtle">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              <Brain className="h-7 w-7 text-primary" />
            </motion.div>
            <Building2 className="h-7 w-7 text-chart-2" />
            <TrendingUp className="h-7 w-7 text-chart-3" />
          </div>
        </motion.div>
        
        <motion.h1 
          className="text-6xl font-semibold mb-6 leading-tight tracking-tight text-gradient"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.5, ease: [0.23, 1, 0.320, 1] }}
        >
          Application of AI in Planning
        </motion.h1>
        
        <motion.h2 
          className="text-2xl text-foreground/80 mb-12 font-light leading-relaxed max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.7, ease: [0.23, 1, 0.320, 1] }}
        >
          Leveraging AI for Strategic Advantage in Management Planning
        </motion.h2>
        
        <motion.div 
          className="glass-effect rounded-2xl p-10 max-w-3xl mx-auto cyber-border-subtle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.9, ease: [0.23, 1, 0.320, 1] }}
        >
          <h3 className="text-2xl font-semibold text-primary mb-6 tracking-tight">
            The Predictive Enterprise Framework
          </h3>
          
          <p className="text-lg text-foreground/90 mb-8 leading-relaxed">
            A comprehensive framework for transforming traditional reactive planning into 
            AI-powered predictive strategy for modern business environments
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <motion.div 
              className="flex flex-col items-center gap-3 p-4 glass-effect rounded-xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <div className="w-3 h-3 bg-primary rounded-full neon-glow-subtle"></div>
              <span className="text-foreground/80 font-medium text-center">Strategic Planning</span>
            </motion.div>
            <motion.div 
              className="flex flex-col items-center gap-3 p-4 glass-effect rounded-xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <div className="w-3 h-3 bg-chart-2 rounded-full neon-glow-subtle"></div>
              <span className="text-foreground/80 font-medium text-center">AI Implementation</span>
            </motion.div>
            <motion.div 
              className="flex flex-col items-center gap-3 p-4 glass-effect rounded-xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <div className="w-3 h-3 bg-chart-3 rounded-full neon-glow-subtle"></div>
              <span className="text-foreground/80 font-medium text-center">Business Transformation</span>
            </motion.div>
          </div>
        </motion.div>
        
        <motion.div 
          className="mt-16 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 1.7, ease: [0.23, 1, 0.320, 1] }}
        >
          <p className="tracking-wide">Management Consulting Research • 2024 • AI Enhanced</p>
        </motion.div>
      </div>
    </div>
  );
}