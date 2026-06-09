/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Calculator,
  Percent,
  Coins,
  FileSignature,
  Copy,
  Download,
  Check,
  Scale,
  MapPin,
  TrendingUp,
  Mail
} from 'lucide-react';
import { useApp } from '../context';
import {
  calculateOvertime,
  calculateSeverance,
  calculateCNPSTax,
  generateDisputeLetter
} from '../utils';

export const CalculatorsView: React.FC = () => {
  const { language, addHistoryItem } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'overtime' | 'severance' | 'tax' | 'letter'>('overtime');

  // Overtime Form State
  const [hourRate, setHourRate] = useState<number>(2500);
  const [h130, setH130] = useState<number>(8);
  const [h140, setH140] = useState<number>(5);
  const [h150, setH150] = useState<number>(2);

  const otResults = calculateOvertime(hourRate, h130, h140, h150);

  // Severance Form State
  const [monthlySalary, setMonthlySalary] = useState<number>(450000);
  const [yearsOfService, setYearsOfService] = useState<number>(7.5);

  const sevResults = calculateSeverance(monthlySalary, yearsOfService);

  // CNPS & IRPP Tax State
  const [basicSalary, setBasicSalary] = useState<number>(350000);
  const [housingAllowance, setHousingAllowance] = useState<number>(80000);

  const taxResults = calculateCNPSTax(basicSalary, housingAllowance);

  // Ref Dispute Letter State
  const [empName, setEmpName] = useState('Jean Dupont');
  const [empTitle, setEmpTitle] = useState('Senior Analyst / Analyste Supérieur');
  const [compName, setCompName] = useState('E-Logistics Cameroun S.A.');
  const [disputeType, setDisputeType] = useState<'Unfair Dismissal' | 'Unpaid Wages' | 'Workplace Harassment' | 'Contract Breach'>('Unfair Dismissal');
  const [briefFacts, setBriefFacts] = useState('');
  const [customDamages, setCustomDamages] = useState<number>(2500000);
  const [letterLanguage, setLetterLanguage] = useState<'FR' | 'EN'>('FR');
  const [copied, setCopied] = useState(false);

  const generatedText = generateDisputeLetter({
    employeeName: empName,
    employeeTitle: empTitle,
    employerCompany: compName,
    disputeType,
    briefFacts,
    estimatedDamages: customDamages,
    language: letterLanguage
  });

  const handleCopyText = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    addHistoryItem({
      type: 'review',
      title: `${language === 'FR' ? 'Lettre de Mise en Demeure' : 'Demand Letter'} - ${empName}`,
      subtitle: language === 'FR' ? 'Modèle de réclamation généré et copié' : 'Dispute claim drafted and copied',
      timestamp: 'Just now',
      targetId: 'dispute-claim'
    });
  };

  const saveCalculationToHistory = (calcType: 'overtime' | 'severance' | 'tax') => {
    let title = '';
    let extra = '';
    if (calcType === 'overtime') {
      title = `Overtime: ${hourRate.toLocaleString()} XAF Base rate`;
      extra = `${otResults.totalPay.toLocaleString()} XAF`;
    } else if (calcType === 'severance') {
      title = `Severance calculation: ${yearsOfService} service years`;
      extra = `${sevResults.totalNet.toLocaleString()} XAF`;
    } else {
      title = `Tax & Salary split audit`;
      extra = `Net: ${taxResults.netSalary.toLocaleString()} XAF`;
    }

    addHistoryItem({
      type: 'calculator',
      title: title,
      subtitle: language === 'FR' ? 'Calculatrice statutaire' : 'Statutory calculation audit',
      timestamp: 'Just now',
      extraInfo: extra,
      targetId: `calc-log-${Date.now()}`
    });

    alert(language === 'FR' ? 'Calcul sauvegardé dans votre historique !' : 'Calculations recorded successfully under history!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Tab selectors */}
      <div className="grid grid-cols-2 md:grid-cols-4 p-1 bg-neutral-100 dark:bg-zinc-950 rounded-xl border border-neutral-200/50 dark:border-zinc-800/50">
        <button
          onClick={() => setActiveSubTab('overtime')}
          className={`py-2.5 px-1.5 text-xs font-bold font-mono tracking-wider uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeSubTab === 'overtime'
              ? 'bg-white dark:bg-zinc-900 text-secondary shadow-xs font-black'
              : 'text-neutral-400 hover:text-slate-700 dark:hover:text-neutral-200'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>{language === 'FR' ? 'Heures Sup\' (Art. 80)' : 'Overtime (Art. 80)'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('severance')}
          className={`py-2.5 px-1.5 text-xs font-bold font-mono tracking-wider uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeSubTab === 'severance'
              ? 'bg-white dark:bg-zinc-900 text-secondary shadow-xs font-black'
              : 'text-neutral-400 hover:text-slate-700 dark:hover:text-neutral-200'
          }`}
        >
          <Coins className="w-4 h-4" />
          <span>{language === 'FR' ? 'Indemnités (Art. 39)' : 'Severance (Art. 39)'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('tax')}
          className={`py-2.5 px-1.5 text-xs font-bold font-mono tracking-wider uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeSubTab === 'tax'
              ? 'bg-white dark:bg-zinc-900 text-secondary shadow-xs font-black'
              : 'text-neutral-400 hover:text-slate-700 dark:hover:text-neutral-200'
          }`}
        >
          <Percent className="w-4 h-4" />
          <span>{language === 'FR' ? 'CNPS & IRPP Tax' : 'CNPS & Tax progressive'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('letter')}
          className={`py-2.5 px-1.5 text-xs font-bold font-mono tracking-wider uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeSubTab === 'letter'
              ? 'bg-white dark:bg-zinc-900 text-secondary shadow-xs font-black'
              : 'text-neutral-400 hover:text-slate-700 dark:hover:text-neutral-200'
          }`}
        >
          <FileSignature className="w-4 h-4" />
          <span>{language === 'FR' ? 'Greffe de Litige' : 'Dispute Letter draft'}</span>
        </button>
      </div>

      {/* Calculator views layouts */}
      <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl p-6 md:p-8 shadow-xs">
        
        {/* OVERTIME TAB PANEL */}
        {activeSubTab === 'overtime' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-neutral-100 uppercase tracking-tight pb-3 border-b border-neutral-100 dark:border-zinc-800">
                {language === 'FR' ? 'Barème de Heures Supplémentaires' : 'Overtime Rate Parameters'}
              </h3>
              <p className="text-xs text-neutral-400 dark:text-neutral-500 font-serif mb-4 leading-normal">
                {language === 'FR' 
                  ? 'Calculs calculés sur une base légale de 40 heures de travail hebdomadaires ordinaires (Article 80 du Code).' 
                  : 'Computed parameters representing Law 92/007 Article 80 premium additions (40h standard week).'}
              </p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 block mb-1">
                    {language === 'FR' ? 'Taux Horaire de Base (CFA / XAF)' : 'Hourly base rate (CFA / XAF)'}
                  </label>
                  <input
                    type="number"
                    value={hourRate}
                    onChange={(e) => setHourRate(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 block mb-1">
                    {language === 'FR' ? 'Nombre Heures majorées à 130% (H 41-48)' : 'Number of hours majorated at 130% (Hours 41 to 48)'}
                  </label>
                  <input
                    type="number"
                    value={h130}
                    onChange={(e) => setH130(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 block mb-1">
                    {language === 'FR' ? 'Nombre Heures majorées à 140% (H 49+)' : 'Number of hours majorated at 140% (Hours past 48)'}
                  </label>
                  <input
                    type="number"
                    value={h140}
                    onChange={(e) => setH140(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 block mb-1">
                    {language === 'FR' ? 'Nombre Heures majorées à 150% (Dimanches / Fériés)' : 'Number of hours majorated at 150% (Night / Sunday)'}
                  </label>
                  <input
                    type="number"
                    value={h150}
                    onChange={(e) => setH150(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Results breakdown */}
            <div className="bg-neutral-50 dark:bg-zinc-950/60 rounded-xl p-6 border border-neutral-200 dark:border-zinc-850 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block mb-1">
                  {language === 'FR' ? 'Bilan financier de l\'audit' : 'Overtime payout statement'}
                </span>
                <h4 className="font-serif text-base font-bold text-slate-800 dark:text-neutral-200 mb-4 pb-2 border-b border-neutral-200/40">
                  {language === 'FR' ? 'Calculs de Remunération Heures Sup' : 'Statutory Premium Addition'}
                </h4>

                <div className="space-y-3 font-mono text-sm">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-400">{language === 'FR' ? 'Total Heures : ' : 'Aggregated Hours :'}</span>
                    <span className="font-bold text-slate-700 dark:text-neutral-300">{h130 + h140 + h150} hrs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400">Total majoré 130% :</span>
                    <span className="font-bold text-slate-800 dark:text-neutral-150">{otResults.pay130.toLocaleString()} XAF</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400">Total majoré 140% :</span>
                    <span className="font-bold text-slate-800 dark:text-neutral-150">{otResults.pay140.toLocaleString()} XAF</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400">Total majoré 150% :</span>
                    <span className="font-bold text-slate-800 dark:text-neutral-150">{otResults.pay150.toLocaleString()} XAF</span>
                  </div>

                  <div className="pt-4 border-t border-dashed border-neutral-200 dark:border-zinc-800 flex justify-between items-center text-slate-900 dark:text-neutral-100 text-lg">
                    <span className="font-serif font-black">{language === 'FR' ? 'Total Brut Heures Sup' : 'Total Overtime Pay'}</span>
                    <span className="font-black font-mono text-secondary">{otResults.totalPay.toLocaleString()} XAF</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => saveCalculationToHistory('overtime')}
                  className="w-full py-2.5 bg-secondary text-white font-bold text-xs rounded-lg hover:bg-amber-900 transition-all cursor-pointer"
                >
                  {language === 'FR' ? 'Sauvegarder l\'audit' : 'Save as Record'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SEVERANCE TAB PANEL */}
        {activeSubTab === 'severance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-neutral-100 uppercase tracking-tight pb-3 border-b border-neutral-100 dark:border-zinc-800">
                {language === 'FR' ? 'Évaluation d\'Indemnité de Licenciement' : 'Severance Pay Estimator'}
              </h3>
              <p className="text-xs text-neutral-400 dark:text-neutral-500 font-serif leading-normal">
                {language === 'FR' 
                  ? 'Explication Loi N° 92/007 (Art. 39). Pourcentage progressif du salaire moyen global des 12 derniers mois.' 
                  : 'According to Article 39. Computed percentages based on continuous employment years.'}
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 block mb-1">
                    {language === 'FR' ? 'Salaire Global Moyen Mensuel (XAF)' : 'Average Monthly Global Salary (XAF)'}
                  </label>
                  <input
                    type="number"
                    value={monthlySalary}
                    onChange={(e) => setMonthlySalary(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-neutral-100 focus:outline-hidden font-mono"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                      {language === 'FR' ? 'Ancienneté de Service : ' : 'Years of continuous service :'}
                    </label>
                    <span className="font-mono text-xs font-bold text-secondary">{yearsOfService} {language === 'FR' ? 'ans' : 'years'}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="25"
                    step="0.5"
                    value={yearsOfService}
                    onChange={(e) => setYearsOfService(Number(e.target.value))}
                    className="w-full accent-secondary"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-neutral-400 uppercase mt-0.5">
                    <span>1 yr</span>
                    <span>12 yrs</span>
                    <span>25 yrs</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Severance Pay computations */}
            <div className="bg-neutral-50 dark:bg-zinc-950/60 rounded-xl p-6 border border-neutral-200 dark:border-zinc-850 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block mb-1">
                  {language === 'FR' ? 'Détails des indemnités dues' : 'Statutory Compensation breakdown'}
                </span>
                <h4 className="font-serif text-base font-bold text-slate-850 dark:text-neutral-200 mb-4 pb-2 border-b border-neutral-200/40">
                  {language === 'FR' ? 'Rappels et préavis compensatoires' : 'Legal Severance Addition Code'}
                </h4>

                <div className="space-y-3 font-mono text-sm">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-400">Ancienneté retenue :</span>
                    <span className="font-bold text-slate-700 dark:text-neutral-300">{yearsOfService} ans</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-400">Tranche 1-5 ans (20%) :</span>
                    <span className="font-bold text-slate-800 dark:text-neutral-200">
                      {(monthlySalary * sevResults.yearsTier1 * 0.2).toLocaleString()} XAF
                    </span>
                  </div>
                  {sevResults.yearsTier2 > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Tranche 6-10 ans (25%) :</span>
                      <span className="font-bold text-slate-800 dark:text-neutral-200">
                        {(monthlySalary * sevResults.yearsTier2 * 0.25).toLocaleString()} XAF
                      </span>
                    </div>
                  )}
                  {sevResults.yearsTier3 > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Tranche 11-15 ans (30%) :</span>
                      <span className="font-bold text-slate-800 dark:text-neutral-200">
                        {(monthlySalary * sevResults.yearsTier3 * 0.3).toLocaleString()} XAF
                      </span>
                    </div>
                  )}

                  <div className="pt-2 flex justify-between items-center">
                    <span className="text-neutral-400">Indemnité préavis (3 mois) :</span>
                    <span className="font-bold text-slate-850 dark:text-neutral-200">{sevResults.noticeCompensation.toLocaleString()} XAF</span>
                  </div>

                  <div className="pt-4 border-t border-dashed border-neutral-200 dark:border-zinc-800 flex justify-between items-center text-slate-900 dark:text-neutral-100 text-lg">
                    <span className="font-serif font-black">{language === 'FR' ? 'Total Forfait Brut' : 'Total Settlement'}</span>
                    <span className="font-black font-mono text-secondary">{sevResults.totalNet.toLocaleString()} XAF</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => saveCalculationToHistory('severance')}
                  className="w-full py-2.5 bg-secondary text-white font-bold text-xs rounded-lg hover:bg-amber-900 transition-all cursor-pointer"
                >
                  {language === 'FR' ? 'Sauvegarder l\'audit' : 'Save as Record'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CNPS & TAX PROGRESSIVE TAB PANEL */}
        {activeSubTab === 'tax' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-neutral-100 uppercase tracking-tight pb-3 border-b border-neutral-100 dark:border-zinc-800">
                {language === 'FR' ? 'Simulateur Fiscal de Salaire CNPS & IRPP' : 'Deductions & Salary Net calculator'}
              </h3>
              <p className="text-xs text-neutral-400 dark:text-neutral-500 font-serif leading-normal mb-4">
                {language === 'FR' 
                  ? 'Calculateur fiscal appliquant 4.2% part salariale CNPS, plafonné à 750,000 CFA de salaire brut mensuel, plus IRPP progressif camerounais et CAC 10%.' 
                  : 'Applies Cameroon 4.2% social employee tax, capped at 750k gross monthly base, progressive tax and CAC 10% communes deduction.'}
              </p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 block mb-1">
                    {language === 'FR' ? 'Salaire de Base Mensuel brut' : 'Basic Monthly Salary brut'}
                  </label>
                  <input
                    type="number"
                    value={basicSalary}
                    onChange={(e) => setBasicSalary(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-neutral-100 focus:outline-hidden font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 block mb-1">
                    {language === 'FR' ? 'Indemnité de logement logé' : 'Housing Allowance'}
                  </label>
                  <input
                    type="number"
                    value={housingAllowance}
                    onChange={(e) => setHousingAllowance(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-neutral-100 focus:outline-hidden font-mono"
                  />
                </div>
              </div>
            </div>

            {/* CNPS deductions breakout */}
            <div className="bg-neutral-50 dark:bg-zinc-950/60 rounded-xl p-6 border border-neutral-200 dark:border-zinc-850 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block mb-1">
                  {language === 'FR' ? 'Fiche brute des prélèvements' : 'Taxation and deduction logs'}
                </span>
                <h4 className="font-serif text-base font-bold text-slate-800 dark:text-neutral-200 mb-4 pb-2 border-b border-neutral-200/40">
                  {language === 'FR' ? 'Répartition de l\'effort de charges' : 'Deductions analysis'}
                </h4>

                <div className="space-y-3 font-mono text-sm">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-400">Salaire Brut Global :</span>
                    <span className="font-bold text-slate-700 dark:text-neutral-300">{(basicSalary + housingAllowance).toLocaleString()} XAF</span>
                  </div>
                  <div className="flex justify-between items-center text-rose-600 dark:text-rose-400">
                    <span className="text-neutral-400">Cotisation CNPS Salarié (4.2%) :</span>
                    <span className="font-bold">-{taxResults.employeeCNPS.toLocaleString()} XAF</span>
                  </div>
                  <div className="flex justify-between items-center text-amber-700">
                    <span className="text-neutral-400">CNPS Part Patronale (12.9%) :</span>
                    <span>{taxResults.employerCNPS.toLocaleString()} XAF</span>
                  </div>
                  <div className="flex justify-between items-center text-rose-600 dark:text-rose-400">
                    <span className="text-neutral-400">IRPP Brut progressif & CAC (10%) :</span>
                    <span className="font-bold">-{taxResults.irppTax.toLocaleString()} XAF</span>
                  </div>

                  <div className="pt-4 border-t border-dashed border-neutral-200 dark:border-zinc-800 flex justify-between items-center text-slate-900 dark:text-neutral-100 text-lg">
                    <span className="font-serif font-black">{language === 'FR' ? 'Salaire Net perçu' : 'Net Salary received'}</span>
                    <span className="font-black font-mono text-emerald-600 dark:text-emerald-400">{taxResults.netSalary.toLocaleString()} XAF</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => saveCalculationToHistory('tax')}
                  className="w-full py-2.5 bg-secondary text-white font-bold text-xs rounded-lg hover:bg-amber-900 transition-all cursor-pointer"
                >
                  {language === 'FR' ? 'Sauvegarder l\'audit' : 'Save as Record'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DYNAMIC DISPUTE CLAIM FORM TAB */}
        {activeSubTab === 'letter' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            
            {/* Input variables */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-serif text-base font-bold text-slate-900 dark:text-neutral-100 uppercase tracking-tight pb-2 border-b border-neutral-100 dark:border-zinc-800">
                {language === 'FR' ? 'Paramètres du différend' : 'Letter Variables'}
              </h3>

              <div className="space-y-3.5">
                <div>
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-550 block mb-1">
                    {language === 'FR' ? 'Langue de Rédaction' : 'Document Language'}
                  </label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg">
                    <button
                      onClick={() => setLetterLanguage('FR')}
                      className={`py-1 text-xs font-bold rounded cursor-pointer ${
                        letterLanguage === 'FR' ? 'bg-white dark:bg-zinc-900 text-secondary border border-neutral-200 dark:border-zinc-800 shadow-xs' : 'text-neutral-400'
                      }`}
                    >
                      Français (FR)
                    </button>
                    <button
                      onClick={() => setLetterLanguage('EN')}
                      className={`py-1 text-xs font-bold rounded cursor-pointer ${
                        letterLanguage === 'EN' ? 'bg-white dark:bg-zinc-900 text-secondary border border-neutral-200 dark:border-zinc-800 shadow-xs' : 'text-neutral-400'
                      }`}
                    >
                      English (EN)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-550 block mb-1">
                    {language === 'FR' ? 'Nom complet salarié' : 'Employee Complete Name'}
                  </label>
                  <input
                    type="text"
                    value={empName}
                    onChange={(e) => setEmpName(e.target.value)}
                    className="w-full px-3 py-1.8 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-550 block mb-1">
                    {language === 'FR' ? 'Poste d\'exercice' : 'Professional Title'}
                  </label>
                  <input
                    type="text"
                    value={empTitle}
                    onChange={(e) => setEmpTitle(e.target.value)}
                    className="w-full px-3 py-1.8 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-550 block mb-1">
                    {language === 'FR' ? 'Société de l\'employeur' : 'Employer Company'}
                  </label>
                  <input
                    type="text"
                    value={compName}
                    onChange={(e) => setCompName(e.target.value)}
                    className="w-full px-3 py-1.8 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-550 block mb-1">
                    {language === 'FR' ? 'Type de Litige statutaire' : 'Dispute Classification'}
                  </label>
                  <select
                    value={disputeType}
                    onChange={(e) => setDisputeType(e.target.value as any)}
                    className="w-full px-3.5 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-xs text-slate-850 dark:text-neutral-100 focus:outline-hidden focus:border-secondary font-semibold"
                  >
                    <option value="Unfair Dismissal">Unfair Dismissal / Licenciement Abusif</option>
                    <option value="Unpaid Wages">Unpaid Salary / Rappels et Salaires</option>
                    <option value="Contract Breach">Breach / Rupture abusive d'écrits</option>
                    <option value="Workplace Harassment">Harassment / Intimidations au travail</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-550 block mb-1">
                    {language === 'FR' ? 'Montant des réclamations (XAF)' : 'Compensations Claimed (XAF)'}
                  </label>
                  <input
                    type="number"
                    value={customDamages}
                    onChange={(e) => setCustomDamages(Number(e.target.value))}
                    className="w-full px-3 py-1.8 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary font-mono"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-550 block mb-1">
                    {language === 'FR' ? 'Faits spécifiques' : 'Specific facts details'}
                  </label>
                  <textarea
                    value={briefFacts}
                    onChange={(e) => setBriefFacts(e.target.value)}
                    rows={3}
                    placeholder={language === 'FR' ? "Entrez les détails d'absence de préavis..." : 'Describe absence of trial documents...'}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 rounded-lg text-xs text-slate-800 dark:text-neutral-100 focus:outline-hidden focus:border-secondary leading-relaxed font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Generated Document Paper Preview Wrapper */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex justify-between items-center bg-neutral-50 dark:bg-zinc-950 p-2.5 rounded-lg border border-neutral-200 dark:border-zinc-800">
                <span className="text-xs font-bold text-slate-700 dark:text-neutral-300 flex items-center gap-1.5">
                  <FileSignature className="w-4 h-4 text-secondary" />
                  <span>{language === 'FR' ? 'Aperçu papier officiel conformé' : 'Document alignment preview'}</span>
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={handleCopyText}
                    className="px-3 py-1.5 bg-neutral-250 dark:bg-zinc-800/80 hover:bg-neutral-350 hover:text-secondary text-slate-700 dark:text-neutral-300 font-bold text-xs rounded-lg transition-all flex items-center gap-1 cursor-pointer border border-neutral-200/50"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? (language === 'FR' ? 'Copié' : 'Copied') : (language === 'FR' ? 'Copier' : 'Copy')}</span>
                  </button>
                  <button
                    onClick={() => {
                      alert(language === 'FR' ? 'Téléchargement du brouillon PDF commencé !' : 'PDF downloading initiated!');
                      saveCalculationToHistory('overtime');
                    }}
                    className="px-3 py-1.5 bg-secondary text-white hover:bg-amber-900 font-bold text-xs rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>

              {/* Styled formal letter envelope text board */}
              <div className="p-6 bg-[#fdfcf7] text-neutral-850 dark:bg-zinc-950 border border-neutral-250 dark:border-zinc-850 rounded-xl max-h-[480px] overflow-y-auto font-serif text-[13.5px] leading-relaxed shadow-sm block whitespace-pre-wrap custom-scrollbar">
                {generatedText}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
