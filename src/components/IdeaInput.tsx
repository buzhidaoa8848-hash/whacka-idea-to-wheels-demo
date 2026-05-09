import { useState } from 'react';
import type { PresetCase } from '../types';

interface Props {
  presets: PresetCase[];
  onAnalyze: (input: string) => void;
  onPresetSelect: (id: string) => void;
  isLoading: boolean;
}

export default function IdeaInput({ presets, onAnalyze, onPresetSelect, isLoading }: Props) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) onAnalyze(input.trim());
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-4">
          ⚡ AI App Builder 的 MVP 加速器
        </div>
        <h2 className="text-4xl font-bold text-white mb-3">
          把你的产品想法
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">变成可执行的构建计划</span>
        </h2>
        <p className="text-white/50 text-lg max-w-2xl mx-auto">
          输入一个 AI 产品想法，我们帮你拆解用户画像、核心痛点、MVP 功能、推荐轮子。
          适合录屏展示和投递实习作品集。
        </p>
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="mb-12">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="描述你的产品想法，比如：一个帮助考研学生用 AI 自动整理错题本的工具…"
            className="w-full h-28 bg-white/[0.03] border border-white/10 rounded-xl p-5 text-white placeholder:text-white/20 text-sm resize-none focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
          />
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <span className="text-[11px] text-white/20">{input.length} 字</span>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:from-white/10 disabled:to-white/10 disabled:text-white/20 text-white text-sm font-medium rounded-lg transition-all disabled:cursor-not-allowed shadow-lg shadow-blue-600/20"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  分析中…
                </span>
              ) : (
                '🚀 Analyze'
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Preset Cases */}
      <div id="presets">
        <div className="flex items-center gap-2 mb-5">
          <span className="text-white/30 text-xs uppercase tracking-widest font-medium">或者选择一个预置案例</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {presets.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setInput('');
                onPresetSelect(p.id);
              }}
              className="group text-left p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/20 hover:bg-white/[0.05] transition-all"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{p.icon}</span>
                <div className="min-w-0">
                  <h3 className="text-white font-medium text-sm mb-1 group-hover:text-blue-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-white/40 text-xs leading-relaxed line-clamp-2">
                    {p.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
