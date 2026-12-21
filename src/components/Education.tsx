import { GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-shell border-y border-slate-800/80 bg-[#0E1420]">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">05 / Education</p>
        <h2 className="section-title mt-4">Academic foundation.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {education.map((item, index) => (
            <article key={item.institution} className="flex h-full flex-col rounded-2xl border border-slate-800 bg-[#111827] p-7 transition-colors hover:border-emerald-300/30 sm:p-8">
              <div className="flex items-start justify-between gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-300/20 bg-emerald-300/10 text-emerald-300">
                  <GraduationCap size={21} />
                </div>
                <span className="metric-number text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">0{index + 1}</span>
              </div>
              <h3 className="mt-7 text-xl font-semibold leading-8 text-white">{item.degree}</h3>
              <p className="mt-3 font-medium leading-6 text-slate-300">{item.institution}</p>
              <div className="mt-auto flex flex-col gap-4 border-t border-slate-800 pt-5 text-sm text-slate-500 sm:flex-row sm:items-end sm:justify-between">
                <span className="flex items-center gap-2"><MapPin size={14} />{item.location}</span>
                <div className="sm:text-right">
                  <p className="metric-number text-slate-300">{item.period}</p>
                  <p className="metric-number mt-2 text-lg font-semibold text-emerald-300">{item.grade}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
