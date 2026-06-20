import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "AUREA represented our Bel Air acquisition with a discretion and precision that matched the gravity of the transaction.",
    attribution: "Private Family Office",
    origin: "Hong Kong",
    transaction: "Residential acquisition — $38.5M"
  },
  {
    quote: "They found us something we didn't know existed. That's the rarest thing in this market.",
    attribution: "Technology Principal",
    origin: "San Francisco",
    transaction: "Off-market estate — Marin County"
  },
  {
    quote: "Not a broker. An architect of outcomes.",
    attribution: "Art Collector & Developer",
    origin: "New York",
    transaction: "Portfolio restructure — Manhattan"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 md:px-12 border-t border-primary/20 bg-card/30">
      <div className="container mx-auto">

        <motion.div
          className="flex items-center gap-6 mb-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-12 h-[1px] bg-primary" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Client Accounts</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="border-l border-primary/20 px-10 py-8 first:border-l-0 lg:first:border-l lg:first:pl-0 lg:first:border-l-0"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
            >
              <div className="text-primary/40 font-serif text-5xl leading-none mb-6 select-none">&ldquo;</div>
              <blockquote className="font-serif text-xl md:text-2xl font-light leading-relaxed text-foreground/90 mb-10 italic">
                {t.quote}
              </blockquote>
              <div className="border-t border-primary/20 pt-6">
                <p className="text-sm font-medium text-foreground/80 mb-1">{t.attribution}</p>
                <p className="text-xs text-foreground/50 uppercase tracking-widest mb-3">{t.origin}</p>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-[1px] bg-primary/50" />
                  <span className="text-[10px] text-primary/60 uppercase tracking-wider">{t.transaction}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-24 pt-12 border-t border-primary/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-foreground/40 text-xs uppercase tracking-[0.25em] max-w-sm">
            Client details withheld at their request. All accounts represent completed transactions under AUREA representation.
          </p>
          <a
            href="#contact"
            className="text-sm uppercase tracking-[0.2em] text-primary hover:text-foreground transition-colors whitespace-nowrap"
          >
            Begin Your Inquiry &rarr;
          </a>
        </motion.div>

      </div>
    </section>
  );
}
