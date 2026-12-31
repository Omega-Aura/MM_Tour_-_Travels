import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import { useEffect, useRef } from 'react';

function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('is-visible'); },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const contactInfo = [
  {
    icon: MapPin,
    title: 'Corporate Office',
    content: 'Malancha, Kharagpur,\nP.O. Nimpura, PIN: 721304',
  },
  {
    icon: Phone,
    title: 'Direct Phone',
    content: '+91 93334 13730\n+91 90930 30700',
    links: ['tel:+919333413730', 'tel:+919093030700'],
  },
  {
    icon: MessageCircle,
    title: 'Priority WhatsApp',
    content: 'Click to Chat: +91 94340 26701',
    links: ['https://wa.me/919434026701'],
    isWhatsApp: true,
  },
  {
    icon: Clock,
    title: 'Hours of Concierge',
    content: 'Mon – Sat: 09:00 AM – 08:00 PM\nSun: 10:00 AM – 04:00 PM',
    badge: 'Emergency Support: 24/7',
  },
];

const WHATSAPP_NUMBER = '919434026701';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello MM Tour & Travels! I would like to enquire about planning a custom travel itinerary. Could you please help me?'
);

export default function Contact() {
  const infoRef = useFadeUp();
  const waRef   = useFadeUp();

  return (
    <div style={{ background: '#080c14', minHeight: '100vh' }}>

      {/* ── Hero Header ── */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{ paddingTop: '76px', minHeight: '340px' }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1423345886537-d99c7c2b9a5f?auto=format&fit=crop&w=2000&q=80")' }}
        >
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(8,12,20,0.98) 0%, rgba(8,12,20,0.6) 60%, rgba(8,12,20,0.35) 100%)'
          }} />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pb-16 pt-20 text-center">
          <span className="section-label mb-4 block">Get in Touch</span>
          <h1
            className="font-serif font-light"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(220,232,245,0.95)',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            }}
          >
            Contact &amp; Reservations
          </h1>
          <div className="gold-divider mt-6 mb-5" />
          <p className="text-base font-light" style={{ color: 'rgba(138,155,181,0.75)' }}>
            Speak with our concierge team to begin crafting your flawless journey.
          </p>
        </div>
      </section>

      {/* ── Split: Info + Form ── */}
      <section className="section-pad max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">

          {/* ── Left: Contact info ── */}
          <div ref={infoRef} className="fade-up flex flex-col">
            <span className="section-label mb-3 block">Let's Connect</span>
            <h2
              className="font-serif text-3xl font-light mb-10"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.9)' }}
            >
              Direct Access to Your Concierge.
            </h2>

            <div className="flex-1 flex flex-col gap-6">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="glass-card p-6 flex-1 flex items-center gap-5 group glow-hover transition-all duration-400"
                  >
                    <div
                      className="w-12 h-12 shrink-0 flex items-center justify-center rounded-full transition-all duration-400 group-hover:border-[rgba(201,162,39,0.45)]"
                      style={{ background: 'rgba(201,162,39,0.07)', border: '1px solid rgba(201,162,39,0.2)' }}
                    >
                      <Icon className="h-5 w-5 group-hover:text-[#c9a227] transition-colors duration-400"
                        style={{ color: 'rgba(138,155,181,0.7)' }}
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-1.5" style={{ color: 'rgba(220,232,245,0.85)' }}>
                        {item.title}
                      </h4>
                      <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(138,155,181,0.75)' }}>
                        {item.content.split('\n').map((line, j) => (
                          <span key={j} className="block">
                            {item.links?.[j] ? (
                              <a
                                href={item.links[j]}
                                target={item.isWhatsApp ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                className="transition-colors hover:text-[#c9a227]"
                              >
                                {line}
                              </a>
                            ) : line}
                          </span>
                        ))}
                      </p>
                      {item.badge && (
                        <span
                          className="inline-block mt-3 text-[10px] font-semibold tracking-[0.18em] uppercase px-3 py-1 rounded-full"
                          style={{ background: 'rgba(201,162,39,0.1)', color: '#c9a227', border: '1px solid rgba(201,162,39,0.25)' }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Right: WhatsApp Direct Query ── */}
          <div ref={waRef} className="fade-up flex flex-col gap-6">

            {/* Main WhatsApp card */}
            <div className="glass-card overflow-hidden flex-1 flex flex-col">
              {/* Green top bar */}
              <div className="h-1 w-full" style={{
                background: 'linear-gradient(90deg, #128c7e, #25d366, #128c7e)'
              }} />
              <div className="flex-1 p-10 text-center flex flex-col items-center justify-center gap-6">

                {/* WhatsApp icon badge */}
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.25)' }}
                >
                  <svg viewBox="0 0 32 32" width="40" height="40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.672 4.823 1.845 6.83L2 30l7.38-1.822A13.938 13.938 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2z" fill="#25d366"/>
                    <path d="M23.003 19.77c-.316-.158-1.87-.922-2.16-1.027-.29-.105-.502-.158-.713.158-.21.316-.818 1.027-.1 1.343-.29.316-.58.357-.896.199-.316-.158-1.334-.492-2.54-1.569-.94-.838-1.574-1.873-1.759-2.189-.184-.316-.02-.487.138-.644.142-.142.316-.37.474-.555.158-.184.21-.316.316-.527.105-.21.053-.395-.026-.553-.08-.158-.713-1.72-.977-2.355-.257-.618-.518-.534-.713-.544l-.607-.01c-.21 0-.553.079-.843.395-.29.316-1.106 1.08-1.106 2.633s1.132 3.054 1.29 3.264c.158.21 2.228 3.4 5.397 4.768.755.325 1.344.52 1.804.666.758.241 1.449.207 1.994.126.608-.09 1.871-.765 2.135-1.504.263-.739.263-1.372.184-1.504-.079-.132-.29-.21-.606-.368z" fill="#fff"/>
                  </svg>
                </div>

                <div>
                  <h3
                    className="font-serif text-2xl font-light mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.9)' }}
                  >
                    Chat with Us on WhatsApp
                  </h3>
                  <p className="text-sm font-light leading-relaxed" style={{ color: 'rgba(138,155,181,0.7)' }}>
                    Tap below to open a conversation with our concierge team directly. We typically respond within minutes.
                  </p>
                </div>

                {/* Phone number display */}
                <div
                  className="px-6 py-3 rounded-full text-sm font-medium tracking-wide"
                  style={{
                    background: 'rgba(37,211,102,0.06)',
                    border: '1px solid rgba(37,211,102,0.2)',
                    color: 'rgba(220,232,245,0.75)',
                  }}
                >
                  +91 94340 26701
                </div>

                {/* CTA button */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-sm font-semibold text-xs tracking-[0.15em] uppercase transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #128c7e 0%, #25d366 50%, #128c7e 100%)',
                    backgroundSize: '200% auto',
                    color: '#fff',
                    boxShadow: '0 4px 24px rgba(37,211,102,0.2)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.backgroundPosition = 'right center';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 32px rgba(37,211,102,0.35)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.backgroundPosition = 'left center';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 24px rgba(37,211,102,0.2)';
                  }}
                >
                  <svg viewBox="0 0 32 32" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.672 4.823 1.845 6.83L2 30l7.38-1.822A13.938 13.938 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2z" fill="#fff" fillOpacity="0.9"/>
                    <path d="M23.003 19.77c-.316-.158-1.87-.922-2.16-1.027-.29-.105-.502-.158-.713.158-.21.316-.818 1.027-.1 1.343-.29.316-.58.357-.896.199-.316-.158-1.334-.492-2.54-1.569-.94-.838-1.574-1.873-1.759-2.189-.184-.316-.02-.487.138-.644.142-.142.316-.37.474-.555.158-.184.21-.316.316-.527.105-.21.053-.395-.026-.553-.08-.158-.713-1.72-.977-2.355-.257-.618-.518-.534-.713-.544l-.607-.01c-.21 0-.553.079-.843.395-.29.316-1.106 1.08-1.106 2.633s1.132 3.054 1.29 3.264c.158.21 2.228 3.4 5.397 4.768.755.325 1.344.52 1.804.666.758.241 1.449.207 1.994.126.608-.09 1.871-.765 2.135-1.504.263-.739.263-1.372.184-1.504-.079-.132-.29-.21-.606-.368z" fill="#25d366"/>
                  </svg>
                  Open WhatsApp Chat
                </a>

                <p className="text-[10px] tracking-[0.15em] uppercase" style={{ color: 'rgba(138,155,181,0.35)' }}>
                  Opens WhatsApp · No app download required on desktop
                </p>
              </div>
            </div>

            {/* Quick-queries card */}
            <div className="glass-card p-8">
              <h4
                className="font-serif text-lg font-light mb-5"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(220,232,245,0.85)' }}
              >
                Common Enquiry Shortcuts
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'Plan a Rajasthan Trip',   msg: 'Hi! I want to plan a luxury Rajasthan tour. Can you help?' },
                  { label: 'Kerala Backwaters',       msg: 'Hi! I am interested in a Kerala backwaters itinerary.' },
                  { label: 'International Package',   msg: 'Hi! I want to enquire about an international travel package.' },
                  { label: 'Custom Honeymoon Trip',   msg: 'Hi! We are looking to plan a luxury honeymoon trip.' },
                ].map((q) => (
                  <a
                    key={q.label}
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(q.msg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-4 py-3 rounded-sm text-xs font-medium tracking-wide transition-all duration-300 group"
                    style={{
                      background: 'rgba(37,211,102,0.04)',
                      border: '1px solid rgba(37,211,102,0.12)',
                      color: 'rgba(138,155,181,0.7)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(37,211,102,0.35)';
                      (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(220,232,245,0.9)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(37,211,102,0.12)';
                      (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(138,155,181,0.7)';
                    }}
                  >
                    <svg viewBox="0 0 32 32" width="15" height="15" fill="none" className="shrink-0">
                      <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.672 4.823 1.845 6.83L2 30l7.38-1.822A13.938 13.938 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2z" fill="#25d366"/>
                      <path d="M23.003 19.77c-.316-.158-1.87-.922-2.16-1.027-.29-.105-.502-.158-.713.158-.21.316-.818 1.027-.1 1.343-.29.316-.58.357-.896.199-.316-.158-1.334-.492-2.54-1.569-.94-.838-1.574-1.873-1.759-2.189-.184-.316-.02-.487.138-.644.142-.142.316-.37.474-.555.158-.184.21-.316.316-.527.105-.21.053-.395-.026-.553-.08-.158-.713-1.72-.977-2.355-.257-.618-.518-.534-.713-.544l-.607-.01c-.21 0-.553.079-.843.395-.29.316-1.106 1.08-1.106 2.633s1.132 3.054 1.29 3.264c.158.21 2.228 3.4 5.397 4.768.755.325 1.344.52 1.804.666.758.241 1.449.207 1.994.126.608-.09 1.871-.765 2.135-1.504.263-.739.263-1.372.184-1.504-.079-.132-.29-.21-.606-.368z" fill="#fff"/>
                    </svg>
                    {q.label}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="px-6 lg:px-10 pb-24 max-w-7xl mx-auto">
        <div
          className="overflow-hidden"
          style={{ borderRadius: '2px', border: '1px solid rgba(201,162,39,0.15)', height: '420px' }}
        >
          <iframe
            src="https://maps.google.com/maps?q=Kharagpur,%20Paschim%20Medinipur,%20West%20Bengal&t=&z=13&ie=UTF8&iwloc=&output=embed"
            allowFullScreen
            loading="lazy"
            className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-1000"
            style={{ filter: 'invert(90%) hue-rotate(180deg) brightness(0.85) contrast(0.9)' }}
          />
        </div>
      </section>

    </div>
  );
}
