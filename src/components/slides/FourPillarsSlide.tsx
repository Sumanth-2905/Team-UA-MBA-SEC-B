import { BarChart3, Compass, Map, Shield, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { motion } from "motion/react";

export function FourPillarsSlide() {
  return (
    <div className="min-h-screen pt-8 pb-8">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-primary mb-4 font-mono" style={{ textShadow: '0 0 15px rgba(0, 212, 255, 0.4)' }}>
            The Four Pillars of AI-Powered Planning
          </h1>
          <p className="text-xl text-chart-2 font-mono">
            An integrated framework for predictive enterprise transformation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05, rotateY: 10 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-primary/30 cyber-border neon-glow h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <BarChart3 className="h-8 w-8 text-primary" />
                  </motion.div>
                  <div className="text-xs font-medium text-primary bg-primary/20 border border-primary/30 px-2 py-1 rounded font-mono">
                    The Engine
                  </div>
                </div>
                <CardTitle className="text-lg text-primary font-mono">
                  Predictive Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-chart-2 font-mono">
                  "What might happen next?"
                </p>
                <div className="space-y-2 text-xs text-foreground/80 font-mono">
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                  >
                    <div className="w-1 h-1 bg-primary rounded-full neon-glow" />
                    Regression analysis
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                  >
                    <div className="w-1 h-1 bg-chart-2 rounded-full neon-glow" />
                    Decision trees
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                  >
                    <div className="w-1 h-1 bg-chart-3 rounded-full neon-glow" />
                    Neural networks
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                  >
                    <div className="w-1 h-1 bg-chart-4 rounded-full neon-glow" />
                    Pattern recognition
                  </motion.div>
                </div>
                <motion.div 
                  className="bg-primary/10 border border-primary/30 p-3 rounded-lg text-center backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div 
                    className="text-lg font-bold text-primary font-mono"
                    animate={{
                      textShadow: [
                        '0 0 5px rgba(0, 212, 255, 0.5)',
                        '0 0 10px rgba(0, 212, 255, 0.8)',
                        '0 0 5px rgba(0, 212, 255, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    20-50%
                  </motion.div>
                  <div className="text-xs text-primary/80 font-mono">Forecast error reduction</div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.05, rotateY: 10 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-chart-2/30 cyber-border h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  >
                    <Compass className="h-8 w-8 text-chart-2" />
                  </motion.div>
                  <div className="text-xs font-medium text-chart-2 bg-chart-2/20 border border-chart-2/30 px-2 py-1 rounded font-mono">
                    The Compass
                  </div>
                </div>
                <CardTitle className="text-lg text-chart-2 font-mono">
                  Demand Forecasting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-chart-3 font-mono">
                  Predicting what, how much, when
                </p>
                <div className="space-y-2 text-xs text-foreground/80 font-mono">
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                  >
                    <div className="w-1 h-1 bg-chart-2 rounded-full neon-glow" />
                    Social media sentiment
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                  >
                    <div className="w-1 h-1 bg-chart-3 rounded-full neon-glow" />
                    Weather & economics
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                  >
                    <div className="w-1 h-1 bg-chart-4 rounded-full neon-glow" />
                    Competitor pricing
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                  >
                    <div className="w-1 h-1 bg-chart-5 rounded-full neon-glow" />
                    Web traffic patterns
                  </motion.div>
                </div>
                <motion.div 
                  className="bg-chart-2/10 border border-chart-2/30 p-3 rounded-lg text-center backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div 
                    className="text-lg font-bold text-chart-2 font-mono"
                    animate={{
                      textShadow: [
                        '0 0 5px rgba(100, 255, 218, 0.5)',
                        '0 0 10px rgba(100, 255, 218, 0.8)',
                        '0 0 5px rgba(100, 255, 218, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    $100M
                  </motion.div>
                  <div className="text-xs text-chart-2/80 font-mono">Annual savings potential</div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05, rotateY: 10 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-chart-3/30 cyber-border h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Map className="h-8 w-8 text-chart-3" />
                  </motion.div>
                  <div className="text-xs font-medium text-chart-3 bg-chart-3/20 border border-chart-3/30 px-2 py-1 rounded font-mono">
                    The Roadmap
                  </div>
                </div>
                <CardTitle className="text-lg text-chart-3 font-mono">
                  Strategic Planning
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-chart-4 font-mono">
                  Development to execution
                </p>
                <div className="space-y-2 text-xs text-foreground/80 font-mono">
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                  >
                    <div className="w-1 h-1 bg-chart-3 rounded-full neon-glow" />
                    Market research automation
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                  >
                    <div className="w-1 h-1 bg-chart-4 rounded-full neon-glow" />
                    Scenario analysis
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                  >
                    <div className="w-1 h-1 bg-chart-5 rounded-full neon-glow" />
                    Real-time monitoring
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.9 }}
                  >
                    <div className="w-1 h-1 bg-primary rounded-full neon-glow" />
                    Performance evaluation
                  </motion.div>
                </div>
                <motion.div 
                  className="bg-chart-3/10 border border-chart-3/30 p-3 rounded-lg text-center backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div 
                    className="text-lg font-bold text-chart-3 font-mono"
                    animate={{
                      textShadow: [
                        '0 0 5px rgba(187, 134, 252, 0.5)',
                        '0 0 10px rgba(187, 134, 252, 0.8)',
                        '0 0 5px rgba(187, 134, 252, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Minutes
                  </motion.div>
                  <div className="text-xs text-chart-3/80 font-mono">Decision cycle time</div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ scale: 1.05, rotateY: 10 }}
          >
            <Card className="bg-card/40 backdrop-blur-xl border border-chart-4/30 cyber-border h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <motion.div
                    animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Shield className="h-8 w-8 text-chart-4" />
                  </motion.div>
                  <div className="text-xs font-medium text-chart-4 bg-chart-4/20 border border-chart-4/30 px-2 py-1 rounded font-mono">
                    The Shield
                  </div>
                </div>
                <CardTitle className="text-lg text-chart-4 font-mono">
                  Risk Assessment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-chart-5 font-mono">
                  Continuous threat monitoring
                </p>
                <div className="space-y-2 text-xs text-foreground/80 font-mono">
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                  >
                    <div className="w-1 h-1 bg-chart-4 rounded-full neon-glow" />
                    Fraud detection
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                  >
                    <div className="w-1 h-1 bg-chart-5 rounded-full neon-glow" />
                    Supply chain monitoring
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.9 }}
                  >
                    <div className="w-1 h-1 bg-primary rounded-full neon-glow" />
                    Cybersecurity threats
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.0 }}
                  >
                    <div className="w-1 h-1 bg-destructive rounded-full neon-glow" />
                    Predictive risk models
                  </motion.div>
                </div>
                <motion.div 
                  className="bg-chart-4/10 border border-chart-4/30 p-3 rounded-lg text-center backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div 
                    className="text-lg font-bold text-chart-4 font-mono"
                    animate={{
                      textShadow: [
                        '0 0 5px rgba(255, 107, 107, 0.5)',
                        '0 0 10px rgba(255, 107, 107, 0.8)',
                        '0 0 5px rgba(255, 107, 107, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    45%
                  </motion.div>
                  <div className="text-xs text-chart-4/80 font-mono">Fraud reduction</div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div 
          className="bg-card/40 backdrop-blur-xl border border-primary/20 rounded-xl p-8 mb-8 cyber-border"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-primary mb-6 text-center font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
            Integration Creates Synergy
          </h3>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div 
                className="bg-primary/20 border border-primary/30 backdrop-blur-md p-3 rounded-lg mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <BarChart3 className="h-6 w-6 mx-auto text-primary" />
              </motion.div>
              <div className="text-sm font-medium font-mono text-primary">Analytics</div>
            </motion.div>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowRight className="h-5 w-5 text-primary neon-glow" />
            </motion.div>
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div 
                className="bg-chart-2/20 border border-chart-2/30 backdrop-blur-md p-3 rounded-lg mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                <Compass className="h-6 w-6 mx-auto text-chart-2" />
              </motion.div>
              <div className="text-sm font-medium font-mono text-chart-2">Forecasting</div>
            </motion.div>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <ArrowRight className="h-5 w-5 text-chart-2 neon-glow" />
            </motion.div>
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div 
                className="bg-chart-3/20 border border-chart-3/30 backdrop-blur-md p-3 rounded-lg mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <Map className="h-6 w-6 mx-auto text-chart-3" />
              </motion.div>
              <div className="text-sm font-medium font-mono text-chart-3">Planning</div>
            </motion.div>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              <ArrowRight className="h-5 w-5 text-chart-3 neon-glow" />
            </motion.div>
            <motion.div 
              className="text-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div 
                className="bg-chart-4/20 border border-chart-4/30 backdrop-blur-md p-3 rounded-lg mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
              >
                <Shield className="h-6 w-6 mx-auto text-chart-4" />
              </motion.div>
              <div className="text-sm font-medium font-mono text-chart-4">Risk</div>
            </motion.div>
          </div>
          
          <div className="text-center">
            <p className="text-foreground/80 max-w-4xl mx-auto font-mono">
              The four pillars create a continuous, adaptive learning loop that drives organizational 
              agility and intelligence. Risk insights feed back into strategic planning, which informs 
              demand forecasting, which improves predictive analytics accuracy.
            </p>
          </div>
        </motion.div>

        <motion.div 
          className="bg-card/60 backdrop-blur-xl border border-primary/30 rounded-xl p-8 cyber-border neon-glow"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-xl font-bold mb-4 text-center text-primary font-mono" style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.4)' }}>
            Transforming Uncertainty into Quantified Risk
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="font-semibold mb-3 text-destructive font-mono">Traditional Approach</h4>
              <div className="bg-destructive/10 border border-destructive/30 p-4 rounded-lg backdrop-blur-md">
                <p className="text-sm italic font-mono text-foreground/80">
                  "We're concerned about potential supply chain disruptions..."
                </p>
              </div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="font-semibold mb-3 text-chart-2 font-mono">AI-Powered Approach</h4>
              <div className="bg-chart-2/10 border border-chart-2/30 p-4 rounded-lg backdrop-blur-md">
                <p className="text-sm italic font-mono text-foreground/80">
                  "15% probability of 3-week shipping delay from Supplier X, 
                  impacting production by 8%"
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}