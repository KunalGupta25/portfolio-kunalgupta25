'use client'

import {
  Activity,
  ArrowUpRight,
  Bot,
  FolderKanban,
  Receipt,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import {
  adminActivity,
  adminStats,
  leadsBySource,
  leadsOverTime,
} from '@/content/admin'

const CHART_COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)']

const tooltipStyle = {
  backgroundColor: 'var(--popover)',
  border: '1px solid var(--border)',
  borderRadius: '10px',
  color: 'var(--popover-foreground)',
  fontSize: '12px',
}

const statIcons = [Users, Bot, FolderKanban, Receipt]

export function AdminOverview() {
  return (
    <div className="space-y-6">
      {/* Stat cards with trend lines */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        {adminStats.map((stat, i) => {
          const Icon = statIcons[i] ?? Activity
          return (
            <div key={stat.label} className="rounded-xl border bg-card p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {stat.label}
                </p>
                <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-1.5 font-display text-2xl md:text-3xl">{stat.value}</p>
              <div className="mt-2 flex items-end justify-between gap-2">
                <p className="text-xs text-emerald-600 dark:text-emerald-400">{stat.delta}</p>
                <div className="h-8 w-20" aria-hidden="true">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stat.trend.map((v, idx) => ({ i: idx, v }))} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                      <defs>
                        <linearGradient id={`spark-${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                          <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="v"
                        stroke="var(--primary)"
                        strokeWidth={1.5}
                        fill={`url(#spark-${i})`}
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-lg">Leads Over Time</h4>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              +50% since August
            </span>
          </div>
          <div className="mt-4 h-56" role="img" aria-label="Line chart of leads per month from August to January">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={leadsOverTime} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
                <XAxis
                  dataKey="month"
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  stroke="var(--border)"
                />
                <YAxis
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  stroke="var(--border)"
                  allowDecimals={false}
                />
                <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: 'var(--primary)', strokeDasharray: '4 4' }} />
                <Line
                  type="monotone"
                  dataKey="leads"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: 'var(--primary)' }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <h4 className="font-display text-lg">Leads by Source</h4>
          <div className="mt-4 grid items-center gap-4 sm:grid-cols-[200px,1fr]">
            <div className="h-44 sm:h-52" role="img" aria-label="Donut chart of leads by source">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Pie
                    data={leadsBySource}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="58%"
                    outerRadius="88%"
                    paddingAngle={2}
                    strokeWidth={0}
                  >
                    {leadsBySource.map((entry, i) => (
                      <Cell key={entry.name} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="space-y-2 text-sm">
              {leadsBySource.map((entry, i) => (
                <li key={entry.name} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-sm"
                    style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                  />
                  <span className="text-muted-foreground">{entry.name}</span>
                  <span className="ml-auto font-semibold">{entry.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
          <h4 className="font-display text-lg">Recent Activity</h4>
        </div>
        <ul className="mt-3 divide-y">
          {adminActivity.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
            >
              <p className="text-sm">{item.text}</p>
              <p className="text-xs text-muted-foreground">{item.time}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
