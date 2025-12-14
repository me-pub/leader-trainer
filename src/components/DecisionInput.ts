// Decision Input Screen Component

import { navigate, getState, updateState } from '../main';
import type { Decision } from '../types';

export function renderDecisionInput(container: HTMLElement): void {
  const { currentScenario, agents, agentOpinions } = getState();

  if (!currentScenario) {
    navigate('scenario');
    return;
  }

  // Group opinions by stance
  const supportingAgents = agents.filter(a =>
    agentOpinions.find(o => o.agentId === a.id)?.stance === 'support'
  );
  const opposingAgents = agents.filter(a =>
    agentOpinions.find(o => o.agentId === a.id)?.stance === 'oppose'
  );

  container.innerHTML = `
    <div class="min-h-screen flex flex-col bg-background-dark">
      <!-- TopNavBar -->
      <header class="flex items-center justify-between whitespace-nowrap border-b border-border-dark bg-background-dark px-6 lg:px-10 py-3 sticky top-0 z-50">
        <div class="flex items-center gap-4 text-white">
          <div class="size-8 flex items-center justify-center text-primary">
            <span class="material-symbols-outlined text-3xl">psychology</span>
          </div>
          <h2 class="text-lg font-bold leading-tight tracking-[-0.015em]">LeaderSim AI</h2>
        </div>
        <div class="flex flex-1 justify-end gap-8">
          <div class="hidden md:flex items-center gap-9">
            <button id="back-btn" class="text-text-secondary hover:text-primary text-sm font-medium leading-normal transition-colors flex items-center gap-1">
              <span class="material-symbols-outlined text-lg">arrow_back</span>
              Back to Advisors
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1 flex justify-center py-8 px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col max-w-[800px] w-full flex-1 gap-8">
          <!-- Page Heading -->
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-2 mb-2">
              <span class="flex items-center justify-center size-6 rounded-full bg-primary/20 text-primary text-xs font-bold">3</span>
              <span class="text-xs font-medium text-primary uppercase tracking-wider">Phase: Decision</span>
            </div>
            <h1 class="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Make Your Decision</h1>
            <p class="text-text-secondary text-lg font-normal leading-normal">
              Based on the scenario and advisor feedback, choose your course of action.
            </p>
          </div>

          <!-- Scenario Recap Accordion -->
          <div class="flex flex-col gap-3">
            <details class="flex flex-col rounded-xl border border-border-dark bg-card-dark px-5 py-3 group shadow-sm" open>
              <summary class="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                <div class="flex items-center gap-3">
                  <span class="material-symbols-outlined text-primary">article</span>
                  <p class="text-white text-base font-semibold leading-normal">Scenario: ${currentScenario.title}</p>
                </div>
                <span class="material-symbols-outlined text-text-secondary group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <div class="pt-2 pb-4 border-t border-border-dark mt-2">
                <p class="text-text-secondary text-sm leading-relaxed">${currentScenario.description}</p>
              </div>
            </details>
          </div>

          <!-- Advisor Intel Chips -->
          <div class="flex flex-col gap-3">
            <p class="text-xs font-bold uppercase tracking-wider text-text-secondary pl-1">Advisor Summary</p>
            <div class="flex gap-3 flex-wrap">
              ${supportingAgents.length > 0 ? `
                <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full border border-green-500/30 bg-green-500/10 px-4">
                  <span class="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                  <p class="text-green-500 text-xs font-bold leading-normal">${supportingAgents.length} Support</p>
                </div>
              ` : ''}
              ${opposingAgents.length > 0 ? `
                <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full border border-red-500/30 bg-red-500/10 px-4">
                  <span class="material-symbols-outlined text-red-500 text-[18px]">cancel</span>
                  <p class="text-red-500 text-xs font-bold leading-normal">${opposingAgents.length} Oppose</p>
                </div>
              ` : ''}
              <div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-800 px-4">
                <span class="material-symbols-outlined text-text-secondary text-[18px]">groups</span>
                <p class="text-slate-300 text-xs font-medium leading-normal">${agents.length} Total Advisors</p>
              </div>
            </div>
          </div>

          <!-- Option Selection -->
          <div class="flex flex-col gap-4">
            <label class="text-white text-lg font-bold">Choose an Option</label>
            <div class="flex flex-col gap-3">
              ${currentScenario.options.map((opt, i) => `
                <label class="option-card flex items-start gap-4 p-4 rounded-xl border border-border-dark bg-card-dark hover:border-primary/50 cursor-pointer transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/10">
                  <input type="radio" name="option" value="${opt.id}" class="mt-1 w-4 h-4 text-primary bg-transparent border-border-dark focus:ring-primary focus:ring-offset-0 focus:ring-offset-background-dark" />
                  <div class="flex-1">
                    <div class="flex items-center gap-2 mb-1">
                      <span class="size-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center">${i + 1}</span>
                      <span class="text-white font-bold">${opt.label}</span>
                    </div>
                    <p class="text-text-secondary text-sm leading-relaxed">${opt.description}</p>
                  </div>
                </label>
              `).join('')}
            </div>
          </div>

          <!-- Custom Decision Alternative -->
          <div class="flex flex-col gap-2">
            <div class="flex justify-between items-end pb-2">
              <label class="text-white text-lg font-bold" for="custom-decision">Or Write Your Own Decision</label>
            </div>
            <textarea 
              id="custom-decision"
              class="w-full resize-none rounded-xl text-white border-0 bg-card-dark ring-1 ring-border-dark focus:ring-2 focus:ring-primary min-h-[120px] p-4 text-base font-normal leading-relaxed placeholder:text-slate-600 transition-all"
              placeholder="Describe an alternative approach not listed above..."
            ></textarea>
          </div>

          <!-- Decision Rationale -->
          <div class="flex flex-col gap-2">
            <div class="flex justify-between items-end pb-2">
              <label class="text-white text-lg font-bold" for="rationale">Decision Rationale *</label>
            </div>
            <textarea 
              id="rationale"
              class="w-full resize-none rounded-xl text-white border-0 bg-card-dark ring-1 ring-border-dark focus:ring-2 focus:ring-primary min-h-[150px] p-4 text-base font-normal leading-relaxed placeholder:text-slate-600 transition-all"
              placeholder="Explain why you're making this decision. Consider the trade-offs, stakeholder impacts, and long-term consequences..."
            ></textarea>
            <p class="text-text-secondary text-sm mt-1">The AI Judge evaluates clarity, foresight, and ethical reasoning.</p>
          </div>

          <!-- Confidence Slider -->
          <div class="flex flex-col gap-4 py-4 rounded-xl border border-border-dark bg-card-dark px-6">
            <div class="flex justify-between items-center">
              <label class="text-white text-base font-bold">Confidence Level</label>
              <span class="text-primary font-bold text-xl" id="confidence-display">70%</span>
            </div>
            <div class="relative w-full h-6 flex items-center">
              <input 
                type="range" 
                id="confidence" 
                min="0" 
                max="100" 
                value="70"
                class="w-full bg-transparent appearance-none z-20 focus:outline-none cursor-pointer"
              />
              <div class="absolute top-1/2 left-0 w-full h-1 bg-slate-700 rounded -translate-y-1/2 z-10"></div>
              <div class="absolute top-1/2 left-0 w-[70%] h-1 bg-primary rounded -translate-y-1/2 z-10" id="confidence-fill"></div>
            </div>
            <p class="text-text-secondary text-xs">How confident are you in this decision's success?</p>
          </div>

          <!-- Action Footer -->
          <div class="flex flex-col items-center gap-6 mt-4 pb-12">
            <div class="flex gap-4 w-full sm:w-auto">
              <button id="back-advisors-btn" class="flex-1 sm:flex-none px-6 py-4 rounded-lg border border-border-dark text-slate-300 font-bold hover:bg-white/5 transition-colors">
                Back to Advisors
              </button>
              <button id="submit-btn" class="flex-1 sm:flex-none bg-primary hover:bg-blue-600 text-white px-12 py-4 rounded-lg font-bold text-lg shadow-lg shadow-blue-900/20 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3">
                <span>Submit Decision</span>
                <span class="material-symbols-outlined">gavel</span>
              </button>
            </div>
            <p class="text-text-secondary text-xs text-center max-w-md">
              Your decision will be submitted to the AI Judge for evaluation. The consequences will be revealed based on your choice.
            </p>
          </div>
        </div>
      </main>
    </div>
  `;

  // Event listeners
  setupEventListeners();
}

