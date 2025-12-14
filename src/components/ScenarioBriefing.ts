// Scenario Briefing Screen Component

import { navigate, getState, updateState, getScenarios } from '../main';
import type { Scenario } from '../types';
import { generateAgents } from '../agents/AgentSystem';

export function renderScenarioBriefing(container: HTMLElement): void {
  const scenarios = getScenarios();
  const { currentScenario, settings } = getState();

  // If no scenario selected, show scenario selector
  if (!currentScenario) {
    renderScenarioSelector(container, scenarios);
    return;
  }

  // Show scenario briefing
  renderBriefing(container, currentScenario);
}

function renderScenarioSelector(container: HTMLElement, scenarios: Scenario[]): void {
  const categories = ['historical', 'business', 'team'] as const;
  const categoryLabels = {
    historical: 'Historical',
    business: 'Business',
    team: 'Team Management'
  };
  const categoryIcons = {
    historical: 'history_edu',
    business: 'business',
    team: 'groups'
  };

  container.innerHTML = `
    <div class="min-h-screen flex flex-col bg-background-dark">
      <!-- Header -->
      <header class="sticky top-0 z-50 flex items-center justify-between border-b border-border-dark bg-background-dark/95 backdrop-blur-sm px-6 py-3">
        <div class="flex items-center gap-4">
          <button id="back-btn" class="size-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors">
            <span class="material-symbols-outlined text-white">arrow_back</span>
          </button>
          <div>
            <h2 class="text-white text-lg font-bold">Select Scenario</h2>
            <p class="text-text-secondary text-xs">Choose a leadership challenge to simulate</p>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1 max-w-[1280px] mx-auto w-full p-6 md:p-10">
        ${categories.map(category => `
          <div class="mb-10">
            <div class="flex items-center gap-3 mb-6">
              <div class="size-10 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                <span class="material-symbols-outlined">${categoryIcons[category]}</span>
              </div>
              <h3 class="text-white text-2xl font-bold">${categoryLabels[category]}</h3>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              ${scenarios.filter(s => s.category === category).map(scenario => `
                <button class="scenario-card group text-left flex flex-col bg-card-dark rounded-xl border border-border-dark hover:border-primary/50 transition-all overflow-hidden" data-id="${scenario.id}">
                  <div class="p-5 flex-1 flex flex-col gap-3">
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${getDifficultyClass(scenario.difficulty)}">
                        ${scenario.difficulty}
                      </span>
                    </div>
                    <h4 class="text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">${scenario.title}</h4>
                    <p class="text-text-secondary text-sm leading-relaxed line-clamp-3">${scenario.description}</p>
                  </div>
                  <div class="px-5 py-3 border-t border-border-dark bg-background-dark/50 flex items-center justify-between">
                    <span class="text-xs text-text-secondary">${scenario.options.length} options available</span>
                    <span class="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </main>
    </div>
  `;

  // Event listeners
  document.getElementById('back-btn')?.addEventListener('click', () => navigate('welcome'));

  document.querySelectorAll('.scenario-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const scenario = scenarios.find(s => s.id === id);
      if (scenario) {
        updateState({ currentScenario: scenario });
        renderScenarioBriefing(container);
      }
    });
  });
}

