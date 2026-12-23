import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const links = [
  { label: 'Overview', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? 'border-slate-800/90 bg-[#0B0F19]/95 shadow-2xl shadow-black/20 backdrop-blur-xl'
          : 'border-transparent bg-[#0B0F19]/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" className="group flex items-center gap-3" onClick={closeMenu}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-sm font-bold tracking-tight text-emerald-300">
            SD
          </span>
          <span className="hidden text-sm font-semibold tracking-[0.18em] text-white sm:block">{profile.displayName}</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
          <a
            href={profile.cvPath}
            download={profile.cvFileName}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-300/40 bg-emerald-300 px-4 py-2.5 text-sm font-semibold text-[#0B0F19] transition-all hover:bg-emerald-200"
          >
            <Download size={16} />
            Download CV
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg border border-slate-700 p-2 text-slate-200 lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-[#0B0F19] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-slate-900 hover:text-white">
                {link.label}
              </a>
            ))}
            <a
              href={profile.cvPath}
              download={profile.cvFileName}
              onClick={closeMenu}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-300 px-4 py-3 text-sm font-semibold text-[#0B0F19]"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
