/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { History, Search, Trash2, Calendar, FileText, MessageSquare, Calculator, Layers, AlertCircle } from 'lucide-react';
import { useApp } from '../context';
import { HistoryItem } from '../types';

export const HistoryView: React.FC = () => {
  const { language, history, setHistory, setActiveTab } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'chat' | 'analysis' | 'calculator' | 'review'>('all');

  const filteredItems = history.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || item.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'chat': return <MessageSquare className="w-4 h-4 text-secondary" />;
      case 'analysis': return <FileText className="w-4 h-4 text-blue-500" />;
      case 'calculator': return <Calculator className="w-4 h-4 text-emerald-500" />;
      default: return <Layers className="w-4 h-4 text-cyan-500" />;
    }
  };

  const clearAllHistory = () => {
    if (confirm(language === 'FR' ? 'Êtes-vous sûr de vouloir vider l\'historique d\'activité ?' : 'Are you sure you want to flush all log history?')) {
      setHistory([]);
    }
  };

  const handleRowClick = (item: HistoryItem) => {
    // Navigate user tab
    if (item.type === 'chat') {
      setActiveTab('chat');
    } else if (item.type === 'analysis') {
      setActiveTab('analysis');
    } else if (item.type === 'calculator') {
      setActiveTab('calculators');
    } else {
      setActiveTab('calculators');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Header controls box */}
      <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl p-6 shadow-xs flex flex-col md:flex-row gap-4 justify-between items-center">
        
        {/* Search Input bar */}
        <div className="relative w-full md:max-w-sm">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'FR' ? 'Filtrer l\'historique d\'audit...' : 'Search activity logs...'}
            className="w-full pl-10 pr-4 py-2 bg-neutral-100 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-805/80 rounded-xl text-xs text-slate-800 dark:text-neutral-200 focus:outline-hidden focus:border-secondary font-medium"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-400" />
        </div>

        {/* Filter capsules */}
        <div className="flex flex-wrap gap-1.5 select-none justify-center">
          {['all', 'chat', 'analysis', 'calculator', 'review'].map((f) => {
            const label = f === 'all' ? (language === 'FR' ? 'Tout' : 'All') : f.toUpperCase();
            return (
              <button
                key={f}
                onClick={() => setSelectedFilter(f as any)}
                className={`py-1.5 px-3 rounded-lg text-xs font-mono font-bold tracking-wider cursor-pointer transition-all uppercase ${
                  selectedFilter === f
                    ? 'bg-secondary text-white'
                    : 'bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-950 dark:hover:bg-zinc-900 text-neutral-400'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Flush logs */}
        <button
          onClick={clearAllHistory}
          disabled={history.length === 0}
          className="py-2 px-3.5 bg-red-50 hover:bg-red-100 dark:bg-zinc-950 dark:hover:bg-zinc-900/40 text-rose-600 disabled:text-neutral-400 border border-red-100/50 dark:border-zinc-850 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>{language === 'FR' ? 'Vider' : 'Purge Registry'}</span>
        </button>
      </div>

      {/* Audit log entries panel list */}
      <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-xs">
        {filteredItems.length === 0 ? (
          <div className="p-12 text-center text-neutral-400 space-y-3">
            <AlertCircle className="w-10 h-10 text-neutral-300 mx-auto" />
            <p className="font-serif italic text-sm">
              {language === 'FR' 
                ? 'Aucun enregistrement ne correspond à vos filtres d\'audit.' 
                : 'No registered history found for selected criteria.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-100 dark:divide-zinc-800">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleRowClick(item)}
                className="p-5 hover:bg-neutral-50 dark:hover:bg-zinc-950/40 transition-all flex justify-between items-center gap-4 cursor-pointer group text-left"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-zinc-950 border border-neutral-200/50 dark:border-zinc-800 flex items-center justify-center shrink-0">
                    {getIcon(item.type)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-neutral-200 group-hover:text-secondary transition-all">
                      {item.title}
                    </h4>
                    <p className="text-xs text-neutral-400 dark:text-neutral-550 leading-relaxed font-serif mt-0.5">
                      {item.subtitle}
                    </p>
                    
                    <div className="flex items-center gap-3.5 text-[10px] font-mono font-bold tracking-wider text-neutral-400 dark:text-neutral-500 uppercase mt-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-secondary" />
                        <span>{item.timestamp}</span>
                      </span>
                      <span className="px-2 py-0.5 bg-neutral-100 dark:bg-zinc-950 rounded border border-neutral-200/50 text-neutral-400">
                        {item.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Optional Right Badging */}
                {item.extraInfo && (
                  <span className="px-2.5 py-1 text-[10px] font-mono font-extrabold border border-neutral-200 text-secondary bg-amber-50 dark:bg-amber-950/20 rounded-full tracking-wider uppercase shrink-0">
                    {item.extraInfo}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="text-center">
        <span className="text-[10px] text-neutral-450 font-mono tracking-widest uppercase block">
          🔐 {language === 'FR' ? 'Toutes les données d\'échanges et de calcul sont stockées exclusivement en local et sécurisées' : 'Registry logs stored securely inside localized instance encryption'}
        </span>
      </div>
    </div>
  );
};
