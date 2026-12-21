import { Download, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-800 bg-[#0E1420]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">07 / Contact</p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">Connect with Siddharth.</h2>
          </div>
          <a href={profile.cvPath} download className="inline-flex w-fit items-center gap-2 rounded-lg bg-emerald-300 px-5 py-3.5 text-sm font-semibold text-[#0B0F19] transition-colors hover:bg-emerald-200">
            <Download size={17} /> Download CV
          </a>
        </div>

        <div className="mt-12 grid gap-3 border-y border-slate-800 py-7 sm:grid-cols-3">
          <a href={`mailto:${profile.email}`} className="contact-link"><Mail size={17} />{profile.email}</a>
          <a href={`tel:${profile.phone}`} className="contact-link"><Phone size={17} />{profile.phone}</a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="contact-link"><Linkedin size={17} />{profile.linkedin}</a>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>{profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
