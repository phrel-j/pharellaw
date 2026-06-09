/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Scale,
  MessageSquare,
  FileText,
  Calculator,
  History,
  TrendingUp,
  X,
  Sparkles,
  BookOpen,
  CheckCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context';

interface SidebarProps {
  sidebarOpen: boolean;
  onCloseSidebarMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, onCloseSidebarMobile }) => {
  const {
    language,
    activeTab,
    setActiveTab,
    sessions,
    activeSession,
    setActiveSession,
    user
  } = useApp();

  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    {
      id: 'chat' as const,
      labelFr: 'Expertise IA',
      labelEn: 'Legal AI Advisor',
      icon: MessageSquare,
      badge: 'Beta'
    },
    {
      id: 'analysis' as const,
      labelFr: 'Analyse Contrat',
      labelEn: 'Contract Compliance',
      icon: FileText
    },
    {
      id: 'calculators' as const,
      labelFr: 'Calculateurs & Greffe',
      labelEn: 'Calculators & Dispute',
      icon: Calculator
    },
    {
      id: 'history' as const,
      labelFr: 'Registre Historique',
      labelEn: 'Activity History',
      icon: History
    },
    {
      id: 'pricing' as const,
      labelFr: 'Abonnements & FAQ',
      labelEn: 'Pricing & FAQ',
      icon: TrendingUp
    }
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      {sidebarOpen && (
        <div
          onClick={onCloseSidebarMobile}
          className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 bg-slate-900 text-white z-40 border-r border-slate-800 transition-all duration-300 flex flex-col ${
          collapsed ? 'w-20' : 'w-64'
        } ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        {/* Background Decorative Cameroonian flag stripes on the very right border edge */}
        <div className="absolute top-0 right-0 w-[3px] h-full flex flex-col z-50">
          <div className="flex-grow bg-[#007A5E]"></div>
          <div className="flex-grow bg-[#CE1126]"></div>
          <div className="flex-grow bg-[#FCD116]"></div>
        </div>

        {/* Header Branding */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary text-white shrink-0 shadow-lg">
              <Scale className="w-4.5 h-4.5" />
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <h1 className="font-serif text-[17px] font-black tracking-wider uppercase text-slate-100">
                  Pharellaw AI
                </h1>
                <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase">
                  Cameroon Law Code
                </span>
              </div>
            )}
          </div>

          {/* Mobile close button */}
          <button
            onClick={onCloseSidebarMobile}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md md:hidden"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Collapse toggle (desktop only) */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md self-center transition-all cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Dynamic Navigation Rails */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1.5 custom-scrollbar">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const label = language === 'FR' ? item.labelFr : item.labelEn;

              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    onCloseSidebarMobile();
                  }}
                  className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-lg text-sm font-semibold transition-all relative group cursor-pointer ${
                    isActive
                      ? 'bg-emerald-950/30 text-emerald-100 shadow-inner border-l-2 border-secondary font-black'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-850'
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  
                  {!collapsed && <span className="truncate">{label}</span>}
                  
                  {/* Badge */}
                  {item.badge && !collapsed && (
                    <span className="ml-auto text-[9px] font-mono select-none px-1.5 py-0.5 bg-emerald-600 text-white font-bold rounded">
                      {item.badge}
                    </span>
                  )}

                  {/* Tooltip on Collapsed */}
                  {collapsed && (
                    <div className="absolute left-[72px] scale-0 group-hover:scale-100 bg-slate-950 border border-slate-800 text-white rounded px-2.5 py-1 text-xs whitespace-nowrap z-50 transition-all font-bold pointer-events-none">
                      {label}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Secondary Title: Recents for Chat view */}
          {!collapsed && activeTab === 'chat' && (
            <div className="mt-8 pt-6 border-t border-slate-800 animate-fadeIn">
              <span className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase px-3 block mb-2.5">
                {language === 'FR' ? 'Discussions Récentes' : 'Recent Dialogues'}
              </span>
              <div className="space-y-1">
                {sessions.map((sess) => {
                  const isSessActive = activeSession.id === sess.id;
                  return (
                    <button
                      key={sess.id}
                      onClick={() => setActiveSession(sess)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-xs text-left transition-all ${
                        isSessActive
                          ? 'bg-slate-800 text-emerald-400 font-black'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-80" />
                      <span className="truncate font-medium">{sess.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </nav>

        {/* Footer Gilded Panel */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          {!collapsed ? (
            <div className="space-y-3.5">
              <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-850 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-[12px] font-bold text-slate-200 flex items-center gap-1">
                    {language === 'FR' ? 'Forfait Actuel' : 'Plan Active'}
                  </h4>
                  <p className="text-[10px] text-emerald-300 font-mono tracking-widest font-extrabold flex items-center gap-1 mt-0.5">
                    {user?.plan || 'Free'} PRO-PARTNER
                  </p>
                </div>
              </div>
              <p className="text-[10.5px] text-slate-500 font-serif leading-normal select-none italic text-center text-balance">
                {language === 'FR' 
                  ? 'Expertise juridique augmentée - Version 2.4.16 - Cameroun Loi N° 92/007.' 
                  : 'Empowered by AI statutory metrics under Cameroon Code 92/007.'}
              </p>
            </div>
          ) : (
            <div className="flex justify-center text-emerald-400 pt-1 pb-2">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
