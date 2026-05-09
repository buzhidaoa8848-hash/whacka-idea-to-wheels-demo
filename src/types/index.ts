export interface PresetCase {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Feature {
  title: string;
  description: string;
}

export interface ToolRec {
  name: string;
  why: string;
  link?: string;
}

export interface AnalysisResult {
  userPersona: { title: string; items: string[] };
  corePain: { title: string; items: string[] };
  mvpFeatures: Feature[];
  wontDo: string[];
  recommendedTools: ToolRec[];
  keyMetrics: string[];
  risks: string[];
}

export interface ProductIdea {
  id: string;
  title: string;
  description: string;
  analysis: AnalysisResult;
  whackaPrompt: string;
}