function setupEventListeners(): void {
  // Back buttons
  document.getElementById('back-btn')?.addEventListener('click', () => navigate('deliberation'));
  document.getElementById('back-advisors-btn')?.addEventListener('click', () => navigate('deliberation'));

  // Confidence slider
  document.getElementById('confidence')?.addEventListener('input', (e) => {
    const value = (e.target as HTMLInputElement).value;
    const display = document.getElementById('confidence-display');
    const fill = document.getElementById('confidence-fill');
    if (display) display.textContent = `${value}%`;
    if (fill) fill.style.width = `${value}%`;
  });

  // Clear option selection when typing custom decision
  document.getElementById('custom-decision')?.addEventListener('input', (e) => {
    const value = (e.target as HTMLTextAreaElement).value;
    if (value.trim()) {
      document.querySelectorAll('input[name="option"]').forEach((input) => {
        (input as HTMLInputElement).checked = false;
      });
    }
  });

  // Submit button
  document.getElementById('submit-btn')?.addEventListener('click', () => {
    const selectedOption = document.querySelector('input[name="option"]:checked') as HTMLInputElement;
    const customDecision = (document.getElementById('custom-decision') as HTMLTextAreaElement).value;
    const rationale = (document.getElementById('rationale') as HTMLTextAreaElement).value;
    const confidence = parseInt((document.getElementById('confidence') as HTMLInputElement).value);

    // Validation
    if (!selectedOption && !customDecision.trim()) {
      alert('Please select an option or write a custom decision.');
      return;
    }

    if (!rationale.trim()) {
      alert('Please provide a rationale for your decision.');
      return;
    }

    const decision: Decision = {
      selectedOptionId: selectedOption?.value,
      customDecision: customDecision.trim(),
      rationale: rationale.trim(),
      confidence,
    };

    updateState({ decision });
    navigate('evaluation');
  });
}
