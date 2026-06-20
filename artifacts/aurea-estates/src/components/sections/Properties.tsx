import { motion } from "framer-motion";

const properties = [
  {
    id: 1,
    title: "The Biltmore Residence",
    location: "Beverly Hills, CA",
    specs: "14,200 sq ft | 8 BR, 12 BA",
    price: "$47,500,000",
    architect: "Olson Kundig",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
  },
  {
    id: 2,
    title: "One Hundred Sky",
    location: "Manhattan, NY",
    specs: "6,800 sq ft | Penthouse Duplex",
    price: "$28,900,000",
    architect: "Floor 96–97",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
  },
  {
    id: 3,
    title: "Villa Lumière",
    location: "Côte d'Azur, France",
    specs: "9,400 sq ft | 2.3 acres",
    price: "€62,000,000",
    architect: "Mediterranean Estate",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
  },
  {
    id: 4,
    title: "Pacific Sentinel",
    location: "Malibu, CA",
    specs: "7,600 sq ft | 140 ft of beach",
    price: "$34,200,000",
    architect: "Direct Oceanfront",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80"
  }
];

export default function Properties() {
  return (
    <section id="properties" className="py-32 px-6 md:px-12 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-primary/20 pb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Signature Portfolio</h2>
            <p className="text-foreground/60 uppercase tracking-widest text-xs">Curated Acquisitions</p>
          </motion.div>
          <motion.a 
            href="#contact"
            className="text-primary text-sm uppercase tracking-[0.2em] hover:text-foreground transition-colors mt-8 md:mt-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Request Private Viewing &rarr;
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-32 gap-x-12 lg:gap-x-24">
          {properties.map((prop, i) => (
            <motion.div 
              key={prop.id}
              className={`group flex flex-col ${i % 2 !== 0 ? 'md:mt-32' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            >
              <div className="overflow-hidden relative mb-8 aspect-[4/5] bg-secondary/50">
                <img 
                  src={prop.image} 
                  alt={prop.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-serif mb-2">{prop.title}</h3>
                  <p className="text-sm text-foreground/60 uppercase tracking-widest mb-4">{prop.location}</p>
                  <div className="flex flex-col gap-1 text-xs text-foreground/40 uppercase tracking-wider">
                    <span>{prop.specs}</span>
                    <span>{prop.architect}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-primary font-serif text-xl">{prop.price}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
