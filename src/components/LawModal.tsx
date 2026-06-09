/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, BookOpen, Scale } from 'lucide-react';
import { useApp } from '../context';
import { CAMEROON_ARTICLES } from '../data';

interface LawModalProps {
  articleRef: string;
  onClose: () => void;
}

export const LawModal: React.FC<LawModalProps> = ({ articleRef, onClose }) => {
  const { language } = useApp();
  const article = CAMEROON_ARTICLES.find(
    (a) => a.reference.toUpperCase() === articleRef.toUpperCase()
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div 
        id="law-modal-card"
        className="relative w-full max-w-[550px] bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden scale-100 transition-all duration-300"
      >
        {/* Decorative Top Gilded Strip */}
        <div className="h-1.5 w-full bg-secondary"></div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-amber-100 dark:bg-amber-950/40 text-secondary">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-secondary">
                  {article?.reference || articleRef}
                </span>
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-neutral-100">
                  {language === 'FR' ? 'Code du Travail du Cameroun' : 'Cameroon Labour Code'}
                </h3>
              </div>
            </div>
            <button
              id="close-law-modal-btn"
              onClick={onClose}
              className="p-1 px-2 text-slate-400 hover:text-slate-600 dark:hover:text-neutral-200 rounded-full hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="border-t border-neutral-100 dark:border-zinc-800 pt-4 pb-2">
            <span className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block mb-2 font-mono">
              {language === 'FR' ? 'Sujet d\'application' : 'Statute Topic'}
            </span>
            <p className="text-sm font-semibold text-slate-800 dark:text-neutral-200">
              {article ? article.topic : 'General compliance parameter'}
            </p>
          </div>

          <div className="my-4 p-5 bg-neutral-50 dark:bg-zinc-950 rounded-lg border border-neutral-200/50 dark:border-zinc-800/50">
            <div className="flex gap-2 items-start text-xs font-semibold text-neutral-400 uppercase tracking-wide mb-3 font-mono">
              <BookOpen className="w-3.5 h-3.5 mt-0.5 text-secondary" />
              <span>{language === 'FR' ? 'Texte Officiel (Loi N° 92/007)' : 'Official Statute (Law No. 92/007)'}</span>
            </div>
            
            <p className="font-serif text-[15px] leading-relaxed text-slate-800 dark:text-neutral-200 italic">
              " {language === 'FR' ? article?.textFr : article?.textEn} "
            </p>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              id="modal-counsel-btn"
              onClick={onClose}
              className="px-5 py-2.5 bg-secondary hover:bg-amber-900 text-white font-semibold text-sm rounded-lg transition-all"
            >
              {language === 'FR' ? 'Prendre acte' : 'Understood'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
