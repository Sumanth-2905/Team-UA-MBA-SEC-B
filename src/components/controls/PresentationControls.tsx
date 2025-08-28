import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Presentation, FileText } from "lucide-react";
import { handleExportDeck } from "../../utils/exportDeck";

interface PresentationControlsProps {
  onTogglePresentationMode: () => void;
}

export const PresentationControls = ({ onTogglePresentationMode }: PresentationControlsProps) => {
  return (
    <motion.div 
      className="fixed top-20 right-6 z-50"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1.5 }}
    >
      <div className="flex flex-col gap-2 bg-card/80 backdrop-blur-md border border-primary/20 rounded-lg p-3 cyber-border">
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={onTogglePresentationMode}
            className="w-full justify-start text-primary hover:bg-primary/10 border border-transparent hover:border-primary/30"
          >
            <Presentation className="h-4 w-4 mr-2" />
            Present
          </Button>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleExportDeck}
            className="w-full justify-start text-primary hover:bg-primary/10 border border-transparent hover:border-primary/30"
          >
            <FileText className="h-4 w-4 mr-2" />
            Export Deck
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
};