/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LoginView } from './components/LoginView';
import { ChatView } from './components/ChatView';
import { AnalysisView } from './components/AnalysisView';
import { CalculatorsView } from './components/CalculatorsView';
import { HistoryView } from './components/HistoryView';
import { PricingView } from './components/PricingView';

function AppContent() {
  const { user, activeTab } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // If there is no authenticated session, force user secure portal enrollment
  if (!user) {
    return (
      <main className="min-h-screen paper-texture bg-neutral-100/30 flex items-center justify-center">
        <LoginView />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-zinc-950 text-slate-900 transition-colors duration-200">
      
      {/* Navigation Rails */}
      <Sidebar 
        sidebarOpen={sidebarOpen} 
        onCloseSidebarMobile={() => setSidebarOpen(false)} 
      />

      {/* Main Content Layout Container */}
      <div className="md:pl-64 flex flex-col min-h-screen">
        
        {/* Unified Application Header Bar */}
        <Header onToggleSidebarMobile={() => setSidebarOpen(true)} />

        {/* Dynamic Navigation Slot Panel */}
        <main className="flex-1 mt-16 p-4 sm:p-6 md:p-8 overflow-x-hidden">
          {activeTab === 'chat' && <ChatView />}
          {activeTab === 'analysis' && <AnalysisView />}
          {activeTab === 'calculators' && <CalculatorsView />}
          {activeTab === 'history' && <HistoryView />}
          {activeTab === 'pricing' && <PricingView />}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

