import { Award, Globe2 } from 'lucide-react';
import { certifications, languages } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div>
            <p className="eyebrow">06 / Development</p>
            <h2 className="section-title mt-4">Certifications.</h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {certifications.map((certification) => (
                <div key={certification.name} className="rounded-xl border border-slate-800 bg-[#111827] p-5">
                  <Award size={18} className="text-emerald-300" />
                  <p className="mt-4 text-sm font-semibold leading-6 text-white">{certification.name}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-500">{certification.issuer}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Languages</p>
            <h2 className="section-title mt-4">Clear communication.</h2>
            <div className="mt-10 divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-[#111827] px-6">
              {languages.map((language) => (
                <div key={language.name} className="flex items-center justify-between gap-4 py-5">
                  <span className="flex items-center gap-3 font-medium text-white"><Globe2 size={17} className="text-cyan-300" />{language.name}</span>
                  <span className="text-sm text-slate-500">{language.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
