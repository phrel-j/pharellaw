/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, Sparkles, Building, CreditCard } from 'lucide-react';
import { useApp } from '../context';

export const LoginView: React.FC = () => {
  const { language, setUser } = useApp();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Consultant / RH');
  const [selectedPlan, setSelectedPlan] = useState<'Free' | 'Pro' | 'Premium'>('Pro');
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) return;

    setLoading(true);

    // Simulated short sign-in delays for professional visual feel
    setTimeout(() => {
      setLoading(false);
      setUser({
        id: `usr-${Date.now()}`,
        email: email || 'professional@firm.cm',
        firstName: fullName ? fullName.split(' ')[0] : 'Jean',
        lastName: fullName && fullName.split(' ').length > 1 ? fullName.split(' ').slice(1).join(' ') : 'Dupont',
        role: role,
        plan: selectedPlan
      });
    }, 1200);
  };

  const autofillUser = (type: 'HR' | 'Worker') => {
    if (type === 'HR') {
      setEmail('douala.rh@corp.cm');
      setPassword('•••••••••••••');
      setFullName('Therese Atangana');
      setRole('HR Director / Directrice RH');
      setSelectedPlan('Premium');
    } else {
      setEmail('fabrice.ndoumbe@gmail.com');
      setPassword('•••••••••••••');
      setFullName('Fabrice Ndoumbe');
      setRole('Employee / Juriste Junior');
      setSelectedPlan('Pro');
    }
  };

  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center py-10 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-zinc-950 relative font-sans">
      
      {/* Container Card */}
      <div 
        id="login-auth-card"
        className="max-w-[880px] w-full min-h-[580px] bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden transition-all duration-300 relative"
      >
        
        {/* Left Side: Branding & Cameroon Context (Inspired by design theme) */}
        <div className="w-full md:w-[380px] bg-slate-950 p-8 sm:p-12 flex flex-col justify-between relative text-white shrink-0">
          
          {/* Background Decorative Cameroonian flag stripes */}
          <div className="absolute top-0 right-0 w-2 h-full flex flex-col">
            <div className="flex-grow bg-[#007A5E]"></div>
            <div className="flex-grow bg-[#CE1126]"></div>
            <div className="flex-grow bg-[#FCD116]"></div>
          </div>

          <div className="space-y-8">
            <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-lg flex items-center justify-center shadow-md">
              <svg className="w-7 h-7 text-slate-900 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm1 14.5h-2v-2h2v2zm0-4h-2V7h2v5.5z"/>
              </svg>
            </div>
            
            <div>
              <h1 className="text-2xl sm:text-3xl font-black leading-tight tracking-tight">
                {language === 'FR' ? 'Code du Travail' : 'Labour Law Code'} <br/>
                <span className="text-slate-400 font-medium text-lg sm:text-xl">
                  {language === 'FR' ? 'du Cameroun' : 'of Cameroon'}
                </span>
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mt-4 font-normal">
                {language === 'FR' 
                  ? 'Loi n° 92/007 du 14 août 1992.' 
                  : 'Law No. 92/007 of 14 August 1992.'} <br/>
                {language === 'FR'
                  ? 'La référence numérique d’expertise et de conformité du travail.'
                  : 'The comprehensive digital platform for employment law compliance.'}
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                <span>{language === 'FR' ? 'Conforme aux barèmes 2026' : 'Updated for 2026 Compliance'}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                <span>{language === 'FR' ? 'Textes Bilingues Officiels' : 'Official Bilingual Regulations'}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                <span>{language === 'FR' ? 'Portail Avocats & Directeurs RH' : 'Designed for Legal & HR Guilds'}</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 font-medium mt-8 pt-4 border-t border-slate-800">
            {language === 'FR' 
              ? 'République du Cameroun' 
              : 'Republic of Cameroon'} <br/>
            <span className="text-slate-500">{language === 'FR' ? 'Ministère du Travail' : 'Ministry of Labour'}</span>
          </div>
        </div>

        {/* Right Side: Login/Signup Forms */}
        <div className="flex-1 p-6 sm:p-10 md:p-12 flex flex-col justify-center bg-white dark:bg-zinc-900 relative">
          <div className="max-w-md mx-auto w-full">
            <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
              {activeTab === 'signin' 
                ? (language === 'FR' ? 'Ravi de vous revoir' : 'Welcome Back')
                : (language === 'FR' ? 'Créer un compte' : 'Secure Registration')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 mb-6">
              {language === 'FR' 
                ? 'Accès sécurisé pour professionnels et citoyens.' 
                : 'Secure institutional access for professionals & citizens.'}
            </p>

            {/* Tab selectors */}
            <div className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-zinc-950 rounded-lg border border-slate-200/60 dark:border-zinc-800/80 mb-6">
              <button
                id="auth-tab-signin"
                type="button"
                onClick={() => setActiveTab('signin')}
                className={`py-2 text-[11px] font-bold font-mono tracking-wider uppercase rounded-md transition-all cursor-pointer ${
                  activeTab === 'signin'
                    ? 'bg-white dark:bg-zinc-900 text-[#007A5E] shadow-sm font-black'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {language === 'FR' ? 'CONNEXION' : 'SIGN IN'}
              </button>
              <button
                id="auth-tab-signup"
                type="button"
                onClick={() => setActiveTab('signup')}
                className={`py-2 text-[11px] font-bold font-mono tracking-wider uppercase rounded-md transition-all cursor-pointer ${
                  activeTab === 'signup'
                    ? 'bg-white dark:bg-zinc-900 text-[#007A5E] shadow-sm font-black'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {language === 'FR' ? 'INSCRIPTION' : 'SIGN UP'}
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {activeTab === 'signup' && (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      {language === 'FR' ? 'Nom complet d\'exercice' : 'Full Professional Name'}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder={language === 'FR' ? 'Sophie Atangana' : 'e.g. Samuel Eto'}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#007A5E] transition-all font-medium"
                      />
                      <Building className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      {language === 'FR' ? 'Fonction d\'exercice' : 'Professional Role'}
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#007A5E] transition-all font-semibold"
                    >
                      <option value="Directeur RH / HR Manager">HR Director / Responsable RH</option>
                      <option value="Juriste Conseil / Legal Counsel">Legal Counsel / Avocat</option>
                      <option value="Salarié / Corporate Personnel">Corporate Employee / Salarié</option>
                      <option value="Expert-Comptable / Auditor">Independent Auditor / Expert-Comptable</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      {language === 'FR' ? 'Forfait à l\'inscription' : 'License Tier to Register'}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Free', 'Pro', 'Premium'].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setSelectedPlan(p as any)}
                          className={`py-2 px-1 rounded-lg border font-mono text-xs font-bold leading-normal text-center cursor-pointer transition-all ${
                            selectedPlan === p
                              ? 'bg-emerald-50 dark:bg-zinc-950 border-[#007A5E] text-[#007A5E] shadow-sm'
                              : 'border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-950 text-slate-400'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  {language === 'FR' ? 'Email Institutionnel' : 'Institutional Email'}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="name@company.cm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#007A5E] transition-all"
                  />
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    {language === 'FR' ? 'Mot de passe' : 'Password'}
                  </label>
                  <a href="#" className="text-xs font-semibold text-[#007A5E] hover:underline">
                    {language === 'FR' ? 'Oublié ?' : 'Reset?'}
                  </a>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#007A5E] transition-all"
                  />
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div className="flex items-start gap-2.5 py-1">
                <input
                  type="checkbox"
                  id="termsCheck"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-[#007A5E] focus:ring-[#007A5E]"
                />
                <label htmlFor="termsCheck" className="text-xs text-slate-500 dark:text-slate-400 leading-snug cursor-pointer select-none">
                  {language === 'FR' 
                    ? "J'accepte expressément de me conformer au code déontologique d’utilisation." 
                    : 'I agree to strictly comply with secure professional audit standards.'}
                </label>
              </div>

              <button
                type="submit"
                disabled={loading || !acceptTerms}
                className="w-full py-3.5 bg-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 hover:bg-slate-800 disabled:bg-slate-200 dark:disabled:bg-zinc-800 text-white font-bold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin"></span>
                    <span>{language === 'FR' ? 'Vérification...' : 'Processing key...'}</span>
                  </span>
                ) : (
                  <>
                    <span>
                      {activeTab === 'signin' 
                        ? (language === 'FR' ? 'Se connecter au Portail' : 'Login to Portal') 
                        : (language === 'FR' ? "S'enregistrer maintenant" : 'Submit Credentials')}
                    </span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Logins with Cameroon Theme */}
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-zinc-800/80">
              <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block text-center mb-3">
                {language === 'FR' ? 'Connexion Démo Rapide' : 'Institutional SSO / Quick Credentials'}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => autofillUser('HR')}
                  className="py-2.5 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-zinc-950 dark:hover:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 rounded-lg text-xs font-bold text-slate-700 dark:text-neutral-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Therese {language === 'FR' ? '(DRH)' : '(HR)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => autofillUser('Worker')}
                  className="py-2.5 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-zinc-950 dark:hover:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 rounded-lg text-xs font-bold text-slate-700 dark:text-neutral-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Fabrice {language === 'FR' ? '(Conseil)' : '(Counsel)'}</span>
                </button>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-center gap-2">
              <span className="text-xs text-slate-500">{language === 'FR' ? 'Nouveau sur le portail ?' : 'New user?'}</span>
              <button 
                type="button"
                onClick={() => setActiveTab('signup')}
                className="text-xs font-bold text-slate-900 dark:text-white hover:underline"
              >
                {language === 'FR' ? "Demander l'Accès Officiel" : 'Request Official Access'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Flagship Watermark (from template spec) */}
      <div className="mt-8 text-center text-slate-400 dark:text-slate-500 font-bold tracking-widest text-[10px] uppercase">
        Peace - Work - Fatherland | Paix - Travail - Patrie
      </div>
    </div>
  );
};
