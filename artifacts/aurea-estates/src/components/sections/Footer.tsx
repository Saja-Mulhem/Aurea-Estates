import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/20 px-6 md:px-12 py-16">
      <div className="container mx-auto">

        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="md:col-span-4">
            <div className="text-xl font-serif tracking-[0.2em] uppercase mb-4">Aurea Estates</div>
            <p className="text-xs text-foreground/40 font-light leading-relaxed max-w-xs">
              Representing the world's most extraordinary properties. Discretion. Precision. Outcomes.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.25em] text-primary/60 mb-5">Navigate</p>
            <div className="flex flex-col gap-3">
              {["Properties", "Lifestyle", "Insights", "Contact"].map(item => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm text-foreground/50 hover:text-foreground/90 transition-colors uppercase tracking-widest text-xs"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.25em] text-primary/60 mb-5">Offices</p>
            <div className="flex flex-col gap-3">
              {[
                { city: "Beverly Hills", address: "9400 Wilshire Blvd, Suite 700" },
                { city: "Manhattan", address: "432 Park Avenue, Floor 58" },
                { city: "Monaco", address: "1 Avenue de Monte-Carlo" },
                { city: "London", address: "1 St James's Square" },
                { city: "Dubai", address: "DIFC, Gate Building 5" }
              ].map(o => (
                <div key={o.city}>
                  <p className="text-xs text-foreground/70">{o.city}</p>
                  <p className="text-[10px] text-foreground/30">{o.address}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.25em] text-primary/60 mb-5">Contact</p>
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-[10px] text-foreground/40 uppercase tracking-wider mb-1">Private Client Relations</p>
                <p className="text-sm text-foreground/70">+1 (310) 888 0000</p>
              </div>
              <div>
                <p className="text-[10px] text-foreground/40 uppercase tracking-wider mb-1">Acquisitions</p>
                <p className="text-sm text-foreground/70">acquisitions@aureaestates.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-[10px] text-foreground/25 uppercase tracking-[0.2em]">
            &copy; {year} Aurea Estates. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service", "DRE #01234567"].map(item => (
              <span key={item} className="text-[10px] text-foreground/25 uppercase tracking-[0.15em]">{item}</span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
