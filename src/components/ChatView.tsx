/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Scale, AlertTriangle, Sparkles, BookOpen, MessageCircle } from 'lucide-react';
import { useApp } from '../context';
import { mockAIResponse } from '../utils';
import { ChatMessage } from '../types';
import { LawModal } from './LawModal';

export const ChatView: React.FC = () => {
  const { language, activeSession, sessions, setSessions, addHistoryItem } = useApp();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedArticleRef, setSelectedArticleRef] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const recommendedPrompts = language === 'FR' ? [
    { text: "Licenciement sans préavis après 5 ans", icon: "⚖️" },
    { text: "Durée d'essai d'un cadre selon l'Article 28", icon: "⏱️" },
    { text: "Majorations pour 12 heures supplémentaires", icon: "💵" },
    { text: "Calcul congé annuel maternité Cameroun", icon: "📅" }
  ] : [
    { text: "Unfair dismissal without notice compensation", icon: "⚖️" },
    { text: "Max trial period for high level cadres", icon: "⏱️" },
    { text: "Underpaid below Cameroon SMIG rules", icon: "💵" },
    { text: "Maternity leave duration and CNPS", icon: "📅" }
  ];

  // Auto scroll to bottom when messages append
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession.messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Create user message
    const userMsg: ChatMessage = {
      id: `msg-usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: textToSend
    };

    // Update session state
    const updatedMessages = [...activeSession.messages, userMsg];
    
    setSessions((prev) =>
      prev.map((s) => (s.id === activeSession.id ? { ...s, messages: updatedMessages } : s))
    );
    activeSession.messages = updatedMessages;

    setInputText('');
    setIsTyping(true);

    // Simulated short realistic latency for AI audit response
    setTimeout(() => {
      const aiResponseStruct = mockAIResponse(textToSend, language);
      const aiMsg: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: aiResponseStruct.text,
        articles: aiResponseStruct.articles,
        warning: aiResponseStruct.warning,
        isCalculationRecommendation: textToSend.toLowerCase().includes('licenci') || textToSend.toLowerCase().includes('dismiss') || textToSend.toLowerCase().includes('heures') || textToSend.toLowerCase().includes('overtime')
      };

      const finalMessages = [...updatedMessages, aiMsg];
      
      setSessions((prev) =>
        prev.map((s) => (s.id === activeSession.id ? { ...s, messages: finalMessages } : s))
      );
      activeSession.messages = finalMessages;
      
      setIsTyping(false);

      // Save to general history
      addHistoryItem({
        type: 'chat',
        title: textToSend.length > 40 ? `${textToSend.slice(0, 40)}...` : textToSend,
        subtitle: language === 'FR' ? 'Analyse interactive de jurisprudence' : 'Interactive legal assistance dialog',
        timestamp: 'Just now',
        targetId: activeSession.id
      });
    }, 1200);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-170px)] md:h-[calc(100vh-110px)] max-w-5xl mx-auto">
      
      {/* Dialogue Core Area */}
      <div className="flex-1 overflow-y-auto px-1 py-4 custom-scrollbar">
        <div className="space-y-6">
          
          {/* Greeting message */}
          <div className="p-5 bg-neutral-50 dark:bg-zinc-950/40 border border-neutral-100 dark:border-zinc-800/80 rounded-xl relative overflow-hidden">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-950/40 text-secondary shrink-0 flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-[16px] font-bold text-slate-800 dark:text-neutral-100">
                  {language === 'FR' 
                    ? 'Assistant Juridique Pharellaw IA' 
                    : 'Pharellaw AI Jurisprudence Assistant'}
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1.5 leading-relaxed font-serif">
                  {language === 'FR'
                    ? 'Posez vos questions sur le Code du Travail camerounais (Loi N° 92/007). Je réponds instantanément avec les articles exacts et des avertissements de risques de litiges.'
                    : 'Ask complex scenarios regarding the labor laws of Cameroon. I cross-reference Article parameters to highlight risks and recommend calculations.'}
                </p>
              </div>
            </div>
          </div>

          {/* Render individual message flows */}
          {activeSession.messages.map((msg) => {
            const isAI = msg.sender === 'ai';
            return (
              <div
                key={msg.id}
                className={`flex gap-3.5 ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                {isAI && (
                  <div className="w-8.5 h-8.5 rounded-full bg-neutral-900 border border-neutral-800 text-amber-200 flex items-center justify-center shrink-0">
                    <Scale className="w-4.5 h-4.5 text-secondary" />
                  </div>
                )}

                <div className={`max-w-[75%] rounded-2xl p-4 shadow-xs text-sm ${
                  isAI
                    ? 'bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 text-slate-800 dark:text-neutral-200'
                    : 'bg-secondary text-white'
                }`}>
                  <p className="leading-relaxed font-sans whitespace-pre-wrap">{msg.text}</p>

                  {/* Render citations/law references */}
                  {isAI && msg.articles && msg.articles.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-neutral-100 dark:border-zinc-800/80">
                      <span className="text-[10px] font-mono font-bold tracking-wider text-neutral-400 dark:text-neutral-500 uppercase block mb-1.5">
                        {language === 'FR' ? 'Références du Code :' : 'Code Citations :'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.articles.map((art) => (
                          <button
                            key={art}
                            onClick={() => setSelectedArticleRef(art)}
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-950/20 text-secondary font-mono text-xs font-bold rounded-lg border border-amber-100 dark:border-amber-900 hover:bg-secondary hover:text-white transition-all cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{art}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Warning panel callouts */}
                  {isAI && msg.warning && (
                    <div className="mt-3 p-3 bg-red-50 dark:bg-rose-950/10 border border-red-100 dark:border-rose-900/40 rounded-lg text-xs flex gap-2">
                      <AlertTriangle className="w-4.5 h-4.5 text-red-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-red-800 dark:text-rose-300 block mb-0.5">
                          {language === 'FR' ? 'Avertissement de conformité' : 'Statutory Risk Warning'}
                        </span>
                        <p className="text-red-700/90 dark:text-rose-400/90">
                          {msg.warning}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Recommended Calculation Shortcut banner */}
                  {isAI && msg.isCalculationRecommendation && (
                    <div className="mt-3.5 p-3 bg-neutral-100/60 dark:bg-zinc-950 border border-neutral-200/50 dark:border-zinc-800 rounded-lg text-xs flex justify-between items-center gap-3">
                      <span className="text-neutral-500">
                        {language === 'FR' 
                          ? 'Besoin d\'un calcul financier précis ?' 
                          : 'Need official calculation figures?'}
                      </span>
                      <button
                        onClick={() => {
                          const mainTabElement = document.getElementById('nav-tab-calculators');
                          if (mainTabElement) mainTabElement.click();
                        }}
                        className="px-3 py-1.5 bg-secondary text-white font-bold rounded-md hover:bg-amber-900 transition-all cursor-pointer font-sans"
                      >
                        {language === 'FR' ? 'Ouvrir les calculateurs' : 'Run Calculator'}
                      </button>
                    </div>
                  )}

                  {/* Message timestamp */}
                  <span className={`text-[10px] font-mono block mt-2 text-right ${
                    isAI ? 'text-neutral-400' : 'text-neutral-200'
                  }`}>
                    {msg.timestamp}
                  </span>
                </div>

                {!isAI && (
                  <div className="w-8.5 h-8.5 rounded-full bg-secondary text-white font-bold text-xs flex items-center justify-center shrink-0 uppercase shadow-xs">
                    ME
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing state simulated visual */}
          {isTyping && (
            <div className="flex gap-3.5 justify-start">
              <div className="w-8.5 h-8.5 rounded-full bg-neutral-900 border border-neutral-800 text-amber-200 flex items-center justify-center shrink-0">
                <Scale className="w-4.5 h-4.5 text-secondary animate-pulse" />
              </div>
              <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs text-sm max-w-[200px] flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-secondary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 bg-secondary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 bg-secondary rounded-full animate-bounce"></span>
                </div>
                <span className="text-neutral-400 text-xs font-mono">
                  {language === 'FR' ? 'Audit juridique...' : 'Formulating jurisprudence...'}
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Suggested Prompts Grid */}
      <div className="py-2.5">
        <span className="text-[10px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block mb-1.5">
          {language === 'FR' ? 'Sujets suggérés :' : 'Suggested queries :'}
        </span>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {recommendedPrompts.map((p) => (
            <button
              key={p.text}
              onClick={() => handleSendMessage(p.text)}
              className="py-2 px-3 bg-white dark:bg-zinc-900 text-slate-700 dark:text-neutral-300 border border-neutral-200 dark:border-zinc-800/80 rounded-xl text-left text-[11px] leading-snug font-semibold hover:border-secondary hover:text-secondary hover:bg-amber-100/5 transition-all text-ellipsis overflow-hidden truncate flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <span>{p.icon}</span>
              <span className="truncate">{p.text}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Standard Form submission bar */}
      <form onSubmit={handleFormSubmit} className="mt-2 relative">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={language === 'FR' ? 'Décrivez votre cas d\'espèce juridique...' : 'Ask about probation, overtime, unfair termination pay...'}
          className="w-full pl-5 pr-14 py-3.5 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-hidden focus:border-secondary focus:ring-1 focus:ring-secondary text-slate-800 dark:text-neutral-100 shadow-md font-medium"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="absolute right-2.5 top-2 py-2 px-3 bg-secondary hover:bg-amber-900 disabled:bg-neutral-200 dark:disabled:bg-zinc-800 text-white font-bold text-xs rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{language === 'FR' ? 'Envoyer' : 'Send'}</span>
        </button>
      </form>
      <div className="text-center mt-2">
        <span className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase block">
          🔐 {language === 'FR' ? 'Toutes les requêtes d\'intelligence sont anonymisées et chiffrées' : 'Queries strictly processed under enterprise grade proxy encryption'}
        </span>
      </div>

      {/* Selected Law Citation modal */}
      {selectedArticleRef && (
        <LawModal
          articleRef={selectedArticleRef}
          onClose={() => setSelectedArticleRef(null)}
        />
      )}
    </div>
  );
};
