/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, ChatSession, AnalysisReport, HistoryItem } from './types';
import { INITIAL_CHAT_SESSIONS, INITIAL_REPORTS, INITIAL_HISTORY } from './data';

interface AppContextType {
  language: 'FR' | 'EN';
  setLanguage: (lang: 'FR' | 'EN') => void;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  activeTab: 'chat' | 'analysis' | 'calculators' | 'history' | 'pricing';
  setActiveTab: (tab: 'chat' | 'analysis' | 'calculators' | 'history' | 'pricing') => void;
  user: User | null;
  setUser: (u: User | null) => void;
  sessions: ChatSession[];
  setSessions: React.Dispatch<React.SetStateAction<ChatSession[]>>;
  activeSession: ChatSession;
  setActiveSession: (s: ChatSession) => void;
  reports: AnalysisReport[];
  setReports: React.Dispatch<React.SetStateAction<AnalysisReport[]>>;
  history: HistoryItem[];
  setHistory: React.Dispatch<React.SetStateAction<HistoryItem[]>>;
  addHistoryItem: (item: Omit<HistoryItem, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'FR' | 'EN'>('FR');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeTab, setActiveTab] = useState<'chat' | 'analysis' | 'calculators' | 'history' | 'pricing'>('chat');
  const [user, setUser] = useState<User | null>({
    id: 'user-1',
    email: 'lawyer@firm.cm',
    firstName: 'Jean',
    lastName: 'Dupont',
    role: 'Legal professional',
    plan: 'Pro'
  });

  const [sessions, setSessions] = useState<ChatSession[]>(INITIAL_CHAT_SESSIONS);
  const [activeSession, setActiveSession] = useState<ChatSession>(INITIAL_CHAT_SESSIONS[0]);
  const [reports, setReports] = useState<AnalysisReport[]>(INITIAL_REPORTS);
  const [history, setHistory] = useState<HistoryItem[]>(INITIAL_HISTORY);

  // Sync dark class on documentElement
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const addHistoryItem = (item: Omit<HistoryItem, 'id'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: `hist-${Date.now()}`
    };
    setHistory((prev) => [newItem, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        activeTab,
        setActiveTab,
        user,
        setUser,
        sessions,
        setSessions,
        activeSession,
        setActiveSession,
        reports,
        setReports,
        history,
        setHistory,
        addHistoryItem
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
