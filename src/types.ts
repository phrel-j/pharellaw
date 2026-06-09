/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  plan: 'Free' | 'Pro' | 'Premium';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  timestamp: string;
  text: string;
  articles?: string[];
  warning?: string;
  isCalculationRecommendation?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  timestamp: string;
  messages: ChatMessage[];
}

export interface AnalysisItem {
  id: string;
  title: string;
  status: 'compliant' | 'violation';
  reference: string;
  textSnippet: string;
  correctionRequired?: string;
  notes?: string;
}

export interface AnalysisReport {
  id: string;
  title: string;
  filename: string;
  timestamp: string;
  riskScore: number;
  compliantCount: number;
  violationCount: number;
  items: AnalysisItem[];
}

export interface HistoryItem {
  id: string;
  type: 'chat' | 'analysis' | 'calculator' | 'review';
  title: string;
  subtitle: string;
  timestamp: string;
  extraInfo?: string;
  targetId: string;
}

export interface LawArticle {
  id: string;
  title: string;
  topic: string;
  textEn: string;
  textFr: string;
  reference: string;
}
