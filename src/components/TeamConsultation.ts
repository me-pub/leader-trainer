// Team Consultation Screen Component

import { navigate, getState, updateState } from '../main';
import type { Agent, AgentOpinion } from '../types';
import { getAlignmentDisplay } from '../agents/AgentSystem';
import { generateAgentOpinion } from '../services/AIService';

export async function renderTeamConsultation(container: HTMLElement): Promise<void> {
  const { currentScenario, agents, agentOpinions, settings } = getState();

  if (!currentScenario) {
    navigate('scenario');
    return;
  }

  // Render initial structure
  container.innerHTML = `
    <div class="min-h-screen flex bg-background-dark">
      <!-- Sidebar -->
      <aside class="w-20 lg:w-64 flex flex-col justify-between border-r border-border-dark bg-card-dark shrink-0 transition-all duration-300">
        <div class="flex flex-col gap-6 p-4">
          <!-- Branding -->
          <div class="flex items-center gap-3">
            <div class="size-10 shrink-0 rounded-full bg-primary/20 text-primary flex items-center justify-center">
              <span class="material-symbols-outlined">psychology</span>
            </div>
            <div class="hidden lg:flex flex-col overflow-hidden">
              <h1 class="text-sm font-bold leading-tight truncate text-white">Leader</h1>
              <p class="text-text-secondary text-xs font-medium truncate">Decision Console</p>
            </div>
          </div>

          <!-- Navigation -->
          <nav class="flex flex-col gap-2">
            <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary">
              <span class="material-symbols-outlined">description</span>
              <span class="hidden lg:block text-sm font-medium">Scenario</span>
            </div>
            <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary">
              <span class="material-symbols-outlined">groups</span>
              <span class="hidden lg:block text-sm font-bold">Consultation</span>
            </div>
            <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary opacity-50">
              <span class="material-symbols-outlined">gavel</span>
              <span class="hidden lg:block text-sm font-medium">Decision</span>
            </div>
            <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary opacity-50">
              <span class="material-symbols-outlined">balance</span>
              <span class="hidden lg:block text-sm font-medium">Judgment</span>
            </div>
          </nav>
        </div>

        <!-- Settings Link -->
        <div class="p-4">
          <button id="settings-btn" class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:bg-white/5 transition-colors w-full">
            <span class="material-symbols-outlined">settings</span>
            <span class="hidden lg:block text-sm font-medium">Settings</span>
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto relative flex flex-col">
        <div class="container mx-auto max-w-7xl p-4 lg:p-8 flex flex-col gap-6">
          <!-- Header -->
          <header class="flex flex-wrap items-end justify-between gap-4 border-b border-border-dark pb-6">
            <div class="flex flex-col gap-1">
              <div class="flex items-center gap-2 text-primary font-medium text-sm">
                <span class="material-symbols-outlined text-lg animate-pulse">radio_button_checked</span>
                <span>Consulting Advisors</span>
              </div>
              <h2 class="text-3xl font-black tracking-tight text-white">${currentScenario.title}</h2>
            </div>
            <div class="flex items-center gap-3">
              <button id="abort-btn" class="flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-sm transition-colors border border-red-500/20">
                <span class="material-symbols-outlined text-lg">close</span>
                <span class="truncate hidden sm:inline">Abort</span>
              </button>
              <button id="decide-btn" class="flex items-center justify-center gap-2 h-10 px-6 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed" ${agentOpinions.length < agents.length ? 'disabled' : ''}>
                <span class="material-symbols-outlined text-lg">gavel</span>
                <span class="truncate">Make Decision</span>
              </button>
            </div>
          </header>

          <!-- Scenario Summary -->
          <div class="group relative overflow-hidden rounded-xl bg-card-dark shadow-sm ring-1 ring-border-dark">
            <div class="p-6 flex flex-col gap-3">
              <div class="flex items-center gap-2 mb-2">
                <span class="bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">${currentScenario.category}</span>
                <span class="text-text-secondary text-xs font-medium">${currentScenario.constraints.timeframe}</span>
              </div>
              <p class="text-text-secondary text-base leading-relaxed">${currentScenario.description}</p>
            </div>
          </div>

          <!-- Agent Grid Heading -->
          <div class="flex items-center justify-between mt-4">
            <h3 class="text-xl font-bold flex items-center gap-2 text-white">
              <span class="material-symbols-outlined text-text-secondary">psychology</span>
              Advisor Council
              <span class="text-text-secondary text-sm font-normal ml-2">(${agentOpinions.length}/${agents.length} responded)</span>
            </h3>
          </div>

          <!-- Agent Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-10" id="agent-grid">
            ${agents.map(agent => renderAgentCard(agent, agentOpinions.find(o => o.agentId === agent.id))).join('')}
          </div>
        </div>
      </main>
    </div>
  `;

  // Event listeners
  document.getElementById('settings-btn')?.addEventListener('click', () => navigate('settings'));
  document.getElementById('abort-btn')?.addEventListener('click', () => {
    updateState({ currentScenario: null, agents: [], agentOpinions: [] });
    navigate('welcome');
  });
  document.getElementById('decide-btn')?.addEventListener('click', () => navigate('decision'));

  // Generate opinions if not already done
  if (agentOpinions.length < agents.length) {
    await generateAllOpinions(container, agents, agentOpinions);
  }
}

