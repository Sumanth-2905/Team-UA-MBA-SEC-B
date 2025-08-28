import { Lightbulb, Database, Rocket, Users, CheckCircle, ArrowRight, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { motion } from "motion/react";

export function RecommendationsSlide() {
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
            Implementation Recommendations
          </h1>
          <h2 className="text-2xl text-chart-2 font-light font-mono">
            A Three-Step Approach to Transformation
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-primary/30 cyber-border h-full">
              <CardHeader className="text-center pb-4">
                <div className="bg-primary/20 border border-primary/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center backdrop-blur-md">
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Lightbulb className="h-8 w-8 text-primary" />
                  </motion.div>
                </div>
                <CardTitle className="text-xl text-primary font-mono">
                  Step 1: Get Smart & Build Foundation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <motion.div 
                  className="bg-primary/10 border border-primary/30 p-4 rounded-lg backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="font-semibold text-primary mb-2 font-mono">Leadership Education</h4>
                  <p className="text-sm text-foreground/80 font-mono">
                    Executives must understand AI fundamentals to envision strategic possibilities
                  </p>
                </motion.div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-chart-2 font-mono">Data Foundation Priorities</h4>
                  <div className="space-y-2 text-sm">
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <CheckCircle className="h-4 w-4 text-chart-2" />
                      </motion.div>
                      <span className="text-foreground/80 font-mono">Break down organizational silos</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                      >
                        <CheckCircle className="h-4 w-4 text-chart-2" />
                      </motion.div>
                      <span className="text-foreground/80 font-mono">Establish data governance policies</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                      >
                        <CheckCircle className="h-4 w-4 text-chart-2" />
                      </motion.div>
                      <span className="text-foreground/80 font-mono">Ensure data quality & integrity</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.7 }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                      >
                        <CheckCircle className="h-4 w-4 text-chart-2" />
                      </motion.div>
                      <span className="text-foreground/80 font-mono">Create unified data repository</span>
                    </motion.div>
                  </div>
                </div>

                <motion.div 
                  className="bg-chart-5/10 border-l-4 border-chart-5 p-3 backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-sm text-foreground/80 font-mono">
                    <strong className="text-chart-5">Key Insight:</strong> AI predictions are only as good as training data quality
                  </p>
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
            <Card className="bg-card/40 backdrop-blur-xl border border-chart-2/30 cyber-border h-full">
              <CardHeader className="text-center pb-4">
                <div className="bg-chart-2/20 border border-chart-2/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center backdrop-blur-md">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Rocket className="h-8 w-8 text-chart-2" />
                  </motion.div>
                </div>
                <CardTitle className="text-xl text-chart-2 font-mono">
                  Step 2: Start with High-Impact Use Case
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <motion.div 
                  className="bg-chart-2/10 border border-chart-2/30 p-4 rounded-lg backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="font-semibold text-chart-2 mb-2 font-mono">Focused Implementation</h4>
                  <p className="text-sm text-foreground/80 font-mono">
                    Begin with specific, pressing problems where ROI is clear and measurable
                  </p>
                </motion.div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-chart-3 font-mono">Ideal Starting Points</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <motion.div 
                      className="bg-card/60 border border-primary/20 p-3 rounded text-center text-sm backdrop-blur-md font-mono"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 212, 255, 0.3)' }}
                    >
                      Demand Forecasting
                    </motion.div>
                    <motion.div 
                      className="bg-card/60 border border-chart-2/20 p-3 rounded text-center text-sm backdrop-blur-md font-mono"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(100, 255, 218, 0.3)' }}
                    >
                      Inventory Optimization
                    </motion.div>
                    <motion.div 
                      className="bg-card/60 border border-chart-3/20 p-3 rounded text-center text-sm backdrop-blur-md font-mono"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(187, 134, 252, 0.3)' }}
                    >
                      Logistics Planning
                    </motion.div>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Target className="h-4 w-4 text-chart-2" />
                    </motion.div>
                    <span className="text-foreground/80 font-mono">Quantifiable wins build momentum</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.9 }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                    >
                      <Target className="h-4 w-4 text-chart-2" />
                    </motion.div>
                    <span className="text-foreground/80 font-mono">Demonstrates value to skeptics</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.0 }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                    >
                      <Target className="h-4 w-4 text-chart-2" />
                    </motion.div>
                    <span className="text-foreground/80 font-mono">Secures buy-in for wider adoption</span>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-chart-3/30 cyber-border h-full">
              <CardHeader className="text-center pb-4">
                <div className="bg-chart-3/20 border border-chart-3/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center backdrop-blur-md">
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Users className="h-8 w-8 text-chart-3" />
                  </motion.div>
                </div>
                <CardTitle className="text-xl text-chart-3 font-mono">
                  Step 3: Foster Human-AI Collaboration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <motion.div 
                  className="bg-chart-3/10 border border-chart-3/30 p-4 rounded-lg backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <h4 className="font-semibold text-chart-3 mb-2 font-mono">Cultural Transformation</h4>
                  <p className="text-sm text-foreground/80 font-mono">
                    Success requires mastering collaboration between humans and AI systems
                  </p>
                </motion.div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-chart-4 font-mono">Essential Training Areas</h4>
                  <div className="space-y-2 text-sm">
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.1 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-3 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="text-foreground/80 font-mono">Interpreting AI outputs</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.2 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-4 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                      />
                      <span className="text-foreground/80 font-mono">Questioning AI recommendations</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.3 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-5 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                      />
                      <span className="text-foreground/80 font-mono">Synthesizing AI insights with domain expertise</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.4 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-primary rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                      />
                      <span className="text-foreground/80 font-mono">Cross-functional team collaboration</span>
                    </motion.div>
                  </div>
                </div>

                <motion.div 
                  className="bg-chart-4/10 border border-chart-4/30 p-3 rounded-lg backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-sm text-foreground/80 font-mono">
                    <strong className="text-chart-4">Cross-functional pods:</strong> Business leaders + functional experts + AI specialists
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="bg-card/40 backdrop-blur-xl border border-primary/20 rounded-xl p-8 cyber-border">
            <h3 className="text-2xl font-bold text-primary mb-6 text-center font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
              Implementation Success Flow
            </h3>
            
            <div className="flex items-center justify-center gap-6 mb-8">
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.1 }}
              >
                <motion.div 
                  className="bg-primary/20 border border-primary/30 backdrop-blur-md p-4 rounded-lg mb-2 w-20 h-20 flex items-center justify-center"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Database className="h-8 w-8 text-primary" />
                </motion.div>
                <div className="text-sm font-medium font-mono text-primary">Foundation</div>
                <div className="text-xs text-foreground/60 font-mono">Data & Leadership</div>
              </motion.div>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowRight className="h-6 w-6 text-primary neon-glow" />
              </motion.div>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.1 }}
              >
                <motion.div 
                  className="bg-chart-2/20 border border-chart-2/30 backdrop-blur-md p-4 rounded-lg mb-2 w-20 h-20 flex items-center justify-center"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  <Target className="h-8 w-8 text-chart-2" />
                </motion.div>
                <div className="text-sm font-medium font-mono text-chart-2">Quick Wins</div>
                <div className="text-xs text-foreground/60 font-mono">High-impact use case</div>
              </motion.div>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                <ArrowRight className="h-6 w-6 text-chart-2 neon-glow" />
              </motion.div>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.1 }}
              >
                <motion.div 
                  className="bg-chart-3/20 border border-chart-3/30 backdrop-blur-md p-4 rounded-lg mb-2 w-20 h-20 flex items-center justify-center"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  <Users className="h-8 w-8 text-chart-3" />
                </motion.div>
                <div className="text-sm font-medium font-mono text-chart-3">Scale</div>
                <div className="text-xs text-foreground/60 font-mono">Culture & collaboration</div>
              </motion.div>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <ArrowRight className="h-6 w-6 text-chart-3 neon-glow" />
              </motion.div>
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.1 }}
              >
                <motion.div 
                  className="bg-gradient-to-r from-chart-4/20 to-destructive/20 border border-chart-4/30 backdrop-blur-md p-4 rounded-lg mb-2 w-20 h-20 flex items-center justify-center"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                >
                  <Rocket className="h-8 w-8 text-chart-4" />
                </motion.div>
                <div className="text-sm font-medium font-mono text-chart-4">Transform</div>
                <div className="text-xs text-foreground/60 font-mono">Predictive enterprise</div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div 
            className="bg-card/40 backdrop-blur-xl border border-primary/20 rounded-xl p-6 cyber-border"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl font-bold text-primary mb-4 font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>Future Differentiators</h3>
            <div className="space-y-4">
              <motion.div 
                className="bg-primary/10 border-l-4 border-primary p-4 backdrop-blur-md"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="font-semibold text-primary mb-2 font-mono">Unique Data Ecosystem</h4>
                <p className="text-sm text-foreground/80 font-mono">
                  Proprietary signals from customers, operations, and markets that competitors cannot access
                </p>
              </motion.div>
              
              <motion.div 
                className="bg-chart-2/10 border-l-4 border-chart-2 p-4 backdrop-blur-md"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="font-semibold text-chart-2 mb-2 font-mono">Human AI Collaborators</h4>
                <p className="text-sm text-foreground/80 font-mono">
                  Skilled professionals who excel at asking novel questions and extracting AI value
                </p>
              </motion.div>

              <motion.div 
                className="text-center py-4"
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-sm text-foreground/60 mb-2 font-mono">Sustainable competitive advantage through</div>
                <motion.div 
                  className="font-bold text-primary font-mono"
                  animate={{ 
                    textShadow: [
                      '0 0 5px rgba(0, 212, 255, 0.5)',
                      '0 0 10px rgba(0, 212, 255, 0.8)',
                      '0 0 5px rgba(0, 212, 255, 0.5)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Data Quality × Human Creativity
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-card/60 backdrop-blur-xl border border-primary/30 rounded-xl p-6 cyber-border neon-glow"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl font-bold mb-4 text-primary font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>Key Success Factors</h3>
            <div className="space-y-4">
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.2 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CheckCircle className="h-5 w-5 text-chart-2 mt-1 flex-shrink-0" />
                </motion.div>
                <div>
                  <div className="font-medium text-foreground font-mono">Executive Commitment</div>
                  <div className="text-sm text-foreground/80 font-mono">Leadership must champion transformation</div>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.3 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                >
                  <CheckCircle className="h-5 w-5 text-chart-2 mt-1 flex-shrink-0" />
                </motion.div>
                <div>
                  <div className="font-medium text-foreground font-mono">Data Quality Investment</div>
                  <div className="text-sm text-foreground/80 font-mono">Foundation determines AI effectiveness</div>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.4 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                >
                  <CheckCircle className="h-5 w-5 text-chart-2 mt-1 flex-shrink-0" />
                </motion.div>
                <div>
                  <div className="font-medium text-foreground font-mono">Change Management</div>
                  <div className="text-sm text-foreground/80 font-mono">Cultural adaptation is crucial for success</div>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.5 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                >
                  <CheckCircle className="h-5 w-5 text-chart-2 mt-1 flex-shrink-0" />
                </motion.div>
                <div>
                  <div className="font-medium text-foreground font-mono">Phased Implementation</div>
                  <div className="text-sm text-foreground/80 font-mono">Build momentum with early wins</div>
                </div>
              </motion.div>
            </div>

            <motion.div 
              className="mt-6 pt-6 border-t border-primary/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              <div className="text-center">
                <motion.div 
                  className="text-lg font-bold mb-2 text-primary font-mono"
                  animate={{ 
                    textShadow: [
                      '0 0 5px rgba(0, 212, 255, 0.5)',
                      '0 0 15px rgba(0, 212, 255, 0.8)',
                      '0 0 5px rgba(0, 212, 255, 0.5)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  The Transformation Imperative
                </motion.div>
                <div className="text-sm text-foreground/90 font-mono">
                  Risk of thoughtful implementation &lt; Risk of inaction
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}