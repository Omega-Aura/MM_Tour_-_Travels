import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, ChevronRight } from 'lucide-react';
import { useEffect, useRef } from 'react';

/* ── Fade-up observer hook ── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('is-visible'); },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── Data ── */
const destinations = [
  {
    title: 'The Spiritual North',
    sub: 'Himalayan peaks & sacred Varanasi',
    img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    large: true,
  },
  {
    title: 'The Royal West',
    sub: 'Palace fortresses & desert safaris',
    img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    large: false,
  },
  {
    title: 'The Serene South',
    sub: 'Kerala backwaters & coastal wellness',
    img: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    large: false,
  },
];

const trustItems = [
  '28 Years of Expertise',
  '50,000+ Happy Travelers',
  '100% Tailored Itineraries',
  '★ 4.9 / 5 on Google',
  'IATA Recognised Partner',
  'Emergency 24/7 Support',
  '28 Years of Expertise',
  '50,000+ Happy Travelers',
  '100% Tailored Itineraries',
  '★ 4.9 / 5 on Google',
  'IATA Recognised Partner',
  'Emergency 24/7 Support',
];

const steps = [
  {
    num: '01',
    title: 'Share Your Vision',
    desc: 'Tell us your dream destination, travel style, and must-have experiences. No itinerary is too ambitious.',
  },
  {
    num: '02',
    title: 'We Craft Your Journey',
    desc: 'Our travel designers handpick flights, stays, guides, and hidden gems — every detail considered.',
  },
  {
    num: '03',
    title: 'You Simply Travel',
    desc: 'Arrive and be immersed. We handle logistics before, during, and after every step of your journey.',
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    stars: 5,
    text: '"MM Tour & Travels transformed our anniversary trip into something extraordinary. Every single detail — from the palace suite to the sunrise jeep safari — was flawless."',
  },
  {
    name: 'Rajiv & Aarti Mehta',
    location: 'Delhi',
    stars: 5,
    text: '"We handed over complete control for our Europe trip. Zero stress, pure joy. The concierge even arranged a private cooking class in Tuscany we hadn\'t asked for. Incredible."',
  },
  {
    name: 'Dr. Sunita Banerjee',
    location: 'Kolkata',
    stars: 5,
    text: '"This is the only travel partner I will ever use. They treat every booking as if it\'s their own holiday. Honest, meticulous, and deeply passionate about travel."',
  },
];

