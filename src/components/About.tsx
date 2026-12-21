import { ArrowUpRight, BadgeCheck, CircleDollarSign, ShieldCheck } from 'lucide-react';
import { profile } from '../data/portfolioData';

const pillars = [
  { icon: CircleDollarSign, label: 'Modeling', text: 'Financial modeling, DCF/FCFF, forecasting, and 3-statement modeling.' },
  { icon: ShieldCheck, label: 'Valuation', text: 'Comparable Company Analysis, WACC estimation, and sensitivity grids.' },
  { icon: BadgeCheck, label: 'Research', text: 'Equity research, sector analysis, and quantitative reporting.' },
];

export default function About() {
  return (
    <section id="about" className="section-shell bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="eyebrow">01 / Profile</p>
            <h2 className="section-title mt-4">A focused foundation in finance.</h2>
          </div>
          <div>
            <p className="max-w-3xl text-xl leading-9 text-slate-300 sm:text-2xl">
              {profile.positioning}
            </p>
            <p className="mt-6 max-w-3xl leading-8 text-slate-400">
              This portfolio brings together verified work across financial modeling, valuation, equity research, investment presentations, financial analysis, and BI & Analytics.
            </p>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {pillars.map(({ icon: Icon, label, text }) => (
                <div key={label} className="rounded-xl border border-slate-800 bg-[#111827] p-5 transition-colors hover:border-emerald-300/30">
                  <Icon size={19} className="text-emerald-300" />
                  <p className="mt-4 text-sm font-semibold text-white">{label}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
                </div>
              ))}
            </div>
            <a href="#experience" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200">
              Review professional experience <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
