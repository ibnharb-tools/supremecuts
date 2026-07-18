import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import badgeLogo from '@assets/image-removebg-preview_(2)_1784345762525.png';
import wordmarkLogo from '@assets/image-removebg-preview_(3)_1784345762526.png';
import { IconPhone, IconMail, IconMapPin } from './icons';
import { Menu, X } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="flex flex-col min-h-[100dvh] bg-ivory">
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-ivory/80 border-b border-rose/30 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <img src={badgeLogo} alt="SupremeCuts Badge Logo" className="h-[52px] w-auto object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className={`text-base font-bold transition-colors ${location === '/' ? 'text-red' : 'text-warm-ink hover:text-red'}`}>Home</Link>
            <Link href="/about" className={`text-base font-bold transition-colors ${location === '/about' ? 'text-red' : 'text-warm-ink hover:text-red'}`}>About Pia</Link>
            <Link href="/services" className={`text-base font-bold transition-colors ${location === '/services' ? 'text-red' : 'text-warm-ink hover:text-red'}`}>Services & Pricing</Link>
            <Link href="/booking" className="btn-primary py-2.5 px-6 ml-2">Book a Visit</Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-warm-ink"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-ivory border-b border-rose shadow-lg py-6 px-4 flex flex-col gap-6">
            <Link href="/" className={`text-lg font-bold ${location === '/' ? 'text-red' : 'text-warm-ink'}`}>Home</Link>
            <Link href="/about" className={`text-lg font-bold ${location === '/about' ? 'text-red' : 'text-warm-ink'}`}>About Pia</Link>
            <Link href="/services" className={`text-lg font-bold ${location === '/services' ? 'text-red' : 'text-warm-ink'}`}>Services & Pricing</Link>
            <Link href="/booking" className="btn-primary w-full text-center mt-2 py-3">Book a Visit</Link>
          </div>
        )}
      </header>

      <main className="flex-grow flex flex-col w-full">
        {children}
      </main>

      {/* Top Wave for Footer */}
      <div className="wave-divider bg-transparent text-berry mt-auto">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      <footer className="bg-berry text-rose pt-12 pb-8 px-4 md:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-12">
          
          <div className="flex flex-col gap-6">
            <Link href="/">
              <img 
                src={wordmarkLogo} 
                alt="SupremeCuts Logo" 
                className="max-w-[280px] w-full"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </Link>
            <p className="text-rose/90 text-lg max-w-sm font-sans leading-relaxed">
              Winnipeg's mobile hair salon. 42 years of experience, delivered to your door with love.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-xl text-white mb-2">Explore</h4>
            <Link href="/" className="text-rose/80 hover:text-white transition-colors w-fit">Home</Link>
            <Link href="/about" className="text-rose/80 hover:text-white transition-colors w-fit">About Pia</Link>
            <Link href="/services" className="text-rose/80 hover:text-white transition-colors w-fit">Services & Pricing</Link>
            <Link href="/booking" className="text-rose/80 hover:text-white transition-colors w-fit">Book a Visit</Link>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-xl text-white mb-2">Contact</h4>
            <a href="tel:204-795-9402" className="flex items-center gap-3 text-rose/80 hover:text-white transition-colors w-fit group">
              <span className="w-10 h-10 rounded-full bg-rose-light/10 flex items-center justify-center text-rose-light group-hover:bg-rose-light/20 transition-colors">
                <IconPhone className="w-5 h-5" />
              </span>
              204-795-9402
            </a>
            <a href="mailto:supremecuts@gmail.com" className="flex items-center gap-3 text-rose/80 hover:text-white transition-colors w-fit group">
              <span className="w-10 h-10 rounded-full bg-rose-light/10 flex items-center justify-center text-rose-light group-hover:bg-rose-light/20 transition-colors">
                <IconMail className="w-5 h-5" />
              </span>
              supremecuts@gmail.com
            </a>
            <div className="flex items-center gap-3 text-rose/80 w-fit group">
              <span className="w-10 h-10 rounded-full bg-rose-light/10 flex items-center justify-center text-rose-light transition-colors">
                <IconMapPin className="w-5 h-5" />
              </span>
              Winnipeg, Manitoba
            </div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto pt-8 border-t border-rose/20 text-center text-sm text-rose/60">
          © {new Date().getFullYear()} SupremeCuts Hairdressing, Pia Dimaggio Harb
        </div>
      </footer>
    </div>
  );
}