export default function Home() {
  const trustRef   = useFadeUp();
  const destRef    = useFadeUp();
  const stepsRef   = useFadeUp();
  const testiRef   = useFadeUp();
  const offerRef   = useFadeUp();

  return (
    <div style={{ background: '#080c14', minHeight: '100vh' }}>

      {/* ═══════════════════════════════════════════
          SECTION 1: HERO — Split-screen cinematic
          ═══════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">

        {/* Full-bleed image right-side with dark overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=2400&q=80")',
          }}
        >
          {/* Gradient: opaque left, transparent center, dark right */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(105deg, rgba(8,12,20,0.97) 30%, rgba(8,12,20,0.65) 60%, rgba(8,12,20,0.35) 100%)'
          }} />
          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-48" style={{
            background: 'linear-gradient(to top, #080c14, transparent)'
          }} />
        </div>

        {/* Decorative grid pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(201,162,39,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,39,1) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* Content — left half */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-7">
              <div className="h-px w-10" style={{ background: '#c9a227' }} />
              <span className="section-label">Since 1998 · Kharagpur, India</span>
            </div>

            {/* Headline */}
            <h1
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-[1.08] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.97)' }}
            >
              Your Journey<br />
              Deserves{' '}
              <em className="text-shimmer not-italic">Flawless Peace.</em>
            </h1>

            {/* Sub-copy */}
            <p className="text-base md:text-lg font-light leading-relaxed mb-10"
              style={{ color: 'rgba(138,155,181,0.9)', maxWidth: '520px' }}
            >
              Crafting premium, stress-free travel experiences across India and beyond.
              We plan. We arrange. You just travel.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/plans"
                className="btn-gold flex items-center justify-center gap-2 px-8 py-4 rounded-sm"
              >
                Explore Packages
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="btn-ghost flex items-center justify-center gap-2 px-8 py-4 rounded-sm"
              >
                Speak with a Designer
                <ChevronRight className="h-4 w-4 opacity-60" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator — anchored to section bottom-left */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-8 right-8 lg:right-12 flex flex-col items-center gap-2 z-20"
        >
          <span
            className="text-[9px] font-medium tracking-[0.3em] uppercase mb-1"
            style={{ color: 'rgba(201,162,39,0.45)' }}
          >
            scroll
          </span>
          <div
            className="w-px h-10"
            style={{ background: 'linear-gradient(to bottom, rgba(201,162,39,0.6), transparent)' }}
          />
          <div
            className="w-1 h-1 rounded-full"
            style={{ background: '#c9a227', opacity: 0.5 }}
          />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2: TRUST MARQUEE
          ═══════════════════════════════════════════ */}
      <section
        ref={trustRef}
        className="fade-up overflow-hidden border-y py-5"
        style={{ borderColor: 'rgba(201,162,39,0.12)', background: '#0f1622' }}
      >
        <div className="flex whitespace-nowrap">
          <div className="marquee-track flex">
            {trustItems.map((item, i) => (
              <div key={i} className="flex items-center gap-8 px-8">
                <span
                  className="font-sans text-xs font-medium tracking-[0.2em] uppercase"
                  style={{ color: 'rgba(138,155,181,0.7)' }}
                >
                  {item}
                </span>
                <div className="h-3 w-px shrink-0" style={{ background: 'rgba(201,162,39,0.3)' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 3: DESTINATIONS — Bento grid
          ═══════════════════════════════════════════ */}
      <section className="section-pad max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={destRef} className="fade-up">
          {/* Header */}
          <div className="mb-12">
            <span className="section-label">Where Will You Go</span>
            <h2
              className="font-serif text-4xl md:text-5xl font-light mt-3 mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
            >
              Curated All-India Destinations
            </h2>
            <div className="gold-divider" style={{ margin: '0' }} />
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-auto md:h-[640px]">
            {/* Large card — spans full height on left */}
            <div
              className="relative overflow-hidden rounded-sm glow-hover group cursor-pointer"
              style={{ minHeight: '400px' }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                style={{ backgroundImage: `url("${destinations[0].img}")` }}
              />
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to top, rgba(8,12,20,0.95) 0%, rgba(8,12,20,0.3) 50%, transparent 100%)'
              }} />
              <div className="absolute inset-0 border border-transparent group-hover:border-[rgba(201,162,39,0.3)] transition-all duration-500 rounded-sm" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="section-label mb-2 block opacity-70">Destination 01</span>
                <h3
                  className="font-serif text-3xl md:text-4xl font-light text-white mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {destinations[0].title}
                </h3>
                <p className="text-sm font-light mb-5" style={{ color: 'rgba(138,155,181,0.8)' }}>
                  {destinations[0].sub}
                </p>
                <Link
                  to="/plans"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-300"
                  style={{ color: '#c9a227' }}
                >
                  Discover <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right column — 2 stacked cards */}
            <div className="flex flex-col gap-4">
              {destinations.slice(1).map((dest, i) => (
                <div
                  key={i}
                  className="relative overflow-hidden rounded-sm glow-hover group cursor-pointer flex-1"
                  style={{ minHeight: '280px' }}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    style={{ backgroundImage: `url("${dest.img}")` }}
                  />
                  <div className="absolute inset-0" style={{
                    background: 'linear-gradient(to top, rgba(8,12,20,0.92) 0%, rgba(8,12,20,0.2) 60%, transparent 100%)'
                  }} />
                  <div className="absolute inset-0 border border-transparent group-hover:border-[rgba(201,162,39,0.3)] transition-all duration-500 rounded-sm" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="section-label mb-1 block opacity-70">Destination 0{i + 2}</span>
                    <h3
                      className="font-serif text-2xl font-light text-white mb-1"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {dest.title}
                    </h3>
                    <p className="text-xs font-light mb-3" style={{ color: 'rgba(138,155,181,0.7)' }}>
                      {dest.sub}
                    </p>
                    <Link
                      to="/plans"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase"
                      style={{ color: '#c9a227' }}
                    >
                      Discover <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 4: HOW IT WORKS
          ═══════════════════════════════════════════ */}
      <section
        className="section-pad relative overflow-hidden"
        style={{ background: '#0f1622', borderTop: '1px solid rgba(201,162,39,0.08)', borderBottom: '1px solid rgba(201,162,39,0.08)' }}
      >
        {/* Background decorative text */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[20vw] font-bold select-none pointer-events-none opacity-[0.02] whitespace-nowrap"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: '#c9a227' }}
        >
          JOURNEY
        </div>

        <div ref={stepsRef} className="fade-up max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="section-label">The Process</span>
            <h2
              className="font-serif text-4xl md:text-5xl font-light mt-3"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
            >
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div
              className="hidden md:block absolute top-[2.5rem] left-[calc(16.5%+1rem)] right-[calc(16.5%+1rem)] h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(201,162,39,0.3), rgba(201,162,39,0.3), transparent)' }}
            />

            {steps.map((step, i) => (
              <div
                key={i}
                className="glass-card p-8 text-center relative group glow-hover transition-all duration-500"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-6 font-serif text-xl font-light relative"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: '#c9a227',
                    background: 'rgba(201,162,39,0.08)',
                    border: '1px solid rgba(201,162,39,0.25)',
                  }}
                >
                  {step.num}
                </div>
                <h3
                  className="font-serif text-xl font-medium mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.9)' }}
                >
                  {step.title}
                </h3>
                <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(138,155,181,0.8)' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 5: TESTIMONIALS
          ═══════════════════════════════════════════ */}
      <section className="section-pad max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={testiRef} className="fade-up">
          <div className="text-center mb-12">
            <span className="section-label">Client Stories</span>
            <h2
              className="font-serif text-4xl md:text-5xl font-light mt-3"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)' }}
            >
              Voices of Flawless Travel
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="glass-card p-8 flex flex-col gap-5 glow-hover transition-all duration-500"
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-[#c9a227] text-[#c9a227]" />
                  ))}
                </div>
                {/* Quote */}
                <p
                  className="font-serif text-base font-light leading-relaxed italic"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.85)', fontSize: '1.05rem' }}
                >
                  {t.text}
                </p>
                {/* Author */}
                <div className="mt-auto pt-4" style={{ borderTop: '1px solid rgba(201,162,39,0.12)' }}>
                  <p className="text-sm font-medium" style={{ color: 'rgba(220,232,245,0.8)' }}>{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'rgba(138,155,181,0.6)' }}>{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 6: SEASONAL OFFER — full-bleed editorial
          ═══════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-28"
        style={{ background: '#0f1622', borderTop: '1px solid rgba(201,162,39,0.1)' }}
      >
        {/* Background image with dark overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=2000&q=80")' }}
        />
        {/* Gold grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, #c9a227 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div ref={offerRef} className="fade-up relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="section-label mb-6 block">Seasonal Offer</span>
          <h2
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-light italic mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.95)', lineHeight: 1.1 }}
          >
            The Monsoon Luxury Retreat
          </h2>
          <p
            className="font-sans text-lg font-medium mb-4 tracking-wider"
            style={{ color: '#c9a227' }}
          >
            Save 15% on Premium Villas · This Month Only
          </p>
          <p className="text-sm font-light mb-10" style={{ color: 'rgba(138,155,181,0.7)' }}>
            Limited to 10 curated bookings. Exclusive properties, handpicked routes.
          </p>

          {/* Gold horizontal rule */}
          <div className="flex items-center gap-4 justify-center mb-10">
            <div className="flex-1 h-px max-w-[120px]" style={{ background: 'linear-gradient(to right, transparent, rgba(201,162,39,0.4))' }} />
            <div className="w-2 h-2 rotate-45" style={{ background: '#c9a227', opacity: 0.6 }} />
            <div className="flex-1 h-px max-w-[120px]" style={{ background: 'linear-gradient(to left, transparent, rgba(201,162,39,0.4))' }} />
          </div>

          <Link
            to="/contact"
            className="btn-gold inline-flex items-center gap-3 px-10 py-4 rounded-sm"
          >
            Claim Your Luxury Offer
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
