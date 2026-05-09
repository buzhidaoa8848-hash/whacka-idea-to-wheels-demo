import type { AnalysisResult } from '../types';

interface Props {
  result: AnalysisResult;
  isLoading: boolean;
}

function Section({ icon, title, children, accent = 'blue' }: { icon: string; title: string; children: React.ReactNode; accent?: string }) {
  const borderColors: Record<string, string> = {
    blue: 'border-blue-500/20',
    purple: 'border-purple-500/20',
    green: 'border-emerald-500/20',
    amber: 'border-amber-500/20',
    red: 'border-red-500/20',
  };
  return (
    <div className={`rounded-xl border ${borderColors[accent] || borderColors.blue} bg-white/[0.02] p-5 transition-all hover:bg-white/[0.04]`}>
      <h3 className="text-white font-semibold text-base mb-3 flex items-center gap-2">
        <span>{icon}</span>
        <span>{title}</span>
      </h3>
      {children}
    </div>
  );
}

function Tag({ children, variant = 'default' }: { children: React.ReactNode; variant?: string }) {
  const variants: Record<string, string> = {
    default: 'bg-white/5 text-white/70 border-white/10',
    blue: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    green: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    red: 'bg-red-500/10 text-red-300 border-red-500/20',
    purple: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  };
  const style = variants[variant] || variants.default;
  return (
    <span className={`inline-block px-2.5 py-1 rounded-md border text-xs ${style}`}>
      {children}
    </span>
  );
}

export default function AnalysisResult({ result, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-white/[0.03] rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-5">
      <div className="flex items-center gap-2 mb-6">
        <div className="h-8 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
        <h2 className="text-white text-xl font-bold">分析结果</h2>
        <span className="text-white/20 text-xs ml-2">基于本地规则 + 预置数据分析</span>
      </div>

      {/* 用户画像 */}
      <Section icon="🎯" title={result.userPersona.title} accent="blue">
        <ul className="space-y-2">
          {result.userPersona.items.map((item, i) => (
            <li key={i} className="text-white/70 text-sm flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">▸</span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {/* 核心痛点 */}
      <Section icon="💔" title={result.corePain.title} accent="red">
        <ul className="space-y-2">
          {result.corePain.items.map((item, i) => (
            <li key={i} className="text-white/70 text-sm flex items-start gap-2">
              <span className="text-red-400 mt-0.5">▸</span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {/* MVP 功能 */}
      <Section icon="🛠️" title="MVP 功能" accent="purple">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {result.mvpFeatures.map((f, i) => (
            <div key={i} className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
              <h4 className="text-white font-medium text-sm mb-1 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 text-[10px] flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                {f.title}
              </h4>
              <p className="text-white/50 text-xs leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 第一版不做什么 */}
      <Section icon="🚫" title="第一版不做什么" accent="amber">
        <div className="flex flex-wrap gap-2">
          {result.wontDo.map((item, i) => (
            <Tag key={i} variant="amber">{item}</Tag>
          ))}
        </div>
      </Section>

      {/* 推荐轮子 */}
      <Section icon="🧩" title="推荐轮子 / 组件" accent="green">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {result.recommendedTools.map((tool, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/5">
              <span className="text-green-400 text-sm font-mono mt-0.5">{'>'}</span>
              <div>
                <span className="text-white font-medium text-sm">{tool.name}</span>
                <p className="text-white/40 text-xs mt-0.5">{tool.why}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 关键验证指标 */}
      <Section icon="📊" title="关键验证指标" accent="blue">
        <ul className="space-y-2">
          {result.keyMetrics.map((metric, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className="text-emerald-400 font-mono text-xs mt-0.5">✓</span>
              <span className="text-white/70">{metric}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 风险与注意事项 */}
      <Section icon="⚠️" title="风险与注意事项" accent="red">
        <ul className="space-y-2">
          {result.risks.map((risk, i) => (
            <li key={i} className="text-white/70 text-sm flex items-start gap-2">
              <span className="text-amber-400 mt-0.5">!</span>
              <span>{risk}</span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
