import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, X, ShieldAlert, MessageCircle } from "lucide-react";

export default function Footer() {
  const [showContact, setShowContact] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <footer className="bg-surface-container-low border-t border-outline/10 text-on-surface" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Block */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-outline/10 pb-12" id="footer-top">
          
          {/* Logo / Heading */}
          <div className="text-center md:text-left space-y-1" id="footer-branding">
            <span className="font-serif text-2xl md:text-3xl font-semibold text-primary tracking-tight block">
              C&G Wedding
            </span>
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.2em] font-bold text-secondary uppercase block">
              Joined in Tradition
            </span>
          </div>

          {/* Links Row */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-on-surface-variant" id="footer-links">
            <button
              onClick={() => setShowContact(true)}
              className="hover:text-primary underline transition-all opacity-85 hover:opacity-100 cursor-pointer"
              id="link-contact"
            >
              Contact Us
            </button>
            <a
              href="#rsvp"
              className="hover:text-primary underline transition-all opacity-85 hover:opacity-100"
              id="link-registry"
            >
              Gifts Info
            </a>
            <button
              onClick={() => setShowPrivacy(true)}
              className="hover:text-primary underline transition-all opacity-85 hover:opacity-100 cursor-pointer"
              id="link-privacy"
            >
              Privacy Policy
            </button>
          </div>
        </div>

        {/* Copyright and Credits */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-12 text-xs sm:text-sm text-on-surface-variant/70" id="footer-bottom">
          <p>© 2026 Joined in Tradition. A Celebration of Heritage.</p>
          <p className="font-serif italic text-primary/70">Cyril & Gitry • October 3rd, 2026</p>
          <p>© Site created by Cyril with the helpful UI designing of Gitry.</p>
        </div>
      </div>

      {/* Contact Us Overlay Modal */}
      <AnimatePresence>
        {showContact && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/85 backdrop-blur-sm"
            onClick={() => setShowContact(false)}
            id="contact-modal"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-surface border border-outline/25 p-6 sm:p-8 rounded-sm shadow-2xl space-y-6"
              id="contact-modal-card"
            >
              <div className="pattern-bar absolute top-0 left-0"></div>
              
              <button
                onClick={() => setShowContact(false)}
                className="absolute top-6 right-6 p-1 rounded-full text-on-surface hover:text-primary hover:bg-surface-container-high transition-colors"
                aria-label="Close contact modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-1 mt-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                  Contact the Planners
                </h3>
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant">
                  Have questions about locations, lodging, or transport? Reach out anytime!
                </p>
              </div>

              <div className="space-y-4" id="contact-info-list">
                <div className="flex items-center gap-3 p-3 bg-surface-container-low border border-outline/10 rounded-sm">
                  <MessageCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">WhatsApp Cyril</span>
                    <a href="https://wa.me/27786413285" target="_blank" rel="noreferrer" className="text-sm font-semibold text-on-surface hover:text-primary transition-colors block">
                      +27 78 641 3285
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-surface-container-low border border-outline/10 rounded-sm">
                  <MessageCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">WhatsApp Gitry</span>
                    <a href="https://wa.me/27655534223" target="_blank" rel="noreferrer" className="text-sm font-semibold text-on-surface hover:text-primary transition-colors block">
                      +27 65 553 4223
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-surface-container-low border border-outline/10 rounded-sm">
                  <MapPin className="h-5 w-5 text-secondary flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">Luncheon Venue</span>
                    <a href="https://www.google.com/maps/search/?api=1&query=-17.872678,30.940681" target="_blank" rel="noreferrer" className="text-xs sm:text-sm font-semibold text-on-surface hover:text-primary transition-colors">
                      Aspindale, Harare, Zimbabwe
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {showPrivacy && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/85 backdrop-blur-sm"
            onClick={() => setShowPrivacy(false)}
            id="privacy-modal"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-surface border border-outline/25 p-6 sm:p-8 rounded-sm shadow-2xl space-y-4"
              id="privacy-modal-card"
            >
              <div className="pattern-bar absolute top-0 left-0"></div>
              
              <button
                onClick={() => setShowPrivacy(false)}
                className="absolute top-6 right-6 p-1 rounded-full text-on-surface hover:text-primary hover:bg-surface-container-high transition-colors"
                aria-label="Close privacy modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-2 mt-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary flex items-center gap-1.5">
                  <ShieldAlert className="h-5 w-5 text-secondary" />
                  Privacy Policy
                </h3>
                <div className="h-px bg-outline/10 w-full" />
              </div>

              <div className="font-sans text-xs sm:text-sm text-on-surface-variant space-y-3 max-h-[40vh] overflow-y-auto pr-2" id="privacy-text">
                <p className="font-bold">Last Updated: June 24, 2026</p>
                <p>
                  Your privacy is deeply respected. This digital wedding invitation and organizer is 
                  created solely for the purpose of helping Cyril and Gitry coordinate RSVPs, dietary choices, and registry wishes 
                  with their beloved guests.
                </p>
                <h4 className="font-serif font-bold text-primary text-sm mt-2">1. Data Collected</h4>
                <p>
                  We only store standard wedding planning data: your name, email address, attendance RSVP selection, and 
                  gift-registry selections.
                </p>
                <h4 className="font-serif font-bold text-primary text-sm mt-2">2. Local Storage & Sharing</h4>
                <p>
                  Your RSVP selections and registry pledges are securely cached locally within your own browser 
                  to preserve your selections. We never sell, lease, or share your personal contact details with 
                  third parties.
                </p>
                <h4 className="font-serif font-bold text-primary text-sm mt-2">3. Security</h4>
                <p>
                  Our server and client workflows are hosted under high-end SSL encryption standards to ensure that all 
                  presents and RSVP lists are safely protected.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
