import { Shield, Clock, Compass, Quote } from 'lucide-react';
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

const standards = [
  {
    icon: Shield,
    title: 'Uncompromising Luxury',
    desc: 'Handpicked 5-star properties, heritage palace stays, and premium transport ensuring ultimate comfort at every step.',
  },
  {
    icon: Compass,
    title: 'Seamless Logistics',
    desc: 'Turnkey management from visas and flights to luggage handling and private guides. No detail is overlooked.',
  },
  {
    icon: Clock,
    title: '24/7 Concierge',
    desc: 'A dedicated travel guardian available at any hour during your trip, ensuring flawless execution of your itinerary.',
  },
];

export default function About() {
  const heroRef     = useFadeUp();
  const storyRef    = useFadeUp();
  const founderRef  = useFadeUp();
  const standardRef = useFadeUp();

  return (
    <div style={{ background: '#080c14', minHeight: '100vh' }}>

      {/* ═══════════════════════════════════════════
          HERO — Full-bleed image with glass title card
          ═══════════════════════════════════════════ */}
      <section className="relative h-[70vh] min-h-[520px] flex items-end overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80")' }}
        >
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(8,12,20,0.98) 0%, rgba(8,12,20,0.5) 50%, rgba(8,12,20,0.3) 100%)'
          }} />
        </div>

        <div ref={heroRef} className="fade-up relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pb-20">
          <span className="section-label mb-4 block">Our Story</span>
          <h1
            className="font-serif font-light leading-[1.06]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(220,232,245,0.95)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              maxWidth: '700px',
            }}
          >
            Nearly Three Decades of{' '}
            <em className="text-shimmer not-italic">Perfect Journeys.</em>
          </h1>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2: STORY — editorial layout with decorative number
          ═══════════════════════════════════════════ */}
      <section className="section-pad max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={storyRef} className="fade-up grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Text side */}
          <div className="relative">
            {/* Decorative "28" */}
            <div
              className="absolute -top-8 -left-4 font-serif font-bold leading-none select-none pointer-events-none"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(6rem, 15vw, 11rem)',
                color: 'rgba(201,162,39,0.05)',
                lineHeight: 1,
              }}
            >
              28
            </div>

            <div className="relative">
              <p
                className="font-serif text-2xl md:text-3xl font-light italic leading-snug mb-6"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: 'rgba(220,232,245,0.9)',
                }}
              >
                "Founded in 1998, MM Tour and Travels was born out of a simple realization: travel should inspire, not exhaust."
              </p>
              <div className="h-px w-16 mb-6" style={{ background: 'linear-gradient(to right, #c9a227, transparent)' }} />
              <p className="text-base font-light leading-relaxed mb-4" style={{ color: 'rgba(138,155,181,0.85)' }}>
                For 28 years, we have meticulously designed premium journeys that allow you to leave
                the logistics to us and immerse yourself entirely in the beauty of the world.
              </p>
              <p className="text-base font-light leading-relaxed" style={{ color: 'rgba(138,155,181,0.75)' }}>
                What began as a small agency in Kharagpur has grown into a trusted name for discerning
                travelers across India — but our philosophy has never changed.
              </p>
            </div>
          </div>

          {/* Image side */}
          <div
            className="relative overflow-hidden glow-hover"
            style={{ borderRadius: '2px', height: '520px' }}
          >
            <img
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80"
              alt="Travel map"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-[1400ms] hover:scale-105"
            />
            {/* Gold corner accent */}
            <div className="absolute top-4 left-4 w-12 h-12" style={{
              borderTop: '1px solid rgba(201,162,39,0.5)',
              borderLeft: '1px solid rgba(201,162,39,0.5)',
            }} />
            <div className="absolute bottom-4 right-4 w-12 h-12" style={{
              borderBottom: '1px solid rgba(201,162,39,0.5)',
              borderRight: '1px solid rgba(201,162,39,0.5)',
            }} />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 3: MISSION MANIFESTO
          ═══════════════════════════════════════════ */}
      <section
        className="section-pad relative overflow-hidden"
        style={{ background: '#0f1622', borderTop: '1px solid rgba(201,162,39,0.08)', borderBottom: '1px solid rgba(201,162,39,0.08)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-20">
            <span className="section-label mb-4 block">Our Mission</span>
            <h2
              className="font-serif font-light italic"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: 'rgba(220,232,245,0.9)',
                fontSize: 'clamp(2rem, 5vw, 3.75rem)',
                lineHeight: 1.15,
              }}
            >
              "We plan. We arrange.<br />You just travel."
            </h2>
          </div>

          {/* Founder card */}
          <div ref={founderRef} className="fade-up">
            <div
              className="glass-card border-gold-animate max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden"
            >
              {/* Founder image */}
              <div className="relative" style={{ minHeight: '380px' }}>
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                  alt="Founder"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to right, transparent 50%, rgba(15,22,34,0.95) 100%)'
                }} />
              </div>

              {/* Quote */}
              <div className="p-10 flex flex-col justify-center">
                <Quote className="h-10 w-10 mb-6 opacity-30" style={{ color: '#c9a227' }} />
                <p
                  className="font-serif text-xl font-light italic leading-relaxed mb-8"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.85)' }}
                >
                  "We don't just book tickets; we curate peace of mind. Every itinerary is treated as if it were for our own family."
                </p>
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-1" style={{ color: '#c9a227' }}>
                    Sourav Kumar Das Kanungo
                  </p>
                  <p className="text-xs font-light" style={{ color: 'rgba(138,155,181,0.6)' }}>
                    Founder &amp; Managing Director
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 4: THE MM STANDARD
          ═══════════════════════════════════════════ */}
      <section className="section-pad max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={standardRef} className="fade-up">
          <div className="text-center mb-16">
            <span className="section-label mb-3 block">Our Promise</span>
            <h2
              className="font-serif text-4xl md:text-5xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
            >
              The MM Standard
            </h2>
            <div className="gold-divider mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {standards.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className="glass-card p-10 text-center group glow-hover transition-all duration-500"
                >
                  <div
                    className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-7 transition-all duration-500"
                    style={{
                      background: 'rgba(201,162,39,0.07)',
                      border: '1px solid rgba(201,162,39,0.2)',
                    }}
                  >
                    <Icon
                      className="h-7 w-7 transition-colors duration-500 group-hover:text-[#c9a227]"
                      style={{ color: 'rgba(138,155,181,0.7)' }}
                    />
                  </div>
                  <h3
                    className="font-serif text-xl font-medium mb-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.9)' }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(138,155,181,0.75)' }}>
                    {s.desc}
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
