import { motion } from "framer-motion";

export default function Lifestyle() {
  return (
    <section id="lifestyle" className="py-32 border-t border-primary/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center">
          
          <div className="lg:col-span-5 lg:pr-20 z-10">
            <motion.h2 
              className="text-4xl md:text-5xl font-serif mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              The Architecture <br />of Access
            </motion.h2>
            <motion.p 
              className="text-foreground/70 font-light leading-relaxed mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Aurea Estates extends beyond the transaction. We architect an entire ecosystem of access for our principals—from private aviation logistics to museum-grade art curation.
            </motion.p>
            <motion.div
              className="flex flex-col gap-4 text-xs uppercase tracking-[0.2em] text-primary"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="border-b border-white/10 pb-4">01 // Aviation Logistics</span>
              <span className="border-b border-white/10 pb-4">02 // Architectural Advisory</span>
              <span className="pb-4">03 // Art Curation</span>
            </motion.div>
          </div>

          <div className="lg:col-span-7 relative h-[60vh] md:h-[80vh] flex items-center justify-center">
            <motion.div 
              className="absolute top-0 right-0 w-3/4 h-5/6 z-0"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <img src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=900&q=80" alt="Private Aviation" className="w-full h-full object-cover opacity-60 mix-blend-luminosity grayscale" />
            </motion.div>
            <motion.div 
              className="absolute bottom-0 left-0 w-2/3 h-2/3 z-10 shadow-2xl shadow-black"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=80" alt="Art Curation" className="w-full h-full object-cover" />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
