import { BarChart3, Code2, Database, LineChart } from 'lucide-react';
import { learningSkills, technicalSkills } from '../data/portfolioData';

function SkillGroup({ icon: Icon, title, description, items, accented = false }: { icon: typeof BarChart3; title: string; description: string; items: string[]; accented?: boolean }) {
  return (
    <div className={`rounded-2xl border p-7 ${accented ? 'border-cyan-300/20 bg-cyan-300/[0.04]' : 'border-slate-800 bg-[#111827]'}`}>
      <Icon size={21} className={accented ? 'text-cyan-300' : 'text-emerald-300'} />
      <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {items.map((item) => <span key={item} className="rounded-md border border-slate-700 bg-[#0B0F19] px-3 py-2 text-xs leading-4 text-slate-300">{item}</span>)}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-shell bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow">04 / Core competencies</p>
          <h2 className="section-title mt-4">Tools for turning statements into decisions.</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <SkillGroup icon={BarChart3} title="Core Technical Skills" description="Verified technical skills from the CV." items={technicalSkills} />
          <SkillGroup icon={Code2} title="Continuous Learning Phase" description="Currently developing capabilities in these areas." items={learningSkills} accented />
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-7">
            <LineChart size={21} className="text-emerald-300" />
            <h3 className="mt-5 text-lg font-semibold text-white">Financial analysis</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">Income Statement, Balance Sheet and Cash Flow Statement (3-Statement Modelling), Financial Analysis, DCF/FCFF, and Forecasting.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-7">
            <Database size={21} className="text-cyan-300" />
            <h3 className="mt-5 text-lg font-semibold text-white">Presentation & reporting</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">Advanced Excel and PowerPoint supporting structured analysis and clear communication.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
