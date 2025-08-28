import { ArrowRight, Brain, Users, Zap, Target } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { motion } from "motion/react";

export function AISolutionSlide() {
  return (
    <div className="min-h-screen pt-8 pb-8">
      <div className="max-w-6xl mx-auto px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-primary mb-4 font-mono" style={{ textShadow: '0 0 15px rgba(0, 212, 255, 0.4)' }}>
            The AI Solution Framework
          </h1>
          <p className="text-xl text-chart-2 font-mono">
            From Reactive to Predictive Enterprise
          </p>
        </motion.div>

        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-card/40 backdrop-blur-xl rounded-xl p-8 border border-primary/20 cyber-border neon-glow">
            <h2 className="text-2xl font-bold text-center mb-8 text-primary font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
              Paradigm Shift: Reactive → Predictive
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="bg-destructive/20 border border-destructive/30 rounded-full p-6 mx-auto mb-4 w-20 h-20 flex items-center justify-center backdrop-blur-md">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Target className="h-8 w-8 text-destructive" />
                  </motion.div>
                </div>
                <h3 className="font-semibold text-destructive mb-2 font-mono">Traditional</h3>
                <p className="text-sm text-foreground/80 font-mono">
                  Reactive posture, perpetually catching up with events
                </p>
              </motion.div>
              
              <motion.div 
                className="flex justify-center"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowRight className="h-12 w-12 text-primary neon-glow" />
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="bg-chart-2/20 border border-chart-2/30 rounded-full p-6 mx-auto mb-4 w-20 h-20 flex items-center justify-center backdrop-blur-md">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Brain className="h-8 w-8 text-chart-2" />
                  </motion.div>
                </div>
                <h3 className="font-semibold text-chart-2 mb-2 font-mono">AI-Powered</h3>
                <p className="text-sm text-foreground/80 font-mono">
                  Predictive stance, anticipating and shaping future outcomes
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-primary/30 cyber-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Zap className="h-6 w-6 text-primary" />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-primary font-mono">AI Capabilities</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <motion.div 
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="font-mono text-foreground/80">Process vast quantities of structured & unstructured data</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.7 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-2 rounded-full mt-2 flex-shrink-0 neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                      />
                      <span className="font-mono text-foreground/80">Analyze at velocity and scale beyond human capability</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.8 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-3 rounded-full mt-2 flex-shrink-0 neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                      />
                      <span className="font-mono text-foreground/80">Convert data from passive record to strategic asset</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.9 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-4 rounded-full mt-2 flex-shrink-0 neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                      />
                      <span className="font-mono text-foreground/80">Forecast future with increasing accuracy</span>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-chart-3/30 cyber-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Users className="h-6 w-6 text-chart-3" />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-chart-3 font-mono">Human-AI Collaboration</h3>
                  </div>
                  <div className="space-y-4">
                    <motion.div 
                      className="bg-chart-3/10 border border-chart-3/30 p-4 rounded-lg backdrop-blur-md"
                      whileHover={{ scale: 1.02 }}
                    >
                      <h4 className="font-medium text-chart-3 mb-2 font-mono">AI Augments, Not Replaces</h4>
                      <p className="text-sm text-foreground/80 font-mono">
                        Acts as an "intelligent assistant" or "thinking partner" to enhance human capabilities
                      </p>
                    </motion.div>
                    
                    <div className="grid grid-cols-1 gap-3">
                      <div className="text-sm font-mono">
                        <strong className="text-primary">AI Handles:</strong> <span className="text-foreground/80">Data processing, pattern recognition, scenario modeling</span>
                      </div>
                      <div className="text-sm font-mono">
                        <strong className="text-chart-2">Humans Focus:</strong> <span className="text-foreground/80">Strategy, creativity, stakeholder engagement, leadership</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.div 
              className="bg-card/40 backdrop-blur-xl rounded-xl p-6 border border-primary/20 cyber-border"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold text-primary mb-6 text-center font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
                Data Transformation
              </h3>
              
              <div className="space-y-4">
                <motion.div 
                  className="bg-muted/20 border border-muted/30 p-4 rounded-lg backdrop-blur-md"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <h4 className="font-semibold text-muted-foreground mb-2 font-mono">Traditional Data</h4>
                  <div className="text-sm text-foreground/80 space-y-1 font-mono">
                    <p>• Historical sales records</p>
                    <p>• Quarterly reports</p>
                    <p>• Static forecasts</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="text-center py-2"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight className="h-6 w-6 text-primary mx-auto neon-glow" />
                </motion.div>
                
                <motion.div 
                  className="bg-primary/10 border border-primary/30 p-4 rounded-lg backdrop-blur-md"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                >
                  <h4 className="font-semibold text-primary mb-2 font-mono">AI-Enhanced Data</h4>
                  <div className="text-sm text-foreground/80 space-y-1 font-mono">
                    <p>• Real-time market signals</p>
                    <p>• Social media sentiment</p>
                    <p>• Weather & economic indicators</p>
                    <p>• Competitor intelligence</p>
                    <p>• Predictive models</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-gradient-to-r from-chart-2/20 to-chart-3/20 backdrop-blur-xl border border-chart-2/30 rounded-xl p-6 cyber-border neon-glow"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <h3 className="text-xl font-bold mb-4 text-center text-chart-2 font-mono" style={{ textShadow: '0 0 10px rgba(100, 255, 218, 0.4)' }}>Key Benefits</h3>
              <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                <div className="space-y-2">
                  <motion.div 
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.3 }}
                  >
                    <div className="w-2 h-2 bg-chart-2 rounded-full mt-2 flex-shrink-0 neon-glow" />
                    <span className="text-foreground/90">Faster decision-making</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.4 }}
                  >
                    <div className="w-2 h-2 bg-chart-3 rounded-full mt-2 flex-shrink-0 neon-glow" />
                    <span className="text-foreground/90">Higher forecast accuracy</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.5 }}
                  >
                    <div className="w-2 h-2 bg-chart-4 rounded-full mt-2 flex-shrink-0 neon-glow" />
                    <span className="text-foreground/90">Proactive risk management</span>
                  </motion.div>
                </div>
                <div className="space-y-2">
                  <motion.div 
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.6 }}
                  >
                    <div className="w-2 h-2 bg-chart-5 rounded-full mt-2 flex-shrink-0 neon-glow" />
                    <span className="text-foreground/90">Reduced operational costs</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.7 }}
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 neon-glow" />
                    <span className="text-foreground/90">Enhanced agility</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.8 }}
                  >
                    <div className="w-2 h-2 bg-chart-2 rounded-full mt-2 flex-shrink-0 neon-glow" />
                    <span className="text-foreground/90">Competitive advantage</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}