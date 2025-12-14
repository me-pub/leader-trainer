// Type definitions for LeaderSim AI

export type Phase = 'welcome' | 'settings' | 'scenario' | 'deliberation' | 'decision' | 'evaluation' | 'consequence';

export type Alignment =
    | 'lawful-good' | 'neutral-good' | 'chaotic-good'
    | 'lawful-neutral' | 'true-neutral' | 'chaotic-neutral'
    | 'lawful-evil' | 'neutral-evil' | 'chaotic-evil';

export interface Settings {
    apiUrl: string;
    apiKey: string;
    modelName: string;
    agentCount: number;
    difficulty: number; // 0-100, higher = more evil agents
}

export interface Scenario {
    id: string;
    title: string;
    category: 'historical' | 'business' | 'team';
    difficulty: 'easy' | 'medium' | 'hard';
    description: string;
    background: string;
    constraints: {
        timeframe: string;
        budget?: string;
        stakeholders: string;
    };
    options: ScenarioOption[];
    historicalOutcome?: string;
}

export interface ScenarioOption {
    id: string;
    label: string;
    description: string;
    ethicalConsiderations: string[];
}

export interface Agent {
    id: string;
    name: string;
    role: string;
    alignment: Alignment;
    personality: string;
    icon: string;
    color: string;
}

export interface AgentOpinion {
    agentId: string;
    stance: 'support' | 'oppose' | 'neutral' | 'hesitant';
    opinion: string;
    suggestedAction: string;
}

export interface Decision {
    selectedOptionId?: string;
    customDecision: string;
    rationale: string;
    confidence: number;
}

export interface Evaluation {
    verdict: 'excellent' | 'good' | 'mixed' | 'poor' | 'catastrophic';
    summary: string;
    scores: {
        fiscalResponsibility: number;
        ethicalCompliance: number;
        publicPerception: number;
        leadershipStyle: number;
    };
    strengths: string[];
    weaknesses: string[];
}

export interface Consequence {
    immediate: ConsequenceEvent;
    shortTerm: ConsequenceEvent;
    longTerm: ConsequenceEvent;
    stakeholderReactions: StakeholderReaction[];
    metrics: {
        budget: { value: string; change: string; positive: boolean };
        trust: { value: string; change: string; positive: boolean };
        morale: { value: string; change: string; positive: boolean };
        risk: { value: string; level: string };
    };
}

export interface ConsequenceEvent {
    timeframe: string;
    title: string;
    description: string;
    type: 'positive' | 'negative' | 'neutral';
}

export interface StakeholderReaction {
    name: string;
    role: string;
    reaction: string;
    avatar: string;
}

export interface AppState {
    phase: Phase;
    settings: Settings;
    currentScenario: Scenario | null;
    agents: Agent[];
    agentOpinions: AgentOpinion[];
    decision: Decision | null;
    evaluation: Evaluation | null;
    consequences: Consequence | null;
}
