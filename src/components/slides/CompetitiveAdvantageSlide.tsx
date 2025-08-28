import { Zap, Clock, Users, Brain, Star, TrendingUp, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { motion } from "motion/react";

export function CompetitiveAdvantageSlide() {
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
            The New Competitive Advantage
          </h1>
          <h2 className="text-2xl text-chart-2 font-light font-mono">
            Speed, Agility, and Foresight
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05, rotateY: 10 }}
          >
            <Card className="bg-gradient-to-br from-primary/20 to-primary/30 backdrop-blur-xl border border-primary/40 text-primary cyber-border neon-glow h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-center mb-4">
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Zap className="h-12 w-12" />
                  </motion.div>
                </div>
                <CardTitle className="text-center text-xl font-mono">Speed</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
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
                  Minutes
                </motion.div>
                <div className="text-sm text-primary/80 mb-4 font-mono">Decision cycle time</div>
                <p className="text-sm text-foreground/80 font-mono">
                  Compress analysis-to-decision loops from weeks to real-time
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.05, rotateY: 10 }}
          >
            <Card className="bg-gradient-to-br from-chart-3/20 to-chart-4/30 backdrop-blur-xl border border-chart-3/40 text-chart-3 cyber-border h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-center mb-4">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <TrendingUp className="h-12 w-12" />
                  </motion.div>
                </div>
                <CardTitle className="text-center text-xl font-mono">Agility</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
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
                  Dynamic
                </motion.div>
                <div className="text-sm text-chart-3/80 mb-4 font-mono">Strategy adaptation</div>
                <p className="text-sm text-foreground/80 font-mono">
                  Pivot strategies in real-time based on market changes
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05, rotateY: 10 }}
          >
            <Card className="bg-gradient-to-br from-chart-2/20 to-chart-2/30 backdrop-blur-xl border border-chart-2/40 text-chart-2 cyber-border h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-center mb-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Brain className="h-12 w-12" />
                  </motion.div>
                </div>
                <CardTitle className="text-center text-xl font-mono">Foresight</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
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
                  Predictive
                </motion.div>
                <div className="text-sm text-chart-2/80 mb-4 font-mono">Intelligence</div>
                <p className="text-sm text-foreground/80 font-mono">
                  Anticipate and shape future outcomes proactively
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-chart-5/30 cyber-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-chart-5 font-mono">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    >
                      <Star className="h-6 w-6" />
                    </motion.div>
                    Customer Experience Impact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div 
                    className="bg-chart-2/10 border border-chart-2/30 p-4 rounded-lg backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <h4 className="font-semibold text-chart-2 mb-3 font-mono">Measurable Improvements</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <motion.div 
                          className="text-2xl font-bold text-chart-2 font-mono"
                          animate={{ 
                            textShadow: [
                              '0 0 5px rgba(100, 255, 218, 0.5)',
                              '0 0 10px rgba(100, 255, 218, 0.8)',
                              '0 0 5px rgba(100, 255, 218, 0.5)'
                            ]
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          5-15
                        </motion.div>
                        <div className="text-xs text-chart-2/80 font-mono">Point NPS increase</div>
                      </div>
                      <div className="text-center">
                        <motion.div 
                          className="text-2xl font-bold text-chart-2 font-mono"
                          animate={{ 
                            textShadow: [
                              '0 0 5px rgba(100, 255, 218, 0.5)',
                              '0 0 10px rgba(100, 255, 218, 0.8)',
                              '0 0 5px rgba(100, 255, 218, 0.5)'
                            ]
                          }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        >
                          Lower
                        </motion.div>
                        <div className="text-xs text-chart-2/80 font-mono">Cart abandonment</div>
                      </div>
                    </div>
                  </motion.div>
                  
                  <div className="space-y-2 text-sm">
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.7 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-2 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="font-mono text-foreground/80">Improved product availability</span>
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
                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                      />
                      <span className="font-mono text-foreground/80">More relevant promotional activity</span>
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
                        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                      />
                      <span className="font-mono text-foreground/80">Increased customer lifetime value</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.0 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-chart-5 rounded-full neon-glow"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                      />
                      <span className="font-mono text-foreground/80">Enhanced satisfaction metrics</span>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
            >
              <Card className="bg-card/40 backdrop-blur-xl border border-primary/30 cyber-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-primary font-mono">
                    <motion.div
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Users className="h-6 w-6" />
                    </motion.div>
                    Human-AI Collaboration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <motion.div 
                    className="bg-primary/10 border border-primary/30 p-4 rounded-lg mb-4 backdrop-blur-md"
                    whileHover={{ scale: 1.02 }}
                  >
                    <h4 className="font-semibold text-primary mb-2 font-mono">Elevated Manager Roles</h4>
                    <p className="text-sm text-foreground/80 font-mono">
                      AI eliminates spreadsheet drudgery, enabling focus on strategic value
                    </p>
                  </motion.div>
                  
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-xs text-center font-mono">
                      <motion.div 
                        className="bg-chart-3/10 border border-chart-3/30 p-2 rounded backdrop-blur-md"
                        whileHover={{ scale: 1.05 }}
                      >
                        Asking Better Questions
                      </motion.div>
                      <motion.div 
                        className="bg-chart-4/10 border border-chart-4/30 p-2 rounded backdrop-blur-md"
                        whileHover={{ scale: 1.05 }}
                      >
                        Contextual Interpretation
                      </motion.div>
                      <motion.div 
                        className="bg-chart-2/10 border border-chart-2/30 p-2 rounded backdrop-blur-md"
                        whileHover={{ scale: 1.05 }}
                      >
                        Stakeholder Management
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
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.div 
              className="bg-card/40 backdrop-blur-xl border border-primary/20 rounded-xl p-6 cyber-border"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold text-primary mb-6 text-center font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
                Decision-Making Speed Revolution
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-destructive mb-3 font-mono">Traditional Approach</h4>
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="bg-destructive/10 border border-destructive/30 p-3 rounded-lg flex-1 text-center backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Clock className="h-6 w-6 mx-auto mb-1 text-destructive" />
                      <div className="text-sm text-destructive font-mono">Gather Data</div>
                      <div className="text-xs text-destructive/80 font-mono">Days</div>
                    </motion.div>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight className="h-4 w-4 text-primary neon-glow" />
                    </motion.div>
                    <motion.div 
                      className="bg-destructive/10 border border-destructive/30 p-3 rounded-lg flex-1 text-center backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Brain className="h-6 w-6 mx-auto mb-1 text-destructive" />
                      <div className="text-sm text-destructive font-mono">Analyze</div>
                      <div className="text-xs text-destructive/80 font-mono">Weeks</div>
                    </motion.div>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    >
                      <ArrowRight className="h-4 w-4 text-primary neon-glow" />
                    </motion.div>
                    <motion.div 
                      className="bg-destructive/10 border border-destructive/30 p-3 rounded-lg flex-1 text-center backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Users className="h-6 w-6 mx-auto mb-1 text-destructive" />
                      <div className="text-sm text-destructive font-mono">Decide</div>
                      <div className="text-xs text-destructive/80 font-mono">Months</div>
                    </motion.div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-chart-2 mb-3 font-mono">AI-Powered Approach</h4>
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="bg-chart-2/10 border border-chart-2/30 p-3 rounded-lg flex-1 text-center backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Zap className="h-6 w-6 mx-auto mb-1 text-chart-2" />
                      <div className="text-sm text-chart-2 font-mono">Real-time Data</div>
                      <div className="text-xs text-chart-2/80 font-mono">Continuous</div>
                    </motion.div>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight className="h-4 w-4 text-chart-2 neon-glow" />
                    </motion.div>
                    <motion.div 
                      className="bg-chart-2/10 border border-chart-2/30 p-3 rounded-lg flex-1 text-center backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Brain className="h-6 w-6 mx-auto mb-1 text-chart-2" />
                      <div className="text-sm text-chart-2 font-mono">AI Analysis</div>
                      <div className="text-xs text-chart-2/80 font-mono">Seconds</div>
                    </motion.div>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    >
                      <ArrowRight className="h-4 w-4 text-chart-2 neon-glow" />
                    </motion.div>
                    <motion.div 
                      className="bg-chart-2/10 border border-chart-2/30 p-3 rounded-lg flex-1 text-center backdrop-blur-md"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Users className="h-6 w-6 mx-auto mb-1 text-chart-2" />
                      <div className="text-sm text-chart-2 font-mono">Strategic Decision</div>
                      <div className="text-xs text-chart-2/80 font-mono">Minutes</div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-card/60 backdrop-blur-xl border border-primary/30 rounded-xl p-6 cyber-border neon-glow"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-bold mb-4 text-primary font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
                Market Position Transformation
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-destructive font-mono">From Reactive</h4>
                  <div className="space-y-1 text-sm text-foreground/80 font-mono">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.0 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1 h-1 bg-destructive rounded-full" />
                      Market follower
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.1 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1 h-1 bg-destructive rounded-full" />
                      Catch-up strategy
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.2 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1 h-1 bg-destructive rounded-full" />
                      Missed opportunities
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.3 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1 h-1 bg-destructive rounded-full" />
                      Competitive lag
                    </motion.div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-chart-2 font-mono">To Proactive</h4>
                  <div className="space-y-1 text-sm text-foreground/80 font-mono">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.4 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1 h-1 bg-chart-2 rounded-full neon-glow" />
                      Market shaper
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.5 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1 h-1 bg-chart-2 rounded-full neon-glow" />
                      First-mover advantage
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.6 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1 h-1 bg-chart-2 rounded-full neon-glow" />
                      Opportunity creation
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.7 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1 h-1 bg-chart-2 rounded-full neon-glow" />
                      Competitive leadership
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="bg-card/40 backdrop-blur-xl border border-primary/20 rounded-xl p-8 cyber-border"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <h3 className="text-2xl font-bold text-primary mb-6 text-center font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
            The Inaction Risk
          </h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <motion.div 
              className="bg-destructive/10 border border-destructive/30 p-6 rounded-lg backdrop-blur-md"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-3xl font-bold text-destructive mb-2 font-mono"
                animate={{ 
                  textShadow: [
                    '0 0 10px rgba(255, 51, 102, 0.5)',
                    '0 0 20px rgba(255, 51, 102, 0.8)',
                    '0 0 10px rgba(255, 51, 102, 0.5)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Permanent
              </motion.div>
              <div className="text-sm text-destructive/80 font-medium mb-2 font-mono">Information Deficit</div>
              <p className="text-xs text-foreground/80 font-mono">
                Operating with outdated, incomplete market intelligence
              </p>
            </motion.div>
            <motion.div 
              className="bg-chart-4/10 border border-chart-4/30 p-6 rounded-lg backdrop-blur-md"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-3xl font-bold text-chart-4 mb-2 font-mono"
                animate={{ 
                  textShadow: [
                    '0 0 10px rgba(255, 107, 107, 0.5)',
                    '0 0 20px rgba(255, 107, 107, 0.8)',
                    '0 0 10px rgba(255, 107, 107, 0.5)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              >
                Slower
              </motion.div>
              <div className="text-sm text-chart-4/80 font-medium mb-2 font-mono">Decision Cycles</div>
              <p className="text-xs text-foreground/80 font-mono">
                Competitors move while you're still analyzing
              </p>
            </motion.div>
            <motion.div 
              className="bg-chart-5/10 border border-chart-5/30 p-6 rounded-lg backdrop-blur-md"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-3xl font-bold text-chart-5 mb-2 font-mono"
                animate={{ 
                  textShadow: [
                    '0 0 10px rgba(255, 217, 61, 0.5)',
                    '0 0 20px rgba(255, 217, 61, 0.8)',
                    '0 0 10px rgba(255, 217, 61, 0.5)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              >
                Erosion
              </motion.div>
              <div className="text-sm text-chart-5/80 font-medium mb-2 font-mono">Market Position</div>
              <p className="text-xs text-foreground/80 font-mono">
                Gradual loss of competitive relevance
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            className="mt-8 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <motion.div 
              className="inline-block bg-card/80 backdrop-blur-xl border border-primary/30 text-primary px-6 py-3 rounded-lg cyber-border neon-glow"
              whileHover={{ scale: 1.05 }}
            >
              <strong className="font-mono">The question is no longer IF but HOW and HOW QUICKLY</strong>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}