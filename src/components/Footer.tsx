import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { firm, footerBlurb } from '@/data/firm';
import { groupMeta } from '@/data/services';

export const Footer = () => (
  <footer className="bg-ink text-cream/80 mt-0">
    <div className="container py-14 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <Logo
          showTextOnMobile
          iconClassName="h-10 w-auto sm:h-11"
          className="h-auto flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3"
        />
        <p className="mt-5 text-sm font-serif italic text-cream/70 leading-relaxed">
          {footerBlurb}
        </p>
      </div>

      <div>
        <h4 className="font-display text-xs uppercase tracking-[0.2em] text-gold mb-4">Quick Links</h4>
        <ul className="space-y-2 text-sm">
          {['About', 'Team', 'Blog', 'Internship', 'Gallery', 'Consultation', 'Contact'].map((l) => (
            <li key={l}>
              <Link to={`/${l.toLowerCase()}`} className="link-underline hover:text-gold">{l}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-display text-xs uppercase tracking-[0.2em] text-gold mb-4">Practice Areas</h4>
        <ul className="space-y-2 text-sm">
          {Object.entries(groupMeta).map(([k, v]) => (
            <li key={k}><Link to="/services" className="link-underline hover:text-gold">{v.title}</Link></li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-display text-xs uppercase tracking-[0.2em] text-gold mb-4">Reach Us</h4>
        <ul className="space-y-2.5 text-sm">
          {firm.offices.map((office) => (
            <li key={office.name} className="flex gap-2.5">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <span>
                <span className="font-display text-[10px] uppercase tracking-[0.15em] text-gold block mb-0.5">{office.name}</span>
                <span className="whitespace-pre-line">{office.address}</span>
              </span>
            </li>
          ))}
          <li className="flex gap-2.5"><Phone size={16} className="text-gold mt-0.5 shrink-0" /><a href={`tel:${firm.phoneRaw}`} className="hover:text-gold">{firm.phone}</a></li>
          <li className="flex gap-2.5"><Mail size={16} className="text-gold mt-0.5 shrink-0" /><a href={`mailto:${firm.email}`} className="hover:text-gold break-all">{firm.email}</a></li>
        </ul>
      </div>
    </div>

    <div className="border-t border-gold/15">
      <div className="container py-6 flex flex-col md:flex-row justify-between gap-4 text-xs text-cream/50">
        <p>© {new Date().getFullYear()} ART Legal & Co. All rights reserved.</p>
        <div className="flex gap-5">
          <Link to="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
          <Link to="/terms-and-conditions" className="hover:text-gold">Terms & Conditions</Link>
          <Link to="/refund-policy" className="hover:text-gold">Refund Policy</Link>
        </div>
      </div>
    </div>
  </footer>
);
