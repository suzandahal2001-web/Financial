import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  Eye,
  FileSpreadsheet,
  FileLock2,
  Layers3,
  X,
} from 'lucide-react';
import {
  categories,
  projects,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import ProjectChart, { ChartDataTable } from './ProjectCharts';

type Filter = 'All' | ProjectCategory;

function ProjectCard({ project, onOpen }: { project: PortfolioProject; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full min-w-0 flex-col rounded-2xl border border-slate-800 bg-[#111827] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/35 hover:shadow-2xl hover:shadow-black/20 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="metric-number text-xs font-medium text-slate-600">{project.number} / 11</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          <Eye size={12} /> View only
        </span>
      </div>
      <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
        <Layers3 size={14} /> {project.category}
      </div>
      <h3 className="mt-3 min-h-[4rem] text-lg font-semibold leading-7 text-white transition-colors group-hover:text-emerald-200 sm:text-xl">{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{project.summary}</p>
      <div className="mt-5">
        <ProjectChart chart={project.chart} compact />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.metrics.slice(0, 3).map((metric) => <span key={metric} className="max-w-full break-words rounded-md border border-slate-800 bg-[#0B0F19] px-2.5 py-1.5 text-[10px] leading-4 text-slate-500">{metric}</span>)}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4 text-sm font-semibold text-emerald-300">
        <span>View Case Study</span>
        <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </button>
  );
}

function CaseStudyModal({ project, onClose }: { project: PortfolioProject; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      const isModifier = event.ctrlKey || event.metaKey;
      if (isModifier && ['c', 's', 'p', 'u'].includes(event.key.toLowerCase())) {
        event.preventDefault();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="presentation" onMouseDown={onClose}>
      <div
        className="relative max-h-[94vh] w-full max-w-6xl overflow-y-auto rounded-t-2xl border border-slate-700 bg-[#111827] shadow-2xl shadow-black/50 sm:rounded-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onMouseDown={(event) => event.stopPropagation()}
        onContextMenu={(event) => event.preventDefault()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-[#111827]/95 px-5 py-4 backdrop-blur-xl sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
            <FileLock2 size={13} /> View-Only Case Study • Downloads Disabled
          </span>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-700 p-2 text-slate-400 transition-colors hover:border-slate-500 hover:text-white" aria-label="Close case study">
            <X size={19} />
          </button>
        </div>

        <div className="select-none p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-800 pb-8 md:flex-row">
            <div>
              <p className="metric-number text-xs font-medium text-slate-500">PROJECT {project.number}</p>
              <h2 id="case-study-title" className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">{project.title}</h2>
              <p className="mt-4 text-sm font-medium uppercase tracking-[0.16em] text-emerald-300">{project.category}</p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
              <BarChart3 size={22} />
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="eyebrow">Verified scope</p>
              <p className="mt-4 text-base leading-8 text-slate-300">{project.summary}</p>
              <div className="mt-8">
                <p className="eyebrow">Methodology & deliverables</p>
                <ul className="mt-4 space-y-4">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex gap-3 text-sm leading-7 text-slate-400">
                      <Check size={17} className="mt-1 shrink-0 text-emerald-300" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-5">
              <div className="rounded-xl border border-slate-800 bg-[#0B0F19] p-5">
                <p className="eyebrow">Verified key metrics</p>
                <div className="mt-4 space-y-3">
                  {project.metrics.map((metric) => (
                    <div key={metric} className="flex gap-3 text-sm leading-6 text-slate-300">
                      <ChevronRight size={16} className="mt-1 shrink-0 text-cyan-300" />
                      <span className="metric-number break-words">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#0B0F19] p-5">
                <p className="eyebrow">Tools used</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => <span key={tool} className="rounded-md border border-slate-700 px-3 py-2 text-xs text-slate-300">{tool}</span>)}
                </div>
              </div>
              {project.rawFiles && project.rawFiles.length > 0 && (
                <div className="rounded-xl border border-slate-800 bg-[#0B0F19] p-5">
                  <p className="eyebrow">Raw project files</p>
                  <div className="mt-4 space-y-2">
                    {project.rawFiles.map((file) => (
                      <a
                        key={file.href}
                        href={file.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start gap-3 rounded-lg border border-slate-800 bg-[#111827] px-4 py-3 text-sm text-slate-300 transition-colors hover:border-emerald-300/35 hover:text-emerald-200"
                      >
                        <FileSpreadsheet size={17} className="mt-0.5 shrink-0 text-emerald-300" />
                        <span className="min-w-0 break-words">{file.label}</span>
                        <ArrowUpRight size={15} className="ml-auto mt-0.5 shrink-0 text-slate-500 transition-colors group-hover:text-emerald-300" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          <div className="mt-10">
            <ProjectChart chart={project.chart} />
            <ChartDataTable chart={project.chart} />
          </div>

          <div className="mt-9 flex items-start gap-3 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.05] p-4 text-sm leading-6 text-slate-400">
            <FileLock2 size={17} className="mt-0.5 shrink-0 text-emerald-300" />
            <span>This case study is presented for viewing only. Project files are not available for download or export.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Project() {
  const [filter, setFilter] = useState<Filter>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section-shell border-y border-slate-800/80 bg-[#0E1420]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow">03 / Project portfolio</p>
            <h2 className="section-title mt-4">Evidence, not exposition.</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">Eleven isolated finance projects, each presented as a clean, read-only case study with its own verified scope, metrics, visual, and summary.</p>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-slate-500"><FileLock2 size={15} className="text-emerald-300" /> No project downloads</div>
        </div>

        <div className="mt-12 -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setFilter(category)}
              className={`whitespace-nowrap rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${filter === category ? 'border-emerald-300/40 bg-emerald-300/10 text-emerald-300' : 'border-slate-800 bg-[#111827] text-slate-500 hover:border-slate-600 hover:text-slate-200'}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={() => setSelectedProject(project)} />)}
        </div>
      </div>

      {selectedProject && <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
