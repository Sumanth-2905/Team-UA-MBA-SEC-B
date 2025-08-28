import { motion } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { Users, Zap, Brain, Activity } from "lucide-react";

const teamMembers = [
  {
    name: "Sumanth",
    rollNumber: "AP24322130096",
    role: "Presentation Making",
    description: "Lead presenter & website-style PPT creator",
    imageUrl: "https://image2url.com/images/1756057749561-9936efc7-4a6e-4afd-9d60-e88a7d6499fa.jpg",
  },
  {
    name: "Ramya",
    rollNumber: "AP24322130079", 
    role: "Content Structuring",
    description: "Research organization & slide-ready content",
    imageUrl: "https://image2url.com/images/1756057998293-4dde5508-4cd8-4b38-9d54-9af68411c5a6.jpg",
  },
  {
    name: "Jaswanth Sai",
    rollNumber: "AP24322130102",
    role: "Data Support", 
    description: "Statistics, charts & evidence compilation",
    imageUrl: "https://image2url.com/images/1756057798104-eb30741f-a1b8-4610-a3a9-ca2737122221.jpg",
  },
  {
    name: "Sowmya Ch.",
    rollNumber: "AP24322130101",
    role: "Review & Q&A",
    description: "Content review & presentation preparation",
    imageUrl: "https://image2url.com/images/1756057969089-ba0b0257-4d77-4359-b241-8f1fdbcd1a7a.jpg",
  },
];

export function TeamIntroSlide() {
  return (
    <div className="min-h-screen pt-8 pb-16 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-8 relative z-10">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.23, 1, 0.320, 1] }}
        >
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.23, 1, 0.320, 1] }}
          >
            <h1 className="text-5xl font-semibold text-gradient mb-4 tracking-tight">
              UNEXPECTED ALLIES
            </h1>
          </motion.div>
          
          <motion.div 
            className="flex justify-center mb-8"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.23, 1, 0.320, 1] }}
          >
            <Badge className="text-base px-6 py-3 glass-effect cyber-border-subtle text-primary neon-glow-subtle">
              <Users className="h-4 w-4 mr-3" />
              Course: MBA • Section: B
            </Badge>
          </motion.div>
          
          <motion.div 
            className="w-24 h-0.5 mx-auto rounded-full bg-gradient-to-r from-primary via-chart-2 to-chart-3 opacity-60"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1.0, ease: [0.23, 1, 0.320, 1] }}
          />
        </motion.div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                delay: 0.8 + index * 0.2, 
                duration: 0.6,
                ease: "easeOut"
              }}
              whileHover={{ 
                scale: 1.02,
                rotateY: 5,
                z: 50
              }}
              className="transform-gpu"
            >
              <Card className="glass-effect cyber-border-subtle rounded-2xl overflow-hidden group hover:border-primary/30 transition-all duration-500">
                <CardHeader className="text-center pb-6 pt-8 relative">
                  {/* Subtle Holographic Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-chart-3/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Profile Image */}
                  <div className="mb-8 mx-auto relative">
                    <motion.div 
                      className="relative w-28 h-28 mx-auto"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.4, ease: [0.23, 1, 0.320, 1] }}
                    >
                      <ImageWithFallback
                        src={member.imageUrl}
                        alt={`${member.name} profile`}
                        className="w-full h-full object-cover rounded-full border border-primary/20 shadow-lg"
                      />
                      {/* Subtle Glowing Ring Effect */}
                      <motion.div 
                        className="absolute inset-0 rounded-full border border-primary/30"
                        animate={{ 
                          scale: [1, 1.05, 1],
                          opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </motion.div>
                  </div>

                  {/* Member Information */}
                  <div className="space-y-2 relative z-10">
                    <h3 className="text-xl font-semibold text-primary tracking-tight">
                      {member.name}
                    </h3>
                    <p className="text-sm text-muted-foreground tracking-wide">
                      {member.rollNumber}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="px-6 pb-8">
                  <div className="text-center space-y-4">
                    {/* Role Badge */}
                    <motion.div 
                      className="flex justify-center"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.320, 1] }}
                    >
                      <Badge className="bg-gradient-to-r from-primary/80 to-chart-2/80 text-primary-foreground px-4 py-2 text-sm border border-primary/20 neon-glow-subtle">
                        <Activity className="h-3 w-3 mr-2" />
                        {member.role}
                      </Badge>
                    </motion.div>
                    
                    {/* Description */}
                    <p className="text-foreground/80 text-sm leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1.0, ease: [0.23, 1, 0.320, 1] }}
        >
          <motion.div 
            className="inline-flex items-center gap-3 glass-effect cyber-border-subtle rounded-full px-8 py-4 neon-glow-subtle"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2.8, duration: 0.8, ease: [0.23, 1, 0.320, 1] }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Brain className="h-5 w-5 text-primary" />
            </motion.div>
            <span className="text-primary font-medium tracking-wide">TEAM INITIALIZATION COMPLETE</span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Zap className="h-5 w-5 text-chart-2" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Navigation Hint */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 0.8, ease: [0.23, 1, 0.320, 1] }}
        >
          <p className="text-xs text-muted-foreground tracking-wider">
            Neural Network Ready • Slide Navigation Active
          </p>
        </motion.div>
      </div>
    </div>
  );
}