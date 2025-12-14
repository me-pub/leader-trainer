// LeaderSim AI - Leadership Decision Simulator
// Main Application Entry Point

import type { AppState, Phase } from './types';
import { renderWelcome } from './components/Welcome';
import { renderSettings } from './components/Settings';
import { renderScenarioBriefing } from './components/ScenarioBriefing';
import { renderTeamConsultation } from './components/TeamConsultation';
import { renderDecisionInput } from './components/DecisionInput';
import { renderJudgment } from './components/Judgment';
import { loadSettings, saveSettings } from './utils/storage';
import { scenarios } from './data/scenarios';

// Initialize application state
const defaultState: AppState = {
  phase: 'welcome',
  settings: loadSettings() || {
    apiUrl: '',
    apiKey: '',
    modelName: 'gpt-4',
    agentCount: 5,
    difficulty: 50,
  },
  currentScenario: null,
  agents: [],
  agentOpinions: [],
  decision: null,
  evaluation: null,
  consequences: null,
};

let state: AppState = { ...defaultState };

// Navigation function
export function navigate(phase: Phase): void {
  state.phase = phase;
  render();
}

// State update function
export function updateState(updates: Partial<AppState>): void {
  state = { ...state, ...updates };
  if (updates.settings) {
    saveSettings(state.settings);
  }
  render();
}

// Get current state
export function getState(): AppState {
  return state;
}

// Get scenarios
export function getScenarios() {
  return scenarios;
}

// Main render function
function render(): void {
  const app = document.getElementById('app');
  if (!app) return;

  switch (state.phase) {
    case 'welcome':
      renderWelcome(app);
      break;
    case 'settings':
      renderSettings(app);
      break;
    case 'scenario':
      renderScenarioBriefing(app);
      break;
    case 'deliberation':
      renderTeamConsultation(app);
      break;
    case 'decision':
      renderDecisionInput(app);
      break;
    case 'evaluation':
    case 'consequence':
      renderJudgment(app);
      break;
    default:
      renderWelcome(app);
  }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  render();
});

// Also render immediately if DOM is already ready
if (document.readyState !== 'loading') {
  render();
}
