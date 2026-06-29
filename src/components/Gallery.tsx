import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Camera, ZoomIn } from "lucide-react";
import SafeImage from "./SafeImage";

interface GalleryPhoto {
  id: number;
  url: string;
  fallbackUrl: string;
  title: string;
  category: "Ceremony" | "Traditional" | "Details";
  description: string;
}

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeFilter, setActiveFilter] = useState<"All" | "Ceremony" | "Traditional" | "Details">("All");

  const photos: GalleryPhoto[] = [
    {
      id: 1,
      url: "/images/gallery_1.jpg",
      fallbackUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyupUq1Y5O9sODfwaqPeyv0mT1yYgTgWlDlD3_5f86fBR5Tfux_p9sD_k3BsZNx174zlGKg_7zS7VGABbpDyigMGTpnZPn-bNouO11W-x6Xs8aIcKxffA-KIYiqxmehwaFY3GfwP6QSxysg1-zJm-S4irq8mud-EEmmEEGj5EJ5hcfQYCyvu9u6hsVw208xM0PuTRhDOOgHiaFXKPkLo4glRIKLIpiJBqbB7n_BFywB1r8utHluP349vUJf2BzZSAluEBZlUmacqDs",
      title: "Traditional Attire Portrait",
      category: "Traditional",
      description: "Cyril and Gitry wearing gorgeous coordinated traditional-accented outfits."
    },
    {
      id: 2,
      url: "/images/gallery_2.jpg",
      fallbackUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKbtHn-djxiNhZfV3ayDxlTjnJlUpbLfGV9fNknXx93Pg-jHkLo8KyGOhVMHz5yOWnClJnFMYsJotgK6VY6Z0RId4QAN8Q7kRknnHrnCbxaSRTjmFx4eCUiCqmHAaXdmpB59ytiTPpQxd_m7MNI1jinNoyt_QPrjq8D3IzvvfZIH84Pl9SIK27a5re2z1IrvNos3iG4ic45xOgW2EejpanGKvOwhbMUs6RvzRb_jbNKY17GOUFDHPX-ZfBd9Yy8REIcbkHAtGU3sSe",
      title: "Laughter in Harare",
      category: "Ceremony",
      description: "Sharing precious smiles in a modern-traditional courtyard in Harare, Zimbabwe."
    },
    {
      id: 3,
      url: "/images/gallery_3.jpg",
      fallbackUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrEnEfOqPysaf1-Sc6CciZY8lijLWfBg4WG1Ob4friGxDMtWo8gAq2vdwTc3UbMfi1HNTfio6fRi0c6RsCMy41cMrE9JCn5Y6JglSx-S8DphTxM-XcdO7VAXv6ToKQJCkDJn0xwsyVRUXRBFRfYfN283Y5Caba49lmN83wHmXF7ghyFdnDU5JCn8toxfhfTrhdcYhlD8HmdxPXj_uZpxR1U8UeoHPtnAQ24xqhAlieNSLm3LY_1ILzY0ZWbW4ZfSl8YFM4m3fXqJxR",
      title: "The Dowry & Gold Rites",
      category: "Details",
      description: "Intricately crafted ancestral gold jewelry and traditional fabrics laid for presentation."
    },
    {
      id: 4,
      url: "/images/gallery_4.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
      title: "Courtyard Venue Setting",
      category: "Ceremony",
      description: "Elegant warm-toned floral layouts under the golden canopy of our courtyard venue."
    },
    {
      id: 5,
      url: "/images/gallery_5.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800",
      title: "Woven Textures",
      category: "Details",
      description: "A close-up of our heirloom wedding fabric featuring geometric patterns representing royalty and unity."
    },
    {
      id: 6,
      url: "/images/gallery_6.jpg",
      fallbackUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
      title: "Anointed Blessings",
      category: "Traditional",
      description: "Traditional elements gathered for the elders' ritual blessings during the ceremony."
    }
  ];

  const filteredPhotos = activeFilter === "All" 
    ? photos 
    : photos.filter(p => p.category === activeFilter);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="gallery">
      {/* Title */}
      <div className="text-center mb-12 space-y-3" id="gallery-header">
        <span className="font-sans text-xs tracking-widest text-secondary font-bold uppercase block">
          Captured Memories
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary" id="gallery-title">
          Our Gallery
        </h2>
        <div className="w-12 h-1 bg-secondary mx-auto rounded-full"></div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-10" id="gallery-filters">
        {(["All", "Ceremony", "Traditional", "Details"] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
              activeFilter === filter
                ? "bg-primary text-on-primary shadow-sm"
                : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-primary"
            }`}
            id={`filter-${filter.toLowerCase()}`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid of photos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" id="gallery-grid">
        <AnimatePresence mode="popLayout">
          {filteredPhotos.map((photo) => (
            <motion.div
              layout
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedPhoto(photo)}
              className="relative group overflow-hidden cursor-pointer bg-surface-container border border-outline/10 aspect-[4/3] rounded-sm shadow-sm hover:shadow-md transition-all duration-300"
              id={`gallery-item-${photo.id}`}
            >
              <SafeImage
                src={photo.url}
                fallbackSrc={photo.fallbackUrl}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                id={`gallery-img-${photo.id}`}
                referrerPolicy="no-referrer"
              />
              
              {/* Hover overlay with title and category */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs font-bold text-secondary-container uppercase tracking-widest mb-1">
                  {photo.category}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-on-primary flex items-center gap-2">
                  {photo.title}
                  <ZoomIn className="h-4 w-4 text-secondary-container" />
                </h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/95 backdrop-blur-sm"
            onClick={() => setSelectedPhoto(null)}
            id="gallery-lightbox"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-surface border border-outline/20 rounded-sm overflow-hidden shadow-2xl flex flex-col"
              id="lightbox-card"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-primary text-white p-2 rounded-full transition-colors duration-200"
                aria-label="Close lightbox"
                id="lightbox-close"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Photo */}
              <div className="w-full max-h-[70vh] overflow-hidden bg-black flex items-center justify-center">
                <SafeImage
                  src={selectedPhoto.url}
                  fallbackSrc={selectedPhoto.fallbackUrl}
                  alt={selectedPhoto.title}
                  className="w-full h-full max-h-[70vh] object-contain"
                  referrerPolicy="no-referrer"
                  id="lightbox-image"
                />
              </div>

              {/* Caption details */}
              <div className="p-6 bg-surface border-t border-outline/10" id="lightbox-info">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                    {selectedPhoto.title}
                  </h3>
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {selectedPhoto.category}
                  </span>
                </div>
                <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {selectedPhoto.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
