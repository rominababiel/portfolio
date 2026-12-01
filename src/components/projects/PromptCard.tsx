import type { ProjectPrompt } from '@/types/project';

export function PromptCard({ prompt }: { prompt: ProjectPrompt }) {
  return (
    <div className="flex flex-col gap-[22px] rounded-[18px] bg-brand p-[clamp(24px,4vw,48px)] text-on-brand">
      <span className="font-mono text-[13px] text-on-brand-3">Pedido en lenguaje natural</span>
      <p className="text-[clamp(20px,2.4vw,30px)] leading-[1.35] tracking-[-0.4px] [text-wrap:pretty]">“{prompt.text}”</p>
      <div className="flex flex-wrap items-center gap-[10px] font-mono text-[14px]">
        {prompt.steps.map((s) => (
          <span key={s} className="rounded-[8px] border border-white/[0.18] bg-white/10 px-[14px] py-[9px]">
            {s}
          </span>
        ))}
        <span className="text-on-brand-3">→ {prompt.outcome}</span>
      </div>
    </div>
  );
}
