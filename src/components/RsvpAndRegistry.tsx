import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gift, CheckCircle, ArrowRight, HeartHandshake, Sparkles, Send, MessageCircle } from "lucide-react";
import { RsvpeEntry } from "../types";

export default function RsvpAndRegistry() {
  // RSVP Form States
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [isAttending, setIsAttending] = useState(true);
  const [hasRsvpd, setHasRsvpd] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userRsvp, setUserRsvp] = useState<RsvpeEntry | null>(null);

  // Check if user already RSVP'd
  useEffect(() => {
    const savedRsvp = localStorage.getItem("cyril_gitry_wedding_rsvp");
    if (savedRsvp) {
      try {
        const parsed = JSON.parse(savedRsvp) as RsvpeEntry;
        setUserRsvp(parsed);
        setHasRsvpd(true);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleRsvpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) return;

    setIsSubmitting(true);

    const rsvpData: RsvpeEntry = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      isAttending,
      timestamp: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(rsvpData),
      });

      if (!res.ok) {
        throw new Error("Server error submitting RSVP.");
      }

      // Success
      localStorage.setItem("cyril_gitry_wedding_rsvp", JSON.stringify(rsvpData));
      setUserRsvp(rsvpData);
      setHasRsvpd(true);
    } catch (err) {
      console.error("Database RSVP submission failed, falling back to local storage only:", err);
      // Fallback gracefully so client UX succeeds
      localStorage.setItem("cyril_gitry_wedding_rsvp", JSON.stringify(rsvpData));
      setUserRsvp(rsvpData);
      setHasRsvpd(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="rsvp">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="rsvp-bento-grid">
        
        {/* Left Bento: RSVP Form */}
        <div className="lg:col-span-7 bg-surface border border-outline/20 p-6 sm:p-10 md:p-12 relative overflow-hidden rounded-sm" id="rsvp-form-container">
          <div className="pattern-bar absolute top-0 left-0" id="rsvp-pattern-header"></div>
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10" id="rsvp-inner-content">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-2" id="rsvp-heading">
              Join the Celebration
            </h2>
            <p className="font-sans text-sm sm:text-base text-on-surface-variant mb-8" id="rsvp-sub-desc">
              Kindly let us know if you will be celebrating with us before September 15th, 2026.
            </p>

            <AnimatePresence mode="wait">
              {!hasRsvpd ? (
                <motion.form 
                  key="rsvp-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleRsvpSubmit} 
                  className="space-y-6"
                  id="rsvp-actual-form"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div className="relative border-b border-outline/30 focus-within:border-primary transition-colors py-1">
                      <input
                        required
                        type="text"
                        id="first-name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                        className="peer w-full border-0 bg-transparent py-2 px-0 text-on-surface focus:ring-0 focus:outline-none placeholder-transparent text-sm sm:text-base"
                      />
                      <label
                        htmlFor="first-name"
                        className="absolute left-0 -top-3.5 text-xs font-semibold text-secondary transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-on-surface-variant/60 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-secondary uppercase tracking-wider"
                      >
                        First Name
                      </label>
                    </div>

                    {/* Last Name */}
                    <div className="relative border-b border-outline/30 focus-within:border-primary transition-colors py-1">
                      <input
                        required
                        type="text"
                        id="last-name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last Name"
                        className="peer w-full border-0 bg-transparent py-2 px-0 text-on-surface focus:ring-0 focus:outline-none placeholder-transparent text-sm sm:text-base"
                      />
                      <label
                        htmlFor="last-name"
                        className="absolute left-0 -top-3.5 text-xs font-semibold text-secondary transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-on-surface-variant/60 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-secondary uppercase tracking-wider"
                      >
                        Last Name
                      </label>
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="relative border-b border-outline/30 focus-within:border-primary transition-colors py-1">
                    <input
                      required
                      type="email"
                      id="email-addr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="peer w-full border-0 bg-transparent py-2 px-0 text-on-surface focus:ring-0 focus:outline-none placeholder-transparent text-sm sm:text-base"
                    />
                    <label
                      htmlFor="email-addr"
                      className="absolute left-0 -top-3.5 text-xs font-semibold text-secondary transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-on-surface-variant/60 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-secondary uppercase tracking-wider"
                    >
                      Email Address
                    </label>
                  </div>

                  {/* Attendance Choice */}
                  <div className="pt-4" id="rsvp-attendance-choice">
                    <span className="block text-xs font-semibold text-on-surface-variant/70 uppercase tracking-wider mb-4">
                      Will you be attending?
                    </span>
                    <div className="flex gap-6 flex-wrap">
                      <label className="flex items-center gap-3 cursor-pointer group" id="rsvp-accept-label">
                        <input
                          type="radio"
                          name="attending"
                          checked={isAttending === true}
                          onChange={() => setIsAttending(true)}
                          className="text-primary focus:ring-primary border-outline/30 h-4.5 w-4.5 cursor-pointer"
                        />
                        <span className="font-sans text-sm sm:text-base text-on-surface group-hover:text-primary font-medium transition-colors">
                          Joyfully Accept
                        </span>
                      </label>
                      
                      <label className="flex items-center gap-3 cursor-pointer group" id="rsvp-decline-label">
                        <input
                          type="radio"
                          name="attending"
                          checked={isAttending === false}
                          onChange={() => setIsAttending(false)}
                          className="text-primary focus:ring-primary border-outline/30 h-4.5 w-4.5 cursor-pointer"
                        />
                        <span className="font-sans text-sm sm:text-base text-on-surface group-hover:text-primary font-medium transition-colors">
                          Regretfully Decline
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6" id="rsvp-submit-box">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-primary text-on-primary font-semibold px-8 py-3.5 rounded hover:bg-tertiary transition-colors duration-300 w-full md:w-auto flex items-center justify-center gap-2"
                      id="rsvp-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4.5 w-4.5 border-2 border-white/30 border-t-white"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send RSVP
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="rsvp-success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-surface-container-low border border-outline/10 p-6 sm:p-8 rounded text-center space-y-4"
                  id="rsvp-success-card"
                >
                  <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center mx-auto text-on-secondary-container" id="success-icon-box">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                      Thank You, {userRsvp?.firstName}!
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-on-surface-variant">
                      {userRsvp?.isAttending 
                        ? "We are delighted to celebrate this joyous heritage with you in October!" 
                        : "We are sorry you won't be able to make it. Your warm wishes are cherished!"}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        localStorage.removeItem("cyril_gitry_wedding_rsvp");
                        setHasRsvpd(false);
                      }}
                      className="text-xs font-semibold text-secondary hover:text-primary hover:underline uppercase tracking-widest"
                      id="change-rsvp-btn"
                    >
                      Change RSVP Selection
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Bento: Gift Policy & Guidelines */}
        <div 
          className="lg:col-span-5 bg-tertiary text-on-tertiary p-8 md:p-12 relative flex flex-col justify-between overflow-hidden rounded-sm border border-outline/15 min-h-[400px]" 
          id="gift-guideline-card"
        >
          {/* Cover image overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay" 
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600')`
            }}
            id="gift-cover-overlay"
          />

          <div className="relative z-10 space-y-6" id="gift-text-block">
            <div className="w-12 h-12 rounded-full bg-secondary-container/10 border border-secondary-container/20 flex items-center justify-center text-secondary-container" id="gift-icon-circle">
              <Gift className="h-6 w-6 text-secondary-container" />
            </div>
            
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary-container block">
                Generosity & Blessings
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-on-tertiary" id="gift-title">
                Gift Guidelines
              </h2>
            </div>
            
            <div className="font-sans text-sm sm:text-base text-on-tertiary/90 space-y-4 leading-relaxed" id="gift-paras">
              <p>
                Your presence and sharing in our joy on our special day is the greatest gift we could ever ask for. 
                Please know that gifts are by no means mandatory.
              </p>
              <p>
                We do not have a formal gift registry. However, if you feel moved to honor us with a gift, 
                we kindly advise a <span className="font-semibold text-secondary-container">cash equivalent or gift card</span>. 
                This is our preferred option, unless it is a physical item that holds a deep, cherished sentimental value.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-10 sm:mt-auto space-y-4" id="gift-contacts-box">
            <div className="h-px bg-on-tertiary/20 w-full" />
            <p className="text-xs italic text-on-tertiary/80 text-center">
              For any questions or coordination, please message us on WhatsApp:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://wa.me/27786413285"
                target="_blank"
                rel="noreferrer"
                className="bg-secondary-container text-on-secondary-container hover:bg-opacity-90 font-semibold text-xs px-4 py-3 rounded-sm text-center flex items-center justify-center gap-2 transition-all duration-300"
                id="whatsapp-cyril-btn"
              >
                <MessageCircle className="h-4 w-4" />
                Message Cyril
              </a>
              <a
                href="https://wa.me/27655534223"
                target="_blank"
                rel="noreferrer"
                className="bg-primary text-on-primary hover:bg-opacity-90 font-semibold text-xs px-4 py-3 rounded-sm text-center flex items-center justify-center gap-2 transition-all duration-300 border border-primary-container/20"
                id="whatsapp-gitry-btn"
              >
                <MessageCircle className="h-4 w-4" />
                Message Gitry
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
