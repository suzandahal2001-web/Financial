import { ArrowDownRight, Download, MoveRight } from 'lucide-react';
import { heroMetrics, profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden border-b border-slate-800/80 bg-[#0B0F19] pt-32">
      <div className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />
      <div className="absolute right-0 top-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl gap-16 px-5 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20 lg:pb-28">
        <div className="max-w-4xl animate-fade-in-up">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.9)]" />
            Finance Portfolio
          </div>
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-slate-400">{profile.positioning}</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-7xl lg:text-[5.7rem]">
            Financial thinking,
            <span className="block text-emerald-300">made accountable.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Financial modeling, valuation, and equity research work presented as a recruiter-ready, view-only case study portfolio.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-emerald-300 px-5 py-3.5 text-sm font-semibold text-[#0B0F19] transition-all hover:bg-emerald-200 hover:shadow-lg hover:shadow-emerald-300/10">
              Explore Projects <MoveRight size={17} />
            </a>
            <a href={profile.cvPath} download={profile.cvFileName} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-900">
              <Download size={17} /> Download CV
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {heroMetrics.map((metric, index) => (
            <div key={metric.label} className={`min-w-0 overflow-hidden rounded-xl border p-5 ${index === 0 ? 'border-emerald-300/30 bg-emerald-300/10' : 'border-slate-800 bg-[#111827]/80'}`}>
              <p className="metric-number min-w-0 break-words text-2xl font-semibold text-white [overflow-wrap:anywhere] sm:text-3xl">{metric.value}</p>
              <p className="mt-2 min-w-0 break-words text-xs leading-5 text-slate-400 [overflow-wrap:anywhere]">{metric.label}</p>
            </div>
          ))}
          <div className="col-span-2 flex items-center gap-3 border-t border-slate-800 pt-5 text-sm text-slate-400">
            <ArrowDownRight size={18} className="text-emerald-300" />
            <span>{profile.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
