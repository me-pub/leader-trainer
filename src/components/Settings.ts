// Settings Screen Component

import { navigate, getState, updateState } from '../main';
import type { Settings } from '../types';

export function renderSettings(container: HTMLElement): void {
  const { settings } = getState();

  container.innerHTML = `
    <div class="min-h-screen flex flex-col">
      <!-- Top Navigation -->
      <header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-border-dark bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm px-4 py-3 md:px-10">
        <div class="flex items-center gap-4">
          <button id="back-btn" class="size-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
            <span class="material-symbols-outlined text-slate-600 dark:text-white">arrow_back</span>
          </button>
          <div class="flex items-center gap-3">
            <div class="size-8 text-primary">
              <span class="material-symbols-outlined text-3xl">settings</span>
            </div>
            <h2 class="text-lg font-bold leading-tight tracking-[-0.015em] dark:text-white text-slate-900">Settings</h2>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1 flex justify-center py-8 px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col max-w-[600px] w-full gap-8">
          <!-- API Configuration -->
          <div class="flex flex-col gap-6">
            <div class="flex flex-col gap-2">
              <h1 class="text-3xl font-black text-slate-900 dark:text-white">API Configuration</h1>
              <p class="text-slate-500 dark:text-text-secondary">Configure your OpenAI-compatible API settings to enable AI-powered advisors and judge.</p>
            </div>

            <div class="flex flex-col gap-4 bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-border-dark p-6">
              <!-- API URL -->
              <div class="flex flex-col gap-2">
                <label class="text-sm font-bold text-slate-700 dark:text-white" for="api-url">
                  API URL
                </label>
                <input 
                  type="url" 
                  id="api-url" 
                  value="${settings.apiUrl || ''}"
                  placeholder="https://api.openai.com/v1"
                  class="w-full h-12 px-4 rounded-lg border-0 bg-slate-100 dark:bg-background-dark ring-1 ring-slate-200 dark:ring-border-dark focus:ring-2 focus:ring-primary text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all"
                />
                <span class="text-xs text-slate-500 dark:text-text-secondary">OpenAI, OpenRouter, or any compatible endpoint</span>
              </div>

              <!-- API Key -->
              <div class="flex flex-col gap-2">
                <label class="text-sm font-bold text-slate-700 dark:text-white" for="api-key">
                  API Key
                </label>
                <div class="relative">
                  <input 
                    type="password" 
                    id="api-key" 
                    value="${settings.apiKey || ''}"
                    placeholder="sk-..."
                    class="w-full h-12 px-4 pr-12 rounded-lg border-0 bg-slate-100 dark:bg-background-dark ring-1 ring-slate-200 dark:ring-border-dark focus:ring-2 focus:ring-primary text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all"
                  />
                  <button id="toggle-key" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                    <span class="material-symbols-outlined" id="key-icon">visibility</span>
                  </button>
                </div>
                <span class="text-xs text-slate-500 dark:text-text-secondary">Your key is stored locally and never sent to our servers</span>
              </div>

              <!-- Model Name -->
              <div class="flex flex-col gap-2">
                <label class="text-sm font-bold text-slate-700 dark:text-white" for="model-name">
                  Model Name
                </label>
                <input 
                  type="text" 
                  id="model-name" 
                  value="${settings.modelName || 'gpt-4'}"
                  placeholder="gpt-4"
                  class="w-full h-12 px-4 rounded-lg border-0 bg-slate-100 dark:bg-background-dark ring-1 ring-slate-200 dark:ring-border-dark focus:ring-2 focus:ring-primary text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all"
                />
                <span class="text-xs text-slate-500 dark:text-text-secondary">e.g., gpt-4, gpt-3.5-turbo, claude-3-opus</span>
              </div>
            </div>
          </div>

          <!-- Simulation Settings -->
          <div class="flex flex-col gap-6">
            <div class="flex flex-col gap-2">
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Simulation Settings</h2>
              <p class="text-slate-500 dark:text-text-secondary">Configure the AI advisor panel for your simulations.</p>
            </div>

            <div class="flex flex-col gap-6 bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-border-dark p-6">
              <!-- Agent Count -->
              <div class="flex flex-col gap-4">
                <div class="flex justify-between items-center">
                  <label class="text-sm font-bold text-slate-700 dark:text-white">Number of Advisors</label>
                  <span class="text-primary font-bold text-xl" id="agent-count-display">${settings.agentCount}</span>
                </div>
                <div class="relative w-full h-6 flex items-center">
                  <input 
                    type="range" 
                    id="agent-count" 
                    min="3" 
                    max="9" 
                    value="${settings.agentCount}"
                    class="w-full bg-transparent appearance-none z-20 focus:outline-none cursor-pointer"
                  />
                  <div class="absolute top-1/2 left-0 w-full h-1 bg-slate-300 dark:bg-slate-700 rounded -translate-y-1/2 z-10"></div>
                  <div class="absolute top-1/2 left-0 h-1 bg-primary rounded -translate-y-1/2 z-10" id="agent-count-fill" style="width: ${((settings.agentCount - 3) / 6) * 100}%"></div>
                </div>
                <div class="flex justify-between text-xs text-slate-500">
                  <span>3 (Quick)</span>
                  <span>9 (Thorough)</span>
                </div>
              </div>

              <!-- Difficulty -->
              <div class="flex flex-col gap-4">
                <div class="flex justify-between items-center">
                  <label class="text-sm font-bold text-slate-700 dark:text-white">Difficulty Level</label>
                  <span class="font-bold text-xl" id="difficulty-display" style="color: ${getDifficultyColor(settings.difficulty)}">${getDifficultyLabel(settings.difficulty)}</span>
                </div>
                <div class="relative w-full h-6 flex items-center">
                  <input 
                    type="range" 
                    id="difficulty" 
                    min="0" 
                    max="100" 
                    value="${settings.difficulty}"
                    class="w-full bg-transparent appearance-none z-20 focus:outline-none cursor-pointer"
                  />
                  <div class="absolute top-1/2 left-0 w-full h-1 bg-slate-300 dark:bg-slate-700 rounded -translate-y-1/2 z-10"></div>
                  <div class="absolute top-1/2 left-0 h-1 rounded -translate-y-1/2 z-10" id="difficulty-fill" style="width: ${settings.difficulty}%; background: ${getDifficultyColor(settings.difficulty)}"></div>
                </div>
                <div class="flex justify-between text-xs text-slate-500">
                  <span>Easy (Helpful advisors)</span>
                  <span>Hard (Deceptive advisors)</span>
                </div>
                <p class="text-xs text-slate-500 dark:text-text-secondary bg-slate-50 dark:bg-background-dark p-3 rounded-lg">
                  <span class="material-symbols-outlined text-sm align-middle mr-1">info</span>
                  Higher difficulty means more advisors with evil or chaotic alignments who may give self-serving or misleading advice.
                </p>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col items-center gap-4 pt-4 pb-12">
            <div class="flex gap-4 w-full">
              <button id="cancel-btn" class="flex-1 px-6 py-4 rounded-lg border border-slate-200 dark:border-border-dark text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                Cancel
              </button>
              <button id="save-btn" class="flex-1 bg-primary hover:bg-blue-600 text-white px-6 py-4 rounded-lg font-bold text-lg shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                <span>Save & Start</span>
                <span class="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  `;

  // Event listeners
  setupEventListeners(settings);
}

