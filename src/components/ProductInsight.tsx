interface Insight {
  title: string;
  content: string;
}

interface Props {
  insights: Insight[];
}

export default function ProductInsight({ insights }: Props) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-lg mx-auto mb-4">
          💡
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">
          Why This Matters for AI App Builders
        </h2>
        <p className="text-white/40 text-sm max-w-xl mx-auto">
          这不仅仅是一个 Demo，它是 Whacka 产品理念的具象化
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, i) => (
          <div
            key={i}
            className="group p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all"
          >
            <h3 className="text-white font-semibold text-sm mb-2 leading-relaxed">
              {insight.title}
            </h3>
            <p className="text-white/50 text-xs leading-relaxed">
              {insight.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
