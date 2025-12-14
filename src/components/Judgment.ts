// Judgment and Consequences Screen Component

import { navigate, getState, updateState } from '../main';
import { evaluateDecision, generateConsequences } from '../services/AIService';

export async function renderJudgment(container: HTMLElement): Promise<void> {
    const { currentScenario, decision, agents, agentOpinions, evaluation, consequences } = getState();

    if (!currentScenario || !decision) {
        navigate('decision');
        return;
    }

    // Show loading state initially
    if (!evaluation) {
        renderLoading(container);

        try {
            // Generate evaluation and consequences
            const newEvaluation = await evaluateDecision(currentScenario, decision, agents, agentOpinions);
            updateState({ evaluation: newEvaluation });

            const newConsequences = await generateConsequences(currentScenario, decision, newEvaluation);
            updateState({ consequences: newConsequences });

            // Re-render with results
            await renderJudgment(container);
        } catch (error) {
            console.error('Error generating evaluation:', error);
        }
        return;
    }

    // Get decision text
    const decisionText = decision.customDecision ||
        currentScenario.options.find(o => o.id === decision.selectedOptionId)?.label ||
        'Custom Decision';

    const verdictColors: Record<string, { bg: string; text: string; icon: string }> = {
        excellent: { bg: 'bg-green-500/10 border-green-500/20', text: 'text-green-400', icon: 'thumb_up' },
        good: { bg: 'bg-blue-500/10 border-blue-500/20', text: 'text-blue-400', icon: 'check_circle' },
        mixed: { bg: 'bg-amber-500/10 border-amber-500/20', text: 'text-amber-400', icon: 'warning' },
        poor: { bg: 'bg-red-500/10 border-red-500/20', text: 'text-red-400', icon: 'error' },
        catastrophic: { bg: 'bg-red-500/10 border-red-500/20', text: 'text-red-500', icon: 'dangerous' },
    };

    const verdictStyle = verdictColors[evaluation.verdict] || verdictColors.mixed;

    container.innerHTML = `
    <div class="min-h-screen flex flex-col bg-background-dark">
      <!-- Top Navigation -->
      <header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-border-dark bg-background-dark/90 backdrop-blur-md px-10 py-3">
        <div class="flex items-center gap-4 text-white">
          <div class="size-6 text-primary">
            <span class="material-symbols-outlined text-2xl">balance</span>
          </div>
          <h2 class="text-lg font-bold leading-tight tracking-[-0.015em]">LeaderSim AI</h2>
        </div>
        <div class="flex flex-1 justify-end gap-8">
          <div class="hidden md:flex items-center gap-9">
            <button id="home-btn" class="text-sm font-medium leading-normal hover:text-primary transition-colors text-text-secondary">Dashboard</button>
          </div>
        </div>
      </header>

      <div class="flex flex-col flex-1 max-w-[1280px] mx-auto w-full px-4 md:px-10 py-8 gap-8">
        <!-- Header & Main Actions -->
        <div class="flex flex-wrap justify-between items-end gap-4 border-b border-border-dark pb-6">
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-3">
              <span class="px-2 py-1 rounded ${verdictStyle.bg} ${verdictStyle.text} text-xs font-bold uppercase tracking-wider border">
                ${evaluation.verdict.toUpperCase()}
              </span>
              <p class="text-text-secondary text-sm font-medium">${currentScenario.title}</p>
            </div>
            <h1 class="text-3xl md:text-4xl font-black leading-tight tracking-tight text-white">Verdict Delivered</h1>
          </div>
          <div class="flex gap-3">
            <button id="try-again-btn" class="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-card-dark border border-border-dark hover:bg-white/5 transition-colors text-sm font-bold text-white">
              <span class="material-symbols-outlined text-[18px]">replay</span>
              <span>Try Again</span>
            </button>
            <button id="next-btn" class="flex items-center justify-center gap-2 h-10 px-6 rounded-lg bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all text-sm font-bold">
              <span>Next Scenario</span>
              <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>

        <!-- Decision Recap Card -->
        <div class="w-full">
          <div class="flex flex-col md:flex-row items-stretch justify-between gap-6 rounded-xl bg-card-dark p-1 border border-border-dark shadow-sm">
            <div class="flex flex-col justify-center gap-3 p-5 flex-[2]">
              <div>
                <p class="text-text-secondary text-xs font-bold uppercase tracking-widest mb-1">Your Decision</p>
                <h3 class="text-xl font-bold leading-tight mb-2 text-white">${decisionText}</h3>
                <p class="text-slate-400 text-sm leading-relaxed">${decision.rationale}</p>
              </div>
            </div>
            <div class="w-full md:w-64 h-32 md:h-auto bg-gradient-to-br from-primary/20 via-purple-500/10 to-background-dark rounded-lg flex-none relative overflow-hidden flex items-center justify-center">
              <span class="material-symbols-outlined text-6xl text-primary/30">psychology</span>
              <div class="absolute bottom-3 left-3 text-white text-xs font-medium flex items-center gap-1">
                <span class="material-symbols-outlined text-[14px]">schedule</span>
                Confidence: ${decision.confidence}%
              </div>
            </div>
          </div>
        </div>

        <!-- Main Content Columns -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <!-- LEFT COLUMN: The Judge's Bench -->
          <div class="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
            <div class="bg-card-dark rounded-xl border border-border-dark shadow-sm overflow-hidden">
              <!-- Judge Header -->
              <div class="p-6 border-b border-border-dark bg-gradient-to-b from-transparent to-background-dark/50">
                <div class="flex items-center gap-4 mb-6">
                  <div class="relative">
                    <div class="size-16 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(19,91,236,0.3)]">
                      <span class="material-symbols-outlined text-3xl text-white">gavel</span>
                    </div>
                    <div class="absolute -bottom-1 -right-1 bg-green-500 size-4 border-2 border-card-dark rounded-full"></div>
                  </div>
                  <div class="flex flex-col">
                    <h3 class="text-lg font-bold text-white">AI Magistrate</h3>
                    <p class="text-text-secondary text-xs font-mono">Evaluation Complete</p>
                  </div>
                </div>

                <!-- Verdict Chip -->
                <div class="flex items-center gap-2 mb-4">
                  <div class="flex items-center gap-2 px-3 py-1.5 rounded-full ${verdictStyle.bg} border">
                    <span class="material-symbols-outlined ${verdictStyle.text} text-[18px]">${verdictStyle.icon}</span>
                    <span class="${verdictStyle.text} text-sm font-bold uppercase tracking-wide">Verdict: ${evaluation.verdict}</span>
                  </div>
                </div>

                <!-- Evaluation Summary -->
                <div class="bg-background-dark p-4 rounded-lg border border-border-dark relative">
                  <span class="material-symbols-outlined absolute top-3 left-3 text-slate-700 text-2xl">format_quote</span>
                  <p class="text-sm font-medium leading-relaxed pl-6 pt-1 text-slate-300">${evaluation.summary}</p>
                </div>
              </div>

              <!-- Scorecards -->
              <div class="p-6 flex flex-col gap-5">
                <h4 class="text-xs font-bold uppercase text-text-secondary tracking-wider mb-1">Performance Analysis</h4>
                
                ${renderScoreBar('Fiscal Responsibility', evaluation.scores.fiscalResponsibility)}
                ${renderScoreBar('Ethical Compliance', evaluation.scores.ethicalCompliance)}
                ${renderScoreBar('Public Perception', evaluation.scores.publicPerception)}
                ${renderScoreBar('Leadership Style', evaluation.scores.leadershipStyle)}
              </div>

              <!-- Strengths & Weaknesses -->
              <div class="p-6 border-t border-border-dark grid grid-cols-2 gap-4">
                <div>
                  <h4 class="text-xs font-bold uppercase text-green-400 tracking-wider mb-3">Strengths</h4>
                  <ul class="flex flex-col gap-2">
                    ${evaluation.strengths.map(s => `
                      <li class="text-sm text-slate-300 flex items-start gap-2">
                        <span class="material-symbols-outlined text-green-500 text-sm mt-0.5">check</span>
                        ${s}
                      </li>
                    `).join('')}
                  </ul>
                </div>
                <div>
                  <h4 class="text-xs font-bold uppercase text-red-400 tracking-wider mb-3">Weaknesses</h4>
                  <ul class="flex flex-col gap-2">
                    ${evaluation.weaknesses.map(w => `
                      <li class="text-sm text-slate-300 flex items-start gap-2">
                        <span class="material-symbols-outlined text-red-500 text-sm mt-0.5">close</span>
                        ${w}
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT COLUMN: Consequences Feed -->
          <div class="lg:col-span-7 flex flex-col gap-6">
            ${consequences ? `
              <!-- Impact Metrics Grid -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div class="bg-card-dark p-4 rounded-xl border border-border-dark shadow-sm flex flex-col gap-1">
                  <p class="text-xs text-text-secondary font-medium uppercase">Budget</p>
                  <div class="flex items-baseline gap-1">
                    <span class="text-xl font-bold text-white">${consequences.metrics.budget.value}</span>
                    <span class="material-symbols-outlined ${consequences.metrics.budget.positive ? 'text-green-500' : 'text-red-500'} text-xs">
                      ${consequences.metrics.budget.positive ? 'arrow_upward' : 'arrow_downward'}
                    </span>
                  </div>
                  <p class="text-xs ${consequences.metrics.budget.positive ? 'text-green-500' : 'text-red-500'} font-medium">${consequences.metrics.budget.change}</p>
                </div>
                <div class="bg-card-dark p-4 rounded-xl border border-border-dark shadow-sm flex flex-col gap-1">
                  <p class="text-xs text-text-secondary font-medium uppercase">Trust</p>
                  <div class="flex items-baseline gap-1">
                    <span class="text-xl font-bold text-white">${consequences.metrics.trust.value}</span>
                    <span class="material-symbols-outlined ${consequences.metrics.trust.positive ? 'text-green-500' : 'text-red-500'} text-xs">
                      ${consequences.metrics.trust.positive ? 'arrow_upward' : 'arrow_downward'}
                    </span>
                  </div>
                  <p class="text-xs ${consequences.metrics.trust.positive ? 'text-green-500' : 'text-red-500'} font-medium">${consequences.metrics.trust.change}</p>
                </div>
                <div class="bg-card-dark p-4 rounded-xl border border-border-dark shadow-sm flex flex-col gap-1">
                  <p class="text-xs text-text-secondary font-medium uppercase">Morale</p>
                  <div class="flex items-baseline gap-1">
                    <span class="text-xl font-bold text-white">${consequences.metrics.morale.value}</span>
                  </div>
                  <p class="text-xs text-text-secondary font-medium">${consequences.metrics.morale.change}</p>
                </div>
                <div class="bg-card-dark p-4 rounded-xl border border-border-dark shadow-sm flex flex-col gap-1">
                  <p class="text-xs text-text-secondary font-medium uppercase">Risk</p>
                  <div class="flex items-baseline gap-1">
                    <span class="text-xl font-bold text-white">${consequences.metrics.risk.value}</span>
                    <span class="material-symbols-outlined text-amber-500 text-xs">warning</span>
                  </div>
                  <p class="text-xs text-amber-500 font-medium">${consequences.metrics.risk.level}</p>
                </div>
              </div>

              <!-- Timeline Section -->
              <div class="bg-card-dark p-6 rounded-xl border border-border-dark shadow-sm">
                <h3 class="text-lg font-bold mb-6 flex items-center gap-2 text-white">
                  <span class="material-symbols-outlined text-primary">timeline</span>
                  Consequence Timeline
                </h3>
                <div class="relative pl-4 space-y-8 before:absolute before:left-[27px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border-dark">
                  ${renderTimelineEvent(consequences.immediate, 'bolt', 'blue')}
                  ${renderTimelineEvent(consequences.shortTerm, 'calendar_today', 'slate')}
                  ${renderTimelineEvent(consequences.longTerm, 'gavel', consequences.longTerm.type === 'positive' ? 'green' : 'red')}
                </div>
              </div>

              <!-- Historical Outcome (if available) -->
              ${currentScenario.historicalOutcome ? `
                <div class="bg-card-dark p-6 rounded-xl border border-primary/30 shadow-sm">
                  <h3 class="text-lg font-bold mb-4 flex items-center gap-2 text-white">
                    <span class="material-symbols-outlined text-primary">history_edu</span>
                    Historical Outcome
                  </h3>
                  <p class="text-text-secondary text-sm leading-relaxed">${currentScenario.historicalOutcome}</p>
                </div>
              ` : ''}

              <!-- Stakeholder Reactions -->
              ${consequences.stakeholderReactions.length > 0 ? `
                <div class="flex flex-col gap-4">
                  <h3 class="text-sm font-bold uppercase text-text-secondary tracking-wider px-2">Stakeholder Reactions</h3>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${consequences.stakeholderReactions.map(r => `
                      <div class="bg-card-dark p-4 rounded-xl border border-border-dark shadow-sm flex items-start gap-3">
                        <div class="size-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                          <span class="material-symbols-outlined text-primary">person</span>
                        </div>
                        <div>
                          <p class="text-xs font-bold text-white mb-0.5">${r.name}</p>
                          <p class="text-xs italic text-text-secondary">${r.reaction}</p>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;

    // Event listeners
    document.getElementById('home-btn')?.addEventListener('click', () => {
        resetSimulation();
        navigate('welcome');
    });

    document.getElementById('try-again-btn')?.addEventListener('click', () => {
        // Reset decision-related state but keep scenario
        updateState({
            decision: null,
            evaluation: null,
            consequences: null,
            agentOpinions: []
        });
        navigate('deliberation');
    });

    document.getElementById('next-btn')?.addEventListener('click', () => {
        resetSimulation();
        navigate('scenario');
    });
}

function renderLoading(container: HTMLElement): void {
    container.innerHTML = `
    <div class="min-h-screen flex flex-col items-center justify-center bg-background-dark">
      <div class="flex flex-col items-center gap-6">
        <div class="relative">
          <div class="size-24 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
            <span class="material-symbols-outlined text-5xl text-primary animate-bounce">gavel</span>
          </div>
          <div class="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping"></div>
        </div>
        <h2 class="text-2xl font-bold text-white">The Judge is Deliberating...</h2>
        <p class="text-text-secondary text-center max-w-md">Analyzing your decision based on fiscal responsibility, ethical compliance, public perception, and leadership style.</p>
        <div class="flex items-center gap-2 text-primary">
          <span class="material-symbols-outlined animate-spin">sync</span>
          <span class="text-sm font-medium">Processing evaluation...</span>
        </div>
      </div>
    </div>
  `;
}

function renderScoreBar(label: string, score: number): string {
    const color = score >= 70 ? 'green' : score >= 40 ? 'amber' : 'red';
    return `
    <div class="space-y-2">
      <div class="flex justify-between text-sm">
        <span class="font-medium text-white">${label}</span>
        <span class="text-${color}-500 font-bold">${score}/100</span>
      </div>
      <div class="h-2 w-full bg-border-dark rounded-full overflow-hidden">
        <div class="h-full bg-${color}-500 rounded-full transition-all duration-1000" style="width: ${score}%"></div>
      </div>
    </div>
  `;
}

function renderTimelineEvent(event: { timeframe: string; title: string; description: string; type: string }, icon: string, color: string): string {
    return `
    <div class="relative flex items-start gap-4">
      <div class="z-10 flex items-center justify-center size-6 rounded-full bg-${color}-500/20 border-2 border-${color}-500 text-${color}-400 shrink-0 mt-0.5">
        <span class="material-symbols-outlined text-[14px]">${icon}</span>
      </div>
      <div class="flex flex-col gap-1">
        <span class="text-xs font-bold text-${color}-400 uppercase tracking-wide">${event.timeframe}</span>
        <p class="text-sm font-bold text-white">${event.title}</p>
        <p class="text-sm text-text-secondary">${event.description}</p>
      </div>
    </div>
  `;
}

function resetSimulation(): void {
    updateState({
        currentScenario: null,
        agents: [],
        agentOpinions: [],
        decision: null,
        evaluation: null,
        consequences: null,
    });
}
