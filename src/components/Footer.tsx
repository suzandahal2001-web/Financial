import { Mail, Phone, MapPin, Linkedin, ArrowUp } from 'lucide-react';
import { profile } from '../data';

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy-950 text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 text-center">
        <h3 className="text-xl font-bold mb-3">Contact</h3>
        <p className="text-navy-300 text-sm mb-10">
          Open to opportunities in financial analysis, equity research, and valuation.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 px-5 py-3 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-blue-600 hover:border-blue-600 transition-colors"
          >
            <Mail size={16} /> {profile.email}
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="flex items-center gap-2 px-5 py-3 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-blue-600 hover:border-blue-600 transition-colors"
          >
            <Phone size={16} /> {profile.phone}
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-blue-600 hover:border-blue-600 transition-colors"
          >
            <Linkedin size={16} /> {profile.linkedin}
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-blue-600 hover:border-blue-600 transition-colors"
          >
            <MapPin size={16} /> {profile.location}
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-navy-400 text-xs">
            {profile.name} — Financial Analyst Portfolio. All rights reserved.
          </p>
          <a
            href="#hero"
            className="flex items-center gap-2 text-navy-300 hover:text-blue-400 transition-colors text-xs"
          >
            <ArrowUp size={14} /> Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
