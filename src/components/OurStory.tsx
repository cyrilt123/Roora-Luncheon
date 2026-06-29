import { motion } from "motion/react";
import SafeImage from "./SafeImage";

export default function OurStory() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden" id="our-story">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left column: Image Container */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1 relative px-4 sm:px-0"
          id="story-image-container"
        >
          {/* Offset Elegant Border Background */}
          <div className="absolute -inset-2 sm:-inset-4 border border-outline/25 transform -rotate-2 z-0 rounded-sm"></div>
          
          <SafeImage 
            className="relative z-10 w-full h-[400px] sm:h-[500px] md:h-[600px] object-cover border border-outline/10 shadow-md rounded-sm"
            src="/images/LHP_9565(1).jpg"
            fallbackSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBKbtHn-djxiNhZfV3ayDxlTjnJlUpbLfGV9fNknXx93Pg-jHkLo8KyGOhVMHz5yOWnClJnFMYsJotgK6VY6Z0RId4QAN8Q7kRknnHrnCbxaSRTjmFx4eCUiCqmHAaXdmpB59ytiTPpQxd_m7MNI1jinNoyt_QPrjq8D3IzvvfZIH84Pl9SIK27a5re2z1IrvNos3iG4ic45xOgW2EejpanGKvOwhbMUs6RvzRb_jbNKY17GOUFDHPX-ZfBd9Yy8REIcbkHAtGU3sSe"
            alt="Cyril & Gitry in traditional-accented attire laughing gracefully in Harare"
            id="story-image"
          />
        </motion.div>

        {/* Right column: Description Text */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 md:order-2 space-y-8 px-4"
          id="story-text-container"
        >
          <div className="space-y-3">
            <span className="font-sans text-xs tracking-widest text-secondary font-bold uppercase block">
              The Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary leading-tight" id="story-title">
              Two Paths, One Journey
            </h2>
          </div>
          
          <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed" id="story-para-1">
            Our story began in the vibrant, bustling streets of Dzivarasekwa, a serendipitous meeting woven into the fabric of time. Guided by the wise Shona custom, <span className="font-serif italic text-primary font-semibold">"Zvononzi rooranai vematongo"</span>—encouraging us to unite with those whose origins and character we truly know—we listened with open hearts to the elders' words and embarked on this beautiful path together.
          </p>
          
          <p className="font-sans text-sm sm:text-base text-on-surface-variant/80 leading-relaxed" id="story-para-2">
            Through changing seasons and across borders, our love has been a constant anchor, deeply grounded in the traditions that made us who we are today. Now, on the threshold of our Roora Luncheon, we honor the rich tapestries of our ancestral families who paved the way.
          </p>
          
          {/* Ancestral Roots Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4" id="ancestral-heritage">
            <div className="bg-surface-container-low p-5 border-l-2 border-primary rounded-sm space-y-2">
              <span className="font-mono text-[10px] tracking-widest text-secondary font-bold uppercase block">Cyril's Lineage</span>
              <h4 className="font-serif text-base font-bold text-primary">The Chironda & Juwaki Family</h4>
              <p className="font-sans text-xs text-on-surface-variant/90 leading-relaxed">
                Blessed by the <span className="font-semibold text-primary">Chironda</span> family from Rusape (initially the Muzorewa lineage) and the <span className="font-semibold text-primary">Juwaki</span> family originating from Mozambique.
              </p>
            </div>
            <div className="bg-surface-container-low p-5 border-l-2 border-secondary rounded-sm space-y-2">
              <span className="font-mono text-[10px] tracking-widest text-secondary font-bold uppercase block">Gitry's Lineage</span>
              <h4 className="font-serif text-base font-bold text-primary">The Rabson & Chimukango Family</h4>
              <p className="font-sans text-xs text-on-surface-variant/90 leading-relaxed">
                Blessed by the <span className="font-semibold text-primary">Rabson</span> family on the father's side, and the maternal <span className="font-semibold text-primary">Chimukango</span> family, both bringing beautiful heritage from Malawi.
              </p>
            </div>
          </div>
          
          {/* Cultural Proverb or Quote */}
          <div className="border-l-2 border-secondary/40 pl-4 py-1 italic text-on-surface-variant/90 font-serif" id="story-proverb">
            "We are because we are together. Our love is a bridge spanning across generations, joining hands under the watchful eyes of our elders."
          </div>
        </motion.div>
      </div>
    </section>
  );
}
