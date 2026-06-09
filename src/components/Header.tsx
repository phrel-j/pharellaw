/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sun, Moon, Bell, Globe, Menu, ShieldAlert } from 'lucide-react';
import { useApp } from '../context';

interface HeaderProps {
  onToggleSidebarMobile: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebarMobile }) => {
  const { language, setLanguage, theme, setTheme, activeTab, user } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'FR' ? 'EN' : 'FR');
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const getTabTitle = () => {
    switch (activeTab) {
      case 'chat':
        return language === 'FR' ? 'Expertise IA' : 'AI Legal Chat';
      case 'analysis':
        return language === 'FR' ? 'Analyse de Contrats' : 'Contract Compliance';
      case 'calculators':
        return language === 'FR' ? 'Calculateurs & Greffe' : 'Statutory Calculators';
      case 'history':
        return language === 'FR' ? 'Registre Historique' : 'Activity Registry';
      case 'pricing':
        return language === 'FR' ? 'Plans & Jurisprudence' : 'Membership Plans';
      default:
        return 'Pharellaw AI';
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-white dark:bg-zinc-900 border-b border-neutral-200 dark:border-zinc-800 flex justify-between items-center px-4 md:px-8 z-30 transition-all duration-200">
      
      {/* Drawer trigger (Mobile only) */}
      <div className="flex items-center gap-3">
        <button
          id="sidebar-toggle-mobile"
          onClick={onToggleSidebarMobile}
          className="p-2 md:hidden hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded-lg text-slate-700 dark:text-neutral-300 transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h2 className="font-serif text-lg md:text-xl font-bold text-slate-900 dark:text-neutral-100 uppercase tracking-tight leading-none">
            {getTabTitle()}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        
        {/* Language Selection Toggle */}
        <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase select-none p-1 bg-neutral-100 dark:bg-zinc-800/60 rounded-lg border border-neutral-200/50 dark:border-zinc-800/50">
          <button
            onClick={() => setLanguage('FR')}
            className={`px-2 py-1 rounded-sm transition-all cursor-pointer ${
              language === 'FR'
                ? 'bg-white dark:bg-zinc-900 text-secondary shadow-xs font-black'
                : 'text-neutral-400 hover:text-slate-700 dark:hover:text-neutral-200'
            }`}
          >
            FR
          </button>
          <button
            onClick={() => setLanguage('EN')}
            className={`px-2 py-1 rounded-sm transition-all cursor-pointer ${
              language === 'EN'
                ? 'bg-white dark:bg-zinc-900 text-secondary shadow-xs font-black'
                : 'text-neutral-400 hover:text-slate-700 dark:hover:text-neutral-200'
            }`}
          >
            EN
          </button>
        </div>

        {/* Theme Settings Multi Toggler */}
        <button
          id="theme-toggle-btn"
          onClick={toggleTheme}
          className="p-2 hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded-lg text-slate-600 dark:text-neutral-300 transition-colors cursor-pointer"
          title={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
        >
          {theme === 'light' ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5 text-amber-500" />}
        </button>

        {/* Notifications and Alerts */}
        <div className="relative">
          <button
            id="notifications-toggle"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-neutral-100 dark:hover:bg-zinc-800 rounded-lg text-slate-600 dark:text-neutral-300 transition-colors relative cursor-pointer"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-secondary-fixed rounded-full border border-white dark:border-zinc-900 ring-1 ring-secondary animate-pulse"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-xl shadow-xl z-50 overflow-hidden text-sm">
              <div className="px-4 py-3 bg-neutral-50 dark:bg-zinc-950 font-bold border-b border-neutral-200 dark:border-zinc-800 text-slate-800 dark:text-neutral-200 flex justify-between items-center">
                <span>{language === 'FR' ? 'Notifications' : 'Alerts & Messages'}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-100 dark:bg-amber-950 text-secondary rounded-full uppercase tracking-widest font-bold">1 New</span>
              </div>
              <div className="divide-y divide-neutral-100 dark:divide-zinc-800 max-h-60 overflow-y-auto">
                <div className="p-4 flex gap-3 text-xs">
                  <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950 text-secondary shrink-0 flex items-center justify-center">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-neutral-200">
                      {language === 'FR' ? 'Code mis à jour : Octobre 2024' : 'Statute Update: Oct 2024'}
                    </h4>
                    <p className="text-neutral-400 dark:text-neutral-500 text-[11px] mt-0.5">
                      {language === 'FR' ? 'Les nouveaux barèmes fiscaux de CNPS ont été mis en ligne dans les calculateurs.' : 'Newly authorized CNPS progressive rates are now active.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="h-6 w-[1px] bg-neutral-200 dark:bg-zinc-800 hidden sm:block"></div>

        {/* Authenticated User Quick Badge */}
        {user ? (
          <div className="flex items-center gap-2 text-left bg-neutral-50 dark:bg-zinc-950/60 p-1 pr-3 rounded-full border border-neutral-200/50 dark:border-zinc-800/50 select-none">
            <div className="w-7 h-7 rounded-full bg-secondary text-white font-bold text-xs flex items-center justify-center border border-white dark:border-zinc-800 uppercase shadow-xs">
              {user.firstName[0]}{user.lastName[0]}
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-xs font-bold text-slate-800 dark:text-neutral-200 text-ellipsis max-w-[100px] truncate">
                {user.firstName} {user.lastName}
              </span>
              <span className="text-[9px] text-neutral-400 dark:text-neutral-500 tracking-wider uppercase font-mono font-bold">
                {user.plan} {language === 'FR' ? 'Professionnel' : 'Personnel'}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-xs font-black text-secondary font-mono tracking-widest uppercase">
            {language === 'FR' ? 'ACCÈS PROTHÈSE' : 'SECURED PORTAL'}
          </div>
        )}
      </div>
    </header>
  );
};
