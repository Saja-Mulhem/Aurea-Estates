import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-xl font-serif tracking-[0.2em] uppercase">Aurea Estates</div>
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-foreground/70">
          <a href="#properties" className="hover:text-primary transition-colors">Properties</a>
          <a href="#lifestyle" className="hover:text-primary transition-colors">Lifestyle</a>
          <a href="#insights" className="hover:text-primary transition-colors">Insights</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </nav>
        <button className="md:hidden text-sm uppercase tracking-widest">Menu</button>
      </div>
    </motion.header>
  );
}
