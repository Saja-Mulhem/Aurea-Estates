import { motion } from "framer-motion";

export default function Showcase() {
  return (
    <section className="relative border-t border-primary/20 overflow-hidden">
      <div className="min-h-[80vh] grid grid-cols-1 lg:grid-cols-2">

        <div className="relative overflow-hidden min-h-[50vh] lg:min-h-auto">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200&q=80"
              alt="The Biltmore Residence — Beverly Hills"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent lg:from-transparent" />
          </motion.div>

          <div className="absolute bottom-8 left-8 z-10">
            <span className="text-[10px] uppercase tracking-[0.25em] text-primary/70 block mb-2">Featured Listing</span>
            <div className="flex items-center gap-3">
              <div className="w-6 h-[1px] bg-primary" />
              <span className="text-xs uppercase tracking-widest text-foreground/60">Beverly Hills, CA</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center px-10 md:px-16 py-20 bg-card/50">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary block mb-6">Signature Listing</span>

            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-4">
              The Biltmore<br />Residence
            </h2>
            <p className="text-sm uppercase tracking-widest text-foreground/50 mb-10">Beverly Hills, California</p>

            <div className="grid grid-cols-2 gap-6 mb-12">
              {[
                { label: "Asking Price", value: "$47,500,000" },
                { label: "Interior", value: "14,200 sq ft" },
                { label: "Bedrooms", value: "8 BR / 12 BA" },
                { label: "Architect", value: "Olson Kundig" }
              ].map((item, i) => (
                <div key={i} className="border-t border-primary/20 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/40 mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-foreground/90">{item.value}</p>
                </div>
              ))}
            </div>

            <p className="text-foreground/60 font-light leading-relaxed text-sm mb-12">
              An Olson Kundig masterwork set against the Santa Monica Mountains. Fourteen thousand square feet of considered restraint — board-formed concrete, aged steel, and glass that dissolves the boundary between interior and canyon. Available by private appointment only.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-block border border-primary/60 text-primary text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Request Private Tour
              </a>
              <a
                href="#contact"
                className="inline-block text-xs uppercase tracking-[0.2em] text-foreground/50 px-8 py-4 hover:text-foreground transition-colors duration-300"
              >
                Full Specifications &rarr;
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
