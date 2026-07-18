import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { 
  IconScissors, 
  IconPalette, 
  IconChild, 
  IconHeart, 
  IconMapPin 
} from '@/components/icons';
import piaPhoto from '@assets/image_1784345773975.png';

export default function About() {
  useEffect(() => {
    document.title = "About Pia | SupremeCuts Hairdressing Winnipeg";
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', "Meet Pia Dimaggio Harb, Winnipeg's mobile hairdresser with 42 years of experience. She brings the salon to your home for women and children.");
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <Layout>
      {/* Section 1 — Two-column story */}
      <section className="py-16 md:py-24 px-4 bg-ivory overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left: Photo */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-md lg:max-w-none"
            >
              {/* Decorative blob behind */}
              <div className="absolute inset-0 bg-rose blob-mask transform -translate-x-4 translate-y-6 opacity-70 blur-2xl"></div>
              
              <div className="relative blob-mask border-8 border-white shadow-2xl">
                <img 
                  src={piaPhoto} 
                  alt="Pia Dimaggio Harb, Professional Hairdresser" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>

            {/* Right: Text */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col"
            >
              <motion.h1 variants={fadeInUp} className="text-5xl lg:text-6xl font-serif text-berry mb-4">
                Pia Dimaggio Harb
              </motion.h1>
              
              <motion.h2 variants={fadeInUp} className="text-2xl font-serif italic text-red mb-8">
                42 years behind the chair. Now the chair comes to you.
              </motion.h2>

              <div className="space-y-6 text-lg text-warm-ink mb-10 leading-relaxed">
                <motion.p variants={fadeInUp}>
                  Pia has been making people feel beautiful since she first picked up her shears more than four decades ago. After years of salon work, she saw how many people struggled to get to appointments: new mothers, seniors, and families with young children. So she decided to bring the salon to them.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  Today, SupremeCuts serves homes across Winnipeg with professional cuts, colour, and styling for women and children of every age. Pia's gentle, patient approach makes even the most nervous little ones smile through their haircut.
                </motion.p>
              </div>

              {/* Icon chips row */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
                {[
                  { icon: IconScissors, label: "Precision cuts" },
                  { icon: IconPalette, label: "Colour & highlights" },
                  { icon: IconChild, label: "Great with kids" },
                  { icon: IconHeart, label: "Senior-friendly" },
                  { icon: IconMapPin, label: "Winnipeg based" }
                ].map((chip, i) => (
                  <div key={i} className="inline-flex items-center gap-2 bg-rose rounded-full px-4 py-2">
                    <chip.icon className="w-4 h-4 text-red" />
                    <span className="text-warm-ink font-bold text-sm">{chip.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Wave transition */}
      <div className="wave-divider text-blush bg-ivory">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      {/* Section 2 — "What clients love about Pia" */}
      <section className="py-20 px-4 bg-blush">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-berry">What clients love about Pia</h2>
          </motion.div>

          {/* Grid Layout strictly controlled */}
          <style dangerouslySetInnerHTML={{__html: `
            .about-grid {
              display: grid;
              gap: 2rem;
            }
            @media (min-width: 841px) {
              .about-grid { grid-template-columns: repeat(3, 1fr); }
            }
            @media (max-width: 840px) {
              .about-grid { grid-template-columns: 1fr; }
            }
          `}} />

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="about-grid"
          >
            {[
              {
                title: "Warm & unhurried",
                desc: "Your appointment is never rushed. Pia listens first, cuts second."
              },
              {
                title: "Wonderful with kids",
                desc: "Fidgety toddlers and tender-headed teens, all handled with patience and humour."
              },
              {
                title: "Comfort of home",
                desc: "Ideal for anyone who finds salons tiring, stressful, or hard to get to."
              }
            ].map((card, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-white rounded-[32px] p-8 md:p-10 card-shadow border border-rose text-center">
                <h3 className="text-2xl font-serif text-berry mb-4">{card.title}</h3>
                <p className="text-warm-ink text-lg leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Wave transition for CTA */}
      <div className="wave-divider text-berry bg-blush">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      {/* Section 3 — CTA band */}
      <section className="bg-berry py-24 px-4 text-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-2xl mx-auto flex flex-col items-center"
        >
          <h2 className="text-5xl md:text-6xl font-serif text-white mb-10">Come say hello</h2>
          <Link href="/booking" className="btn-primary text-lg px-10 py-4 shadow-xl shadow-red/20 w-full sm:w-auto">
            Book with Pia
          </Link>
        </motion.div>
      </section>

    </Layout>
  );
}
