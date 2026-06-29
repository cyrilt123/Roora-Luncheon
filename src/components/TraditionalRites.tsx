import { motion } from "motion/react";
import { Users, Sparkles, Heart, Home } from "lucide-react";

export default function TraditionalRites() {
  const rites = [
    {
      title: "Engagement (Kupanana Nhumbi)",
      description: "The bride and groom inform their aunt (their father’s sister on either side) of their intention to get married. This aunt usually plays a crucial role in the traditional Shona wedding. ",
      icon: Users,
    },
    {
      title: "Roora",
      description: "On the day of the roora negotiations, the groom, his immediate family, a delegation comprising his relatives, and the Munyai head for the bride’s parents’ home, where the Munyai continues to act as the link between both families. They are welcomed to the home by the bride’s aunt, after which they hand over the groceries. At this point, the groceries are checked against the list supplied by the bride’s family. The groom and his immediate family are then put in a separate room while the Munyai and the family delegation remain in the main room to participate in the roora proceedings.",
      icon: Sparkles,
    },
    {
      title: "Welcoming the groom (Kupinzwa mumusha)",
      description: "The process of welcoming the groom into the family, another of the Zimbabwe wedding traditions, then takes place. He greets his new in-laws for the first time as their daughter’s husband in the room where the proceedings were taking place. He greets his new in-laws through claps called gusvi",
      icon: Heart,
    },
    {
      title: "Welcoming the bride (Kuperekwa)",
      description: "Once the celebrations are over, the bride remains at her parents’ house for two or so days before she packs to go to her husband. She then goes to her husband’s home where kuperekwa (being accepted into the groom’s family) is done.",
      icon: Home,
    },
  ];

  return (
    <section className="py-24 bg-surface-container-low border-y border-outline/10" id="traditions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center mb-16 max-w-2xl mx-auto space-y-4" id="rites-header">
          <span className="font-sans text-xs tracking-widest text-secondary font-bold uppercase block">
            Customs & Rites
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary" id="rites-title">
            The Traditions We Honor
          </h2>
          <p className="font-sans text-base sm:text-lg text-on-surface-variant" id="rites-subtitle">
            Our ceremony is a tapestry of ancient customs, each rite a thread connecting our past to our shared tomorrow.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8" id="rites-grid">
          {rites.map((rite, idx) => (
            <motion.div
              key={rite.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-surface p-8 border border-secondary/20 relative group overflow-hidden rounded-sm transition-shadow duration-300 hover:shadow-md"
              id={`rite-card-${idx}`}
            >
              {/* Pattern Bar at top of card */}
              <div className="pattern-bar absolute top-0 left-0" id={`rite-pattern-${idx}`}></div>
              
              {/* Icon Container */}
              <div 
                className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-6 mt-4 transition-transform duration-300 group-hover:scale-110"
                id={`rite-icon-box-${idx}`}
              >
                <rite.icon className="h-6 w-6 text-on-secondary-container" />
              </div>
              
              {/* Content */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary mb-4" id={`rite-title-${idx}`}>
                {rite.title}
              </h3>
              <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed" id={`rite-desc-${idx}`}>
                {rite.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
