import { Database, TrendingUp, DollarSign, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { motion } from "motion/react";

export function TransformationPhase1Slide() {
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
            GCD Transformation: Phase 1
          </h1>
          <h2 className="text-2xl text-chart-2 font-light font-mono">
            Revolutionizing Demand Forecasting & Market Intelligence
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
              <Card className="bg-card/40 backdrop-blur-xl border border-primary/30 cyber-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-primary font-mono">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Database className="h-6 w-6" />
                    </motion.div>
                    Data Integration Foundation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div 
                    className="bg-primary/10 border border-primary/30 p-4 rounded-lg backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="text-center mb-3">
                      <motion.div 
                        className="text-3xl font-bold text-primary font-mono"
                        animate={{ 
                          textShadow: [
                            '0 0 10px rgba(0, 212, 255, 0.5)',
                            '0 0 20px rgba(0, 212, 255, 0.8)',
                            '0 0 10px rgba(0, 212, 255, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        18
                      </motion.div>
                      <div className="text-sm text-primary/80 font-mono">Data Sources Unified</div>
                    </div>
                  </motion.div>
                  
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
                      <span className="text-foreground/80 font-mono">Historical sales records</span>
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
                      <span className="text-foreground/80 font-mono">Production history & specifications</span>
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
                      <span className="text-foreground/80 font-mono">Global inventory levels</span>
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
                      <span className="text-foreground/80 font-mono">Single source of truth created</span>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-chart-3/30 cyber-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-chart-3 font-mono">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                      <TrendingUp className="h-6 w-6" />
                    </motion.div>
                    Advanced Analytics Platform
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div 
                    className="bg-chart-3/10 border border-chart-3/30 p-4 rounded-lg text-center backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <motion.div 
                      className="text-3xl font-bold text-chart-3 mb-1 font-mono"
                      animate={{ 
                        textShadow: [
                          '0 0 10px rgba(187, 134, 252, 0.5)',
                          '0 0 20px rgba(187, 134, 252, 0.8)',
                          '0 0 10px rgba(187, 134, 252, 0.5)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      1,000+
                    </motion.div>
                    <div className="text-sm text-chart-3/80 font-mono">Variables Analyzed</div>
                  </motion.div>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-chart-4 font-mono">Real-Time Data Streams</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <motion.div 
                        className="bg-card/60 border border-chart-2/20 p-2 rounded text-center backdrop-blur-md font-mono"
                        whileHover={{ scale: 1.05, boxShadow: '0 0 10px rgba(100, 255, 218, 0.3)' }}
                      >
                        Weather
                      </motion.div>
                      <motion.div 
                        className="bg-card/60 border border-chart-3/20 p-2 rounded text-center backdrop-blur-md font-mono"
                        whileHover={{ scale: 1.05, boxShadow: '0 0 10px rgba(187, 134, 252, 0.3)' }}
                      >
                        Competitor Pricing
                      </motion.div>
                      <motion.div 
                        className="bg-card/60 border border-chart-4/20 p-2 rounded text-center backdrop-blur-md font-mono"
                        whileHover={{ scale: 1.05, boxShadow: '0 0 10px rgba(255, 107, 107, 0.3)' }}
                      >
                        Web Traffic
                      </motion.div>
                      <motion.div 
                        className="bg-card/60 border border-chart-5/20 p-2 rounded text-center backdrop-blur-md font-mono"
                        whileHover={{ scale: 1.05, boxShadow: '0 0 10px rgba(255, 217, 61, 0.3)' }}
                      >
                        Social Sentiment
                      </motion.div>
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
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div 
              className="bg-card/40 backdrop-blur-xl border border-primary/20 rounded-xl p-6 cyber-border"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold text-primary mb-6 text-center font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
                Accuracy Improvements
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium font-mono text-foreground/80">Overall Forecast Accuracy</span>
                    <span className="text-sm text-chart-2 font-mono">6 weeks</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-muted/30 rounded-full h-3 backdrop-blur-md">
                      <motion.div 
                        className="bg-destructive h-3 rounded-l-full" 
                        style={{width: '70%'}}
                        initial={{ width: 0 }}
                        animate={{ width: '70%' }}
                        transition={{ duration: 1, delay: 0.6 }}
                      />
                    </div>
                    <span className="text-sm text-destructive font-mono">70%</span>
                  </div>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex-1 bg-muted/30 rounded-full h-3 backdrop-blur-md">
                      <motion.div 
                        className="bg-chart-2 h-3 rounded-l-full neon-glow" 
                        style={{width: '82%'}}
                        initial={{ width: 0 }}
                        animate={{ width: '82%' }}
                        transition={{ duration: 1, delay: 0.8 }}
                      />
                    </div>
                    <span className="text-sm text-chart-2 font-mono">82%</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium font-mono text-foreground/80">Core Products Accuracy</span>
                    <span className="text-sm text-chart-3 font-mono">Critical improvement</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-muted/30 rounded-full h-3 backdrop-blur-md">
                      <motion.div 
                        className="bg-destructive h-3 rounded-l-full" 
                        style={{width: '50%'}}
                        initial={{ width: 0 }}
                        animate={{ width: '50%' }}
                        transition={{ duration: 1, delay: 1.0 }}
                      />
                    </div>
                    <span className="text-sm text-destructive font-mono">50%</span>
                  </div>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex-1 bg-muted/30 rounded-full h-3 backdrop-blur-md">
                      <motion.div 
                        className="bg-chart-2 h-3 rounded-l-full neon-glow" 
                        style={{width: '65%'}}
                        initial={{ width: 0 }}
                        animate={{ width: '65%' }}
                        transition={{ duration: 1, delay: 1.2 }}
                      />
                    </div>
                    <span className="text-sm text-chart-2 font-mono">65%</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-chart-4/30 cyber-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-chart-4 font-mono">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    >
                      <Clock className="h-6 w-6" />
                    </motion.div>
                    Automated Market Research
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <motion.div 
                    className="bg-chart-4/10 border-l-4 border-chart-4 p-4 rounded-r-lg backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <h4 className="font-semibold text-chart-4 mb-2 font-mono">Continuous Intelligence</h4>
                    <p className="text-sm text-foreground/80 mb-3 font-mono">
                      Real-time market pulse replacing slow, expensive surveys
                    </p>
                    <div className="space-y-2 text-sm text-foreground/80 font-mono">
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.8 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-1 h-1 bg-chart-4 rounded-full neon-glow" />
                        Brand mention monitoring
                      </motion.div>
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.9 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-1 h-1 bg-chart-5 rounded-full neon-glow" />
                        Consumer conversation tracking
                      </motion.div>
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 1.0 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-1 h-1 bg-primary rounded-full neon-glow" />
                        Emerging trend identification
                      </motion.div>
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 1.1 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-1 h-1 bg-chart-2 rounded-full neon-glow" />
                        First-mover advantage
                      </motion.div>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
          >
            <Card className="bg-gradient-to-br from-chart-2/20 to-chart-2/30 backdrop-blur-xl border border-chart-2/40 text-chart-2 cyber-border neon-glow">
              <CardContent className="p-6 text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <DollarSign className="h-12 w-12 mx-auto mb-4" />
                </motion.div>
                <motion.div 
                  className="text-3xl font-bold mb-2 font-mono"
                  animate={{ 
                    textShadow: [
                      '0 0 10px rgba(100, 255, 218, 0.5)',
                      '0 0 20px rgba(100, 255, 218, 0.8)',
                      '0 0 10px rgba(100, 255, 218, 0.5)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  30%
                </motion.div>
                <div className="text-sm text-chart-2/80 font-mono">Excess Inventory Reduction</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
          >
            <Card className="bg-gradient-to-br from-primary/20 to-primary/30 backdrop-blur-xl border border-primary/40 text-primary cyber-border neon-glow">
              <CardContent className="p-6 text-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <TrendingUp className="h-12 w-12 mx-auto mb-4" />
                </motion.div>
                <motion.div 
                  className="text-3xl font-bold mb-2 font-mono"
                  animate={{ 
                    textShadow: [
                      '0 0 10px rgba(0, 212, 255, 0.5)',
                      '0 0 20px rgba(0, 212, 255, 0.8)',
                      '0 0 10px rgba(0, 212, 255, 0.5)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  25-30%
                </motion.div>
                <div className="text-sm text-primary/80 font-mono">Stockout Reduction</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
          >
            <Card className="bg-gradient-to-br from-chart-3/20 to-chart-4/30 backdrop-blur-xl border border-chart-3/40 text-chart-3 cyber-border neon-glow">
              <CardContent className="p-6 text-center">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <DollarSign className="h-12 w-12 mx-auto mb-4" />
                </motion.div>
                <motion.div 
                  className="text-3xl font-bold mb-2 font-mono"
                  animate={{ 
                    textShadow: [
                      '0 0 10px rgba(187, 134, 252, 0.5)',
                      '0 0 20px rgba(187, 134, 252, 0.8)',
                      '0 0 10px rgba(187, 134, 252, 0.5)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  $100M
                </motion.div>
                <div className="text-sm text-chart-3/80 font-mono">Annual Savings Potential</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div 
          className="mt-12 bg-card/40 backdrop-blur-xl border border-primary/20 rounded-xl p-8 cyber-border"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <h3 className="text-2xl font-bold text-primary mb-4 text-center font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
            Phase 1 Impact Summary
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="font-semibold text-chart-2 mb-3 font-mono">Immediate Wins (6 weeks)</h4>
              <div className="space-y-2 text-sm">
                <motion.div 
                  className="flex justify-between p-2 bg-chart-2/10 border border-chart-2/30 rounded backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-foreground/80 font-mono">Overall forecast accuracy</span>
                  <span className="font-semibold text-chart-2 font-mono">+12%</span>
                </motion.div>
                <motion.div 
                  className="flex justify-between p-2 bg-chart-2/10 border border-chart-2/30 rounded backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-foreground/80 font-mono">Core products accuracy</span>
                  <span className="font-semibold text-chart-2 font-mono">+15%</span>
                </motion.div>
                <motion.div 
                  className="flex justify-between p-2 bg-primary/10 border border-primary/30 rounded backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-foreground/80 font-mono">Initial cost reduction</span>
                  <span className="font-semibold text-primary font-mono">$70M</span>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="font-semibold text-chart-3 mb-3 font-mono">Strategic Benefits</h4>
              <div className="space-y-2 text-sm">
                <motion.div 
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1.2 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <CheckCircle className="h-4 w-4 text-chart-2" />
                  </motion.div>
                  <span className="text-foreground/80 font-mono">Executive buy-in secured</span>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1.3 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  >
                    <CheckCircle className="h-4 w-4 text-chart-2" />
                  </motion.div>
                  <span className="text-foreground/80 font-mono">Foundation for Phase 2 built</span>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1.4 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  >
                    <CheckCircle className="h-4 w-4 text-chart-2" />
                  </motion.div>
                  <span className="text-foreground/80 font-mono">Organizational momentum created</span>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1.5 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                  >
                    <CheckCircle className="h-4 w-4 text-chart-2" />
                  </motion.div>
                  <span className="text-foreground/80 font-mono">Data-driven culture initiated</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}