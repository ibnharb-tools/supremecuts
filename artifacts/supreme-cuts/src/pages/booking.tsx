import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { 
  IconPhone, 
  IconMail, 
  IconHome, 
  IconClock 
} from '@/components/icons';
import badgeLogo from '@assets/image-removebg-preview_(2)_1784345762525.png';

export default function Booking() {
  useEffect(() => {
    document.title = "Book a Home Visit | SupremeCuts Winnipeg";
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', "Request a mobile hair appointment in Winnipeg. Pia comes to your home, Mon-Sat by appointment. Fill in the quick form and she'll confirm within 24 hours.");
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <Layout>
      <section className="pt-12 pb-24 px-4 bg-ivory ribbon-bg min-h-screen">
        <div className="max-w-6xl mx-auto">
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center mb-12 lg:mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-serif text-berry mb-4">Request your home visit</h1>
            <p className="text-xl text-warm-ink max-w-2xl mx-auto">
              Fill this in and Pia will get back to you within 24 hours to confirm.
            </p>
          </motion.div>

          <div className="flex flex-col-reverse lg:flex-row gap-10 lg:gap-16 items-start">
            
            {/* Left: Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-[60%] bg-white rounded-[32px] p-6 sm:p-10 card-shadow border border-rose"
            >
              <form action="https://formsubmit.co/supremecuts@gmail.com" method="POST" className="space-y-6">
                {/* Hidden Fields for FormSubmit */}
                <input type="hidden" name="_subject" value="New SupremeCuts booking request!" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value={window.location.origin + "/thank-you"} />
                <input type="text" name="_honey" style={{ display: 'none' }} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-warm-ink font-bold ml-1">Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 focus:outline-none focus:border-red focus:bg-white transition-colors"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-warm-ink font-bold ml-1">Phone *</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 focus:outline-none focus:border-red focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-warm-ink font-bold ml-1">Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 focus:outline-none focus:border-red focus:bg-white transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-warm-ink font-bold ml-1">Neighbourhood / Address *</label>
                  <input 
                    type="text" 
                    name="address" 
                    required 
                    className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 focus:outline-none focus:border-red focus:bg-white transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-warm-ink font-bold ml-1">Main Service Needed</label>
                    <div className="relative">
                      <select 
                        name="service" 
                        className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 appearance-none focus:outline-none focus:border-red focus:bg-white transition-colors text-warm-ink"
                      >
                        <option value="Haircut & Style">Haircut & Style</option>
                        <option value="Wash Cut & Blow-Dry">Wash Cut & Blow-Dry</option>
                        <option value="Trim & Tidy">Trim & Tidy</option>
                        <option value="Blow-Dry / Styling">Blow-Dry / Styling</option>
                        <option value="Roots Touch Up">Roots Touch Up</option>
                        <option value="Full Colour">Full Colour</option>
                        <option value="Partial Highlights">Partial Highlights</option>
                        <option value="Full Highlights">Full Highlights</option>
                        <option value="Perm">Perm</option>
                        <option value="Senior's Package">Senior's Package</option>
                        <option value="Kids' Buzz Cut">Kids' Buzz Cut</option>
                        <option value="Kids' Haircut">Kids' Haircut</option>
                        <option value="Family / Group visit">Family / Group visit</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-warm-ink">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-warm-ink font-bold ml-1">How many people?</label>
                    <div className="relative">
                      <select 
                        name="people" 
                        className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 appearance-none focus:outline-none focus:border-red focus:bg-white transition-colors text-warm-ink"
                      >
                        <option value="1">1 person</option>
                        <option value="2">2 people</option>
                        <option value="3">3 people</option>
                        <option value="4+">4+ people</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-warm-ink">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-warm-ink font-bold ml-1">Preferred Date</label>
                    <input 
                      type="date" 
                      name="date" 
                      className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 focus:outline-none focus:border-red focus:bg-white transition-colors text-warm-ink"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-warm-ink font-bold ml-1">Preferred Time</label>
                    <div className="relative">
                      <select 
                        name="time" 
                        className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 appearance-none focus:outline-none focus:border-red focus:bg-white transition-colors text-warm-ink"
                      >
                        <option value="Flexible">Flexible</option>
                        <option value="Morning 9-12">Morning (9am - 12pm)</option>
                        <option value="Afternoon 12-4">Afternoon (12pm - 4pm)</option>
                        <option value="Evening 4-7">Evening (4pm - 7pm)</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-warm-ink">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-warm-ink font-bold ml-1">Notes</label>
                  <textarea 
                    name="notes" 
                    rows={4}
                    placeholder="Kids' ages, hair type, parking notes, accessibility..."
                    className="w-full rounded-2xl border-2 border-rose bg-ivory/50 px-4 py-3 focus:outline-none focus:border-red focus:bg-white transition-colors resize-y"
                  ></textarea>
                </div>

                <div className="pt-4 flex flex-col items-center">
                  <button type="submit" className="btn-primary w-full md:w-auto px-12 py-4 text-lg shadow-xl shadow-red/20">
                    Send booking request
                  </button>
                  <p className="mt-4 text-sm text-warm-ink/70 italic text-center max-w-sm">
                    This isn't a confirmed appointment yet. Pia will call or email you to lock in the time.
                  </p>
                </div>

              </form>
            </motion.div>

            {/* Right: Sidebar */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full lg:w-[35%] bg-blush/60 rounded-[32px] p-8 card-shadow border border-rose sticky top-28"
            >
              <h2 className="text-3xl font-serif text-berry mb-8">Prefer to talk?</h2>
              
              <div className="space-y-6 mb-12">
                <a href="tel:204-795-9404" className="flex items-center gap-4 text-warm-ink hover:text-red transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
                    <IconPhone className="w-5 h-5 text-red" />
                  </div>
                  <span className="font-bold text-lg">204-795-9404</span>
                </a>
                
                <a href="mailto:supremecuts@gmail.com" className="flex items-center gap-4 text-warm-ink hover:text-red transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
                    <IconMail className="w-5 h-5 text-red" />
                  </div>
                  <span className="font-bold text-lg break-all">supremecuts@gmail.com</span>
                </a>
                
                <div className="flex items-center gap-4 text-warm-ink">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <IconHome className="w-5 h-5 text-red" />
                  </div>
                  <span className="font-bold text-lg leading-snug">Winnipeg & surrounding communities</span>
                </div>
                
                <div className="flex items-center gap-4 text-warm-ink">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <IconClock className="w-5 h-5 text-red" />
                  </div>
                  <span className="font-bold text-lg">Mon-Sat, by appointment</span>
                </div>
              </div>

              <div className="flex justify-center border-t border-rose/50 pt-8">
                <img src={badgeLogo} alt="SupremeCuts Logo" className="w-[80px] h-auto opacity-90" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