function setupEventListeners(currentSettings: Settings): void {
  // Back button
  document.getElementById('back-btn')?.addEventListener('click', () => navigate('welcome'));

  // Toggle API key visibility
  document.getElementById('toggle-key')?.addEventListener('click', () => {
    const input = document.getElementById('api-key') as HTMLInputElement;
    const icon = document.getElementById('key-icon');
    if (input && icon) {
      if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = 'visibility_off';
      } else {
        input.type = 'password';
        icon.textContent = 'visibility';
      }
    }
  });

  // Agent count slider
  document.getElementById('agent-count')?.addEventListener('input', (e) => {
    const value = (e.target as HTMLInputElement).value;
    const display = document.getElementById('agent-count-display');
    const fill = document.getElementById('agent-count-fill');
    if (display) display.textContent = value;
    if (fill) fill.style.width = `${((parseInt(value) - 3) / 6) * 100}%`;
  });

  // Difficulty slider
  document.getElementById('difficulty')?.addEventListener('input', (e) => {
    const value = parseInt((e.target as HTMLInputElement).value);
    const display = document.getElementById('difficulty-display');
    const fill = document.getElementById('difficulty-fill');
    if (display) {
      display.textContent = getDifficultyLabel(value);
      display.style.color = getDifficultyColor(value);
    }
    if (fill) {
      fill.style.width = `${value}%`;
      fill.style.background = getDifficultyColor(value);
    }
  });

  // Cancel button
  document.getElementById('cancel-btn')?.addEventListener('click', () => navigate('welcome'));

  // Save button
  document.getElementById('save-btn')?.addEventListener('click', () => {
    const apiUrl = (document.getElementById('api-url') as HTMLInputElement).value;
    const apiKey = (document.getElementById('api-key') as HTMLInputElement).value;
    const modelName = (document.getElementById('model-name') as HTMLInputElement).value;
    const agentCount = parseInt((document.getElementById('agent-count') as HTMLInputElement).value);
    const difficulty = parseInt((document.getElementById('difficulty') as HTMLInputElement).value);

    updateState({
      settings: {
        apiUrl: apiUrl || 'https://api.openai.com/v1',
        apiKey,
        modelName: modelName || 'gpt-4',
        agentCount,
        difficulty,
      }
    });

    navigate('scenario');
  });
}

function getDifficultyLabel(value: number): string {
  if (value < 25) return 'Easy';
  if (value < 50) return 'Medium';
  if (value < 75) return 'Hard';
  return 'Extreme';
}

function getDifficultyColor(value: number): string {
  if (value < 25) return '#10b981';  // green
  if (value < 50) return '#f59e0b';  // amber
  if (value < 75) return '#ef4444';  // red
  return '#7c3aed';  // purple
}
