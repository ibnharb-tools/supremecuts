import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { IconSparkles } from '@/components/icons';

export default function ThankYou() {
  return (
    <Layout>
      <section className="flex-grow flex items-center justify-center py-20 px-4 bg-ivory ribbon-bg min-h-[60vh]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white rounded-[32px] p-10 md:p-16 card-shadow border border-rose max-w-2xl w-full text-center flex flex-col items-center"
        >
          <div className="w-24 h-24 rounded-full bg-blush flex items-center justify-center mb-8">
            <IconSparkles className="w-12 h-12 text-red" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-serif text-berry mb-6">Thank you!</h1>
          
          <p className="text-xl text-warm-ink mb-10 leading-relaxed max-w-lg">
            Your request is on its way to Pia. She'll be in touch within 24 hours to confirm your appointment.
          </p>
          
          <Link href="/" className="btn-primary text-lg px-10 py-4 shadow-lg shadow-red/20 w-full sm:w-auto">
            Back to home
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
}
