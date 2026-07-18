import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import wordmarkLogo from '@assets/image-removebg-preview_(3)_1784345762526.png';
import { 
  IconScissors, 
  IconHeart, 
  IconCar, 
  IconHome, 
  IconCalendar, 
  IconSparkles 
} from '@/components/icons';

export default function Home() {
  useEffect(() => {
    document.title = "SupremeCuts | Mobile Hair Salon, Winnipeg";
    // Setup meta description manually
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', "SupremeCuts brings 42 years of professional hairdressing to your Winnipeg home. Cuts, colour, and styling for women and children. Book your at-home visit today.");
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <Layout>
      {/* Section 1 — Hero */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-gradient-to-b from-blush to-ivory flex flex-col items-center ribbon-bg">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center text-center"
        >
          <img 
            src={wordmarkLogo} 
            alt="SupremeCuts Hairdressing" 
            className="w-full max-w-[560px] h-auto mb-10 drop-shadow-sm" 
          />
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-rose bg-white/60 backdrop-blur-sm text-warm-ink font-bold text-sm mb-8 shadow-sm">
            <IconScissors className="w-4 h-4 text-red" />
            <span>Mobile Hair Salon, Winnipeg</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-berry leading-[1.1] tracking-tight mb-6">
            Beautiful hair, <span className="text-red italic font-medium">right at your door</span>
          </h1>

          <p className="text-lg md:text-xl text-warm-ink max-w-2xl mx-auto mb-10 leading-relaxed">
            SupremeCuts brings 42 years of professional hairdressing to your home. Cuts, colour, and styling for women and children. No travel, no waiting rooms, just great hair in your own comfy chair.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link href="/booking" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto shadow-lg">
              Book a home visit
            </Link>
            <Link href="/services" className="btn-outline text-lg px-8 py-4 w-full sm:w-auto bg-white/50 backdrop-blur-sm">
              See services & pricing
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Trust Strip Top Wave */}
      <div className="wave-divider text-berry bg-ivory">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      {/* Section 2 — Trust strip */}
      <section className="bg-berry py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: IconScissors, text: "42 Years of experience" },
              { icon: IconHeart, text: "Women & children welcome" },
              { icon: IconCar, text: "We come to you, all of Winnipeg" },
              { icon: IconHome, text: "Salon quality, home comfort" },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="flex flex-col items-center text-center gap-4 group">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                  <item.icon className="w-8 h-8 text-rose-light" />
                </div>
                <span className="text-white font-bold text-lg max-w-[200px] leading-snug">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust Strip Bottom Wave */}
      <div className="wave-divider text-berry bg-ivory">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none" className="rotate-180">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      {/* Section 3 — "Getting gorgeous is easy" */}
      <section className="py-24 px-4 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-berry mb-6">Getting gorgeous is easy</h2>
            <p className="text-xl text-warm-ink max-w-2xl mx-auto">
              Three simple steps between you and your best hair day, without ever leaving home.
            </p>
          </motion.div>

          {/* Grid Layout strictly controlled as requested */}
          <style dangerouslySetInnerHTML={{__html: `
            .steps-grid {
              display: grid;
              gap: 2rem;
            }
            @media (min-width: 841px) {
              .steps-grid { grid-template-columns: repeat(3, 1fr); }
            }
            @media (max-width: 840px) {
              .steps-grid { grid-template-columns: 1fr; }
            }
          `}} />

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="steps-grid"
          >
            {[
              {
                icon: IconCalendar,
                title: "1. Request a visit",
                desc: "Fill in the quick booking form with your address and preferred day. Pia confirms by phone or email within 24 hours."
              },
              {
                icon: IconCar,
                title: "2. Pia comes to you",
                desc: "She arrives with everything needed: professional tools, cape, and products. All you need is a chair and a plug."
              },
              {
                icon: IconSparkles,
                title: "3. Enjoy your new look",
                desc: "Relax in your own space while 42 years of skill work their magic. Perfect for busy moms, seniors, and wiggly kids."
              }
            ].map((card, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-white rounded-[32px] p-8 md:p-10 card-shadow border border-rose flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-blush flex items-center justify-center mb-6">
                  <card.icon className="w-10 h-10 text-red" />
                </div>
                <h3 className="text-2xl font-serif text-berry mb-4">{card.title}</h3>
                <p className="text-warm-ink text-lg leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Top Wave for Red CTA */}
      <div className="wave-divider text-red bg-ivory">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      {/* Section 4 — Red CTA band */}
      <section className="bg-gradient-to-r from-red to-[#ff2a38] py-20 px-4 relative overflow-hidden">
        {/* Decorative white ribbon swirl SVG behind */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 1440 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <path d="M-100 200C150 50 350 350 700 200C1050 50 1250 350 1540 200" stroke="#FFFFFF" strokeWidth="40" fill="none" strokeLinecap="round"/>
            <path d="M-100 250C200 100 300 400 800 250C1300 100 1400 400 1540 250" stroke="#FFFFFF" strokeWidth="60" fill="none" strokeLinecap="round"/>
          </svg>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6">Ready for a fresh look?</h2>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
            Booking takes less than a minute, and your salon chair is already waiting in your living room.
          </p>
          <Link href="/booking" className="inline-flex items-center justify-center rounded-full px-8 py-4 font-bold transition-all duration-300 shadow-lg hover:-translate-y-[2px] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red bg-white text-red text-lg w-full sm:w-auto">
            Book your visit today
          </Link>
        </motion.div>
      </section>

    </Layout>
  );
}
