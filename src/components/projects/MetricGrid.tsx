import type { ProjectMetric } from '@/types/project';

export function MetricGrid({ metrics }: { metrics: ProjectMetric[] }) {
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] border-t border-brand border-b-line border-b">
      {metrics.map((m) => (
        <div key={m.label} className="flex flex-col gap-[6px] py-6 pr-6">
          <dd className="order-first text-[40px] font-semibold tracking-[-1.4px]">{m.value}</dd>
          <dt className="text-[15px] text-ink-3">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}
