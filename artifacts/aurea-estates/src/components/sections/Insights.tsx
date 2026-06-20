import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

function Counter({ target, suffix = "", prefix = "", decimals = 0 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}{suffix}
    </span>
  );
}

const metrics = [
  {
    value: 31,
    suffix: "%",
    label: "Ultra-Luxury Transaction Growth",
    sublabel: "Year-to-date, properties >$20M",
    note: "vs. prior year"
  },
  {
    value: 47,
    suffix: "",
    label: "Average Days on Market",
    sublabel: "Portfolio mean, current listings",
    note: "Industry avg: 118 days"
  },
  {
    value: 4.2,
    prefix: "$",
    suffix: "B",
    decimals: 1,
    label: "Portfolio Volume",
    sublabel: "Under active representation",
    note: "FY 2025"
  },
  {
    value: 94,
    suffix: "%",
    label: "Off-Market Transactions",
    sublabel: "Closed without public listing",
    note: "Discretion as standard"
  }
];

export default function Insights() {
  return (
    <section id="insights" className="py-32 px-6 md:px-12 border-t border-primary/20">
      <div className="container mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-4">
            <motion.span
              className="text-[10px] uppercase tracking-[0.3em] text-primary block mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Market Intelligence
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl font-serif leading-tight mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              The Numbers That Define the Market
            </motion.h2>
            <motion.p
              className="text-foreground/60 font-light leading-relaxed text-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Ultra-luxury real estate operates by different rules. Our principals require intelligence, not noise. These figures reflect a market that rewards precision and punishes hesitation.
            </motion.p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-0">
              {metrics.map((metric, i) => (
                <motion.div
                  key={i}
                  className="border-t border-primary/20 py-10"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                >
                  <div className="text-5xl md:text-6xl font-serif font-light text-foreground mb-3 tabular-nums">
                    <Counter
                      target={metric.value}
                      suffix={metric.suffix}
                      prefix={metric.prefix}
                      decimals={metric.decimals}
                    />
                  </div>
                  <p className="text-sm font-medium text-foreground/90 mb-1">{metric.label}</p>
                  <p className="text-xs text-foreground/50 uppercase tracking-wider mb-3">{metric.sublabel}</p>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-[1px] bg-primary/60" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-primary/70">{metric.note}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
