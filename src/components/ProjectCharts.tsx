import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ProjectChart } from '../data/portfolioData';

const chartColors = ['#10B981', '#06B6D4', '#38BDF8', '#A7F3D0', '#67E8F9'];
const axisStyle = { fill: '#94A3B8', fontSize: 10 };
const tooltipStyle = {
  backgroundColor: '#0F172A',
  border: '1px solid #334155',
  borderRadius: 8,
  color: '#E2E8F0',
};

function ChartBody({ chart, height }: { chart: ProjectChart; height: number }) {
  const dataKey = chart.series[0];

  if (chart.kind === 'donut') {
    return (
      <div className="flex flex-col items-center gap-5 sm:flex-row">
        <div className="w-full sm:w-1/2">
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie data={chart.data} dataKey={dataKey} nameKey={chart.xKey} cx="50%" cy="50%" innerRadius="52%" outerRadius="76%" paddingAngle={3} stroke="#111827" strokeWidth={3}>
                {chart.data.map((entry, index) => <Cell key={String(entry[chart.xKey])} fill={chartColors[index % chartColors.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#A7F3D0' }} labelStyle={{ color: '#E2E8F0' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-full sm:w-1/2">
          <DonutLegend chart={chart} />
        </div>
      </div>
    );
  }

  if (chart.kind === 'line') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chart.data} margin={{ top: 12, right: 12, bottom: 4, left: -10 }}>
          <CartesianGrid stroke="#1F2937" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={chart.xKey} tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={42} />
          <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#A7F3D0' }} labelStyle={{ color: '#E2E8F0' }} />
          <Line type="monotone" dataKey={dataKey} stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#0F172A', stroke: '#A7F3D0', strokeWidth: 2 }} activeDot={{ r: 6, fill: '#06B6D4' }}>
            <LabelList dataKey={dataKey} position="top" fill="#94A3B8" fontSize={10} />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (chart.kind === 'horizontalBar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={chart.data} layout="vertical" margin={{ top: 8, right: 12, bottom: 4, left: 12 }}>
          <CartesianGrid stroke="#1F2937" strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey={chart.xKey} tick={axisStyle} axisLine={false} tickLine={false} width={105} />
          <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#A7F3D0' }} labelStyle={{ color: '#E2E8F0' }} />
          <Bar dataKey={dataKey} fill="#06B6D4" radius={[0, 5, 5, 0]}>
            <LabelList dataKey={dataKey} position="right" fill="#94A3B8" fontSize={10} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chart.data} margin={{ top: 12, right: 12, bottom: 4, left: -10 }}>
        <CartesianGrid stroke="#1F2937" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey={chart.xKey} tick={axisStyle} axisLine={false} tickLine={false} interval={0} angle={chart.data.length > 3 ? -18 : 0} textAnchor={chart.data.length > 3 ? 'end' : 'middle'} height={chart.data.length > 3 ? 42 : 24} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={42} />
        <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#A7F3D0' }} labelStyle={{ color: '#E2E8F0' }} />
        <Bar dataKey={dataKey} fill="#10B981" radius={[5, 5, 0, 0]}>
          <LabelList dataKey={dataKey} position="top" fill="#94A3B8" fontSize={10} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function DonutLegend({ chart }: { chart: ProjectChart }) {
  const dataKey = chart.series[0];
  const total = chart.data.reduce((sum, entry) => sum + Number(entry[dataKey] ?? 0), 0) || 1;
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1">
      {chart.data.map((entry, index) => (
        <li key={String(entry[chart.xKey])} className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#111827] px-3 py-2">
          <span className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: chartColors[index % chartColors.length] }} />
            <span className="truncate text-xs text-slate-300">{String(entry[chart.xKey])}</span>
          </span>
          <span className="metric-number text-xs font-semibold text-emerald-300">{Math.round((Number(entry[dataKey]) / total) * 100)}%</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectChart({ chart, compact = false }: { chart: ProjectChart; compact?: boolean }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B0F19] p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">{chart.title}</p>
        <span className="metric-number text-[10px] uppercase tracking-[0.14em] text-slate-600">Interactive</span>
      </div>
      <ChartBody chart={chart} height={compact ? 150 : 290} />
      <p className="mt-4 border-t border-slate-800 pt-4 text-xs leading-6 text-slate-400">
        <span className="font-semibold text-emerald-300">Visual Summary</span> {chart.visualSummary}
      </p>
    </div>
  );
}

export function ChartDataTable({ chart }: { chart: ProjectChart }) {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#0B0F19]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left text-xs">
          <thead className="border-b border-slate-800 bg-[#111827] text-slate-400">
            <tr>{chart.tableHeaders.map((header) => <th key={header} className="px-4 py-3 font-semibold">{header}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {chart.tableRows.map((row, index) => (
              <tr key={`${chart.title}-${index}`} className="text-slate-300">
                {row.map((cell, cellIndex) => <td key={`${index}-${cellIndex}`} className={`${cellIndex === 0 ? 'font-medium text-slate-200' : 'metric-number'} px-4 py-3`}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
