// Local storage utilities for settings persistence

import type { Settings } from '../types';

const STORAGE_KEY = 'leadersim_settings';

export function loadSettings(): Settings | null {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.error('Failed to load settings:', e);
    }
    return null;
}

export function saveSettings(settings: Settings): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
        console.error('Failed to save settings:', e);
    }
}

export function clearSettings(): void {
    localStorage.removeItem(STORAGE_KEY);
}
