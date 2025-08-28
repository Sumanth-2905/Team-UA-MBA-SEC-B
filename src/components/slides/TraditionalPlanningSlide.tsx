import { X, Brain, TrendingDown, Users } from "lucide-react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { motion } from "motion/react";

export function TraditionalPlanningSlide() {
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
            The Fragility of Traditional Planning
          </h1>
          <p className="text-xl text-chart-2 max-w-3xl mx-auto font-mono">
            Why conventional methods fail in today's volatile environment
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-destructive/30 cyber-border">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-destructive/20 rounded-lg border border-destructive/30">
                    <motion.div
                      animate={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <TrendingDown className="h-6 w-6 text-destructive" />
                    </motion.div>
                  </div>
                  <h3 className="font-semibold text-primary font-mono">Retrospective Nature</h3>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  </motion.div>
                  <span className="text-sm text-foreground/80 font-mono">Manual effort and siloed inputs</span>
                </motion.div>
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  >
                    <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  </motion.div>
                  <span className="text-sm text-foreground/80 font-mono">Backward-looking data dependency</span>
                </motion.div>
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                  >
                    <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  </motion.div>
                  <span className="text-sm text-foreground/80 font-mono">Assumes past predicts future</span>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-chart-4/30 cyber-border">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-chart-4/20 rounded-lg border border-chart-4/30">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Brain className="h-6 w-6 text-chart-4" />
                    </motion.div>
                  </div>
                  <h3 className="font-semibold text-primary font-mono">Cognitive Limitations</h3>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground/80 font-mono">Confirmation bias in analysis</span>
                </motion.div>
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground/80 font-mono">Over-optimism in forecasting</span>
                </motion.div>
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground/80 font-mono">Limited pattern recognition</span>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-chart-3/30 cyber-border">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-chart-3/20 rounded-lg border border-chart-3/30">
                    <motion.div
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Users className="h-6 w-6 text-chart-3" />
                    </motion.div>
                  </div>
                  <h3 className="font-semibold text-primary font-mono">Organizational Silos</h3>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground/80 font-mono">Departmental isolation</span>
                </motion.div>
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground/80 font-mono">Inconsistent data standards</span>
                </motion.div>
                <motion.div 
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground/80 font-mono">Slow information flow</span>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div 
          className="bg-card/30 backdrop-blur-xl rounded-xl p-8 border border-primary/20 cyber-border neon-glow"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-primary mb-6 text-center font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
            The Cost of Planning Failure
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h4 className="text-lg font-semibold text-chart-2 font-mono">Financial Impact</h4>
              <div className="space-y-3">
                <motion.div 
                  className="flex justify-between items-center p-3 bg-destructive/10 border border-destructive/30 rounded-lg backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-foreground/80 font-mono">Project Success Rate</span>
                  <span className="font-bold text-destructive font-mono">35%</span>
                </motion.div>
                <motion.div 
                  className="flex justify-between items-center p-3 bg-chart-4/10 border border-chart-4/30 rounded-lg backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-foreground/80 font-mono">Resource Waste</span>
                  <span className="font-bold text-chart-4 font-mono">High</span>
                </motion.div>
                <motion.div 
                  className="flex justify-between items-center p-3 bg-chart-5/10 border border-chart-5/30 rounded-lg backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-foreground/80 font-mono">Strategic Misalignment</span>
                  <span className="font-bold text-chart-5 font-mono">Frequent</span>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <h4 className="text-lg font-semibold text-chart-2 font-mono">Competitive Risks</h4>
              <div className="prose text-foreground/80 text-sm leading-relaxed">
                <p className="font-mono">
                  Organizations relying on traditional planning methods face:
                </p>
                <ul className="mt-3 space-y-2">
                  <motion.li 
                    className="font-mono flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.2 }}
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 neon-glow" />
                    Slower response to market changes
                  </motion.li>
                  <motion.li 
                    className="font-mono flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.3 }}
                  >
                    <div className="w-2 h-2 bg-chart-2 rounded-full mt-2 flex-shrink-0 neon-glow" />
                    Missed opportunities for innovation
                  </motion.li>
                  <motion.li 
                    className="font-mono flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.4 }}
                  >
                    <div className="w-2 h-2 bg-chart-3 rounded-full mt-2 flex-shrink-0 neon-glow" />
                    Vulnerability to agile competitors
                  </motion.li>
                  <motion.li 
                    className="font-mono flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.5 }}
                  >
                    <div className="w-2 h-2 bg-chart-4 rounded-full mt-2 flex-shrink-0 neon-glow" />
                    Erosion of market position
                  </motion.li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}