async function generateAllOpinions(
  container: HTMLElement,
  agents: Agent[],
  existingOpinions: AgentOpinion[]
): Promise<void> {
  const { currentScenario } = getState();
  if (!currentScenario) return;

  const opinions: AgentOpinion[] = [...existingOpinions];

  for (const agent of agents) {
    if (opinions.some(o => o.agentId === agent.id)) continue;

    // Update loading state for this agent
    updateAgentCardLoading(agent.id);

    try {
      const opinion = await generateAgentOpinion(agent, currentScenario);
      opinions.push(opinion);

      // Update state and UI
      updateState({ agentOpinions: opinions });
      updateAgentCard(agent, opinion);
      updateProgress(opinions.length, agents.length);
    } catch (error) {
      console.error('Error generating opinion for agent:', agent.id, error);
    }

    // Small delay between API calls
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  // Enable decide button
  const decideBtn = document.getElementById('decide-btn');
  if (decideBtn) {
    decideBtn.removeAttribute('disabled');
  }
}

function renderAgentCard(agent: Agent, opinion?: AgentOpinion): string {
  const { label, color } = getAlignmentDisplay(agent.alignment);
  const colorClasses = getColorClasses(color);

  return `
    <div class="agent-card flex flex-col bg-card-dark rounded-xl shadow-sm ring-1 ring-border-dark overflow-hidden hover:ring-primary/50 transition-all duration-300" data-agent-id="${agent.id}">
      <div class="p-4 flex items-start justify-between border-b border-border-dark/50">
        <div class="flex items-center gap-3">
          <div class="size-10 rounded-lg bg-${color}-500/20 flex items-center justify-center">
            <span class="material-symbols-outlined text-${color}-500">${agent.icon}</span>
          </div>
          <div>
            <h4 class="font-bold text-sm text-white">${agent.name}</h4>
            <p class="text-xs text-text-secondary">${agent.role}</p>
          </div>
        </div>
        <div class="flex items-center justify-center size-8 rounded-full bg-slate-800 text-text-secondary">
          <span class="material-symbols-outlined text-lg">${agent.icon}</span>
        </div>
      </div>
      
      <div class="px-4 py-3 ${colorClasses.bg} border-b ${colorClasses.border} flex items-center justify-between">
        <span class="text-[10px] uppercase font-bold tracking-wider ${colorClasses.text}">${label}</span>
        ${opinion ? `
          <span class="text-[10px] font-medium px-2 py-0.5 rounded ${getStanceClasses(opinion.stance)}">${getStanceLabel(opinion.stance)}</span>
        ` : `
          <span class="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-400">Thinking...</span>
        `}
      </div>
      
      <div class="p-4 flex-1 flex flex-col gap-4 min-h-[120px]" id="opinion-${agent.id}">
        ${opinion ? `
          <p class="text-sm text-slate-300 leading-relaxed">"${opinion.opinion}"</p>
          <p class="text-xs text-primary font-medium mt-auto">Suggests: ${opinion.suggestedAction}</p>
        ` : `
          <div class="flex items-center justify-center h-full">
            <div class="flex items-center gap-2 text-text-secondary">
              <span class="material-symbols-outlined animate-spin">sync</span>
              <span class="text-sm">Analyzing scenario...</span>
            </div>
          </div>
        `}
      </div>
    </div>
  `;
}

function updateAgentCardLoading(agentId: string): void {
  const opinionEl = document.getElementById(`opinion-${agentId}`);
  if (opinionEl) {
    opinionEl.innerHTML = `
      <div class="flex items-center justify-center h-full">
        <div class="flex items-center gap-2 text-text-secondary">
          <span class="material-symbols-outlined animate-spin">sync</span>
          <span class="text-sm">Forming opinion...</span>
        </div>
      </div>
    `;
  }
}

function updateAgentCard(agent: Agent, opinion: AgentOpinion): void {
  const card = document.querySelector(`[data-agent-id="${agent.id}"]`);
  if (!card) return;

  const { label, color } = getAlignmentDisplay(agent.alignment);
  const colorClasses = getColorClasses(color);

  // Update stance badge
  const alignmentBar = card.querySelector(`div[class*="${colorClasses.bg}"]`);
  if (alignmentBar) {
    const stanceSpan = alignmentBar.querySelector('span:last-child');
    if (stanceSpan) {
      stanceSpan.className = `text-[10px] font-medium px-2 py-0.5 rounded ${getStanceClasses(opinion.stance)}`;
      stanceSpan.textContent = getStanceLabel(opinion.stance);
    }
  }

  // Update opinion content
  const opinionEl = document.getElementById(`opinion-${agent.id}`);
  if (opinionEl) {
    opinionEl.innerHTML = `
      <p class="text-sm text-slate-300 leading-relaxed fade-in">"${opinion.opinion}"</p>
      <p class="text-xs text-primary font-medium mt-auto fade-in fade-in-delay-1">Suggests: ${opinion.suggestedAction}</p>
    `;
  }
}

function updateProgress(current: number, total: number): void {
  const header = document.querySelector('h3.text-xl');
  if (header) {
    const span = header.querySelector('span.text-text-secondary.text-sm');
    if (span) {
      span.textContent = `(${current}/${total} responded)`;
    }
  }
}

function getColorClasses(color: string): { bg: string; border: string; text: string } {
  const colorMap: Record<string, { bg: string; border: string; text: string }> = {
    emerald: { bg: 'bg-emerald-500/5', border: 'border-emerald-500/10', text: 'text-emerald-400' },
    blue: { bg: 'bg-blue-500/5', border: 'border-blue-500/10', text: 'text-blue-400' },
    amber: { bg: 'bg-amber-500/5', border: 'border-amber-500/10', text: 'text-amber-400' },
    indigo: { bg: 'bg-indigo-500/5', border: 'border-indigo-500/10', text: 'text-indigo-400' },
    slate: { bg: 'bg-slate-500/5', border: 'border-slate-500/10', text: 'text-slate-400' },
    yellow: { bg: 'bg-yellow-500/5', border: 'border-yellow-500/10', text: 'text-yellow-400' },
    purple: { bg: 'bg-purple-500/5', border: 'border-purple-500/10', text: 'text-purple-400' },
    red: { bg: 'bg-red-500/5', border: 'border-red-500/10', text: 'text-red-400' },
    gray: { bg: 'bg-gray-500/5', border: 'border-gray-500/10', text: 'text-gray-400' },
  };
  return colorMap[color] || colorMap.slate;
}

function getStanceClasses(stance: AgentOpinion['stance']): string {
  switch (stance) {
    case 'support': return 'bg-emerald-900/30 text-emerald-300';
    case 'oppose': return 'bg-red-900/30 text-red-300';
    case 'hesitant': return 'bg-amber-900/30 text-amber-300';
    default: return 'bg-slate-800 text-slate-300';
  }
}

function getStanceLabel(stance: AgentOpinion['stance']): string {
  switch (stance) {
    case 'support': return 'Supports';
    case 'oppose': return 'Opposes';
    case 'hesitant': return 'Hesitant';
    default: return 'Neutral';
  }
}
