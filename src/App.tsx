import { useState, useCallback } from 'react';
import Header from './components/Header';
import IdeaInput from './components/IdeaInput';
import AnalysisResult from './components/AnalysisResult';
import WhackaPrompt from './components/WhackaPrompt';
import ProductInsight from './components/ProductInsight';
import Footer from './components/Footer';
import type { AnalysisResult as AnalysisResultType, PresetCase } from './types';
import { presetIdeas, productInsights } from './data/mockData';
import { analyzeIdea } from './utils/analysisEngine';

const presets: PresetCase[] = [
  { id: 'financial-report-ai', title: '财报 AI', description: '一键上传财报 PDF，AI 自动提取关键指标、生成摘要、对比同业', icon: '📊', color: 'blue' },
  { id: 'course-review-agent', title: '课程复习 Agent', description: '上传课件，AI 以问答形式帮你巩固知识点', icon: '📚', color: 'purple' },
  { id: 'interview-prep-agent', title: '面试准备 Agent', description: '岗位匹配、八股问答、Mock 面试、STAR 话术生成', icon: '🎯', color: 'green' },
  { id: 'xiaohongshu-topic-tool', title: '小红书选题工具', description: '基于热点趋势，帮助创作者找到爆款选题灵感', icon: '📱', color: 'red' },
  { id: 'quant-research-assistant', title: '量化研究助手', description: '策略回测、因子分析、风险归因，一切跑在本地', icon: '📈', color: 'amber' },
];

export default function App() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResultType | null>(null);
  const [whackaPrompt, setWhackaPrompt] = useState('');
  const [currentTitle, setCurrentTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasResult, setHasResult] = useState(false);

  const handleAnalyze = useCallback((input: string) => {
    setIsLoading(true);
    setHasResult(false);

    // 模拟 800ms 分析延迟
    setTimeout(() => {
      const result = analyzeIdea(input);
      if (result) {
        setAnalysisResult(result.idea.analysis);
        setWhackaPrompt(result.idea.whackaPrompt);
        setCurrentTitle(result.idea.title);
        setHasResult(true);
      }
      setIsLoading(false);
    }, 800);
  }, []);

  const handlePresetSelect = useCallback((id: string) => {
    const preset = presetIdeas.find((p) => p.id === id);
    if (preset) {
      setIsLoading(true);
      setHasResult(false);

      setTimeout(() => {
        setAnalysisResult(preset.analysis);
        setWhackaPrompt(preset.whackaPrompt);
        setCurrentTitle(preset.title);
        setHasResult(true);
        setIsLoading(false);
      }, 500);
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <main>
        <IdeaInput
          presets={presets}
          onAnalyze={handleAnalyze}
          onPresetSelect={handlePresetSelect}
          isLoading={isLoading}
        />

        {hasResult && (
          <>
            <div className="border-t border-white/5" />
            <AnalysisResult result={analysisResult!} isLoading={false} />
            <WhackaPrompt prompt={whackaPrompt} title={currentTitle} />
          </>
        )}

        <div className="border-t border-white/5" />
        <ProductInsight insights={productInsights} />
      </main>

      <Footer />
    </div>
  );
}
