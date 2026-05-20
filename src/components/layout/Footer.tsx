import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#060a10',
        borderTop: '1px solid rgba(201,162,39,0.12)',
      }}
    >
      {/* Gold shimmer top bar */}
      <div
        className="w-full h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #c9a227 30%, #f0d060 50%, #c9a227 70%, transparent 100%)',
          opacity: 0.6,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 group mb-6 select-none">
              <div className="flex flex-col items-start">
                <span
                  className="font-serif text-4xl font-light tracking-[0.1em] leading-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: '#c9a227' }}
                >
                  MM
                </span>
                <div
                  className="w-full h-px mt-1.5 transition-all duration-300 group-hover:opacity-100"
                  style={{ background: 'linear-gradient(to right, #c9a227, transparent)', opacity: 0.5 }}
                />
                <span
                  className="text-[9px] font-medium tracking-[0.3em] uppercase mt-2"
                  style={{ color: 'rgba(138,155,181,0.5)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Tour &amp; Travels
                </span>
              </div>
            </Link>
            <p className="text-sm font-light leading-relaxed mb-6" style={{ color: 'rgba(138,155,181,0.6)' }}>
              Crafting premium, stress-free travel experiences across India and beyond since 1998.
              Your journey, perfected.
            </p>
            {/* Social icons */}
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="group transition-colors duration-300"
                  style={{ color: 'rgba(138,155,181,0.35)' }}
                >
                  <Icon
                    className="h-5 w-5 group-hover:text-[#c9a227] transition-colors duration-300"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Portfolios */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
              style={{ color: '#c9a227' }}
            >
              Portfolios
            </h4>
            <ul className="space-y-3.5">
              {[
                'International Escapes',
                'Curated Calendar',
                'Signature Collection',
                'Bespoke Tailor-Made',
              ].map(item => (
                <li key={item}>
                  <Link
                    to="/plans"
                    className="text-sm font-light transition-colors duration-300 hover:text-[rgba(220,232,245,0.9)]"
                    style={{ color: 'rgba(138,155,181,0.55)' }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
              style={{ color: '#c9a227' }}
            >
              Company
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Our Story',         to: '/about'   },
                { label: 'Gallery',           to: '/gallery' },
                { label: 'Contact Concierge', to: '/contact' },
                { label: 'Terms & Privacy',   to: '#'        },
              ].map(item => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm font-light transition-colors duration-300 hover:text-[rgba(220,232,245,0.9)]"
                    style={{ color: 'rgba(138,155,181,0.55)' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.25em] uppercase mb-6"
              style={{ color: '#c9a227' }}
            >
              Connect
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" style={{ color: 'rgba(201,162,39,0.6)' }} />
                <span className="text-sm font-light leading-relaxed" style={{ color: 'rgba(138,155,181,0.6)' }}>
                  Malancha, Kharagpur,<br />P.O. Nimpura, PIN: 721304
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" style={{ color: 'rgba(201,162,39,0.6)' }} />
                <a href="tel:+919333413730" className="text-sm font-light transition-colors hover:text-[rgba(220,232,245,0.85)]"
                  style={{ color: 'rgba(138,155,181,0.6)' }}>
                  +91 93334 13730
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" style={{ color: 'rgba(201,162,39,0.6)' }} />
                <a
                  href="mailto:mmtourandtravels09@gmail.com"
                  className="text-sm font-light transition-colors hover:text-[rgba(220,232,245,0.85)] break-all"
                  style={{ color: 'rgba(138,155,181,0.6)' }}
                >
                  mmtourandtravels09@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row justify-between items-center gap-3 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p className="text-xs font-light" style={{ color: 'rgba(138,155,181,0.35)' }}>
            © {new Date().getFullYear()} MM Tour and Travels. All rights reserved.
          </p>
          <p className="text-xs font-light" style={{ color: 'rgba(138,155,181,0.25)' }}>
            Designed for Discerning Travelers.
          </p>
        </div>
      </div>
    </footer>
  );
}
