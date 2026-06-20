import { motion } from "framer-motion";
import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import Properties from "@/components/sections/Properties";
import Lifestyle from "@/components/sections/Lifestyle";
import Insights from "@/components/sections/Insights";
import Testimonials from "@/components/sections/Testimonials";
import Showcase from "@/components/sections/Showcase";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navigation />
      <main>
        <Hero />
        <Properties />
        <Lifestyle />
        <Insights />
        <Testimonials />
        <Showcase />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
