import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  interest: z.string().min(1, "Please select an interest"),
  budget: z.string().min(1, "Please indicate budget range"),
  message: z.string().min(10, "Please provide some context (min 10 characters)")
});

type FormValues = z.infer<typeof schema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      interest: "",
      budget: "",
      message: ""
    }
  });

  const onSubmit = async (_data: FormValues) => {
    await new Promise(r => setTimeout(r, 800));
    setSubmitted(true);
  };

  const inputClass = "w-full bg-transparent border-b border-white/10 focus:border-primary/60 outline-none py-4 text-sm text-foreground/90 placeholder:text-foreground/30 transition-colors duration-300";
  const selectClass = "w-full bg-transparent border-b border-white/10 focus:border-primary/60 outline-none py-4 text-sm text-foreground/90 transition-colors duration-300 appearance-none cursor-pointer";
  const labelClass = "block text-[10px] uppercase tracking-[0.25em] text-foreground/40 mb-2";

  return (
    <section id="contact" className="py-32 px-6 md:px-12 border-t border-primary/20">
      <div className="container mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary block mb-4">Private Inquiries</span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">Begin the Conversation</h2>
              <p className="text-foreground/60 font-light leading-relaxed text-sm mb-12">
                All inquiries are handled with absolute discretion. A senior advisor will respond within 24 hours.
              </p>

              <div className="flex flex-col gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <Phone size={12} className="text-primary/60" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/40">Private Client Relations</span>
                  </div>
                  <p className="text-sm text-foreground/80 pl-6">+1 (310) 888 0000</p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <Mail size={12} className="text-primary/60" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/40">Acquisitions</span>
                  </div>
                  <p className="text-sm text-foreground/80 pl-6">acquisitions@aureaestates.com</p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin size={12} className="text-primary/60" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/40">Global Offices</span>
                  </div>
                  <div className="flex flex-col gap-1 pl-6">
                    {["Beverly Hills", "Manhattan", "Monaco", "London", "Dubai"].map(city => (
                      <span key={city} className="text-sm text-foreground/60">{city}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              {submitted ? (
                <div className="flex flex-col items-start justify-center min-h-[400px] border border-primary/20 p-12">
                  <div className="w-12 h-[1px] bg-primary mb-8" />
                  <h3 className="text-3xl font-serif mb-4">Inquiry Received</h3>
                  <p className="text-foreground/60 font-light leading-relaxed text-sm max-w-md">
                    A senior advisor will be in contact within 24 hours. We appreciate your trust in AUREA ESTATES.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-8"
                  data-testid="form-contact"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label className={labelClass}>Full Name</label>
                      <input
                        {...register("name")}
                        className={inputClass}
                        placeholder="Your name"
                        data-testid="input-name"
                      />
                      {errors.name && <p className="text-primary text-xs mt-2">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className={labelClass}>Email Address</label>
                      <input
                        {...register("email")}
                        type="email"
                        className={inputClass}
                        placeholder="your@email.com"
                        data-testid="input-email"
                      />
                      {errors.email && <p className="text-primary text-xs mt-2">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label className={labelClass}>Area of Interest</label>
                      <select
                        {...register("interest")}
                        className={selectClass}
                        data-testid="select-interest"
                      >
                        <option value="" className="bg-background">Select&hellip;</option>
                        <option value="acquisition" className="bg-background">Property Acquisition</option>
                        <option value="disposition" className="bg-background">Property Disposition</option>
                        <option value="portfolio" className="bg-background">Portfolio Strategy</option>
                        <option value="advisory" className="bg-background">Market Advisory</option>
                      </select>
                      {errors.interest && <p className="text-primary text-xs mt-2">{errors.interest.message}</p>}
                    </div>

                    <div>
                      <label className={labelClass}>Investment Range</label>
                      <select
                        {...register("budget")}
                        className={selectClass}
                        data-testid="select-budget"
                      >
                        <option value="" className="bg-background">Select&hellip;</option>
                        <option value="10-20" className="bg-background">$10M – $20M</option>
                        <option value="20-50" className="bg-background">$20M – $50M</option>
                        <option value="50-100" className="bg-background">$50M – $100M</option>
                        <option value="100+" className="bg-background">$100M+</option>
                      </select>
                      {errors.budget && <p className="text-primary text-xs mt-2">{errors.budget.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Your Requirements</label>
                    <textarea
                      {...register("message")}
                      rows={4}
                      className={`${inputClass} resize-none`}
                      placeholder="Describe your objectives, preferred markets, or specific requirements&hellip;"
                      data-testid="textarea-message"
                    />
                    {errors.message && <p className="text-primary text-xs mt-2">{errors.message.message}</p>}
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-white/5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/30 max-w-xs">
                      Your information is held in strict confidence and never disclosed to third parties.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="border border-primary/60 text-primary text-xs uppercase tracking-[0.25em] px-10 py-4 hover:bg-primary hover:text-primary-foreground transition-all duration-300 disabled:opacity-50 whitespace-nowrap"
                      data-testid="button-submit"
                    >
                      {isSubmitting ? "Sending&hellip;" : "Submit Inquiry"}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
