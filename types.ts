export enum AppStep {
  LANDING = 'LANDING',
  INPUT = 'INPUT',
  ANALYZING = 'ANALYZING',
  REPORT = 'REPORT'
}

export interface AnalysisResult {
  summary: string;
  steps: string[];
  techStackRecommendation: string[];
  codeSnippet: string;
  riskAssessment: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
