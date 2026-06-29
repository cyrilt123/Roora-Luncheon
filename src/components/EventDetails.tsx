import { motion } from "motion/react";
import { Clock, MapPin, Sparkles, Heart } from "lucide-react";

export default function EventDetails() {
  const schedule = [
    {
      time: "1:30 PM",
      title: "Arrival of Guests & Snacks",
      description: "Welcome refreshments and light appetizers. Guests can enjoy initial photo opportunities if the bride and groom are ready.",
    },
    {
      time: "2:00 PM",
      title: "Introductions of Families",
      description: "A formal presentation and gathering to welcome and introduce the Chironda, Juwaki, Rabson, and Chimukango families.",
    },
    {
      time: "3:30 PM",
      title: "Speeches from Elders, Relatives & Friends",
      description: "Wisdom shared by our elders, alongside warm toasts and stories from beloved family members and close friends.",
    },
    {
      time: "4:30 PM",
      title: "Feast & Celebrations",
      description: "A wonderful traditional luncheon feast followed by drumming, joyful celebrations, and memorable photo sessions.",
    },
  ];

  return (
    <section className="py-24 bg-surface-container-low border-t border-b border-outline/10" id="event-details">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center mb-16 space-y-3" id="details-header">
          <span className="font-sans text-xs tracking-widest text-secondary font-bold uppercase block">
            Where & When
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary" id="details-title">
            Event Details
          </h2>
          <div className="w-12 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch" id="details-grid">
          
          {/* Card Left: Venue & Timing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="bg-surface p-8 sm:p-10 border border-secondary/20 rounded-sm relative flex flex-col justify-between"
            id="venue-card"
          >
            <div className="pattern-bar absolute top-0 left-0"></div>
            
            <div className="space-y-8 mt-4">
              <h3 className="font-serif text-2xl font-bold text-primary flex items-center gap-2">
                <MapPin className="h-6 w-6 text-secondary" />
                The Ceremony Location
              </h3>
              
              <div className="space-y-4" id="venue-text-block">
                <div>
                  <h4 className="font-sans font-bold text-base text-on-surface">
                    Aspindale Luncheon Venue
                  </h4>
                  <p className="font-sans text-sm sm:text-base text-on-surface-variant/90 leading-relaxed mt-1">
                    Aspindale, Harare, Zimbabwe<br />
                    <span className="text-xs font-mono text-secondary mt-1 block">Coordinates: -17.872678, 30.940681</span>
                  </p>
                </div>
                
                <div className="pt-2 border-t border-outline/10 flex items-start gap-3 text-sm text-on-surface-variant">
                  <Clock className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-on-surface block">October 3rd, 2026</span>
                    Arrival at 1:30 PM. Luncheon ceremonies commence at 2:00 PM.
                  </div>
                </div>
              </div>

              {/* Dress Code Block */}
              <div className="bg-surface-container-low border border-outline/10 p-5 rounded-sm space-y-2" id="dress-code-block">
                <h4 className="font-serif text-base font-bold text-primary flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-secondary" />
                  Dress Code: Traditional Elegance
                </h4>
                <div className="font-sans text-xs sm:text-sm text-on-surface-variant/90 space-y-2 leading-relaxed">
                  <p>We invite our cherished guests to celebrate our luncheon in our color theme:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                    <div className="border-l-2 border-secondary pl-2">
                      <span className="font-bold text-primary block">Men</span>
                      <span className="text-xs">Black and White</span>
                    </div>
                    <div className="border-l-2 border-primary pl-2">
                      <span className="font-bold text-primary block">Women</span>
                      <span className="text-xs">Light Brown, Beige, and Earthy colours</span>
                    </div>
                  </div>
                  <p className="text-xs italic text-secondary mt-1">Formal dress code is highly encouraged.</p>
                </div>
              </div>
            </div>

            {/* Custom Google Map placeholder look */}
            <div className="mt-8 border border-outline/15 rounded-sm overflow-hidden h-[180px] bg-surface-container-high relative flex items-center justify-center text-center px-4" id="map-fallback">
              <div className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-multiply" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400')` }} />
              <div className="relative z-10 space-y-1.5">
                <p className="font-serif text-sm font-bold text-primary">Aspindale Luncheon Venue</p>
                <p className="font-mono text-[11px] text-on-surface-variant/80">Coordinates: -17.872678, 30.940681</p>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=-17.872678,30.940681" 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-primary text-on-primary text-xs px-4 py-2 font-semibold tracking-wider uppercase rounded hover:bg-tertiary transition-colors inline-block"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>

          {/* Card Right: Timeline / Schedule */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-surface p-8 sm:p-10 border border-secondary/20 rounded-sm relative flex flex-col"
            id="schedule-card"
          >
            <div className="pattern-bar absolute top-0 left-0"></div>
            
            <h3 className="font-serif text-2xl font-bold text-primary flex items-center gap-2 mt-4 mb-8">
              <Clock className="h-6 w-6 text-secondary" />
              Schedule of Events
            </h3>

            {/* Timeline track */}
            <div className="relative border-l border-outline-variant pl-6 sm:pl-8 space-y-8 flex-1" id="timeline-track">
              {schedule.map((evt, idx) => (
                <div key={idx} className="relative" id={`timeline-item-${idx}`}>
                  {/* Bullet */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-secondary border-2 border-surface flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-surface rounded-full" />
                  </div>
                  
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-secondary tracking-widest block">
                      {evt.time}
                    </span>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-primary">
                      {evt.title}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-on-surface-variant/90 leading-relaxed">
                      {evt.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-outline/10 pt-4 flex items-center gap-2 text-xs italic text-on-surface-variant/80">
              <Heart className="h-4 w-4 text-primary flex-shrink-0 animate-pulse" />
              <span>We look forward to honoring tradition alongside you.</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
