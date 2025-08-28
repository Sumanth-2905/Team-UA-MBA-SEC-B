import { AlertTriangle, Zap, Globe, Clock } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { motion } from "motion/react";

export function PlanningImperativeSlide() {
  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.23, 1, 0.320, 1] }}
        >
          <h1 className="text-5xl font-semibold text-gradient mb-6 tracking-tight">
            The Modern Planning Imperative
          </h1>
          <h2 className="text-xl text-foreground/80 font-light leading-relaxed max-w-2xl mx-auto">
            Navigating Pervasive Uncertainty in Today's Business Environment
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.0, delay: 0.3, ease: [0.23, 1, 0.320, 1] }}
          >
            <div className="glass-effect border-l-4 border-destructive/60 p-8 rounded-r-2xl cyber-border-subtle">
              <h3 className="text-xl font-semibold text-destructive mb-4 flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <AlertTriangle className="h-5 w-5" />
                </motion.div>
                The VUCA Reality
              </h3>
              <p className="text-foreground/90 leading-relaxed text-base">
                Today's business environment is characterized by unprecedented <strong className="text-primary">Volatility, 
                Uncertainty, Complexity, and Ambiguity</strong> (VUCA). This is not a temporary 
                disruption—it's the new operational normal.
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-foreground/85 leading-relaxed text-base">
                Traditional planning methodologies, designed for predictable environments, 
                are now fundamentally inadequate. They rely on:
              </p>
              
              <ul className="space-y-4">
                <motion.li 
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: [0.23, 1, 0.320, 1] }}
                >
                  <motion.div 
                    className="w-2 h-2 bg-primary rounded-full mt-2.5 flex-shrink-0 neon-glow-subtle"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <span className="text-foreground/85">Historical data analysis</span>
                </motion.li>
                <motion.li 
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.8, ease: [0.23, 1, 0.320, 1] }}
                >
                  <motion.div 
                    className="w-2 h-2 bg-chart-2 rounded-full mt-2.5 flex-shrink-0 neon-glow-subtle"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
                  />
                  <span className="text-foreground/85">Static forecasting models</span>
                </motion.li>
                <motion.li 
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1.0, ease: [0.23, 1, 0.320, 1] }}
                >
                  <motion.div 
                    className="w-2 h-2 bg-chart-3 rounded-full mt-2.5 flex-shrink-0 neon-glow-subtle"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1, ease: "easeInOut" }}
                  />
                  <span className="text-foreground/85">Institutional knowledge of managers</span>
                </motion.li>
              </ul>
            </div>
          </motion.div>

          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border-primary/30 cyber-border neon-glow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Zap className="h-6 w-6 text-primary" />
                    </motion.div>
                    <h3 className="font-semibold text-primary font-mono">Market Dynamics</h3>
                  </div>
                  <p className="text-foreground/80 text-sm font-mono">
                    Sudden shifts in consumer behavior driven by social media, 
                    unforeseen supply chain shocks
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border-chart-3/30 cyber-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      animate={{ rotateY: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                      <Globe className="h-6 w-6 text-chart-3" />
                    </motion.div>
                    <h3 className="font-semibold text-chart-3 font-mono">Global Disruption</h3>
                  </div>
                  <p className="text-foreground/80 text-sm font-mono">
                    Anomalous weather patterns, geopolitical instability, 
                    technology disruption
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border-chart-4/30 cyber-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    >
                      <Clock className="h-6 w-6 text-chart-4" />
                    </motion.div>
                    <h3 className="font-semibold text-chart-4 font-mono">Speed of Change</h3>
                  </div>
                  <p className="text-foreground/80 text-sm font-mono">
                    Accelerating pace of business cycles, 
                    compressed decision-making windows
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div 
              className="bg-card/60 backdrop-blur-xl border border-primary/30 p-6 rounded-lg text-center cyber-border neon-glow"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="text-3xl font-bold mb-2 text-destructive font-mono"
                animate={{ 
                  textShadow: [
                    '0 0 10px rgba(255, 51, 102, 0.5)',
                    '0 0 20px rgba(255, 51, 102, 0.8)',
                    '0 0 10px rgba(255, 51, 102, 0.5)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                35%
              </motion.div>
              <div className="text-sm text-muted-foreground font-mono">
                Success rate of traditional planning methods
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}