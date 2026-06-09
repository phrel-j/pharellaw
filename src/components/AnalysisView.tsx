/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UploadCloud, FileSpreadsheet, ShieldCheck, AlertTriangle, Play, Sparkles, BookOpen } from 'lucide-react';
import { useApp } from '../context';
import { AnalysisItem, AnalysisReport } from '../types';
import { LawModal } from './LawModal';

export const AnalysisView: React.FC = () => {
  const { language, reports, setReports, addHistoryItem } = useApp();
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'completed'>('completed'); // Default show initial completed report
  const [progress, setProgress] = useState(0);
  const [currentStepText, setCurrentStepText] = useState('');
  const [selectedArticleRef, setSelectedArticleRef] = useState<string | null>(null);

  const activeReport = reports[0];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const startAnalysisSim = (filename: string) => {
    setStatus('analyzing');
    setProgress(0);
    const steps = [
      { p: 15, text: language === 'FR' ? 'Extraction des sections textuelles du fichier PDF...' : 'Parsing document typography...' },
      { p: 40, text: language === 'FR' ? 'Analyse par IA des clauses en regard de la Loi N° 92/007...' : 'Comparing clauses against Cameroon law 92/007...' },
      { p: 70, text: language === 'FR' ? 'Audit des durées de probation et salaires minimums...' : 'Auditing trial periods, notice, SMIG parameters...' },
      { p: 90, text: language === 'FR' ? 'Génération du rapport d\'écart et des suggestions de rédaction...' : 'Assembling contract complies suggestions...' }
    ];

    let currentStep = 0;
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;

      if (currentStep < steps.length && currentProgress >= steps[currentStep].p) {
        setCurrentStepText(steps[currentStep].text);
        currentStep++;
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        setProgress(100);
        setStatus('completed');
        
        // Add custom new report
        const newReport: AnalysisReport = {
          id: `rep-${Date.now()}`,
          title: `Compliance Review - ${filename}`,
          filename: filename,
          timestamp: new Date().toISOString(),
          riskScore: 60,
          compliantCount: 2,
          violationCount: 2,
          items: [
            {
              id: 'itm-1',
              title: 'Probation Limit (Article 28)',
              status: 'violation',
              reference: 'ARTICLE 28',
              textSnippet: '"The probationary trial phase shall last exactly eight (8) continuous months..."',
              correctionRequired: 'The statutory probation ceiling is 6 months for managers and 3 months for normal staff. Overextending probation is void under Cameroon law.'
            },
            {
              id: 'itm-2',
              title: 'Wage offer adequacy (SMIG)',
              status: 'violation',
              reference: 'Decree No. 2023/0038/PM',
              textSnippet: '"The base compensation is set at 35,000 XAF monthly..."',
              correctionRequired: 'The private sector SMIG must be at least 43,969 XAF. Base salary of 35,000 XAF violates national statutory requirements.'
            },
            {
              id: 'itm-3',
              title: 'Annual leave accrual rate',
              status: 'compliant',
              reference: 'ARTICLE 89',
              textSnippet: '"Employee earns paid leaves at standard factor of 1.5 working days per month..."'
            }
          ]
        };

        setReports((prev) => [newReport, ...prev]);
        addHistoryItem({
          type: 'analysis',
          title: newReport.title,
          subtitle: language === 'FR' ? `Rapport d'écart : ${filename}` : `Compliance check for ${filename}`,
          timestamp: 'Just now',
          extraInfo: `${newReport.violationCount} Violations`,
          targetId: newReport.id
        });
      } else {
        setProgress(currentProgress);
      }
    }, 150);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      startAnalysisSim(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      startAnalysisSim(e.target.files[0].name);
    }
  };

  // Spectacular Auto-Align modifier logic
  const autoAlignClause = (itemId: string) => {
    const updatedItems = activeReport.items.map((item) => {
      if (item.id === itemId) {
        if (itemId === 'cl-1') {
          return {
            ...item,
            status: 'compliant' as const,
            textSnippet: '"The employee shall serve a trial period of exactly six (6) months from the commencement date, in strict accordance with Article 28 of the Labour Code..."',
            notes: 'Successfully realigned: Modified probationary period down to compliant 6-month cap.'
          };
        }
        if (itemId === 'cl-3') {
          return {
            ...item,
            status: 'compliant' as const,
            textSnippet: '"Both parties may terminate this agreement subject to standard written notice specified in Article 34..."',
            notes: 'Successfully realigned: Removed illegal immediate-termination release clause.'
          };
        }
      }
      return item;
    });

    // Update global state & recalculate score
    const updatedReport = {
      ...activeReport,
      items: updatedItems,
      compliantCount: activeReport.compliantCount + 1,
      violationCount: Math.max(0, activeReport.violationCount - 1),
      riskScore: Math.max(0, activeReport.riskScore - 20)
    };

    setReports([updatedReport, ...reports.slice(1)]);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* File Dropper Interface Section */}
      <div 
        id="file-dropzone-box"
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
          dragActive 
            ? 'border-secondary bg-amber-100/10 scale-[1.01]' 
            : 'border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60'
        }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <div className="max-w-md mx-auto space-y-4">
          <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 dark:bg-zinc-800 text-neutral-500">
            <UploadCloud className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <h3 className="font-serif text-base font-bold text-slate-800 dark:text-neutral-100">
              {language === 'FR' ? 'Déposer un contrat de travail' : 'Drag & Drop Contract PDF'}
            </h3>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
              {language === 'FR' 
                ? 'Glissez un fichier (.pdf, .docx) pour analyser sa conformité immédiate avec le droit camerounais.' 
                : 'Upload employment drafts to audit probation terms, SMIG and notice liabilities.'}
            </p>
          </div>

          <div className="flex justify-center gap-3">
            <label className="py-2 px-4 bg-secondary hover:bg-amber-900 text-white font-bold text-xs rounded-lg transition-all cursor-pointer shadow-xs">
              <span>{language === 'FR' ? 'Parcourir les fichiers' : 'Browse Local Files'}</span>
              <input 
                type="file" 
                className="hidden" 
                accept=".pdf,.docx,.txt"
                onChange={handleFileChange} 
              />
            </label>
            <button
              onClick={() => startAnalysisSim('Douala_Personnel_Contract_Draft.pdf')}
              className="py-2 px-4 bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-700 dark:text-neutral-300 font-bold text-xs rounded-lg transition-all cursor-pointer flex items-center gap-1.5 border border-neutral-200/40"
            >
              <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
              <span>{language === 'FR' ? 'Exemple de Contrat (.pdf)' : 'Scan Sample Contract'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Analyzing Progress Visual Section */}
      {status === 'analyzing' && (
        <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl p-8 space-y-4 animate-fadeIn">
          <div className="flex justify-between text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-neutral-400">
            <span>{language === 'FR' ? 'Raffinement Audit en cours' : 'Security AI audit ongoing'}</span>
            <span className="text-secondary">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-neutral-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="font-serif italic text-sm text-slate-700 dark:text-neutral-300 text-center animate-pulse">
            {currentStepText || (language === 'FR' ? 'Initialisation...' : 'Preparing assets...')}
          </p>
        </div>
      )}

      {/* Analysis Output Dashboard Panels */}
      {status === 'completed' && activeReport && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          
          {/* Left panel: General stats and Risk score */}
          <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col items-center justify-between text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-secondary"></div>

            <div className="w-full">
              <span className="text-[10px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block mb-1">
                {language === 'FR' ? 'Document audité' : 'Audited target'}
              </span>
              <h4 className="font-serif text-[15px] font-bold text-slate-800 dark:text-neutral-100 truncate pb-4 border-b border-neutral-100 dark:border-zinc-800">
                {activeReport.filename}
              </h4>
            </div>

            {/* Circular Risk Score */}
            <div className="my-6 relative flex items-center justify-center w-36 h-36 rounded-full border-4 border-neutral-100 dark:border-zinc-800">
              <div 
                className={`absolute inset-0 rounded-full border-4 border-t-transparent transition-all`}
                style={{ 
                  transform: `rotate(${activeReport.riskScore * 3.6}deg)`,
                  borderColor: activeReport.riskScore > 50 ? '#ba1a1a' : '#775a19' 
                }}
              ></div>
              <div className="text-center">
                <span className="text-3xl font-black text-slate-900 dark:text-neutral-50 font-mono">
                  {activeReport.riskScore}%
                </span>
                <span className="text-[9px] font-mono uppercase tracking-widest block text-neutral-400 dark:text-neutral-500 mt-1 font-bold">
                  {language === 'FR' ? 'Score de Risque' : 'Legal Risk'}
                </span>
              </div>
            </div>

            {/* Status Tags and compliant blocks count */}
            <div className="w-full space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">{language === 'FR' ? 'Sévérité :' : 'Classification :'}</span>
                <span className={`px-2.5 py-1 font-bold font-mono text-[10px] uppercase rounded-full tracking-widest ${
                  activeReport.riskScore > 50 
                    ? 'bg-red-100 dark:bg-rose-950/40 text-red-700' 
                    : 'bg-amber-100 dark:bg-amber-950/40 text-secondary'
                }`}>
                  {activeReport.riskScore > 50 ? (language === 'FR' ? 'CRITIQUE' : 'HIGH RISK') : (language === 'FR' ? 'MODÉRÉ' : 'MODERATE')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center pt-2">
                <div className="p-3 bg-neutral-50 dark:bg-zinc-950 rounded-lg border border-neutral-200/40 dark:border-zinc-800/40">
                  <span className="text-xl font-black font-mono text-emerald-600 dark:text-emerald-400 block">
                    {activeReport.compliantCount}
                  </span>
                  <span className="text-[9px] font-mono tracking-widest text-neutral-400 uppercase mt-0.5 block font-bold">
                    {language === 'FR' ? 'Conformes' : 'Compliant'}
                  </span>
                </div>
                <div className="p-3 bg-neutral-50 dark:bg-zinc-950 rounded-lg border border-neutral-200/40 dark:border-zinc-800/40">
                  <span className={`text-xl font-black font-mono block ${
                    activeReport.violationCount > 0 ? 'text-red-600 dark:text-rose-400' : 'text-slate-400'
                  }`}>
                    {activeReport.violationCount}
                  </span>
                  <span className="text-[9px] font-mono tracking-widest text-neutral-400 uppercase mt-0.5 block font-bold">
                    {language === 'FR' ? 'Écarts' : 'Issues'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Detailed scrollable layout list of findings */}
          <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl p-6 space-y-4">
            <h3 className="font-serif text-base font-bold text-slate-900 dark:text-neutral-100 tracking-tight flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-secondary" />
              <span>{language === 'FR' ? 'Fiches d\'Écarts de Clauses de la Convention' : 'Statutory Audits & Contract Clauses'}</span>
            </h3>

            <div className="divide-y divide-neutral-100 dark:divide-zinc-800 max-h-[450px] overflow-y-auto pr-1 custom-scrollbar space-y-4">
              {activeReport.items.map((item) => {
                const isViolation = item.status === 'violation';

                return (
                  <div key={item.id} className="pt-4 first:pt-0 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {isViolation ? (
                          <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-rose-950/40 text-red-700 flex items-center justify-center shrink-0">
                            <AlertTriangle className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <h4 className="text-sm font-bold text-slate-800 dark:text-neutral-200">
                          {item.title}
                        </h4>
                      </div>

                      <button
                        onClick={() => setSelectedArticleRef(item.reference)}
                        className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 bg-amber-50 dark:bg-amber-950/40 text-secondary border border-amber-100 dark:border-amber-800/60 rounded hover:bg-secondary hover:text-white transition-all cursor-pointer"
                      >
                        {item.reference}
                      </button>
                    </div>

                    {/* Excerpt of file */}
                    <div className="p-3.5 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200/60 dark:border-zinc-800/60 rounded-lg">
                      <span className="text-[10px] font-mono font-semibold text-neutral-400 uppercase tracking-widest block mb-1">
                        {language === 'FR' ? 'Extrait détecté :' : 'Detected clause in draft :'}
                      </span>
                      <p className="font-serif italic text-xs leading-relaxed text-slate-700 dark:text-neutral-300">
                        {item.textSnippet}
                      </p>
                    </div>

                    {/* Correctional suggestions and auto-correct trigger */}
                    {isViolation && item.correctionRequired && (
                      <div className="p-3.5 bg-rose-50/50 dark:bg-rose-950/10 border border-red-100/60 dark:border-rose-900/40 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono font-bold text-red-800 dark:text-rose-400 uppercase tracking-widest block">
                            {language === 'FR' ? 'Correction requise par la Loi :' : 'Recommended Statutory Correction :'}
                          </span>
                          <p className="text-xs text-red-700/90 dark:text-rose-400/85 leading-relaxed font-sans max-w-xl">
                            {item.correctionRequired}
                          </p>
                        </div>
                        <button
                          onClick={() => autoAlignClause(item.id)}
                          className="px-3.5 py-2 bg-slate-900 dark:bg-zinc-800 text-white hover:bg-secondary font-bold text-xs rounded-lg transition-all shadow-xs shrink-0 flex items-center gap-1.5 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                          <span>{language === 'FR' ? 'Auto-Ajuster' : 'Auto-Align Clause'}</span>
                        </button>
                      </div>
                    )}

                    {/* Non-violation note */}
                    {!isViolation && (item.notes || item.notes) && (
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-sans pl-2 border-l-2 border-emerald-500 font-medium">
                        ✓ {item.notes}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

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
