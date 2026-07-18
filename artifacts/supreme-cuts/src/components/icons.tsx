import React from 'react';
import { 
  Scissors, 
  Calendar, 
  Car, 
  Home, 
  Sparkles, 
  Heart, 
  Palette, 
  Phone, 
  Mail, 
  MapPin, 
  Clock 
} from 'lucide-react';

export const IconScissors = (props: React.ComponentProps<typeof Scissors>) => <Scissors strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconCalendar = (props: React.ComponentProps<typeof Calendar>) => <Calendar strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconCar = (props: React.ComponentProps<typeof Car>) => <Car strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconHome = (props: React.ComponentProps<typeof Home>) => <Home strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconSparkles = (props: React.ComponentProps<typeof Sparkles>) => <Sparkles strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconHeart = (props: React.ComponentProps<typeof Heart>) => <Heart strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconPalette = (props: React.ComponentProps<typeof Palette>) => <Palette strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconPhone = (props: React.ComponentProps<typeof Phone>) => <Phone strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconMail = (props: React.ComponentProps<typeof Mail>) => <Mail strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconMapPin = (props: React.ComponentProps<typeof MapPin>) => <MapPin strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;
export const IconClock = (props: React.ComponentProps<typeof Clock>) => <Clock strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props} />;

// Custom inline SVGs for the ones missing from standard lucide that fit the request closely
export const IconComb = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <rect x="2" y="6" width="20" height="12" rx="3" />
    <line x1="6" y1="12" x2="6" y2="18" />
    <line x1="10" y1="12" x2="10" y2="18" />
    <line x1="14" y1="12" x2="14" y2="18" />
    <line x1="18" y1="12" x2="18" y2="18" />
  </svg>
);

export const IconHairDryer = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M19 14h-3V6a4 4 0 0 0-4-4H4v8h8v10a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-6z" />
    <path d="M2 6h2" />
    <path d="M2 10h2" />
    <path d="M14 6h6" />
    <path d="M14 10h6" />
  </svg>
);

export const IconChild = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <circle cx="12" cy="10" r="6" />
    <path d="M8 10h.01" />
    <path d="M16 10h.01" />
    <path d="M10 13.5a4 4 0 0 0 4 0" />
    <path d="M12 4c-3 0-5 2-5 5" />
    <path d="M7 21v-4a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v4" />
  </svg>
);