function renderBriefing(container: HTMLElement, scenario: Scenario): void {
  const { settings } = getState();

  container.innerHTML = `
    <div class="min-h-screen flex flex-col bg-background-dark">
      <!-- Header -->
      <header class="sticky top-0 z-50 w-full bg-background-dark/95 backdrop-blur-sm border-b border-border-dark px-6 py-3">
        <div class="max-w-[1280px] mx-auto flex items-center justify-between">
          <div class="flex items-center gap-4">
            <button id="back-btn" class="size-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors">
              <span class="material-symbols-outlined text-white">arrow_back</span>
            </button>
            <div>
              <h2 class="text-white text-sm font-bold leading-tight">Scenario Briefing</h2>
              <p class="text-xs text-text-secondary">${scenario.title}</p>
            </div>
          </div>
          <button id="abort-btn" class="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 text-sm font-bold transition-colors">
            <span class="material-symbols-outlined text-[18px]">close</span>
            <span class="hidden sm:inline">Exit</span>
          </button>
        </div>
      </header>

      <!-- Main Content -->
      <div class="flex-1 w-full max-w-[1280px] mx-auto p-6 md:p-10 flex flex-col gap-8">
        <!-- Hero Section -->
        <section class="relative rounded-2xl overflow-hidden border border-border-dark group">
          <div class="absolute inset-0 z-0 bg-gradient-to-r from-primary/20 via-purple-500/10 to-transparent"></div>
          <div class="relative z-10 p-8 md:p-10 flex flex-col gap-6 max-w-3xl">
            <!-- Chips -->
            <div class="flex gap-3 flex-wrap">
              <div class="flex h-7 items-center gap-x-1.5 rounded-full ${getDifficultyChipClass(scenario.difficulty)} px-3">
                <span class="material-symbols-outlined text-[16px]">${getDifficultyIcon(scenario.difficulty)}</span>
                <p class="text-xs font-bold uppercase tracking-wider">${scenario.difficulty} Difficulty</p>
              </div>
              <div class="flex h-7 items-center gap-x-1.5 rounded-full bg-primary/20 border border-primary/30 px-3">
                <span class="material-symbols-outlined text-primary text-[16px]">category</span>
                <p class="text-primary text-xs font-bold uppercase tracking-wider">${scenario.category}</p>
              </div>
            </div>
            
            <!-- Headings -->
            <div class="flex flex-col gap-3">
              <h1 class="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                ${scenario.title}
              </h1>
              <p class="text-text-secondary text-lg md:text-xl font-normal leading-relaxed max-w-2xl">
                ${scenario.description}
              </p>
            </div>
          </div>
        </section>

        <!-- Content Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <!-- Left: Narrative -->
          <div class="lg:col-span-8 flex flex-col gap-8">
            <!-- Situation Report -->
            <div class="flex flex-col gap-4">
              <div class="flex items-center gap-2 border-b border-border-dark pb-3">
                <span class="material-symbols-outlined text-primary">description</span>
                <h3 class="text-white text-xl font-bold tracking-tight">Situation Report</h3>
              </div>
              <div class="prose prose-invert max-w-none text-text-secondary leading-loose">
                <p>${scenario.background}</p>
              </div>

              <!-- Constraints -->
              <div class="bg-card-dark border border-border-dark rounded-lg p-4 mt-2">
                <h4 class="font-semibold text-sm uppercase tracking-wide text-white mb-3">Key Constraints</h4>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span class="text-text-secondary">Timeframe:</span>
                    <span class="text-white font-medium ml-2">${scenario.constraints.timeframe}</span>
                  </div>
                  ${scenario.constraints.budget ? `
                  <div>
                    <span class="text-text-secondary">Budget:</span>
                    <span class="text-white font-medium ml-2">${scenario.constraints.budget}</span>
                  </div>
                  ` : ''}
                  <div>
                    <span class="text-text-secondary">Stakeholders:</span>
                    <span class="text-white font-medium ml-2">${scenario.constraints.stakeholders}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Options Preview -->
            <div class="relative overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-background-dark p-6 md:p-8">
              <div class="absolute top-0 right-0 p-4 opacity-10">
                <span class="material-symbols-outlined text-9xl">psychology_alt</span>
              </div>
              <div class="relative z-10 flex flex-col gap-4">
                <h3 class="text-primary font-bold uppercase tracking-widest text-xs">Available Options</h3>
                <div class="flex flex-col gap-3">
                  ${scenario.options.map((opt, i) => `
                    <div class="flex items-start gap-3 text-white">
                      <span class="flex-shrink-0 size-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">${i + 1}</span>
                      <div>
                        <span class="font-medium">${opt.label}</span>
                        <p class="text-text-secondary text-sm mt-1">${opt.description}</p>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Advisors Preview -->
          <div class="lg:col-span-4 flex flex-col gap-6">
            <div class="bg-card-dark rounded-xl border border-border-dark p-5 flex flex-col gap-4">
              <h4 class="text-sm font-bold uppercase text-text-secondary tracking-wider">Simulation Settings</h4>
              <div class="grid grid-cols-2 gap-3">
                <div class="bg-background-dark rounded-lg p-3 border border-border-dark flex flex-col items-center justify-center text-center">
                  <span class="material-symbols-outlined text-primary mb-1">groups</span>
                  <span class="text-xl font-bold text-white">${settings.agentCount}</span>
                  <span class="text-[10px] text-text-secondary uppercase">Advisors</span>
                </div>
                <div class="bg-background-dark rounded-lg p-3 border border-border-dark flex flex-col items-center justify-center text-center">
                  <span class="material-symbols-outlined text-amber-500 mb-1">speed</span>
                  <span class="text-xl font-bold text-white">${getDifficultyLabel(settings.difficulty)}</span>
                  <span class="text-[10px] text-text-secondary uppercase">Difficulty</span>
                </div>
              </div>
            </div>

            <div class="bg-card-dark rounded-xl border border-border-dark p-5 flex flex-col gap-3">
              <h4 class="text-sm font-bold uppercase text-text-secondary tracking-wider">What Happens Next</h4>
              <div class="flex flex-col gap-2 text-sm text-white">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-lg">looks_one</span>
                  <span>AI advisors will analyze the scenario</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-lg">looks_two</span>
                  <span>Each will share their perspective</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-lg">looks_3</span>
                  <span>You'll make your decision</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-lg">looks_4</span>
                  <span>The Judge will evaluate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Bar -->
      <div class="sticky bottom-0 z-50 w-full bg-background-dark/95 backdrop-blur border-t border-border-dark p-4 md:p-6">
        <div class="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div class="flex items-center gap-2 text-text-secondary text-sm hidden md:flex">
            <span class="material-symbols-outlined">info</span>
            <span>Review the scenario before consulting your advisors.</span>
          </div>
          <div class="flex w-full md:w-auto gap-3">
            <button id="change-scenario-btn" class="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-card-dark border border-border-dark hover:bg-white/5 text-white font-medium transition-colors">
              <span class="material-symbols-outlined text-[20px]">swap_horiz</span>
              Change Scenario
            </button>
            <button id="consult-btn" class="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold shadow-lg shadow-blue-900/20 transition-all">
              <span>Consult Advisors</span>
              <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  document.getElementById('back-btn')?.addEventListener('click', () => {
    updateState({ currentScenario: null });
    renderScenarioBriefing(container);
  });

  document.getElementById('abort-btn')?.addEventListener('click', () => {
    updateState({ currentScenario: null, agents: [], agentOpinions: [] });
    navigate('welcome');
  });

  document.getElementById('change-scenario-btn')?.addEventListener('click', () => {
    updateState({ currentScenario: null });
    renderScenarioBriefing(container);
  });

  document.getElementById('consult-btn')?.addEventListener('click', () => {
    const { settings } = getState();
    const agents = generateAgents(settings.agentCount, settings.difficulty);
    updateState({ agents, agentOpinions: [] });
    navigate('deliberation');
  });
}

function getDifficultyClass(difficulty: string): string {
  switch (difficulty) {
    case 'easy': return 'bg-green-500/20 text-green-400';
    case 'medium': return 'bg-amber-500/20 text-amber-400';
    case 'hard': return 'bg-red-500/20 text-red-400';
    default: return 'bg-slate-500/20 text-slate-400';
  }
}

function getDifficultyChipClass(difficulty: string): string {
  switch (difficulty) {
    case 'easy': return 'bg-green-500/20 border border-green-500/30 text-green-400';
    case 'medium': return 'bg-amber-500/20 border border-amber-500/30 text-amber-400';
    case 'hard': return 'bg-red-500/20 border border-red-500/30 text-red-400';
    default: return 'bg-slate-500/20 border border-slate-500/30 text-slate-400';
  }
}

function getDifficultyIcon(difficulty: string): string {
  switch (difficulty) {
    case 'easy': return 'sentiment_satisfied';
    case 'medium': return 'warning';
    case 'hard': return 'local_fire_department';
    default: return 'help';
  }
}

function getDifficultyLabel(value: number): string {
  if (value < 25) return 'Easy';
  if (value < 50) return 'Medium';
  if (value < 75) return 'Hard';
  return 'Extreme';
}
