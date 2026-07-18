import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { 
  IconHairDryer, 
  IconPalette, 
  IconChild, 
  IconCar 
} from '@/components/icons';

export default function Services() {
  useEffect(() => {
    document.title = "Services & Pricing | SupremeCuts Winnipeg";
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', "Haircuts at home in Winnipeg starting at $25. Cuts, colour, highlights, and perms for women and children. Mobile hairdresser for seniors and kids.");
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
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
      <section className="pt-16 pb-24 px-4 bg-ivory ribbon-bg min-h-screen">
        <div className="max-w-4xl mx-auto">
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-serif text-berry mb-6">Services & Pricing</h1>
            <p className="text-xl text-warm-ink max-w-2xl mx-auto font-medium">
              Every visit includes consultation, professional tools & products, and tidy-up before Pia leaves. Prices in CAD.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-10"
          >
            {/* 1. Women's Cuts & Styling */}
            <motion.div variants={fadeInUp} className="bg-white/80 backdrop-blur-md rounded-[32px] p-8 md:p-12 card-shadow border border-rose">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center shrink-0">
                  <IconHairDryer className="w-8 h-8 text-red" />
                </div>
                <h2 className="text-3xl font-serif text-berry">Women's Cuts & Styling</h2>
              </div>
              
              <div className="space-y-6">
                <ServiceItem name="Haircut & Style" desc="Consultation, cut, and finish" price="Starting at $60" />
                <ServiceItem name="Wash, Cut & Blow-Dry" desc="The full refresh" price="$60" />
                <ServiceItem name="Trim & Tidy" desc="Quick maintenance between cuts" price="$25" />
                <ServiceItem name="Blow-Dry / Styling only" desc="For events and special days" price="$35" />
                <ServiceItem name="Senior's Package" desc="Gentle, unhurried appointments. Price increases with additional items requested" price="Starting at $40" />
              </div>
            </motion.div>

            {/* 2. Colour & Perms */}
            <motion.div variants={fadeInUp} className="bg-white/80 backdrop-blur-md rounded-[32px] p-8 md:p-12 card-shadow border border-rose">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center shrink-0">
                  <IconPalette className="w-8 h-8 text-red" />
                </div>
                <h2 className="text-3xl font-serif text-berry">Colour & Perms</h2>
              </div>
              
              <div className="space-y-6">
                <ServiceItem name="Roots Touch Up" price="$70" />
                <ServiceItem name="Full Colour" price="Starting at $130" />
                <ServiceItem name="Partial Highlights" price="$80" />
                <ServiceItem name="Full Highlights" price="Starting at $150" />
                <ServiceItem name="Perm" price="Starting at $125" />
              </div>
            </motion.div>

            {/* 3. Children's Cuts */}
            <motion.div variants={fadeInUp} className="bg-white/80 backdrop-blur-md rounded-[32px] p-8 md:p-12 card-shadow border border-rose">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center shrink-0">
                  <IconChild className="w-8 h-8 text-red" />
                </div>
                <h2 className="text-3xl font-serif text-berry">Children's Cuts</h2>
              </div>
              
              <p className="text-warm-ink italic mb-8 font-serif text-lg">Patient, playful haircuts. Starting at $25.</p>

              <div className="space-y-6">
                <ServiceItem name="Buzz Cut" price="$25" />
                <ServiceItem name="Kids' Haircut" price="$35" />
              </div>
            </motion.div>

            {/* 4. Travel & Driving Rate (Berry Card) */}
            <motion.div variants={fadeInUp} className="bg-berry rounded-[32px] p-8 md:p-12 card-shadow relative overflow-hidden">
              {/* Decorative wave inside card */}
              <div className="absolute top-0 left-0 w-full opacity-10 pointer-events-none">
                <svg viewBox="0 0 1440 320" fill="#FFFFFF" preserveAspectRatio="none">
                  <path d="M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,144C672,128,768,128,864,154.7C960,181,1056,224,1152,229.3C1248,235,1344,203,1392,186.7L1440,171L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
                </svg>
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <IconCar className="w-8 h-8 text-rose-light" />
                  </div>
                  <h2 className="text-3xl font-serif text-white">Travel & Driving Rate</h2>
                </div>
                
                <div className="space-y-6 text-white mb-10">
                  <TravelItem name="Within Winnipeg city limits" price="$10 flat per visit" />
                  <TravelItem name="Outside city limits (Headingley, East St. Paul, Oakbank & area)" price="$10 + $0.75/km" />
                  <TravelItem name="Group visits (3+ services)" price="Travel free" />
                </div>

                <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
                  <p className="text-white font-bold text-lg text-center leading-snug">
                    One flat travel fee per visit, not per person. Book the whole family together and split it!
                  </p>
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </section>

      {/* Wave transition for CTA */}
      <div className="wave-divider text-rose bg-ivory">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      {/* CTA band at bottom */}
      <section className="bg-rose py-24 px-4 text-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-2xl mx-auto flex flex-col items-center"
        >
          <h2 className="text-5xl font-serif text-berry mb-10">Found what you need?</h2>
          <Link href="/booking" className="btn-primary text-lg px-10 py-4 shadow-xl shadow-red/20 w-full sm:w-auto">
            Request an appointment
          </Link>
        </motion.div>
      </section>

    </Layout>
  );
}

// Helper components for layout
function ServiceItem({ name, desc, price }: { name: string, desc?: string, price: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end w-full gap-2 sm:gap-4">
      <div className="flex-shrink-0">
        <h3 className="text-xl font-bold text-berry">{name}</h3>
        {desc && <p className="text-warm-ink/80 text-sm mt-1">{desc}</p>}
      </div>
      <div className="hidden sm:block flex-grow border-b-2 border-dotted border-rose/60 mb-2"></div>
      <div className="flex-shrink-0 font-bold text-red text-lg mt-1 sm:mt-0 whitespace-nowrap">
        {price}
      </div>
    </div>
  );
}

function TravelItem({ name, price }: { name: string, price: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end w-full gap-2 sm:gap-4">
      <div className="flex-shrink-0 max-w-[70%]">
        <h3 className="text-lg font-bold text-white">{name}</h3>
      </div>
      <div className="hidden sm:block flex-grow border-b-2 border-dotted border-white/30 mb-2"></div>
      <div className="flex-shrink-0 font-bold text-rose-light text-lg mt-1 sm:mt-0 whitespace-nowrap">
        {price}
      </div>
    </div>
  );
}
