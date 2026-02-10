'use client';
import { useState, useEffect, useRef } from "react";

/* ── SVG Icon Components ── */
const Icons = {
  Trophy: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 19.24 7 20v2h10v-2c0-.76-.85-1.25-2.03-1.79C14.47 17.98 14 17.55 14 17v-2.34" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  ),
  Globe: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  ),
  MapPin: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Play: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  ),
  Users: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Tv: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="15" x="2" y="7" rx="2" ry="2" /><polyline points="17 2 12 7 7 2" />
    </svg>
  ),
  GraduationCap: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
    </svg>
  ),
  BarChart: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" x2="12" y1="20" y2="10" /><line x1="18" x2="18" y1="20" y2="4" /><line x1="6" x2="6" y1="20" y2="16" />
    </svg>
  ),
  Shield: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  LayoutGrid: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  ),
  Plane: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  ),
  ArrowRight: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  ),
  Quote: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} opacity="0.15">
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21c0 1 0 1 1 1z" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
    </svg>
  ),
  ChevronDown: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
  Menu: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  ),
  Calendar: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" /><line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" />
      <path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" />
      <path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" />
    </svg>
  ),
  Star: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  ExternalLink: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  ),
  Crown: ({ size = 24, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" /><path d="M3 20h18" />
    </svg>
  ),
};

/* ── Destination icons as abstract SVGs ── */
const DestinationIcon = ({ type, color, size = 48 }) => {
  const icons = {
    tropical: (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill={color} opacity="0.1" />
        <circle cx="24" cy="24" r="12" fill={color} opacity="0.15" />
        <path d="M24 8v32M14 14l20 20M34 14L14 34" stroke={color} strokeWidth="1" opacity="0.3" />
        <circle cx="24" cy="24" r="4" fill={color} opacity="0.6" />
      </svg>
    ),
    arena: (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <rect x="8" y="16" width="32" height="20" rx="3" fill={color} opacity="0.1" />
        <path d="M8 20h32" stroke={color} strokeWidth="1.5" opacity="0.4" />
        <path d="M14 12l10-4 10 4" stroke={color} strokeWidth="1.5" opacity="0.5" />
        <rect x="18" y="24" width="12" height="8" rx="1" fill={color} opacity="0.2" />
      </svg>
    ),
    heritage: (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <path d="M12 36V18l12-8 12 8v18" stroke={color} strokeWidth="1.5" opacity="0.4" />
        <rect x="20" y="26" width="8" height="10" rx="1" fill={color} opacity="0.15" />
        <circle cx="24" cy="18" r="3" fill={color} opacity="0.3" />
        <line x1="8" y1="36" x2="40" y2="36" stroke={color} strokeWidth="1.5" opacity="0.3" />
      </svg>
    ),
    skyline: (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <rect x="10" y="20" width="6" height="18" rx="1" fill={color} opacity="0.15" />
        <rect x="18" y="12" width="6" height="26" rx="1" fill={color} opacity="0.2" />
        <rect x="26" y="16" width="6" height="22" rx="1" fill={color} opacity="0.15" />
        <rect x="34" y="22" width="6" height="16" rx="1" fill={color} opacity="0.1" />
        <line x1="6" y1="38" x2="42" y2="38" stroke={color} strokeWidth="1.5" opacity="0.3" />
      </svg>
    ),
    landscape: (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <path d="M6 36l12-16 8 10 6-6 10 12" stroke={color} strokeWidth="1.5" opacity="0.4" />
        <circle cx="36" cy="14" r="4" fill={color} opacity="0.2" />
        <line x1="6" y1="36" x2="42" y2="36" stroke={color} strokeWidth="1.5" opacity="0.3" />
      </svg>
    ),
    emerging: (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <path d="M24 8l4 8h-8l4-8z" fill={color} opacity="0.2" />
        <circle cx="24" cy="26" r="10" stroke={color} strokeWidth="1.5" opacity="0.3" />
        <path d="M24 16v20M14 26h20" stroke={color} strokeWidth="1" opacity="0.2" />
        <circle cx="24" cy="26" r="3" fill={color} opacity="0.4" />
      </svg>
    ),
  };
  return icons[type] || icons.emerging;
};

