import { CheckCircle2, Globe, Calendar, Diamond, Coffee, BedDouble, Crown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';

function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('is-visible'); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const portfolios = [
  {
    icon: Globe,
    title: 'International Escapes',
    tag: 'Foreign Tours',
    desc: 'Ultra-luxury curated itineraries to Europe, Southeast Asia, Dubai, and Maldives. Seamless visa assistance and private transfers included.',
    img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80',
    perks: ['VIP Airport Services', 'Private Chauffeurs', 'Curated Global Stays'],
  },
  {
    icon: Calendar,
    title: 'The Curated Calendar',
    tag: 'Season-Wise Tours',
    desc: 'Perfectly timed journeys matched to India\'s seasons — from royal Rajasthan winters to monsoon wellness in Kerala.',
    img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80',
    seasons: [
      { label: 'Winter', desc: 'Royal Rajasthan & Snow-capped Kashmir' },
      { label: 'Summer', desc: 'Pristine Northeast & Cool Himalayan Retreats' },
      { label: 'Monsoon', desc: 'Peaceful Kerala Ayurveda Wellness Packages' },
    ],
  },
];

const experience = [
  {
    icon: Coffee,
    title: 'Fine Dining',
    desc: 'Gourmet local cuisines, customized dietary arrangements (Jain, Vegan, Organic), and handpicked dining venues.',
  },
  {
    icon: BedDouble,
    title: 'Premium Stays',
    desc: 'Verified luxury resorts, heritage palaces, and boutique properties with guaranteed top-tier room views.',
  },
  {
    icon: Crown,
    title: 'Elite Extras',
    desc: 'VIP airport lounge access, private luxury SUVs, certified local historians, and fast-track monument entry.',
  },
];

export default function Plans() {
  const portfolioRef   = useFadeUp();
  const tieredRef      = useFadeUp();
  const experienceRef  = useFadeUp();

  return (
    <div style={{ background: '#080c14', minHeight: '100vh' }}>

      {/* ═══════════════════════════════════════════
          HERO HEADER
          ═══════════════════════════════════════════ */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ paddingTop: '76px', minHeight: '380px' }}
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2000&q=80")' }}
        >
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(8,12,20,0.98) 0%, rgba(8,12,20,0.6) 60%, rgba(8,12,20,0.4) 100%)'
          }} />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pb-20 pt-24 text-center">
          <span className="section-label mb-4 block">Our Offerings</span>
          <h1
            className="font-serif font-light"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(220,232,245,0.95)',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.1,
            }}
          >
            Travelling Arrangement Plans
          </h1>
          <div className="gold-divider mt-6 mb-6" />
          <p className="text-base font-light max-w-xl mx-auto" style={{ color: 'rgba(138,155,181,0.8)' }}>
            Unveil the world with our meticulously crafted travel portfolios,
            tailored for the discerning explorer.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 1: PORTFOLIO CARDS
          ═══════════════════════════════════════════ */}
      <section className="section-pad max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={portfolioRef} className="fade-up grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* International Escapes */}
          <div
            className="glass-card overflow-hidden group glow-hover transition-all duration-500 relative"
            style={{ minHeight: '460px' }}
          >
            {/* Background image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] group-hover:scale-105 opacity-30"
              style={{ backgroundImage: `url("${portfolios[0].img}")` }}
            />
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to top, rgba(8,12,20,0.99) 50%, rgba(8,12,20,0.6) 100%)'
            }} />
            <div className="relative z-10 p-10 flex flex-col h-full">
              <div
                className="w-14 h-14 flex items-center justify-center rounded-full mb-6"
                style={{ background: 'rgba(201,162,39,0.08)', border: '1px solid rgba(201,162,39,0.2)' }}
              >
                <Globe className="h-6 w-6" style={{ color: '#c9a227' }} />
              </div>
              <span className="section-label mb-2 block opacity-70">{portfolios[0].tag}</span>
              <h2
                className="font-serif text-3xl font-light mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
              >
                {portfolios[0].title}
              </h2>
              <p className="text-sm font-light leading-relaxed mb-8" style={{ color: 'rgba(138,155,181,0.8)' }}>
                {portfolios[0].desc}
              </p>
              <ul className="space-y-3 mt-auto">
                {portfolios[0].perks!.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm" style={{ color: 'rgba(220,232,245,0.75)' }}>
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: '#c9a227' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Curated Calendar */}
          <div
            className="glass-card overflow-hidden group glow-hover transition-all duration-500 relative"
            style={{ minHeight: '460px' }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] group-hover:scale-105 opacity-25"
              style={{ backgroundImage: `url("${portfolios[1].img}")` }}
            />
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to top, rgba(8,12,20,0.99) 50%, rgba(8,12,20,0.6) 100%)'
            }} />
            <div className="relative z-10 p-10 flex flex-col h-full">
              <div
                className="w-14 h-14 flex items-center justify-center rounded-full mb-6"
                style={{ background: 'rgba(201,162,39,0.08)', border: '1px solid rgba(201,162,39,0.2)' }}
              >
                <Calendar className="h-6 w-6" style={{ color: '#c9a227' }} />
              </div>
              <span className="section-label mb-2 block opacity-70">{portfolios[1].tag}</span>
              <h2
                className="font-serif text-3xl font-light mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
              >
                {portfolios[1].title}
              </h2>
              <p className="text-sm font-light leading-relaxed mb-8" style={{ color: 'rgba(138,155,181,0.8)' }}>
                {portfolios[1].desc}
              </p>
              <div className="space-y-4 mt-auto">
                {portfolios[1].seasons!.map((s, i) => (
                  <div
                    key={i}
                    className="flex gap-4 items-start py-3"
                    style={{ borderBottom: i < 2 ? '1px solid rgba(201,162,39,0.1)' : 'none' }}
                  >
                    <span
                      className="text-xs font-semibold tracking-[0.2em] uppercase w-20 shrink-0 mt-0.5"
                      style={{ color: '#c9a227' }}
                    >
                      {s.label}
                    </span>
                    <span className="text-sm font-light" style={{ color: 'rgba(220,232,245,0.75)' }}>
                      {s.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2: TIERED PACKAGES
          ═══════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{ background: '#0f1622', borderTop: '1px solid rgba(201,162,39,0.08)', borderBottom: '1px solid rgba(201,162,39,0.08)' }}
      >
        <div ref={tieredRef} className="fade-up max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="section-label mb-3 block">Choose Your Style</span>
            <h2
              className="font-serif text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
            >
              Tiered Tour Packages
            </h2>
            <div className="gold-divider mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

            {/* Signature Collection */}
            <div className="glass-card p-12 text-center group glow-hover transition-all duration-500 relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(201,162,39,0.06), transparent 70%)' }}
              />
              <div className="relative z-10">
                <div
                  className="w-14 h-14 mx-auto flex items-center justify-center rounded-full mb-7"
                  style={{ background: 'rgba(201,162,39,0.08)', border: '1px solid rgba(201,162,39,0.2)' }}
                >
                  <Diamond className="h-6 w-6" style={{ color: 'rgba(201,162,39,0.7)' }} />
                </div>
                <h3
                  className="font-serif text-2xl font-light mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.9)' }}
                >
                  The Signature Collection
                </h3>
                <p className="text-sm font-light leading-relaxed max-w-xs mx-auto" style={{ color: 'rgba(138,155,181,0.75)' }}>
                  Pre-designed, signature itineraries optimized for the perfect balance of sightseeing and relaxation.
                </p>
              </div>
            </div>

            {/* Bespoke Tailor-Made — highlighted */}
            <div
              className="relative p-12 text-center group glow-hover transition-all duration-500 overflow-hidden rounded-sm"
              style={{ background: 'rgba(201,162,39,0.06)', border: '1px solid rgba(201,162,39,0.35)' }}
            >
              {/* Premium badge */}
              <div
                className="absolute top-4 right-4 text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
                style={{ background: 'rgba(201,162,39,0.15)', color: '#c9a227', border: '1px solid rgba(201,162,39,0.3)' }}
              >
                Most Popular
              </div>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(201,162,39,0.1), transparent 70%)' }}
              />
              <div className="relative z-10">
                <div
                  className="w-14 h-14 mx-auto flex items-center justify-center rounded-full mb-7"
                  style={{ background: 'rgba(201,162,39,0.12)', border: '1px solid rgba(201,162,39,0.4)' }}
                >
                  <Crown className="h-6 w-6" style={{ color: '#c9a227' }} />
                </div>
                <h3
                  className="font-serif text-2xl font-light mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
                >
                  Bespoke Tailor-Made
                </h3>
                <p className="text-sm font-light leading-relaxed max-w-xs mx-auto mb-8" style={{ color: 'rgba(138,155,181,0.8)' }}>
                  Completely customized itineraries built from scratch around your specific, exacting preferences.
                </p>
                <Link
                  to="/contact"
                  className="btn-gold inline-flex items-center gap-2 px-7 py-3 rounded-sm"
                >
                  Consult a Planner <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 3: EXPERIENCE GRID
          ═══════════════════════════════════════════ */}
      <section className="section-pad max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={experienceRef} className="fade-up">
          <div className="text-center mb-16">
            <span className="section-label mb-3 block">Premium Hospitality</span>
            <h2
              className="font-serif text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
            >
              The Experience Grid
            </h2>
            <div className="gold-divider mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experience.map((exp, i) => {
              const Icon = exp.icon;
              return (
                <div
                  key={i}
                  className="glass-card p-10 text-center group glow-hover transition-all duration-500"
                >
                  <div
                    className="w-16 h-16 mx-auto flex items-center justify-center rounded-full mb-7 transition-all duration-500 group-hover:scale-110"
                    style={{
                      background: 'rgba(201,162,39,0.07)',
                      border: '1px solid rgba(201,162,39,0.18)',
                    }}
                  >
                    <Icon className="h-7 w-7 group-hover:text-[#c9a227] transition-colors duration-500"
                      style={{ color: 'rgba(138,155,181,0.65)' }}
                    />
                  </div>
                  <h3
                    className="font-serif text-xl font-medium mb-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.9)' }}
                  >
                    {exp.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(138,155,181,0.75)' }}>
                    {exp.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
