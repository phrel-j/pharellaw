/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Check, HelpCircle, ChevronDown, Sparkles, Building, UserCheck } from 'lucide-react';
import { useApp } from '../context';
import { FAQ_ITEMS } from '../data';

export const PricingView: React.FC = () => {
  const { language, user, setUser } = useApp();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const priceTiers = [
    {
      name: 'Free',
      priceMonthly: 0,
      priceYearly: 0,
      badgeFr: 'Particulier',
      badgeEn: 'Starter',
      descFr: 'Pour les salariés et consultants juniors souhaitant maîtriser le code de base.',
      descEn: 'Perfect core access for workers and researchers seeking straightforward labor code facts.',
      featuresFr: [
        'Accès complet au texte de la Loi N° 92/007',
        'Calculateurs généraux de congés de base',
        'Prélèvement CNPS salarial standard',
        'Historique local de 5 audits récents'
      ],
      featuresEn: [
        'Complete Law 92/007 core text search',
        'Basic holiday leave accrual calculators',
        'Standard social CNPS deducts computations',
        'Saved activity history up to 5 audits'
      ]
    },
    {
      name: 'Pro',
      priceMonthly: 12500,
      priceYearly: 95000,
      badgeFr: 'Professionnel',
      badgeEn: 'Cabinet Pro',
      descFr: 'Idéal pour les Responsables RH et Juristes cabinets indépendants.',
      descEn: 'Empowered analytics for HR Directors, corporate personnel and legal advisors.',
      featuresFr: [
        'Expertise IA illimitée sur toutes les jurisprudences',
        'Analyseur de contrats de travail avec auto-ajustements',
        'Calculateurs complets d\'heures supplémentaires et d\'indemnités licenciement',
        'Générateur et greffe de lettres de mise en demeure illimité',
        'Exportation PDF et rapports d\'écarts personnalisés'
      ],
      featuresEn: [
        'Unlimited AI chat consultations across Cameroon standards',
        'Contract Compliance scanner with Auto-Align suggestions',
        'Calculators for cumulative Article 80 overtime & Article 39 severance payouts',
        'Unlimited formal demand dispute letter drafts',
        'Instant customizable PDF downloads & compliance reports'
      ]
    },
    {
      name: 'Premium',
      priceMonthly: 29500,
      priceYearly: 245000,
      badgeFr: 'Partenaire Stratégique',
      badgeEn: 'Enterprise Partner',
      descFr: 'Pour les grandes entreprises et cabinets d\'avocats d\'affaires.',
      descEn: 'Full-scale priority support for law firms, business enterprises and group audits.',
      featuresFr: [
        'Tout le contenu du forfait Pro inclus',
        'Analyse multifichiers de livrets de règlements intérieurs',
        'Ligne directe de consultation humaine avec nos avocats partenaires du Barreau',
        'Mises à jour prioritaires des conventions collectives sectorielles',
        'Secrétariat de conciliation amiable assisté d\'experts fiscaux'
      ],
      featuresEn: [
        'Everything included in Pro package',
        'Scan multi-file corporate handbooks & internal policies',
        'Direct consultation channels with Bar Association expert lawyers',
        'Priority track of Cameroon sector-specific collective agreements',
        'Pre-trial mediation secretariat with chartered accountants'
      ]
    }
  ];

  const handleSelectPlan = (planName: 'Free' | 'Pro' | 'Premium') => {
    if (user) {
      setUser({
        ...user,
        plan: planName
      });
      alert(
        language === 'FR'
          ? `Votre compte a été migré avec succès vers le forfait ${planName} !`
          : `Your subscription has been successfully re-routed to the ${planName} tier!`
      );
    } else {
      alert(
        language === 'FR'
          ? 'Veuillez vous authentifier sur l\'onglet Connexion pour activer un profil.'
          : 'Please authenticate inside the Secure Portal to choose a package plan.'
      );
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-8">
      
      {/* Dual Switch billing rate */}
      <div className="text-center space-y-4">
        <h3 className="font-serif text-2xl font-black text-slate-900 dark:text-neutral-150 uppercase tracking-tight">
          {language === 'FR' ? 'Accès Privilège de Conformité Sociale' : 'Flexible License Membership plans'}
        </h3>
        <p className="text-xs text-neutral-400 dark:text-neutral-500 font-mono tracking-widest uppercase block">
          {language === 'FR' ? 'Choisissez l\'efficience pour vos audits sociaux' : 'Zero hidden fees - Absolute precision across Cameroon Law'}
        </p>

        <div className="inline-flex items-center gap-2.5 p-1 bg-neutral-100 dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-805/80 rounded-xl select-none mx-auto">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`py-1.5 px-3.5 text-xs font-mono font-bold rounded-lg cursor-pointer transition-all ${
              billingCycle === 'monthly' ? 'bg-white dark:bg-zinc-900 border text-secondary shadow-xs' : 'text-neutral-400'
            }`}
          >
            {language === 'FR' ? 'Facturation Mensuelle' : 'Monthly Base'}
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`py-1.5 px-3.5 text-xs font-mono font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
              billingCycle === 'yearly' ? 'bg-white dark:bg-zinc-900 border text-secondary shadow-xs' : 'text-neutral-400'
            }`}
          >
            <span>{language === 'FR' ? 'Facturation Annuelle' : 'Annual Plan'}</span>
            <span className="px-1.5 py-0.5 bg-emerald-500 text-neutral-950 font-black text-[9px] rounded uppercase select-none">
              -25%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing comparative table cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {priceTiers.map((p) => {
          const isUserPlan = user?.plan === p.name;
          const isPop = p.name === 'Pro';
          const price = billingCycle === 'monthly' ? p.priceMonthly : Math.round(p.priceYearly / 12);

          return (
            <div
              key={p.name}
              className={`bg-white dark:bg-zinc-900 rounded-xl border p-6 flex flex-col justify-between transition-all self-stretch relative overflow-hidden shadow-sm ${
                isUserPlan 
                  ? 'border-secondary ring-2 ring-secondary/20 scale-[1.01]' 
                  : isPop 
                    ? 'border-neutral-350 shadow-md' 
                    : 'border-neutral-200 dark:border-zinc-800'
              }`}
            >
              {/* Highlight popular ribbon */}
              {isPop && (
                <div className="absolute top-3 right-3 flex items-center gap-1 text-[9px] font-mono font-extrabold uppercase px-2 py-0.5 bg-[#FCD116] rounded text-slate-900">
                  <Sparkles className="w-3 h-3" />
                  <span>{language === 'FR' ? 'Conseillé' : 'Popular'}</span>
                </div>
              )}

              {/* Box Details */}
              <div>
                <span className="text-[10px] font-mono font-extrabold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block mb-1">
                  {language === 'FR' ? p.badgeFr : p.badgeEn}
                </span>
                <h4 className="font-serif text-xl font-bold text-slate-900 dark:text-neutral-100 uppercase tracking-tight">
                  {p.name}
                </h4>
                
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 font-serif leading-relaxed h-[55px] overflow-hidden text-ellipsis">
                  {language === 'FR' ? p.descFr : p.descEn}
                </p>

                {/* Monetary indices */}
                <div className="my-6 pb-4 border-b border-neutral-150/50 flex items-baseline gap-1.5">
                  <span className="text-3xl font-black font-mono text-slate-900 dark:text-neutral-50">
                    {price.toLocaleString()}
                  </span>
                  <span className="text-xs text-neutral-400 font-mono tracking-wider block">
                    XAF / {language === 'FR' ? 'mois' : 'month'}
                  </span>
                </div>

                {/* Features checklist */}
                <ul className="space-y-3 font-sans text-xs text-slate-700 dark:text-neutral-300">
                  {(language === 'FR' ? p.featuresFr : p.featuresEn).map((f) => (
                    <li key={f} className="flex gap-2 items-start text-[11.5px] leading-relaxed">
                      <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action buttons CTAs */}
              <div className="mt-8">
                {isUserPlan ? (
                  <div className="w-full text-center py-2.5 bg-emerald-50 dark:bg-emerald-950/10 text-secondary font-bold text-xs rounded-lg border border-secondary flex items-center justify-center gap-2">
                    <UserCheck className="w-4 h-4" />
                    <span>{language === 'FR' ? 'Votre Plan Actif' : 'Your Active Plan'}</span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleSelectPlan(p.name as any)}
                    className={`w-full text-center py-2.5 font-bold text-xs rounded-lg transition-all cursor-pointer ${
                      isPop 
                        ? 'bg-secondary hover:bg-[#006048] text-white shadow-md' 
                        : 'bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-slate-800 dark:text-neutral-200 border border-neutral-200/50'
                    }`}
                  >
                    {language === 'FR' ? `Basculer vers le forfait ${p.name}` : `Unlock ${p.name} License`}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Accordion List FAQ section */}
      <div className="pt-10 border-t border-neutral-200/50 dark:border-zinc-805/40 space-y-6">
        <div className="text-center space-y-2">
          <HelpCircle className="w-7 h-7 text-secondary mx-auto" />
          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-neutral-150 uppercase tracking-tight">
            {language === 'FR' ? 'Questions Fréquentes Sur Le Code' : 'Frequently Asked Jurisprudences'}
          </h3>
          <p className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase block">
            {language === 'FR' ? 'Des réponses claires issues des textes légaux' : 'Get immediate solutions according to national standards'}
          </p>
        </div>

        <div className="max-w-3xl mx-auto border border-neutral-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900 divide-y divide-neutral-150 dark:divide-zinc-800">
          {FAQ_ITEMS.map((faq, index) => {
            const isFaqOpen = openFaqIndex === index;
            const question = language === 'FR' ? faq.qFr : faq.qEn;
            const answer = language === 'FR' ? faq.aFr : faq.aEn;

            return (
              <div key={index} className="transition-all">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isFaqOpen ? null : index)}
                  className="w-full flex justify-between items-center p-4 text-left font-bold text-slate-850 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-zinc-950/40 text-xs md:text-sm font-sans transition-all cursor-pointer"
                >
                  <span className="font-serif font-black">{question}</span>
                  <ChevronDown className={`w-4.5 h-4.5 text-neutral-400 transition-all ${isFaqOpen ? 'rotate-180 text-secondary' : ''}`} />
                </button>

                {isFaqOpen && (
                  <div className="p-4 px-5 bg-neutral-50/50 dark:bg-zinc-950/60 text-xs md:text-sm text-neutral-500 dark:text-neutral-400 font-serif leading-relaxed border-t border-neutral-150/30 animate-fadeIn">
                    {answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
