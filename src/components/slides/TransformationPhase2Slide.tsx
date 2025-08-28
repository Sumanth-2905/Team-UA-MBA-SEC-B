import { Map, Shield, Zap, Target, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { motion } from "motion/react";

export function TransformationPhase2Slide() {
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
            GCD Transformation: Phase 2
          </h1>
          <h2 className="text-2xl text-chart-3 font-light font-mono">
            Enabling Agile Strategy & Proactive Risk Mitigation
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-chart-3/30 cyber-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-chart-3 font-mono">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Map className="h-6 w-6" />
                    </motion.div>
                    AI-Powered Strategic Planning
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div 
                    className="bg-chart-3/10 border border-chart-3/30 p-4 rounded-lg backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <h4 className="font-semibold text-chart-3 mb-3 font-mono">Scenario Analysis Platform</h4>
                    <p className="text-sm text-foreground/80 mb-3 font-mono">
                      Modeling thousands of potential outcomes for new product launch
                    </p>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between font-mono">
                        <span className="text-foreground/80">Raw material cost variance:</span>
                        <span className="font-medium text-chart-4">10-30%</span>
                      </div>
                      <div className="flex justify-between font-mono">
                        <span className="text-foreground/80">Demand shift simulation:</span>
                        <span className="font-medium text-chart-5">15-40%</span>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="bg-destructive/10 border-l-4 border-destructive p-4 backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <AlertCircle className="h-4 w-4 text-destructive" />
                      </motion.div>
                      <span className="font-semibold text-destructive font-mono">Critical Vulnerability Identified</span>
                    </div>
                    <p className="text-sm text-foreground/80 font-mono">
                      Combination of reduced government subsidies + material cost spikes 
                      poses highest risk to launch profitability
                    </p>
                  </motion.div>

                  <motion.div 
                    className="bg-chart-2/10 border-l-4 border-chart-2 p-4 backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <CheckCircle2 className="h-4 w-4 text-chart-2" />
                      </motion.div>
                      <span className="font-semibold text-chart-2 font-mono">Proactive Mitigation</span>
                    </div>
                    <div className="text-sm text-foreground/80 space-y-1 font-mono">
                      <motion.div 
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.6 }}
                      >
                        <div className="w-1 h-1 bg-chart-2 rounded-full neon-glow" />
                        Supplier base diversification
                      </motion.div>
                      <motion.div 
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.7 }}
                      >
                        <div className="w-1 h-1 bg-chart-3 rounded-full neon-glow" />
                        Material price hedging strategy
                      </motion.div>
                      <motion.div 
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.8 }}
                      >
                        <div className="w-1 h-1 bg-chart-4 rounded-full neon-glow" />
                        Pre-validated risk response plan
                      </motion.div>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-chart-4/30 cyber-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-chart-4 font-mono">
                    <motion.div
                      animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Shield className="h-6 w-6" />
                    </motion.div>
                    Real-Time Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div 
                      className="bg-primary/10 border border-primary/30 p-4 rounded-lg text-center backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 15, -15, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                      </motion.div>
                      <h4 className="font-semibold text-primary mb-1 font-mono">Supply Chain</h4>
                      <p className="text-xs text-foreground/80 font-mono">
                        Predictive analytics for disruption detection
                      </p>
                    </motion.div>
                    <motion.div 
                      className="bg-chart-2/10 border border-chart-2/30 p-4 rounded-lg text-center backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 15, -15, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Zap className="h-8 w-8 text-chart-2 mx-auto mb-2" />
                      </motion.div>
                      <h4 className="font-semibold text-chart-2 mb-1 font-mono">Financial</h4>
                      <p className="text-xs text-foreground/80 font-mono">
                        Real-time transaction monitoring
                      </p>
                    </motion.div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-chart-5 font-mono">Continuous Monitoring</h4>
                    <div className="space-y-2 text-sm">
                      <motion.div 
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.6 }}
                      >
                        <motion.div 
                          className="w-2 h-2 bg-primary rounded-full neon-glow"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <span className="text-foreground/80 font-mono">Supplier data analysis</span>
                      </motion.div>
                      <motion.div 
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.7 }}
                      >
                        <motion.div 
                          className="w-2 h-2 bg-chart-2 rounded-full neon-glow"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                        />
                        <span className="text-foreground/80 font-mono">Shipping lane monitoring</span>
                      </motion.div>
                      <motion.div 
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.8 }}
                      >
                        <motion.div 
                          className="w-2 h-2 bg-chart-3 rounded-full neon-glow"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                        />
                        <span className="text-foreground/80 font-mono">Geopolitical risk tracking</span>
                      </motion.div>
                      <motion.div 
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.9 }}
                      >
                        <motion.div 
                          className="w-2 h-2 bg-chart-4 rounded-full neon-glow"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                        />
                        <span className="text-foreground/80 font-mono">Payment anomaly detection</span>
                      </motion.div>
                    </div>
                  </div>

                  <motion.div 
                    className="bg-card/60 border border-primary/20 p-4 rounded-lg backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <h4 className="font-semibold text-primary mb-2 font-mono">ML-Powered Detection</h4>
                    <p className="text-sm text-foreground/80 font-mono">
                      Machine learning algorithms flag anomalous patterns suggesting 
                      fraudulent activity, integrated with existing financial infrastructure
                    </p>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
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
              Phase 2 Results
            </h3>
            
            <div className="grid md:grid-cols-4 gap-6">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-gradient-to-r from-primary/20 to-primary/30 backdrop-blur-xl border border-primary/40 p-6 rounded-lg mb-3 cyber-border">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-primary" />
                  </motion.div>
                  <motion.div 
                    className="text-2xl font-bold text-primary font-mono"
                    animate={{ 
                      textShadow: [
                        '0 0 10px rgba(0, 212, 255, 0.5)',
                        '0 0 20px rgba(0, 212, 255, 0.8)',
                        '0 0 10px rgba(0, 212, 255, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    20%
                  </motion.div>
                </div>
                <div className="text-sm text-foreground/80 font-mono">Compliance Efficiency Improvement</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-gradient-to-r from-chart-2/20 to-chart-2/30 backdrop-blur-xl border border-chart-2/40 p-6 rounded-lg mb-3 cyber-border">
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Zap className="h-8 w-8 mx-auto mb-2 text-chart-2" />
                  </motion.div>
                  <motion.div 
                    className="text-2xl font-bold text-chart-2 font-mono"
                    animate={{ 
                      textShadow: [
                        '0 0 10px rgba(100, 255, 218, 0.5)',
                        '0 0 20px rgba(100, 255, 218, 0.8)',
                        '0 0 10px rgba(100, 255, 218, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    20%
                  </motion.div>
                </div>
                <div className="text-sm text-foreground/80 font-mono">Faster Risk Detection</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-gradient-to-r from-chart-3/20 to-chart-4/30 backdrop-blur-xl border border-chart-3/40 p-6 rounded-lg mb-3 cyber-border">
                  <motion.div
                    animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Shield className="h-8 w-8 mx-auto mb-2 text-chart-3" />
                  </motion.div>
                  <motion.div 
                    className="text-2xl font-bold text-chart-3 font-mono"
                    animate={{ 
                      textShadow: [
                        '0 0 10px rgba(187, 134, 252, 0.5)',
                        '0 0 20px rgba(187, 134, 252, 0.8)',
                        '0 0 10px rgba(187, 134, 252, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    45%
                  </motion.div>
                </div>
                <div className="text-sm text-foreground/80 font-mono">Fraud Transaction Reduction</div>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-gradient-to-r from-chart-4/20 to-chart-5/30 backdrop-blur-xl border border-chart-4/40 p-6 rounded-lg mb-3 cyber-border">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Map className="h-8 w-8 mx-auto mb-2 text-chart-4" />
                  </motion.div>
                  <motion.div 
                    className="text-2xl font-bold text-chart-4 font-mono"
                    animate={{ 
                      textShadow: [
                        '0 0 10px rgba(255, 107, 107, 0.5)',
                        '0 0 20px rgba(255, 107, 107, 0.8)',
                        '0 0 10px rgba(255, 107, 107, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Dynamic
                  </motion.div>
                </div>
                <div className="text-sm text-foreground/80 font-mono">Strategic Plan Updates</div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            className="bg-card/40 backdrop-blur-xl border border-primary/20 rounded-xl p-6 cyber-border"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl font-bold text-primary mb-4 font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>Strategic Advantages</h3>
            <div className="space-y-3">
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.0 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CheckCircle2 className="h-5 w-5 text-chart-2 mt-0.5" />
                </motion.div>
                <div>
                  <div className="font-medium text-foreground font-mono">Proactive Risk Management</div>
                  <div className="text-sm text-foreground/80 font-mono">Prevention over reaction</div>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.1 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                >
                  <CheckCircle2 className="h-5 w-5 text-chart-2 mt-0.5" />
                </motion.div>
                <div>
                  <div className="font-medium text-foreground font-mono">Dynamic Strategy Adaptation</div>
                  <div className="text-sm text-foreground/80 font-mono">Real-time plan adjustments</div>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.2 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                >
                  <CheckCircle2 className="h-5 w-5 text-chart-2 mt-0.5" />
                </motion.div>
                <div>
                  <div className="font-medium text-foreground font-mono">Cost Avoidance</div>
                  <div className="text-sm text-foreground/80 font-mono">Millions saved in losses</div>
                </div>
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
            <h3 className="text-xl font-bold mb-4 text-primary font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>Implementation Success Pattern</h3>
            <div className="space-y-4">
              <motion.div 
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.2 }}
              >
                <motion.div 
                  className="bg-primary/20 border border-primary/30 rounded-full w-6 h-6 flex items-center justify-center text-sm backdrop-blur-md"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-primary font-mono">1</span>
                </motion.div>
                <span className="text-sm text-foreground/80 font-mono">High-impact operational wins (Phase 1)</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.3 }}
              >
                <motion.div 
                  className="bg-chart-3/20 border border-chart-3/30 rounded-full w-6 h-6 flex items-center justify-center text-sm backdrop-blur-md"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                >
                  <span className="text-chart-3 font-mono">2</span>
                </motion.div>
                <span className="text-sm text-foreground/80 font-mono">Executive buy-in and funding secured</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.4 }}
              >
                <motion.div 
                  className="bg-chart-2/20 border border-chart-2/30 rounded-full w-6 h-6 flex items-center justify-center text-sm backdrop-blur-md"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                >
                  <span className="text-chart-2 font-mono">3</span>
                </motion.div>
                <span className="text-sm text-foreground/80 font-mono">Strategic transformation enabled</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.5 }}
              >
                <motion.div 
                  className="bg-chart-4/20 border border-chart-4/30 rounded-full w-6 h-6 flex items-center justify-center text-sm backdrop-blur-md"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                >
                  <span className="text-chart-4 font-mono">4</span>
                </motion.div>
                <span className="text-sm text-foreground/80 font-mono">Sustainable competitive advantage</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}