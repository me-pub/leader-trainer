// Welcome Screen Component

import { navigate, getState } from '../main';

export function renderWelcome(container: HTMLElement): void {
  const { settings } = getState();
  const hasApiKey = !!settings.apiKey;

  container.innerHTML = `
    <div class="relative flex h-auto min-h-screen w-full flex-col">
      <!-- Top Navigation -->
      <header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-border-dark bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm px-4 py-3 md:px-10">
        <div class="flex items-center gap-4">
          <div class="size-8 text-primary">
            <span class="material-symbols-outlined text-3xl">psychology</span>
          </div>
          <h2 class="text-lg font-bold leading-tight tracking-[-0.015em] dark:text-white text-slate-900">LeaderSim AI</h2>
        </div>
        <div class="flex flex-1 justify-end gap-8">
          <div class="hidden md:flex items-center gap-9">
            <button id="nav-settings" class="text-sm font-medium leading-normal text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
              <span class="material-symbols-outlined text-lg align-middle mr-1">settings</span>
              Settings
            </button>
          </div>
          ${hasApiKey ? `
            <button id="nav-start" class="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
              <span class="truncate">New Simulation</span>
            </button>
          ` : `
            <button id="nav-settings-btn" class="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
              <span class="truncate">Get Started</span>
            </button>
          `}
        </div>
      </header>

      <!-- Main Content -->
      <div class="layout-container flex h-full grow flex-col">
        <div class="px-4 md:px-40 flex flex-1 justify-center py-5">
          <div class="layout-content-container flex flex-col max-w-[1200px] flex-1">
            <!-- Hero Section -->
            <div class="mb-12">
              <div class="flex flex-col-reverse gap-6 px-4 py-10 md:flex-row items-center">
                <!-- Hero Text -->
                <div class="flex flex-col gap-6 md:min-w-[400px] md:flex-1 justify-center">
                  <div class="flex flex-col gap-4 text-left">
                    <h1 class="text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl text-slate-900 dark:text-white">
                      Master Complex Decisions with AI
                    </h1>
                    <h2 class="text-base font-normal leading-relaxed text-slate-500 dark:text-text-secondary max-w-[600px]">
                      Test your leadership strategies against a panel of autonomous AI agents and receive impartial judgment on your outcomes. Simulate high-stakes scenarios in a risk-free environment.
                    </h2>
                  </div>
                  <div class="flex gap-4">
                    <button id="hero-launch" class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 transform hover:-translate-y-0.5">
                      <span class="truncate">Launch Simulation</span>
                    </button>
                    <button id="hero-settings" class="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-transparent border border-slate-200 dark:border-border-dark text-slate-700 dark:text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                      <span class="material-symbols-outlined mr-2">settings</span>
                      <span class="truncate">Configure</span>
                    </button>
                  </div>
                  ${!hasApiKey ? `
                    <div class="flex items-center gap-2 text-amber-500 text-sm">
                      <span class="material-symbols-outlined text-lg">warning</span>
                      <span>Configure API settings to enable AI-powered agents</span>
                    </div>
                  ` : ''}
                </div>
                <!-- Hero Image -->
                <div class="w-full md:w-1/2 flex justify-center md:justify-end">
                  <div class="w-full aspect-video rounded-xl shadow-2xl shadow-primary/10 border border-slate-200 dark:border-border-dark bg-gradient-to-br from-primary/20 via-purple-500/10 to-background-dark flex items-center justify-center">
                    <span class="material-symbols-outlined text-8xl text-primary/40">balance</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Process Section Header -->
            <div class="px-4 pb-6 pt-5">
              <div class="flex flex-col gap-2">
                <div class="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
                  <span class="material-symbols-outlined text-[20px]">hub</span>
                  <span>The Process</span>
                </div>
                <h2 class="text-slate-900 dark:text-white text-[32px] font-bold leading-tight tracking-[-0.015em]">How the Simulation Works</h2>
              </div>
            </div>

            <!-- Features/Steps Section -->
            <div class="flex flex-col gap-10 px-4 pb-10">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-0">
                <!-- Step 1 -->
                <div class="group flex flex-1 gap-5 rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark p-6 flex-col hover:border-primary/50 transition-colors relative overflow-hidden">
                  <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span class="text-6xl font-black text-primary">1</span>
                  </div>
                  <div class="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span class="material-symbols-outlined text-[28px]">description</span>
                  </div>
                  <div class="flex flex-col gap-2 relative z-10">
                    <h2 class="text-slate-900 dark:text-white text-xl font-bold leading-tight">Choose Scenario</h2>
                    <p class="text-slate-500 dark:text-text-secondary text-base font-normal leading-relaxed">Select from real-world leadership dilemmas spanning history, business, and team management.</p>
                  </div>
                </div>
                
                <!-- Step 2 -->
                <div class="group flex flex-1 gap-5 rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark p-6 flex-col hover:border-primary/50 transition-colors relative overflow-hidden">
                  <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span class="text-6xl font-black text-primary">2</span>
                  </div>
                  <div class="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span class="material-symbols-outlined text-[28px]">forum</span>
                  </div>
                  <div class="flex flex-col gap-2 relative z-10">
                    <h2 class="text-slate-900 dark:text-white text-xl font-bold leading-tight">Consult Advisors</h2>
                    <p class="text-slate-500 dark:text-text-secondary text-base font-normal leading-relaxed">AI advisors with diverse moral alignments debate and offer their perspectives on your options.</p>
                  </div>
                </div>
                
                <!-- Step 3 -->
                <div class="group flex flex-1 gap-5 rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark p-6 flex-col hover:border-primary/50 transition-colors relative overflow-hidden">
                  <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span class="text-6xl font-black text-primary">3</span>
                  </div>
                  <div class="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span class="material-symbols-outlined text-[28px]">gavel</span>
                  </div>
                  <div class="flex flex-col gap-2 relative z-10">
                    <h2 class="text-slate-900 dark:text-white text-xl font-bold leading-tight">Face Judgment</h2>
                    <p class="text-slate-500 dark:text-text-secondary text-base font-normal leading-relaxed">An impartial AI Judge evaluates your decision and reveals the consequences of your choices.</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bottom Spacer -->
            <div class="w-full h-20"></div>
          </div>
        </div>
        
        <!-- Attribution Footer -->
        <div class="w-full py-4 text-center border-t border-slate-200 dark:border-border-dark bg-white/50 dark:bg-background-dark/50 backdrop-blur text-xs text-slate-500 dark:text-text-secondary">
          Created by <span class="font-bold text-slate-700 dark:text-slate-300">bayuaji13</span> • <a href="mailto:bayu.xiii@gmail.com" class="hover:text-primary transition-colors">bayu.xiii@gmail.com</a>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  const setupNavigation = () => {
    document.getElementById('nav-start')?.addEventListener('click', () => navigate('scenario'));
    document.getElementById('nav-settings')?.addEventListener('click', () => navigate('settings'));
    document.getElementById('nav-settings-btn')?.addEventListener('click', () => navigate('settings'));
    document.getElementById('hero-launch')?.addEventListener('click', () => {
      if (hasApiKey) {
        navigate('scenario');
      } else {
        navigate('settings');
      }
    });
    document.getElementById('hero-settings')?.addEventListener('click', () => navigate('settings'));
  };

  setupNavigation();
}
