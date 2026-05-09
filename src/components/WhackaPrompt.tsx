import { useState } from 'react';

interface Props {
  prompt: string;
  title: string;
}

export default function WhackaPrompt({ prompt, title }: Props) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (!prompt) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const textarea = document.createElement('textarea');
      textarea.value = prompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenWhacka = () => {
    const encoded = encodeURIComponent(prompt);
    window.open(`https://whacka.ai/new?prompt=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-white font-semibold text-lg flex items-center gap-2">
              <span>⚡</span>
              Whacka 构建 Prompt
            </h3>
            <p className="text-white/40 text-xs mt-1">
              复制后粘贴到 Whacka / Claude Code 即可开始构建「{title}」
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setExpanded(!expanded)}
              className="px-3 py-1.5 rounded-lg border border-white/10 text-white/50 hover:text-white/80 hover:border-white/20 text-xs transition-all"
            >
              {expanded ? '收起' : '展开'}
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-all flex items-center gap-1.5 shadow-lg shadow-blue-600/20"
            >
              {copied ? '✅ 已复制' : '📋 复制'}
            </button>
          </div>
        </div>

        <div className="relative">
          <pre className={`text-xs text-white/70 bg-black/30 rounded-lg p-4 border border-white/5 overflow-x-auto font-mono leading-relaxed ${expanded ? '' : 'max-h-40 overflow-y-hidden'}`}>
            {prompt}
          </pre>
          {!expanded && (
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/50 to-transparent rounded-b-lg pointer-events-none" />
          )}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={handleOpenWhacka}
            className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-medium transition-all shadow-lg shadow-blue-600/20 text-center"
          >
            🚀 在 Whacka 中打开
          </button>
          <span className="text-white/20 text-xs">
            或在 Claude Code 中粘贴使用
          </span>
        </div>
      </div>
    </div>
  );
}
