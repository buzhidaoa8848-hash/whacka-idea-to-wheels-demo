import type { ProductIdea } from '../types';
import { presetIdeas } from '../data/mockData';

// 模拟分析引擎：基于输入 idea 和匹配的 preset 生成分析结果
export function analyzeIdea(input: string): { idea: ProductIdea; isPreset: boolean } | null {
  if (!input.trim()) return null;

  const lower = input.toLowerCase();

  // 尝试匹配预设案例
  const matchedPreset = presetIdeas.find(
    (p) => lower.includes(p.id.replace(/-/g, ' ')) || lower.includes(p.title)
  );

  if (matchedPreset) {
    return { idea: matchedPreset, isPreset: true };
  }

  // 词频匹配：找最相关的预设
  let bestMatch = presetIdeas[0];
  let bestScore = 0;

  for (const preset of presetIdeas) {
    const keywords = [preset.title, ...preset.analysis.userPersona.items.join(' ').split(/[,， ]/)]
      .join(' ')
      .toLowerCase();
    const words = keywords.split(/\s+/);
    let score = words.filter((w) => w.length > 1 && lower.includes(w)).length;
    if (score > bestScore) {
      bestScore = score;
      bestMatch = preset;
    }
  }

  // 返回最匹配预设 + 自定义覆盖
  return {
    idea: {
      ...bestMatch,
      title: input.length < 20 ? input : bestMatch.title,
      description: input,
    },
    isPreset: false,
  };
}

// 模拟：根据预设生成对应的 whacka prompt（实际会调 LLM）
export function generateWhackaPrompt(idea: ProductIdea): string {
  return idea.whackaPrompt;
}
