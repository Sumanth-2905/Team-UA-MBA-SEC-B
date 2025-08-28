import { Building, TrendingDown, Clock, Shield, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { motion } from "motion/react";

export function CaseStudyIntroSlide() {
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
            Case Study: Global Consumer Dynamics (GCD)
          </h1>
          <p className="text-xl text-chart-2 font-mono">
            A multinational CPG company's planning crisis
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div 
              className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg backdrop-blur-md border border-primary/20 cyber-border"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Building className="h-6 w-6 text-primary" />
                </motion.div>
                <h3 className="text-lg font-semibold text-primary font-mono">Company Profile</h3>
              </div>
              <div className="text-foreground/80 space-y-2 text-sm font-mono">
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  • Multinational consumer packaged goods company
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  • Portfolio of household brands
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                >
                  • Global market presence
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                >
                  • Appearing market leader externally
                </motion.p>
              </div>
            </motion.div>

            <motion.div 
              className="bg-destructive/10 border-l-4 border-destructive p-6 rounded-r-lg backdrop-blur-md border border-destructive/20 cyber-border"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-lg font-semibold text-destructive mb-3 font-mono flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <TrendingDown className="h-5 w-5" />
                </motion.div>
                Internal Reality
              </h3>
              <div className="text-foreground/80 space-y-2 text-sm font-mono">
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                >
                  • Declining margins across product lines
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 }}
                >
                  • Eroding market share in key segments
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1.0 }}
                >
                  • Dysfunctional planning processes
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1.1 }}
                >
                  • Crippled competitive ability
                </motion.p>
              </div>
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
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-destructive/30 cyber-border">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-destructive font-mono">
                    <motion.div
                      animate={{ rotate: [0, -15, 15, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <TrendingDown className="h-6 w-6" />
                    </motion.div>
                    Symptom 1: Inaccurate Forecasting
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div 
                      className="text-center p-4 bg-muted/20 border border-muted/30 rounded-lg backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div 
                        className="text-2xl font-bold text-muted-foreground font-mono"
                        animate={{ 
                          textShadow: [
                            '0 0 5px rgba(136, 146, 176, 0.5)',
                            '0 0 10px rgba(136, 146, 176, 0.8)',
                            '0 0 5px rgba(136, 146, 176, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        70%
                      </motion.div>
                      <div className="text-sm text-muted-foreground font-mono">Overall Accuracy</div>
                    </motion.div>
                    <motion.div 
                      className="text-center p-4 bg-destructive/10 border border-destructive/30 rounded-lg backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div 
                        className="text-2xl font-bold text-destructive font-mono"
                        animate={{ 
                          textShadow: [
                            '0 0 5px rgba(255, 51, 102, 0.5)',
                            '0 0 15px rgba(255, 51, 102, 0.8)',
                            '0 0 5px rgba(255, 51, 102, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        50%
                      </motion.div>
                      <div className="text-sm text-destructive/80 font-mono">Core Products</div>
                    </motion.div>
                  </div>
                  <motion.div 
                    className="text-center p-4 bg-destructive/15 border border-destructive/30 rounded-lg backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <motion.div 
                      className="text-3xl font-bold text-destructive mb-1 font-mono"
                      animate={{ 
                        textShadow: [
                          '0 0 10px rgba(255, 51, 102, 0.5)',
                          '0 0 20px rgba(255, 51, 102, 0.8)',
                          '0 0 10px rgba(255, 51, 102, 0.5)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      $200M
                    </motion.div>
                    <div className="text-sm text-destructive/80 font-mono">Annual cost of inaccuracy</div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-chart-4/30 cyber-border">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-chart-4 font-mono">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                      <Clock className="h-6 w-6" />
                    </motion.div>
                    Symptom 2: Reactive Strategy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 text-sm mb-3 font-mono">
                    Quarterly planning cycles too slow for market dynamics
                  </p>
                  <div className="space-y-2 text-sm">
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-4 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="font-mono text-foreground/80">Consistently outmaneuvered by competitors</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.7 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-4 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                      />
                      <span className="font-mono text-foreground/80">Unable to respond to viral trends</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.8 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-4 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                      />
                      <span className="font-mono text-foreground/80">Slow reaction to competitive moves</span>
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
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-chart-3 font-mono">
                    <motion.div
                      animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Shield className="h-6 w-6" />
                    </motion.div>
                    Symptom 3: Unmanaged Risks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 text-sm mb-3 font-mono">
                    Static, checklist-based risk assessment
                  </p>
                  <div className="space-y-2 text-sm">
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.9 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-3 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="font-mono text-foreground/80">Supply chain disruptions undetected</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.0 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-3 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                      />
                      <span className="font-mono text-foreground/80">Fraudulent activities identified too late</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.1 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-3 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                      />
                      <span className="font-mono text-foreground/80">Weeks to identify financial damage</span>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="mt-12 bg-card/60 backdrop-blur-xl border border-primary/30 rounded-xl p-8 cyber-border neon-glow"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-4 text-center text-primary font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
            The Cascade Effect
          </h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <DollarSign className="h-8 w-8 mx-auto mb-2 text-chart-5" />
              </motion.div>
              <div className="text-sm font-mono text-foreground/80">Increased carrying costs</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <TrendingDown className="h-8 w-8 mx-auto mb-2 text-destructive" />
              </motion.div>
              <div className="text-sm font-mono text-foreground/80">Emergency shipping fees</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                <Building className="h-8 w-8 mx-auto mb-2 text-primary" />
              </motion.div>
              <div className="text-sm font-mono text-foreground/80">Wasted marketing spend</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <Shield className="h-8 w-8 mx-auto mb-2 text-chart-2" />
              </motion.div>
              <div className="text-sm font-mono text-foreground/80">Eroded brand reputation</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}