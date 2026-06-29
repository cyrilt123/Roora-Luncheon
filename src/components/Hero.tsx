import { motion } from "motion/react";
import { Calendar, MapPin } from "lucide-react";
import SafeImage from "./SafeImage";

export default function Hero() {
  return (
    <section className="relative w-full h-[85vh] sm:h-[90vh] md:h-[921px] flex flex-col items-center justify-center overflow-hidden bg-surface-container-highest" id="hero-section">
      {/* Background Image with Warm Overlay */}
      <SafeImage 
        className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-1000 scale-105"
        src="/images/LHP_9518(1).jpg"
        fallbackSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuAyupUq1Y5O9sODfwaqPeyv0mT1yYgTgWlDlD3_5f86fBR5Tfux_p9sD_k3BsZNx174zlGKg_7zS7VGABbpDyigMGTpnZPn-bNouO11W-x6Xs8aIcKxffA-KIYiqxmehwaFY3GfwP6QSxysg1-zJm-S4irq8mud-EEmmEEGj5EJ5hcfQYCyvu9u6hsVw208xM0PuTRhDOOgHiaFXKPkLo4glRIKLIpiJBqbB7n_BFywB1r8utHluP349vUJf2BzZSAluEBZlUmacqDs"
        alt="Cyril & Gitry Wedding Invitation background"
        id="hero-bg-image"
      />
      
      {/* Editorial Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-black/20" id="hero-gradient-overlay"></div>
      
      {/* Content Container */}
      <div className="relative z-10 text-center px-4 sm:px-6 md:px-8 flex flex-col items-center max-w-4xl" id="hero-content">
        <motion.span 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-sans text-xs sm:text-sm tracking-[0.25em] font-bold text-secondary uppercase mb-4 drop-shadow-sm"
          id="hero-subtitle"
        >
          A Roora Luncheon Celebration
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl font-bold text-primary mb-6 drop-shadow-md tracking-tight"
          id="hero-title"
        >
          Cyril & Gitry
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="border-t border-b border-secondary/30 py-4 px-8 sm:px-14 md:px-20 mb-8 inline-block" id="hero-date-container">
            <p className="font-serif text-lg sm:text-2xl md:text-3xl text-on-background font-semibold" id="hero-date">
              October 3rd, 2026
            </p>
          </div>
          
          {/* Quick Details Pills */}
          <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm font-semibold tracking-wide text-on-surface-variant/95 mb-6">
            <div className="flex items-center gap-2 bg-surface/80 backdrop-blur-sm px-4 py-2 border border-outline/10 rounded-full">
              <Calendar className="h-4 w-4 text-primary" />
              <span>2:00 PM Luncheon</span>
            </div>
            <div className="flex items-center gap-2 bg-surface/80 backdrop-blur-sm px-4 py-2 border border-outline/10 rounded-full">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Harare, Zimbabwe</span>
            </div>
          </div>
        </motion.div>

        {/* Vertical Pulse Line */}
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 96, opacity: 0.6 }}
          transition={{ duration: 1.2, delay: 0.9, ease: "easeOut" }}
          className="w-px bg-secondary/60 animate-pulse mt-4 hidden sm:block"
          id="hero-vertical-line"
        />
      </div>
    </section>
  );
}
