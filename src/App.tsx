import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Navigation } from "./components/Navigation";
import { BackgroundEffects } from "./components/background/BackgroundEffects";
import { PresentationControls } from "./components/controls/PresentationControls";
import { NavigationControls } from "./components/controls/NavigationControls";
import { InstructionsOverlay } from "./components/controls/InstructionsOverlay";
import { TransitionEffects } from "./components/effects/TransitionEffects";
import { slides } from "./constants/slides";
import { slideVariants } from "./constants/slideVariants";

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [presentationMode, setPresentationMode] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  
  // Refs for scroll management and wheel debouncing
  const slideContainerRef = useRef<HTMLDivElement>(null);
  const wheelTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastWheelTimeRef = useRef<number>(0);

  const navigateToSlide = (index: number) => {
    if (index !== currentSlide && !isTransitioning) {
      setIsTransitioning(true);
      setSlideDirection(index > currentSlide ? 'next' : 'prev');
      setTimeout(() => {
        setCurrentSlide(index);
      }, 200);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 1500);
    }
  };

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      navigateToSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      navigateToSlide(currentSlide - 1);
    }
  };

  const togglePresentationMode = () => {
    setPresentationMode(!presentationMode);
    if (!presentationMode) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // Auto-scroll to top when slide changes with navigation clearance
  useEffect(() => {
    const scrollToTop = () => {
      // Calculate navigation height (approximately 88px based on py-4 + content)
      const navigationHeight = 88;
      
      if (slideContainerRef.current) {
        slideContainerRef.current.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }
      
      // Scroll the window to account for navigation height
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      
      // Additional scroll after a brief delay to ensure proper positioning
      setTimeout(() => {
        if (slideContainerRef.current) {
          slideContainerRef.current.scrollTo({
            top: 0,
            behavior: 'auto' // Use auto for final positioning
          });
        }
        window.scrollTo({
          top: 0,
          behavior: 'auto'
        });
      }, 300);
    };

    // Small delay to ensure the slide has rendered
    const timeout = setTimeout(scrollToTop, 150);
    return () => clearTimeout(timeout);
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape') {
        setPresentationMode(false);
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      } else if (e.key === 'F5' || (e.key === 'Enter' && e.ctrlKey)) {
        e.preventDefault();
        togglePresentationMode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (presentationMode) {
        e.preventDefault();
        
        const now = Date.now();
        const minScrollInterval = 800; // Minimum 800ms between scroll triggers
        const minDeltaThreshold = 50; // Minimum scroll delta to trigger navigation
        
        // Check if enough time has passed since last wheel event
        if (now - lastWheelTimeRef.current < minScrollInterval) {
          return;
        }
        
        // Check if scroll delta is significant enough
        if (Math.abs(e.deltaY) < minDeltaThreshold) {
          return;
        }
        
        // Clear any existing timeout
        if (wheelTimeoutRef.current) {
          clearTimeout(wheelTimeoutRef.current);
        }
        
        // Debounce the wheel event
        wheelTimeoutRef.current = setTimeout(() => {
          if (e.deltaY > 0) {
            nextSlide();
          } else {
            prevSlide();
          }
          lastWheelTimeRef.current = now;
        }, 50);
      }
    };

    if (presentationMode) {
      window.addEventListener('wheel', handleWheel, { passive: false });
      return () => {
        window.removeEventListener('wheel', handleWheel);
        if (wheelTimeoutRef.current) {
          clearTimeout(wheelTimeoutRef.current);
        }
      };
    }
  }, [presentationMode, currentSlide]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Enhanced Animated Background Effects - Always visible through transparent slides */}
      <BackgroundEffects />

      {/* Transition Effects Overlay */}
      <TransitionEffects isTransitioning={isTransitioning} slideDirection={slideDirection} />

      {/* Navigation with integrated controls */}
      {!presentationMode && (
        <div className="relative z-40">
          <Navigation 
            slides={slides} 
            currentSlide={currentSlide} 
            onNavigate={navigateToSlide}
          />
          
          <PresentationControls onTogglePresentationMode={togglePresentationMode} />
        </div>
      )}
      
      {/* Navigation Controls */}
      <NavigationControls
        currentSlide={currentSlide}
        totalSlides={slides.length}
        presentationMode={presentationMode}
        onPrevSlide={prevSlide}
        onNextSlide={nextSlide}
        onTogglePresentationMode={togglePresentationMode}
      />

      {/* Enhanced Futuristic Slide Container with enhanced 3D perspective */}
      <div 
        ref={slideContainerRef}
        className="relative z-30 w-full min-h-screen overflow-y-auto" 
        style={{ 
          perspective: '2000px', 
          perspectiveOrigin: 'center center',
          paddingTop: presentationMode ? '0' : '88px' // Account for navigation height when not in presentation mode
        }}
      >
        <AnimatePresence mode="wait" custom={slideDirection}>
          <motion.div
            key={currentSlide}
            custom={slideDirection}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 1.6,
              ease: [0.23, 1, 0.320, 1], // Enhanced easing curve
              opacity: { duration: 1.0 },
              filter: { duration: 1.2 },
              scale: { duration: 1.4 },
              rotateY: { duration: 1.6 },
              rotateX: { duration: 1.6 },
              skewX: { duration: 1.0 },
            }}
            className="w-full min-h-screen"
            style={{ 
              transformStyle: 'preserve-3d',
              transformOrigin: 'center center'
            }}
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Enhanced Instructions Overlay */}
      {!presentationMode && <InstructionsOverlay />}
    </div>
  );
}