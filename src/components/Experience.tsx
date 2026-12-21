import { ArrowUpRight, Briefcase, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section-shell border-y border-slate-800/80 bg-[#0E1420]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">02 / Experience</p>
            <h2 className="section-title mt-4">Professional experience.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-500">Reverse chronological record of verified finance, operations, and accounting experience.</p>
        </div>

        <div className="relative ml-3 border-l border-slate-700 pl-8 md:ml-6 md:pl-12">
          <div className="space-y-10">
            {experiences.map((experience, index) => (
              <article key={experience.company} className="relative rounded-2xl border border-slate-800 bg-[#111827] p-6 transition-all hover:border-emerald-300/30 sm:p-8">
                <span className="absolute -left-[2.15rem] top-8 flex h-4 w-4 items-center justify-center rounded-full border-4 border-[#0E1420] bg-emerald-300 md:-left-[3.1rem]" />
                <div className="flex flex-col gap-5 lg:flex-row lg:justify-between">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                      <Briefcase size={14} /> 0{index + 1}
                    </div>
                    <h3 className="text-xl font-semibold text-white sm:text-2xl">{experience.role}</h3>
                    <p className="mt-2 text-base font-medium text-slate-300">{experience.company}</p>
                  </div>
                  <div className="shrink-0 lg:text-right">
                    <p className="metric-number text-sm font-medium text-slate-200">{experience.period}</p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 lg:justify-end"><MapPin size={14} />{experience.location}</p>
                  </div>
                </div>
                <ul className="mt-7 space-y-3 border-t border-slate-800 pt-6">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-7 text-slate-400 sm:text-base">
                      <ArrowUpRight size={16} className="mt-1.5 shrink-0 text-emerald-300" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