const WPCHomepage = () => {
  const [activeDestination, setActiveDestination] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const [calFilter, setCalFilter] = useState("all");
  const statsRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  /* ── WPC Green Palette ── */
  const C = {
    primary: "#1B8E4A",       // WPC Core Green
    primaryLight: "#24A85A",  // Lighter green for hovers
    primaryDark: "#146B38",   // Darker green
    accent: "#2ECC71",        // Bright green accent
    gold: "#D4A843",          // Gold for highlights/awards
    bg: "#080C0A",            // Near-black with green tint
    bgCard: "#0D1210",        // Card background
    bgLight: "#111916",       // Lighter section bg
    text: "#F0F4F1",          // Off-white with green tint
    textMuted: "rgba(240,244,241,0.5)",
    textFaint: "rgba(240,244,241,0.3)",
    border: "rgba(27,142,74,0.15)",
    borderFaint: "rgba(240,244,241,0.06)",
  };

  const destinations = [
    // ASIA (16 events)
    { id: "bangkok1", name: "Bangkok", country: "Thailand", date: "Jan 28", x: 70, y: 48, region: "asia", hotel: "Centara Grand", airport: "BKK", tagline: "Thailand Open", players: "400+" },
    { id: "bangkok2", name: "Bangkok", country: "Thailand", date: "Mar 11", x: 71, y: 49, region: "asia", hotel: "Marriott Sukhumvit", airport: "BKK", tagline: "Asia Open", players: "600+" },
    { id: "penang", name: "Penang", country: "Malaysia", date: "Apr 9", x: 71, y: 53, region: "asia", hotel: "Shangri-La Penang", airport: "PEN", tagline: "WPC Penang", players: "300+" },
    { id: "shenzhen", name: "Shenzhen", country: "China", date: "Apr 24", x: 76, y: 42, region: "asia", hotel: "The Langham", airport: "SZX", tagline: "WPC Shenzhen", players: "500+" },
    { id: "bangkok3", name: "Bangkok", country: "Thailand", date: "May 2", x: 70, y: 50, region: "asia", hotel: "Hilton Bangkok", airport: "BKK", tagline: "WPC Bangkok", players: "400+" },
    { id: "korea", name: "Seoul", country: "South Korea", date: "Jun", x: 79, y: 36, region: "asia", hotel: "Grand Hyatt Seoul", airport: "ICN", tagline: "WPC Korea", players: "350+" },
    { id: "kl", name: "Kuala Lumpur", country: "Malaysia", date: "Jul 14", x: 72, y: 54, region: "asia", hotel: "One World Hotel", airport: "KUL", tagline: "WPC Malaysia", players: "1000+" },
    { id: "dongguan", name: "Dongguan", country: "China", date: "Aug 12", x: 76, y: 43, region: "asia", hotel: "Sheraton Dongguan", airport: "CAN", tagline: "WPC Dongguan", players: "400+" },
    { id: "philippines", name: "Manila", country: "Philippines", date: "Aug", x: 79, y: 50, region: "asia", hotel: "Makati Shangri-La", airport: "MNL", tagline: "WPC Philippines", players: "350+" },
    { id: "bali", name: "Bali", country: "Indonesia", date: "Sep 20", x: 74, y: 60, region: "asia", hotel: "Westin Resort Bali", airport: "DPS", tagline: "Championship", players: "800+" },
    { id: "chengdu", name: "Chengdu", country: "China", date: "Oct", x: 73, y: 40, region: "asia", hotel: "The Ritz-Carlton", airport: "CTU", tagline: "WPC Chengdu", players: "400+" },
    { id: "johorbaru", name: "Johor Bahru", country: "Malaysia", date: "Oct 20", x: 72, y: 55, region: "asia", hotel: "DoubleTree JB", airport: "JHB", tagline: "WPC Johor Baru", players: "300+" },
    { id: "india", name: "Mumbai", country: "India", date: "Nov 2", x: 63, y: 46, region: "asia", hotel: "Taj Mahal Palace", airport: "BOM", tagline: "WPC India", players: "600+" },
    { id: "hongkong", name: "Hong Kong", country: "Hong Kong", date: "Dec 11", x: 77, y: 43, region: "asia", hotel: "The Peninsula", airport: "HKG", tagline: "WPC Hong Kong", players: "500+" },
    // EUROPE (16 events)
    { id: "egypt", name: "Cairo", country: "Egypt", date: "Jan 8", x: 52, y: 42, region: "europe", hotel: "Marriott Mena House", airport: "CAI", tagline: "Egypt Open", players: "250+" },
    { id: "czech", name: "Prague", country: "Czech Republic", date: "Jan 23", x: 50, y: 30, region: "europe", hotel: "Hilton Prague", airport: "PRG", tagline: "Czech Open", players: "200+" },
    { id: "malaga", name: "Málaga", country: "Spain", date: "Feb 25", x: 46, y: 37, region: "europe", hotel: "Gran Hotel Miramar", airport: "AGP", tagline: "European Open", players: "500+" },
    { id: "turkey", name: "Antalya", country: "Turkey", date: "Apr 9", x: 53, y: 36, region: "europe", hotel: "Rixos Premium", airport: "AYT", tagline: "WPC Turkey", players: "300+" },
    { id: "hungary", name: "Budapest", country: "Hungary", date: "Apr 24", x: 51, y: 30, region: "europe", hotel: "InterContinental", airport: "BUD", tagline: "Pannon Cup", players: "200+" },
    { id: "rome", name: "Rome", country: "Italy", date: "May 8", x: 49, y: 34, region: "europe", hotel: "Rome Cavalieri", airport: "FCO", tagline: "WPC Rome", players: "350+" },
    { id: "portugal", name: "Lisbon", country: "Portugal", date: "Jun", x: 43, y: 37, region: "europe", hotel: "Four Seasons Lisbon", airport: "LIS", tagline: "WPC Portugal", players: "250+" },
    { id: "england", name: "Leeds", country: "England", date: "Jun 19", x: 47, y: 27, region: "europe", hotel: "Queens Hotel", airport: "LBA", tagline: "WPC England", players: "300+" },
    { id: "italy2", name: "Milan", country: "Italy", date: "Jul 1", x: 49, y: 31, region: "europe", hotel: "Armani Hotel", airport: "MXP", tagline: "WPC Italy", players: "300+" },
    { id: "poland", name: "Warsaw", country: "Poland", date: "Jul 24", x: 52, y: 28, region: "europe", hotel: "Raffles Europejski", airport: "WAW", tagline: "WPC Poland", players: "250+" },
    { id: "belgium", name: "Brussels", country: "Belgium", date: "Aug", x: 48, y: 28, region: "europe", hotel: "Hotel Amigo", airport: "BRU", tagline: "WPC Belgium", players: "200+" },
    { id: "eumasters", name: "TBA", country: "EU Masters", date: "Sep 12", x: 55, y: 32, region: "europe", hotel: "TBA", airport: "TBA", tagline: "EU Masters", players: "400+" },
    { id: "slovakia", name: "Bratislava", country: "Slovakia", date: "Oct", x: 51, y: 30.5, region: "europe", hotel: "Grand Hotel River", airport: "BTS", tagline: "WPC Slovakia", players: "200+" },
    { id: "milan2", name: "Milan", country: "Italy", date: "Nov 2", x: 49, y: 32, region: "europe", hotel: "Bulgari Hotel", airport: "MXP", tagline: "WPC Milan", players: "300+" },
    { id: "germany", name: "Germany", country: "Germany", date: "Nov 27", x: 49, y: 29, region: "europe", hotel: "TBA", airport: "TBA", tagline: "WPC Germany", players: "250+" },
    { id: "marrakesh", name: "Marrakesh", country: "Morocco", date: "Dec", x: 45, y: 40, region: "europe", hotel: "La Mamounia", airport: "RAK", tagline: "WPC Finals", players: "600+" },
  ];

  // Key flight routes for map animation
  const flightRoutes = [
    { from: { x: 47, y: 28 }, to: { x: 70, y: 48 } },   // Europe → Bangkok
    { from: { x: 49, y: 34 }, to: { x: 72, y: 54 } },    // Rome → KL
    { from: { x: 46, y: 37 }, to: { x: 74, y: 60 } },    // Málaga → Bali
    { from: { x: 52, y: 42 }, to: { x: 63, y: 46 } },    // Cairo → Mumbai
    { from: { x: 77, y: 43 }, to: { x: 49, y: 31 } },    // HK → Milan
    { from: { x: 45, y: 40 }, to: { x: 79, y: 36 } },    // Marrakesh → Seoul
    { from: { x: 52, y: 28 }, to: { x: 76, y: 42 } },    // Warsaw → Shenzhen
    { from: { x: 43, y: 37 }, to: { x: 79, y: 50 } },    // Lisbon → Manila
  ];

  const stats = [
    { number: "80+", label: "Tournaments" },
    { number: "15+", label: "Countries" },
    { number: "60000+", label: "Players", display: "60K+" },
    { number: "5", label: "Continents" },
    { number: "6", label: "Years" },
  ];

  const testimonials = [
    { name: "Sarah K.", route: "Australia → Bali", quote: "I came for the tournament, stayed for the friendships. WPC isn't just pickleball — it's a global family." },
    { name: "Marco R.", route: "Italy → India", quote: "Playing at the Cricket Club of India was surreal. The WPC takes you to places you'd never discover on your own." },
    { name: "Yuki T.", route: "Japan → Malaysia", quote: "1000 players from 17 countries on a rooftop in KL. Where else does this happen? Only at WPC." },
  ];

  const ecosystem = [
    { icon: "Trophy", name: "WPC Series", desc: "The world's largest pickleball tournament series. 80+ events across 15+ countries.", color: C.accent },
    { icon: "Shield", name: "PCL Champions League", desc: "Team-based competition. National pride. The Champions League of pickleball.", color: C.gold },
    { icon: "GraduationCap", name: "WPC Clinics", desc: "Premium training programs with world-class coaches at every skill level.", color: "#E87040" },
    { icon: "Tv", name: "Pickleball Stream TV", desc: "Live streaming from every WPC event. Never miss a match, wherever you are.", color: "#5CA4F0" },
    { icon: "LayoutGrid", name: "ExpressCourt", desc: "Portable indoor courts. Bring professional pickleball infrastructure anywhere.", color: C.primary },
    { icon: "BarChart", name: "Global Rankings (GPR)", desc: "Unified ranking system across all WPC events. Track your progress worldwide.", color: "#B088F0" },
  ];

  const hallOfFame = [
    { name: "Ben Johns", country: "USA", title: "World No. 1", initials: "BJ" },
    { name: "Tyson McGuffin", country: "USA", title: "WPC Champion", initials: "TM" },
    { name: "Kyle Yates", country: "USA", title: "WPC Champion", initials: "KY" },
    { name: "Anna Leigh Waters", country: "USA", title: "Triple Crown", initials: "AW" },
    { name: "Federico Staksrud", country: "ARG", title: "WPC Pro", initials: "FS" },
    { name: "Lea Jansen", country: "USA", title: "WPC Pro", initials: "LJ" },
    { name: "Parris Todd", country: "USA", title: "WPC Pro", initials: "PT" },
    { name: "Andrei Daescu", country: "ROU", title: "European Star", initials: "AD" },
    { name: "Callie Smith", country: "USA", title: "WPC Pro", initials: "CS" },
    { name: "Jay Devilliers", country: "RSA", title: "WPC International", initials: "JD" },
    { name: "Irina Tereschenko", country: "RUS", title: "WPC Pro", initials: "IT" },
    { name: "Zane Navratil", country: "USA", title: "WPC Champion", initials: "ZN" },
  ];

  const calendarEvents = [
    // JANUARY
    { month: "JAN", day: "10", title: "WPC Masters", location: "Asia", region: "asia", type: "Masters", status: "open" },
    { month: "JAN", day: "8", title: "Egypt Open", location: "Egypt", region: "europe", type: "Open", status: "open" },
    { month: "JAN", day: "23", title: "WPC Czech Open", location: "Czech Republic", region: "europe", type: "Open", status: "open" },
    { month: "JAN", day: "28", title: "Thailand Open", location: "Thailand", region: "asia", type: "Open", status: "open" },
    // FEBRUARY
    { month: "FEB", day: "25", title: "WPC European Open", location: "Málaga, Spain", region: "europe", type: "European Open", status: "open" },
    // MARCH
    { month: "MAR", day: "11", title: "WPC Asia Open", location: "Bangkok, Thailand", region: "asia", type: "Asia Open", status: "open" },
    // APRIL
    { month: "APR", day: "9", title: "WPC Penang", location: "Penang, Malaysia", region: "asia", type: "Open", status: "coming" },
    { month: "APR", day: "9", title: "WPC Turkey", location: "Turkey", region: "europe", type: "Open", status: "coming" },
    { month: "APR", day: "24", title: "WPC Shenzhen", location: "Shenzhen, China", region: "asia", type: "Open", status: "coming" },
    { month: "APR", day: "24", title: "WPC Hungary — Pannon Cup", location: "Hungary", region: "europe", type: "Open", status: "coming" },
    // MAY
    { month: "MAY", day: "2", title: "WPC Bangkok", location: "Bangkok, Thailand", region: "asia", type: "Open", status: "coming" },
    { month: "MAY", day: "8", title: "WPC Rome", location: "Rome, Italy", region: "europe", type: "Open", status: "coming" },
    // JUNE
    { month: "JUN", day: "", title: "WPC Korea", location: "South Korea", region: "asia", type: "Open", status: "coming" },
    { month: "JUN", day: "", title: "WPC Portugal", location: "Portugal", region: "europe", type: "Open", status: "coming" },
    { month: "JUN", day: "19", title: "WPC England", location: "England, UK", region: "europe", type: "Open", status: "coming" },
    // JULY
    { month: "JUL", day: "1", title: "WPC Italy", location: "Italy", region: "europe", type: "Open", status: "coming" },
    { month: "JUL", day: "14", title: "WPC Malaysia", location: "Kuala Lumpur, Malaysia", region: "asia", type: "Championship", status: "coming" },
    { month: "JUL", day: "24", title: "WPC Poland", location: "Poland", region: "europe", type: "Open", status: "coming" },
    // AUGUST
    { month: "AUG", day: "30", title: "WPC Belgium", location: "Belgium", region: "europe", type: "Open", status: "coming" },
    { month: "AUG", day: "12", title: "WPC Dongguan", location: "Dongguan, China", region: "asia", type: "Open", status: "coming" },
    { month: "AUG", day: "", title: "WPC Philippines", location: "Philippines", region: "asia", type: "Open", status: "coming" },
    // SEPTEMBER
    { month: "SEP", day: "12", title: "WPC EU Masters", location: "China", region: "europe", type: "Masters", status: "coming" },
    { month: "SEP", day: "20", title: "WPC Championship Bali", location: "Bali, Indonesia", region: "asia", type: "Championship", status: "coming" },
    // OCTOBER
    { month: "OCT", day: "", title: "WPC Chengdu", location: "Chengdu, China", region: "asia", type: "Open", status: "coming" },
    { month: "OCT", day: "", title: "WPC Slovakia", location: "Slovakia", region: "europe", type: "Open", status: "coming" },
    { month: "OCT", day: "20", title: "WPC Johor Baru", location: "Johor Baru, Malaysia", region: "asia", type: "Open", status: "coming" },
    // NOVEMBER
    { month: "NOV", day: "2", title: "WPC India", location: "India", region: "asia", type: "Championship", status: "coming" },
    { month: "NOV", day: "2", title: "WPC Milan", location: "Milan, Italy", region: "europe", type: "Open", status: "coming" },
    { month: "NOV", day: "27", title: "WPC Germany", location: "Germany", region: "europe", type: "Open", status: "coming" },
    // DECEMBER
    { month: "DEC", day: "", title: "WPC Finals", location: "Marrakesh, Morocco", region: "europe", type: "Finals", status: "coming" },
    { month: "DEC", day: "11", title: "WPC Hong Kong", location: "Hong Kong", region: "asia", type: "Open", status: "coming" },
  ];

  const Counter = ({ target, visible }) => {
    const [count, setCount] = useState(0);
    const num = parseInt(target.replace(/\D/g, ""));
    const suffix = target.replace(/[\d]/g, "");
    useEffect(() => {
      if (!visible) return;
      let start = 0;
      const duration = 2200;
      const increment = num / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= num) { setCount(num); clearInterval(timer); }
        else setCount(Math.floor(start));
      }, 16);
      return () => clearInterval(timer);
    }, [visible, num]);
    return <span>{count >= 60000 ? "60K" : count}{suffix}</span>;
  };

  const EcoIcon = ({ name, color }) => {
    const Comp = Icons[name];
    return Comp ? <Comp size={32} color={color || C.primary} /> : null;
  };

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: C.bg, color: C.text, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        /* ── NAV ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 20px 40px; display: flex; justify-content: space-between; align-items: center;
          transition: all 0.4s ease;
        }
        .nav.scrolled {
          background: rgba(8,12,10,0.95); backdrop-filter: blur(20px);
          padding: 14px 40px; border-bottom: 1px solid ${C.borderFaint};
        }
        .nav-logo { font-weight: 800; font-size: 22px; letter-spacing: 2px; display: flex; align-items: center; gap: 10px; }
        .nav-logo .wpc { color: ${C.primary}; }
        .nav-logo .series { color: ${C.text}; font-weight: 400; letter-spacing: 4px; font-size: 14px; }
        .nav-links { display: flex; gap: 32px; align-items: center; }
        .nav-links a {
          color: ${C.textMuted}; text-decoration: none; font-size: 13px; font-weight: 500;
          letter-spacing: 1.5px; text-transform: uppercase; transition: color 0.3s; cursor: pointer;
        }
        .nav-links a:hover { color: ${C.primaryLight}; }
        .nav-cta {
          background: ${C.primary} !important; color: white !important;
          padding: 10px 24px !important; border-radius: 6px;
          font-weight: 600 !important; transition: all 0.3s !important;
        }
        .nav-cta:hover { background: ${C.primaryLight} !important; transform: translateY(-2px); box-shadow: 0 8px 30px rgba(27,142,74,0.3); }

        /* ── HERO ── */
        .hero-section {
          position: relative; height: 100vh; min-height: 700px;
          display: flex; flex-direction: column; justify-content: center; align-items: center;
          text-align: center; overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse at 20% 50%, rgba(27,142,74,0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 50%, rgba(46,204,113,0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(20,107,56,0.1) 0%, transparent 50%),
            linear-gradient(180deg, ${C.bg} 0%, #0B100D 50%, ${C.bg} 100%);
        }
        .hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(27,142,74,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(27,142,74,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 70%);
        }
        .hero-particles { position: absolute; inset: 0; overflow: hidden; }
        .particle {
          position: absolute; width: 2px; height: 2px; border-radius: 50%;
          animation: float 8s infinite ease-in-out;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.8; } 90% { opacity: 0.8; }
          50% { transform: translateY(-120px) translateX(40px); }
        }
        .hero-content { position: relative; z-index: 2; max-width: 900px; padding: 0 20px; }
        .hero-tagline {
          font-size: 14px; font-weight: 700; letter-spacing: 6px; text-transform: uppercase;
          color: ${C.gold}; margin-bottom: 20px;
          animation: fadeInUp 0.8s ease-out 0.1s both;
          text-shadow: 0 0 30px rgba(212,168,67,0.3);
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(27,142,74,0.1); border: 1px solid rgba(27,142,74,0.3);
          padding: 8px 20px; border-radius: 50px; font-size: 13px; font-weight: 500;
          letter-spacing: 2px; text-transform: uppercase; color: ${C.accent};
          margin-bottom: 30px; animation: fadeInUp 0.8s ease-out 0.2s both;
        }
        .badge-dot {
          width: 6px; height: 6px; background: ${C.accent}; border-radius: 50%;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.6); }
        }
        .hero-title {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(52px, 8vw, 100px); font-weight: 400; line-height: 1.05;
          margin-bottom: 16px; animation: fadeInUp 0.8s ease-out 0.3s both;
        }
        .hero-title .accent {
          background: linear-gradient(135deg, ${C.primary}, ${C.accent});
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hero-subtitle {
          font-size: clamp(16px, 2.5vw, 20px); font-weight: 300; color: ${C.textMuted};
          margin-bottom: 44px; line-height: 1.7; animation: fadeInUp 0.8s ease-out 0.5s both;
        }
        .hero-buttons {
          display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;
          animation: fadeInUp 0.8s ease-out 0.7s both;
        }
        .btn-primary {
          background: ${C.primary}; color: white; border: none; padding: 16px 36px;
          border-radius: 8px; font-size: 14px; font-weight: 600; letter-spacing: 1.5px;
          text-transform: uppercase; cursor: pointer; transition: all 0.3s;
          font-family: 'Outfit', sans-serif; display: inline-flex; align-items: center; gap: 10px;
        }
        .btn-primary:hover {
          background: ${C.primaryLight}; transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(27,142,74,0.3);
        }
        .btn-secondary {
          background: transparent; color: ${C.text}; border: 1px solid ${C.borderFaint};
          padding: 16px 36px; border-radius: 8px; font-size: 14px; font-weight: 500;
          letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; transition: all 0.3s;
          font-family: 'Outfit', sans-serif; display: inline-flex; align-items: center; gap: 10px;
        }
        .btn-secondary:hover { border-color: ${C.primary}; color: ${C.primaryLight}; }
        .scroll-indicator {
          position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          animation: fadeInUp 0.8s ease-out 1s both;
        }
        .scroll-indicator span { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: ${C.textFaint}; }
        .scroll-line {
          width: 1px; height: 40px;
          background: linear-gradient(to bottom, ${C.primary}, transparent);
          animation: scrollPulse 2s infinite;
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(0.5); }
          50% { opacity: 1; transform: scaleY(1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ── STATS ── */
        .stats-section {
          padding: 80px 40px;
          background: linear-gradient(180deg, ${C.bg}, rgba(27,142,74,0.03), ${C.bg});
          border-top: 1px solid ${C.borderFaint}; border-bottom: 1px solid ${C.borderFaint};
        }
        .stats-grid { display: flex; justify-content: center; gap: 60px; flex-wrap: wrap; max-width: 1000px; margin: 0 auto; }
        .stat-item { text-align: center; min-width: 110px; }
        .stat-number {
          font-family: 'DM Serif Display', serif; font-size: 48px;
          line-height: 1; margin-bottom: 8px;
        }
        .stat-number.green { color: ${C.accent}; }
        .stat-number.gold { color: ${C.gold}; }
        .stat-number.coral { color: #E87040; }
        .stat-label { font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: ${C.textFaint}; font-weight: 500; }

        /* ── MAP SECTION ── */
        .map-section { padding: 100px 40px; position: relative; }
        .section-header { text-align: center; margin-bottom: 60px; }
        .section-label { font-size: 12px; letter-spacing: 4px; text-transform: uppercase; color: ${C.primary}; font-weight: 600; margin-bottom: 14px; }
        .section-title {
          font-family: 'DM Serif Display', serif; font-size: clamp(32px, 5vw, 52px);
          font-weight: 400; line-height: 1.15; margin-bottom: 14px;
        }
        .section-subtitle { font-size: 17px; color: ${C.textMuted}; font-weight: 300; max-width: 560px; margin: 0 auto; line-height: 1.6; }
        .world-map-container {
          position: relative; max-width: 1100px; margin: 0 auto; aspect-ratio: 2 / 1;
          background: radial-gradient(ellipse at center, rgba(27,142,74,0.04) 0%, transparent 70%);
          border: 1px solid ${C.borderFaint}; border-radius: 16px; overflow: hidden;
        }
        .map-grid-bg {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(27,142,74,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(27,142,74,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .map-pin {
          position: absolute; cursor: pointer; transition: all 0.3s ease; z-index: 10;
          transform: translate(-50%, -50%);
        }
        .map-pin:hover { z-index: 20; }
        .pin-dot {
          width: 12px; height: 12px; border-radius: 50%; background: ${C.primary};
          position: relative; transition: transform 0.3s;
          box-shadow: 0 0 12px rgba(27,142,74,0.4);
        }
        .map-pin:hover .pin-dot { transform: scale(1.6); }
        .pin-ring {
          position: absolute; inset: -6px; border-radius: 50%;
          border: 1.5px solid ${C.primary}; opacity: 0.3;
          animation: pingRing 3s infinite;
        }
        @keyframes pingRing {
          0% { transform: scale(1); opacity: 0.3; }
          100% { transform: scale(2.8); opacity: 0; }
        }
        .pin-label {
          position: absolute; top: -38px; left: 50%; transform: translateX(-50%);
          background: rgba(8,12,10,0.92); backdrop-filter: blur(12px);
          border: 1px solid ${C.border}; padding: 5px 14px; border-radius: 6px;
          white-space: nowrap; font-size: 12px; font-weight: 600; letter-spacing: 1px;
          color: ${C.primaryLight}; opacity: 0; transition: opacity 0.3s; pointer-events: none;
        }
        .map-pin:hover .pin-label { opacity: 1; }

        /* ── DESTINATION CARDS ── */
        .destinations-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 20px; max-width: 1200px; margin: 60px auto 0; padding: 0 20px;
        }
        .dest-card {
          border: 1px solid ${C.borderFaint}; border-radius: 14px; padding: 28px 28px 24px;
          cursor: pointer; transition: all 0.4s ease; position: relative; overflow: hidden;
        }
        .dest-card.asia {
          background: linear-gradient(160deg, rgba(46,204,113,0.06), rgba(46,204,113,0.01));
        }
        .dest-card.europe {
          background: linear-gradient(160deg, rgba(212,168,67,0.06), rgba(212,168,67,0.01));
        }
        .dest-card.latam {
          background: linear-gradient(160deg, rgba(232,112,64,0.06), rgba(232,112,64,0.01));
        }
        .dest-card:hover {
          transform: translateY(-5px); border-color: ${C.border};
          box-shadow: 0 20px 60px rgba(0,0,0,0.4);
        }
        .dest-card-accent {
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          opacity: 0; transition: opacity 0.4s;
        }
        .dest-card.asia .dest-card-accent { background: linear-gradient(90deg, ${C.accent}, transparent); }
        .dest-card.europe .dest-card-accent { background: linear-gradient(90deg, ${C.gold}, transparent); }
        .dest-card.latam .dest-card-accent { background: linear-gradient(90deg, #E87040, transparent); }
        .dest-card:hover .dest-card-accent { opacity: 1; }
        .dest-card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
        .dest-date {
          font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase;
          padding: 4px 12px; border-radius: 4px;
        }
        .dest-card.asia .dest-date { background: rgba(46,204,113,0.1); color: ${C.accent}; }
        .dest-card.europe .dest-date { background: rgba(212,168,67,0.1); color: ${C.gold}; }
        .dest-card.latam .dest-date { background: rgba(232,112,64,0.1); color: #E87040; }
        .dest-name { font-family: 'DM Serif Display', serif; font-size: 26px; margin-bottom: 3px; }
        .dest-country { font-size: 13px; color: ${C.textFaint}; margin-bottom: 10px; }
        .dest-tagline {
          font-size: 12px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase;
          color: ${C.primary}; margin-bottom: 10px;
        }
        .dest-description { font-size: 14px; line-height: 1.65; color: ${C.textMuted}; margin-bottom: 18px; }
        .dest-footer { display: flex; justify-content: space-between; align-items: center; }
        .dest-players { font-size: 13px; color: ${C.textFaint}; }
        .dest-players strong { color: ${C.text}; font-weight: 600; }
        .dest-link {
          font-size: 12px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;
          color: ${C.primary}; border: none; background: none; cursor: pointer;
          display: flex; align-items: center; gap: 6px; transition: gap 0.3s;
          font-family: 'Outfit', sans-serif;
        }
        .dest-card:hover .dest-link { gap: 12px; }

        /* ── FOUNDER ── */
        .founder-section {
          padding: 100px 40px;
          background: linear-gradient(180deg, ${C.bg}, ${C.bgLight}, ${C.bg});
        }
        .founder-container {
          max-width: 1000px; margin: 0 auto; display: grid;
          grid-template-columns: 1fr 1.4fr; gap: 60px; align-items: center;
        }
        .founder-visual {
          position: relative; aspect-ratio: 3/4;
          background: linear-gradient(160deg, rgba(27,142,74,0.08), rgba(20,107,56,0.04));
          border-radius: 16px; border: 1px solid ${C.borderFaint};
          display: flex; flex-direction: column; justify-content: flex-end; padding: 30px;
          overflow: hidden;
        }
        .founder-visual-icon {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -60%);
          opacity: 0.06;
        }
        .founder-label { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: ${C.textFaint}; margin-bottom: 6px; }
        .founder-name-visual { font-family: 'DM Serif Display', serif; font-size: 22px; color: ${C.textMuted}; }
        .founder-quote {
          font-family: 'DM Serif Display', serif; font-size: 26px; font-style: italic;
          line-height: 1.45; margin-bottom: 24px; color: rgba(240,244,241,0.85);
        }
        .founder-bio { font-size: 15px; line-height: 1.8; color: ${C.textMuted}; margin-bottom: 20px; }
        .founder-signature {
          font-family: 'DM Serif Display', serif; font-size: 20px; font-style: italic; color: ${C.primary};
        }

        /* ── TESTIMONIALS ── */
        .testimonials-section {
          padding: 100px 40px; border-top: 1px solid ${C.borderFaint};
          background: linear-gradient(180deg, ${C.bg}, rgba(232,112,64,0.02), ${C.bg});
        }
        .testimonials-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px; max-width: 1100px; margin: 0 auto;
        }
        .testimonial-card {
          background: linear-gradient(160deg, rgba(232,112,64,0.04), rgba(232,112,64,0.01));
          border: 1px solid ${C.borderFaint}; border-radius: 14px; padding: 30px; position: relative;
        }
        .testimonial-icon { position: absolute; top: 20px; right: 24px; }
        .testimonial-quote { font-size: 15px; line-height: 1.75; color: rgba(240,244,241,0.65); margin-bottom: 22px; font-style: italic; }
        .testimonial-author { font-weight: 600; font-size: 14px; margin-bottom: 4px; }
        .testimonial-route { font-size: 12px; color: #E87040; font-weight: 500; display: flex; align-items: center; gap: 6px; }

        /* ── SPONSORS ── */
        .sponsors-section {
          padding: 100px 40px; text-align: center;
          background: linear-gradient(180deg, ${C.bg}, rgba(212,168,67,0.03));
          border-top: 1px solid ${C.borderFaint};
        }
        .sponsor-cta-box {
          max-width: 800px; margin: 40px auto 0;
          background: linear-gradient(160deg, rgba(212,168,67,0.06), rgba(212,168,67,0.01));
          border: 1px solid rgba(212,168,67,0.15); border-radius: 20px; padding: 50px;
        }
        .sponsor-stats { display: flex; justify-content: center; gap: 50px; margin-bottom: 30px; flex-wrap: wrap; }
        .sponsor-stat { text-align: center; }
        .sponsor-stat-num { font-family: 'DM Serif Display', serif; font-size: 34px; color: ${C.gold}; }
        .sponsor-stat-label { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: ${C.textFaint}; }

        /* ── HALL OF FAME ── */
        .hof-section {
          padding: 100px 40px; border-top: 1px solid ${C.borderFaint};
          background: linear-gradient(180deg, ${C.bg}, rgba(212,168,67,0.02), ${C.bg});
        }
        .hof-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 16px; max-width: 1100px; margin: 0 auto;
        }
        .hof-card {
          background: linear-gradient(160deg, rgba(212,168,67,0.04), rgba(212,168,67,0.01));
          border: 1px solid ${C.borderFaint}; border-radius: 12px; padding: 24px 16px;
          text-align: center; transition: all 0.4s; position: relative; overflow: hidden;
        }
        .hof-card:hover {
          border-color: rgba(212,168,67,0.2); transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.3);
        }
        .hof-avatar {
          width: 72px; height: 72px; border-radius: 50%; margin: 0 auto 14px;
          background: linear-gradient(145deg, rgba(212,168,67,0.15), rgba(212,168,67,0.05));
          border: 2px solid rgba(212,168,67,0.2);
          display: flex; align-items: center; justify-content: center;
          font-family: 'DM Serif Display', serif; font-size: 22px; color: ${C.gold};
          transition: all 0.4s; position: relative; overflow: hidden;
        }
        .hof-card:hover .hof-avatar {
          border-color: ${C.gold};
          box-shadow: 0 0 20px rgba(212,168,67,0.25);
        }
        .hof-avatar-placeholder {
          width: 100%; height: 100%; border-radius: 50%;
          background: linear-gradient(145deg, rgba(212,168,67,0.2), rgba(212,168,67,0.1));
          display: flex; align-items: center; justify-content: center;
          font-family: 'DM Serif Display', serif; font-size: 22px; color: ${C.gold};
        }
        .hof-name { font-weight: 700; font-size: 14px; margin-bottom: 3px; line-height: 1.3; }
        .hof-country { font-size: 11px; color: ${C.textFaint}; letter-spacing: 1px; margin-bottom: 6px; }
        .hof-title {
          font-size: 10px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;
          color: ${C.gold}; background: rgba(212,168,67,0.08); padding: 3px 8px;
          border-radius: 4px; display: inline-block;
        }
        .hof-note {
          max-width: 600px; margin: 40px auto 0; text-align: center;
          font-size: 14px; color: ${C.textFaint}; line-height: 1.6;
        }
        .hof-note em { color: ${C.textMuted}; font-style: italic; }

        /* ── CALENDAR ── */
        .calendar-section {
          padding: 100px 40px;
          background: linear-gradient(180deg, ${C.bg}, ${C.bgLight}, ${C.bg});
          border-top: 1px solid ${C.borderFaint};
        }
        .calendar-list { max-width: 860px; margin: 0 auto; }
        .cal-filters {
          display: flex; justify-content: center; gap: 8px; margin-bottom: 32px; flex-wrap: wrap;
        }
        .cal-filter-btn {
          padding: 8px 20px; border-radius: 6px; font-size: 12px; font-weight: 600;
          letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer;
          border: 1px solid ${C.borderFaint}; background: transparent; color: ${C.textMuted};
          transition: all 0.3s; font-family: 'Outfit', sans-serif;
        }
        .cal-filter-btn:hover { border-color: ${C.border}; color: ${C.text}; }
        .cal-filter-btn.active {
          background: ${C.primary}; border-color: ${C.primary}; color: white;
        }
        .cal-month-header {
          font-size: 11px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase;
          color: ${C.textFaint}; padding: 20px 0 8px; border-bottom: 1px solid ${C.borderFaint};
          margin-top: 8px;
        }
        .cal-item {
          display: flex; align-items: center; gap: 20px; padding: 14px 0;
          border-bottom: 1px solid rgba(240,244,241,0.03); transition: all 0.3s; cursor: pointer;
        }
        .cal-item:hover { padding-left: 8px; }
        .cal-date {
          min-width: 56px; text-align: center; padding: 8px 0;
          background: rgba(27,142,74,0.06); border: 1px solid ${C.border};
          border-radius: 8px; flex-shrink: 0;
        }
        .cal-month-label {
          font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
          color: ${C.primary}; line-height: 1;
        }
        .cal-day {
          font-family: 'DM Serif Display', serif; font-size: 22px; color: ${C.text}; line-height: 1.2;
        }
        .cal-info { flex: 1; min-width: 0; }
        .cal-title { font-weight: 700; font-size: 15px; margin-bottom: 2px; }
        .cal-location { font-size: 12px; color: ${C.textMuted}; display: flex; align-items: center; gap: 4px; }
        .cal-meta { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .cal-region {
          font-size: 9px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;
          padding: 3px 8px; border-radius: 3px; white-space: nowrap;
        }
        .cal-region.asia { background: rgba(46,204,113,0.1); color: ${C.accent}; }
        .cal-region.europe { background: rgba(212,168,67,0.1); color: ${C.gold}; }
        .cal-type {
          font-size: 9px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;
          padding: 3px 8px; border-radius: 3px; background: rgba(27,142,74,0.08);
          color: ${C.primary}; white-space: nowrap;
        }
        .cal-status {
          font-size: 9px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;
          padding: 4px 10px; border-radius: 4px; white-space: nowrap;
        }
        .cal-status.open { background: ${C.primary}; color: white; }
        .cal-status.coming { background: rgba(212,168,67,0.12); color: ${C.gold}; border: 1px solid rgba(212,168,67,0.25); }
        .cal-count {
          text-align: center; margin-top: 24px; font-size: 14px; color: ${C.textFaint};
        }
        .cal-count strong { color: ${C.primary}; font-weight: 700; }
        .cal-full-link {
          display: flex; align-items: center; justify-content: center; gap: 10px;
          margin-top: 32px; text-align: center;
        }
        .cal-full-link a {
          display: inline-flex; align-items: center; gap: 8px;
          color: ${C.primary}; text-decoration: none; font-size: 13px; font-weight: 600;
          letter-spacing: 1.5px; text-transform: uppercase; padding: 14px 32px;
          border: 1px solid ${C.border}; border-radius: 8px; transition: all 0.3s;
        }
        .cal-full-link a:hover {
          background: rgba(27,142,74,0.08); border-color: ${C.primaryLight};
          transform: translateY(-2px); box-shadow: 0 8px 30px rgba(27,142,74,0.15);
        }

        /* ── ECOSYSTEM ── */
        .ecosystem-section {
          padding: 100px 40px; border-top: 1px solid ${C.borderFaint};
          background: linear-gradient(180deg, ${C.bg}, rgba(27,142,74,0.02), ${C.bg});
        }
        .eco-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px; max-width: 1100px; margin: 40px auto 0;
        }
        .eco-card {
          background: linear-gradient(160deg, rgba(27,142,74,0.04), rgba(27,142,74,0.01));
          border: 1px solid ${C.borderFaint}; border-radius: 14px; padding: 28px;
          text-align: center; transition: all 0.3s;
        }
        .eco-card:hover { border-color: ${C.border}; transform: translateY(-4px); }
        .eco-icon-wrap {
          width: 56px; height: 56px; border-radius: 12px; margin: 0 auto 16px;
          background: rgba(27,142,74,0.08); border: 1px solid rgba(27,142,74,0.12);
          display: flex; align-items: center; justify-content: center;
        }
        .eco-name { font-weight: 700; font-size: 16px; margin-bottom: 8px; }
        .eco-desc { font-size: 13px; color: ${C.textMuted}; line-height: 1.6; }

        /* ── FOOTER ── */
        .footer {
          padding: 60px 40px 30px; border-top: 1px solid ${C.borderFaint};
          background: #050806;
        }
        .footer-top {
          display: flex; justify-content: space-between; align-items: flex-start;
          max-width: 1100px; margin: 0 auto 40px; flex-wrap: wrap; gap: 40px;
        }
        .footer-brand { max-width: 280px; }
        .footer-tagline { font-size: 13px; color: ${C.textFaint}; margin-top: 12px; line-height: 1.6; }
        .footer-links-group h4 {
          font-size: 11px; letter-spacing: 3px; text-transform: uppercase;
          color: ${C.textFaint}; margin-bottom: 14px;
        }
        .footer-links-group a {
          display: block; color: ${C.textMuted}; text-decoration: none;
          font-size: 13px; margin-bottom: 10px; transition: color 0.3s;
        }
        .footer-links-group a:hover { color: ${C.primaryLight}; }
        .footer-bottom {
          max-width: 1100px; margin: 0 auto; padding-top: 20px;
          border-top: 1px solid ${C.borderFaint};
          display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;
        }
        .footer-copyright { font-size: 12px; color: ${C.textFaint}; }
        .footer-socials { display: flex; gap: 16px; }
        .footer-socials a { color: ${C.textFaint}; text-decoration: none; font-size: 13px; transition: color 0.3s; }
        .footer-socials a:hover { color: ${C.primaryLight}; }

        @media (max-width: 768px) {
          .nav-links { display: none; }
          .founder-container { grid-template-columns: 1fr; }
          .founder-visual { aspect-ratio: 1; max-height: 280px; }
          .stats-grid { gap: 30px; }
          .stat-number { font-size: 36px; }
          .destinations-grid { grid-template-columns: 1fr; }
          .sponsor-stats { gap: 24px; }
          .footer-top { flex-direction: column; }
        }
      `}</style>

      {/* Navigation */}
      <nav className={`nav ${scrollY > 50 ? "scrolled" : ""}`}>
        <div className="nav-logo">
          <span className="wpc">WPC</span>
          <span className="series">SERIES</span>
        </div>
        <div className="nav-links">
          <a href="#destinations">Destinations</a>
          <a href="#calendar">Calendar</a>
          <a href="/rankings" style={{ color: C.gold }}>Rankings</a>
          <a href="#hall-of-fame">Hall of Fame</a>
          <a href="#community">Community</a>
          <a href="/partners">Partners</a>
          <a href="https://pickleball.global" target="_blank" rel="noopener noreferrer" className="nav-cta">Register to Play</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-grid" style={{ transform: `translateY(${scrollY * 0.08}px)` }} />
        <div className="hero-particles">
          {[
            {l:5,t:12},{l:15,t:68},{l:25,t:35},{l:35,t:82},{l:42,t:18},{l:52,t:55},{l:58,t:90},{l:65,t:28},
            {l:72,t:62},{l:78,t:8},{l:82,t:45},{l:88,t:75},{l:92,t:22},{l:8,t:48},{l:48,t:72},{l:68,t:38}
          ].map((p, i) => (
            <div key={i} className="particle" style={{
              left: `${p.l}%`, top: `${p.t}%`,
              animationDelay: `${i * 0.5}s`, animationDuration: `${7 + (i % 4)}s`,
              background: i % 3 === 0 ? `rgba(27,142,74,0.5)` : i % 3 === 1 ? `rgba(46,204,113,0.4)` : `rgba(212,168,67,0.3)`,
            }} />
          ))}
        </div>
        <div className="hero-content">
          <div className="hero-tagline">World Pickleball Championship Series</div>
          <div className="hero-badge">
            <span className="badge-dot" />
            Destination Pickleball
          </div>
          <h1 className="hero-title">Play the <span className="accent">World</span></h1>
          <p className="hero-subtitle">
            The world's largest pickleball tournament series. 32 events across Asia, Europe 
            &amp; Latin America. 5 continents. One global family.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => document.getElementById('destinations')?.scrollIntoView({behavior:'smooth'})}>
              <Icons.Globe size={16} color="white" /> Explore Destinations
            </button>
            <a href="https://pickleball.global" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ textDecoration: "none" }}>
              <Icons.Play size={16} color={C.text} /> Register to Play
            </a>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Discover</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section" ref={statsRef}>
        <div className="stats-grid">
          {stats.map((stat, i) => {
            const colors = ["green", "gold", "green", "coral", "gold"];
            return (
            <div className="stat-item" key={i}>
              <div className={`stat-number ${colors[i]}`}>
                {stat.display ? (statsVisible ? stat.display : "0") : <Counter target={stat.number} visible={statsVisible} />}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          )})}
        </div>
      </section>

      {/* Destinations */}
      <section className="map-section" id="destinations">
        <div className="section-header">
          <div className="section-label" style={{ color: C.accent }}>Destination Pickleball</div>
          <h2 className="section-title">Your Next Court Awaits</h2>
          <p className="section-subtitle">
            From Bali's tropical shores to Málaga's Mediterranean sun — every WPC event is an adventure.
          </p>
        </div>

        <div className="world-map-container">
          <div className="map-grid-bg" />
          {/* Flight routes with animated planes */}
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }} viewBox="0 0 100 50" preserveAspectRatio="none">
            <defs>
              <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(27,142,74,0.25)" />
                <stop offset="50%" stopColor="rgba(27,142,74,0.08)" />
                <stop offset="100%" stopColor="rgba(27,142,74,0.25)" />
              </linearGradient>
            </defs>
            {/* Flight route arcs */}
            {flightRoutes.map((route, i) => {
              const mx = (route.from.x + route.to.x) / 2;
              const my = Math.min(route.from.y / 2, route.to.y / 2) - 4 - (i % 3) * 2;
              return (
                <path key={`route-${i}`}
                  d={`M ${route.from.x} ${route.from.y / 2} Q ${mx} ${my} ${route.to.x} ${route.to.y / 2}`}
                  fill="none" stroke="url(#routeGrad)" strokeWidth="0.15" strokeDasharray="0.5,0.5"
                />
              );
            })}
          </svg>
          {/* Animated plane icons on routes */}
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2, pointerEvents: "none" }} viewBox="0 0 1000 500">
            <defs>
              {flightRoutes.map((route, i) => {
                const mx = (route.from.x + route.to.x) / 2 * 10;
                const my = (Math.min(route.from.y / 2, route.to.y / 2) - 4 - (i % 3) * 2) * 10;
                return (
                  <path key={`path-${i}`} id={`flight-${i}`}
                    d={`M ${route.from.x * 10} ${route.from.y * 5} Q ${mx} ${my} ${route.to.x * 10} ${route.to.y * 5}`}
                    fill="none"
                  />
                );
              })}
            </defs>
            {flightRoutes.map((_, i) => (
              <g key={`plane-${i}`}>
                <animateMotion dur={`${8 + i * 2}s`} repeatCount="indefinite" rotate="auto" begin={`${i * 1.2}s`}>
                  <mpath href={`#flight-${i}`} />
                </animateMotion>
                <polygon points="0,-3 8,0 0,3 2,0" fill="rgba(46,204,113,0.6)" />
              </g>
            ))}
          </svg>
          {/* Destination pins with hotel indicator */}
          {destinations.map((dest) => (
            <div key={dest.id} className="map-pin" style={{ left: `${dest.x}%`, top: `${dest.y}%` }}>
              <div className="pin-dot" style={{ background: dest.region === "asia" ? "#2ECC71" : "#D4A843" }}>
                <div className="pin-ring" style={{ borderColor: dest.region === "asia" ? "#2ECC71" : "#D4A843" }} />
              </div>
              <div className="pin-label">
                <span style={{ marginRight: 6 }}>{dest.region === "asia" ? "✈" : "✈"}</span>
                {dest.name} — {dest.date}
                <span style={{ marginLeft: 8, opacity: 0.6, fontSize: 10 }}>
                  🏨 {dest.hotel}
                </span>
              </div>
            </div>
          ))}
          {/* Map legend */}
          <div style={{
            position: "absolute", bottom: 12, left: 16, display: "flex", gap: 16,
            fontSize: 10, color: "rgba(240,244,241,0.35)", zIndex: 10,
          }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2ECC71" }} /> Asia
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#D4A843" }} /> Europe
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 16, height: 0, borderTop: "1px dashed rgba(27,142,74,0.4)" }} /> Flight Routes
            </span>
          </div>
          {/* Destination count */}
          <div style={{
            position: "absolute", bottom: 12, right: 16, fontSize: 11, zIndex: 10,
            color: "rgba(240,244,241,0.3)", fontWeight: 600, letterSpacing: 1,
          }}>
            {destinations.length} DESTINATIONS — 2026 SEASON
          </div>
        </div>

        <div className="destinations-grid">
          {destinations.map((dest) => (
            <div key={dest.id} className={`dest-card ${dest.region}`}>
              <div className="dest-card-accent" />
              <div className="dest-card-header">
                <span className={`cal-region ${dest.region}`} style={{ fontSize: 10, padding: "3px 10px" }}>{dest.region}</span>
                <span className="dest-date">{dest.date}</span>
              </div>
              <h3 className="dest-name">{dest.name}</h3>
              <div className="dest-country">{dest.country}</div>
              <div className="dest-tagline" style={{ color: dest.region === "asia" ? C.accent : C.gold }}>{dest.tagline}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.textMuted }}>
                  <Icons.Plane size={14} color={dest.region === "asia" ? C.accent : C.gold} />
                  <span>{dest.airport}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.textMuted }}>
                  <Icons.MapPin size={14} color={dest.region === "asia" ? C.accent : C.gold} />
                  <span>{dest.hotel}</span>
                </div>
              </div>
              <div className="dest-footer">
                <span className="dest-players"><strong>{dest.players}</strong> Players</span>
                <button className="dest-link" style={{ color: dest.region === "asia" ? C.accent : C.gold }}>
                  Explore <Icons.ArrowRight size={14} color={dest.region === "asia" ? C.accent : C.gold} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The WPC Team — Global Leadership */}
      <section id="community" style={{
        padding: "100px 40px",
        background: `linear-gradient(180deg, ${C.bg}, ${C.bgLight}, ${C.bg})`,
      }}>
        <div className="section-header">
          <div className="section-label">The People Behind WPC</div>
          <h2 className="section-title">Global Team, Local Expertise</h2>
          <p className="section-subtitle">
            One vision, three continents. The WPC Series is powered by passionate leaders who know their regions inside out.
          </p>
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          
          {/* Jan Papi — Founder & Asia */}
          <div style={{
            background: "linear-gradient(160deg, rgba(27,142,74,0.06), rgba(27,142,74,0.01))",
            border: `1px solid ${C.border}`, borderRadius: 16, overflow: "hidden",
            position: "relative",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${C.primary}, ${C.accent})` }} />
            <div style={{ height: 280, overflow: "hidden", position: "relative" }}>
              <img src="/jan-papi.jpg" alt="Jan Papi David" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to top, rgba(8,12,10,0.95), transparent)" }} />
            </div>
            <div style={{ padding: "20px 24px 24px" }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.accent, marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.accent }} />
                Founder & Pioneer
              </div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, marginBottom: 6 }}>Jan "Papi" David</div>
              <div style={{ position: "relative", paddingLeft: 12, borderLeft: `2px solid ${C.primary}` }}>
                <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.65, fontStyle: "italic" }}>
                  "I wanted to build a world where pickleball takes you places you've never been — and introduces you to people who become family."
                </p>
              </div>
              <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, marginTop: 12 }}>
                The man who organized the <span style={{ color: C.gold, fontWeight: 600 }}>first-ever $100,000 prize money</span> pickleball 
                tournament in the USA — then built the world's largest series across <span style={{ color: C.accent, fontWeight: 600 }}>5 continents</span>.
              </p>
              <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, background: "rgba(212,168,67,0.12)", color: C.gold, fontWeight: 600, letterSpacing: 1 }}>FIRST $100K TOURNAMENT</span>
                <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, background: "rgba(46,204,113,0.1)", color: C.accent, fontWeight: 600, letterSpacing: 1 }}>5 CONTINENTS</span>
                <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, background: "rgba(27,142,74,0.1)", color: C.primary, fontWeight: 600, letterSpacing: 1 }}>SINCE 2019</span>
              </div>
            </div>
          </div>

          {/* Sergio — Europe */}
          <div style={{
            background: "linear-gradient(160deg, rgba(212,168,67,0.06), rgba(212,168,67,0.01))",
            border: `1px solid rgba(212,168,67,0.15)`, borderRadius: 16, overflow: "hidden",
            position: "relative",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${C.gold}, #E8B84D)` }} />
            <div style={{
              height: 280, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
              background: "linear-gradient(160deg, rgba(212,168,67,0.1), rgba(212,168,67,0.03))",
            }}>
              <div style={{
                width: 120, height: 120, borderRadius: "50%",
                background: "linear-gradient(145deg, rgba(212,168,67,0.2), rgba(212,168,67,0.08))",
                border: `2px solid rgba(212,168,67,0.3)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'DM Serif Display', serif", fontSize: 42, color: C.gold,
              }}>
                SR
              </div>
            </div>
            <div style={{ padding: "20px 24px 24px" }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.gold, marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.gold }} />
                European Manager
              </div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, marginBottom: 6 }}>Sergio Ruiz Caro</div>
              <div style={{ position: "relative", paddingLeft: 12, borderLeft: `2px solid ${C.gold}` }}>
                <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.65, fontStyle: "italic" }}>
                  "Europe is ready for world-class pickleball. From Málaga to Milan, we're bringing the WPC experience to the continent's most exciting destinations."
                </p>
              </div>
              <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, background: "rgba(212,168,67,0.1)", color: C.gold, fontWeight: 600, letterSpacing: 1 }}>16 EUROPE EVENTS</span>
                <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, background: "rgba(212,168,67,0.08)", color: C.gold, fontWeight: 600, letterSpacing: 1 }}>10+ COUNTRIES</span>
              </div>
            </div>
          </div>

          {/* Jonathan — Latin America */}
          <div style={{
            background: "linear-gradient(160deg, rgba(232,112,64,0.06), rgba(232,112,64,0.01))",
            border: `1px solid rgba(232,112,64,0.15)`, borderRadius: 16, overflow: "hidden",
            position: "relative",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #E87040, #F09060)" }} />
            <div style={{
              height: 280, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
              background: "linear-gradient(160deg, rgba(232,112,64,0.1), rgba(232,112,64,0.03))",
            }}>
              <div style={{
                width: 120, height: 120, borderRadius: "50%",
                background: "linear-gradient(145deg, rgba(232,112,64,0.2), rgba(232,112,64,0.08))",
                border: "2px solid rgba(232,112,64,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'DM Serif Display', serif", fontSize: 42, color: "#E87040",
              }}>
                J
              </div>
            </div>
            <div style={{ padding: "20px 24px 24px" }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#E87040", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#E87040" }} />
                Latin America Manager
              </div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, marginBottom: 6 }}>Jonathan</div>
              <div style={{ position: "relative", paddingLeft: 12, borderLeft: "2px solid #E87040" }}>
                <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.65, fontStyle: "italic" }}>
                  "Latin America is the next frontier for competitive pickleball. The passion, the energy, the destinations — it's going to be incredible."
                </p>
              </div>
              <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, background: "rgba(232,112,64,0.1)", color: "#E87040", fontWeight: 600, letterSpacing: 1 }}>COMING 2027</span>
                <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, background: "rgba(232,112,64,0.08)", color: "#E87040", fontWeight: 600, letterSpacing: 1 }}>EXPANSION</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="section-header">
          <div className="section-label" style={{ color: "#E87040" }}>The WPC Family</div>
          <h2 className="section-title">Stories From the Court</h2>
          <p className="section-subtitle">Real players. Real journeys. Real friendships.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-icon"><Icons.Quote size={32} color={C.primary} /></div>
              <p className="testimonial-quote">{t.quote}</p>
              <div className="testimonial-author">{t.name}</div>
              <div className="testimonial-route">
                <Icons.Plane size={13} color={C.primary} /> {t.route}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hall of Fame */}
      <section className="hof-section" id="hall-of-fame">
        <div className="section-header">
          <div className="section-label" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: C.gold }}>
            <Icons.Crown size={16} color={C.gold} /> Hall of Fame
          </div>
          <h2 className="section-title">They Played WPC</h2>
          <p className="section-subtitle">
            The world's best have competed on WPC courts. From Grand Slam champions to rising stars — this is where legends meet.
          </p>
        </div>
        <div className="hof-grid">
          {hallOfFame.map((player, i) => (
            <div className="hof-card" key={i}>
              <div className="hof-avatar">
                <div className="hof-avatar-placeholder">{player.initials}</div>
              </div>
              <div className="hof-name">{player.name}</div>
              <div className="hof-country">{player.country}</div>
              <span className="hof-title">{player.title}</span>
            </div>
          ))}
        </div>
        <div className="hof-note">
          <em>Photo placeholders — player images will be added with their permission. The Hall of Fame grows with every WPC event.</em>
        </div>
      </section>

      {/* Event Calendar */}
      <section className="calendar-section" id="calendar">
        <div className="section-header">
          <div className="section-label" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <Icons.Calendar size={16} color={C.accent} /> 2026 Season
          </div>
          <h2 className="section-title">Event Calendar</h2>
          <p className="section-subtitle">
            32 events across <span style={{ color: C.accent, fontWeight: 500 }}>Asia</span> &amp; <span style={{ color: C.gold, fontWeight: 500 }}>Europe</span> — plan your year around the WPC circuit.
          </p>
        </div>
        <div className="calendar-list">
          <div className="cal-filters">
            {[
              { key: "all", label: "All Events" },
              { key: "asia", label: "Asia" },
              { key: "europe", label: "Europe" },
            ].map((f) => (
              <button key={f.key} className={`cal-filter-btn ${calFilter === f.key ? "active" : ""}`}
                onClick={() => setCalFilter(f.key)}>{f.label}</button>
            ))}
          </div>
          {(() => {
            const filtered = calFilter === "all" ? calendarEvents : calendarEvents.filter(e => e.region === calFilter);
            let lastMonth = "";
            return filtered.map((evt, i) => {
              const showMonth = evt.month !== lastMonth;
              lastMonth = evt.month;
              return (
                <div key={i}>
                  {showMonth && <div className="cal-month-header">{
                    {JAN:"January",FEB:"February",MAR:"March",APR:"April",MAY:"May",JUN:"June",
                     JUL:"July",AUG:"August",SEP:"September",OCT:"October",NOV:"November",DEC:"December"}[evt.month]
                  }</div>}
                  <div className="cal-item">
                    <div className="cal-date">
                      <div className="cal-month-label">{evt.month}</div>
                      <div className="cal-day">{evt.day || "TBD"}</div>
                    </div>
                    <div className="cal-info">
                      <div className="cal-title">{evt.title}</div>
                      <div className="cal-location">
                        <Icons.MapPin size={11} color={C.textMuted} /> {evt.location}
                      </div>
                    </div>
                    <div className="cal-meta">
                      <span className={`cal-region ${evt.region}`}>{evt.region}</span>
                      <span className="cal-type">{evt.type}</span>
                      <span className={`cal-status ${evt.status}`}>
                        {evt.status === "open" ? "Open" : "Soon"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            });
          })()}
          <div className="cal-count">
            Showing <strong>{calFilter === "all" ? calendarEvents.length : calendarEvents.filter(e => e.region === calFilter).length}</strong> events
            {calFilter !== "all" ? ` in ${calFilter === "asia" ? "Asia" : "Europe"}` : " worldwide"} — <strong>16 Asia + 16 Europe</strong>
          </div>
        </div>
        <div className="cal-full-link">
          <a href="#">
            <Icons.Calendar size={16} color={C.primary} />
            Register for Events
            <Icons.ExternalLink size={14} color={C.primary} />
          </a>
        </div>
      </section>

      {/* Partners — Travel & Hospitality Focus */}
      <section className="sponsors-section" id="partners">
        <div className="section-header">
          <div className="section-label" style={{ color: C.gold }}>Global Partnerships</div>
          <h2 className="section-title">A Community That Travels</h2>
          <p className="section-subtitle">
            60,000+ players crossing continents, booking flights, filling hotels — 32 events, 20+ countries, every year.
          </p>
        </div>

        {/* The WPC Effect — Key Metrics */}
        <div style={{ maxWidth: 1000, margin: "0 auto 48px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
          {[
            { num: "32", label: "Events / Year", sub: "2026 Season" },
            { num: "20+", label: "Countries", sub: "4 Continents" },
            { num: "5-7", label: "Nights / Stay", sub: "Avg. per Event" },
            { num: "70%", label: "Int'l Travelers", sub: "Cross-border Flights" },
            { num: "35-65", label: "Age Range", sub: "High Disposable Income" },
          ].map((m, i) => (
            <div key={i} style={{
              background: "linear-gradient(160deg, rgba(27,142,74,0.06), rgba(27,142,74,0.02))",
              border: `1px solid ${C.borderFaint}`, borderRadius: 12, padding: "24px 16px", textAlign: "center",
            }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: C.primary, lineHeight: 1, marginBottom: 4 }}>{m.num}</div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, marginBottom: 2 }}>{m.label}</div>
              <div style={{ fontSize: 11, color: C.textFaint }}>{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Official Partner Slots */}
        <div style={{ maxWidth: 900, margin: "0 auto 48px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {[
            { role: "Official Airline Partner", icon: "Plane", desc: "Exclusive airline partnership across 32 international events. Co-branded travel packages, airport lounge activations, in-flight content, loyalty program integration." },
            { role: "Official Hotel Partner", icon: "MapPin", desc: "Preferred hotel partnership at every WPC destination. Room block agreements, player hospitality suites, branded welcome packages, loyalty point tie-ins." },
            { role: "Official Broadcast Partner", icon: "Tv", desc: "Live streaming rights across Pickleball Stream TV. Multi-court coverage, branded overlays, highlight packages, sponsor integration in commentary." },
          ].map((slot, i) => {
            const IconComp = Icons[slot.icon];
            return (
              <div key={i} style={{
                background: "linear-gradient(160deg, rgba(27,142,74,0.05), rgba(27,142,74,0.01))",
                border: `1px solid ${C.border}`, borderRadius: 14, padding: 28,
                position: "relative", overflow: "hidden", transition: "all 0.3s",
              }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 2,
                  background: `linear-gradient(90deg, ${C.primary}, ${C.gold})`,
                }} />
                <div style={{
                  width: 44, height: 44, borderRadius: 10, marginBottom: 16,
                  background: "rgba(27,142,74,0.08)", border: `1px solid ${C.border}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {IconComp && <IconComp size={22} color={C.primary} />}
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.gold, marginBottom: 8 }}>
                  {slot.role}
                </div>
                <div style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.65, marginBottom: 20 }}>
                  {slot.desc}
                </div>
                <div style={{
                  border: `1px dashed ${C.border}`, borderRadius: 8, padding: "14px 20px",
                  textAlign: "center", color: C.textFaint, fontSize: 12, fontWeight: 500,
                  letterSpacing: 1, textTransform: "uppercase",
                }}>
                  Your Brand Here
                </div>
              </div>
            );
          })}
        </div>

        {/* The Travel Story */}
        <div style={{
          maxWidth: 800, margin: "0 auto 40px",
          background: "linear-gradient(160deg, rgba(212,168,67,0.06), rgba(27,142,74,0.04))",
          border: `1px solid ${C.border}`, borderRadius: 16, padding: "40px 40px 36px",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${C.gold}, ${C.primary})` }} />
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 20 }}>
            <Icons.Quote size={36} color={C.gold} />
            <div>
              <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, fontStyle: "italic", lineHeight: 1.5, color: "rgba(240,244,241,0.85)", marginBottom: 16 }}>
                In one year with WPC, I've flown to Bali, Bangkok, Málaga, and Mumbai. I've stayed at incredible hotels, met players from 30+ countries, and made friendships that will last a lifetime. This isn't just a tournament — it's a lifestyle.
              </p>
              <div style={{ fontSize: 14, fontWeight: 600 }}>— WPC Player, 12 countries in 2025</div>
              <div style={{ fontSize: 12, color: C.primary, marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                <Icons.Plane size={12} color={C.primary} /> Australia → Indonesia → Thailand → Spain → India
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center" }}>
          <a href="/partners" style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: C.primary, color: "white", textDecoration: "none",
            padding: "16px 36px", borderRadius: 8, fontSize: 14, fontWeight: 600,
            letterSpacing: 1.5, textTransform: "uppercase", transition: "all 0.3s",
          }}>
            <Icons.ExternalLink size={16} color="white" />
            Partnership Opportunities
          </a>
          <p style={{ fontSize: 13, color: C.textFaint, marginTop: 16 }}>
            Download our media kit or schedule a call with our partnerships team
          </p>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="ecosystem-section" id="play">
        <div className="section-header">
          <div className="section-label">The WPC Ecosystem</div>
          <h2 className="section-title">More Than Tournaments</h2>
          <p className="section-subtitle">A complete pickleball world — play, learn, watch, connect.</p>
        </div>
        <div className="eco-grid">
          {ecosystem.map((item, i) => (
            <div className="eco-card" key={i} style={{ borderTop: `2px solid ${item.color}22` }}>
              <div className="eco-icon-wrap" style={{ background: `${item.color}14`, borderColor: `${item.color}20` }}>
                <EcoIcon name={item.icon} color={item.color} />
              </div>
              <div className="eco-name">{item.name}</div>
              <div className="eco-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo">
              <span className="wpc" style={{ color: C.primary }}>WPC</span>
              <span className="series">SERIES</span>
            </div>
            <p className="footer-tagline">
              <span style={{ color: C.gold, fontWeight: 600, letterSpacing: 1 }}>World Pickleball Championship Series</span><br />
              Destination Pickleball — Play the World.
            </p>
          </div>
          <div className="footer-links-group">
            <h4>Destinations</h4>
            <a href="#">Bali 2026</a><a href="#">Málaga PCL 2026</a>
            <a href="#">Malaysia 2026</a><a href="#">England 2026</a><a href="#">All Events</a>
          </div>
          <div className="footer-links-group">
            <h4>Play</h4>
            <a href="#">Register</a><a href="#">Rankings</a>
            <a href="#">WPC Clinics</a><a href="#">Formats</a>
          </div>
          <div className="footer-links-group">
            <h4>Connect</h4>
            <a href="#">News</a><a href="#">Pickleball Connect</a>
            <a href="#">Partner With Us</a><a href="#">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copyright">© 2026 World Pickleball Championship Series. All rights reserved.</div>
          <div className="footer-socials">
            <a href="#">Instagram</a><a href="#">YouTube</a><a href="#">Facebook</a><a href="#">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WPCHomepage;
