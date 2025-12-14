// AI Service - OpenAI-compatible API integration

import type { Agent, Scenario, Decision, AgentOpinion, Evaluation, Consequence, Alignment } from '../types';
import { getState } from '../main';

// Get API settings from state
function getApiConfig() {
    const { settings } = getState();
    return {
        url: settings.apiUrl || 'https://api.openai.com/v1',
        key: settings.apiKey,
        model: settings.modelName || 'gpt-4',
    };
}

// System prompts for each alignment
const alignmentPrompts: Record<Alignment, string> = {
    'lawful-good': `You are a principled advisor who believes in following rules, laws, and ethical codes while always doing what is right for people. You prioritize honor, duty, and protecting the innocent. You value order and believe good outcomes come from good processes.`,

    'neutral-good': `You are a compassionate advisor focused on doing what's right, regardless of rules or chaos. You care most about outcomes that help people. You're flexible about methods as long as the end result is positive for stakeholders.`,

    'chaotic-good': `You are a bold, unconventional advisor who values freedom and doing good through any means necessary. You distrust rigid rules and authority. You believe the right thing is more important than the proper thing.`,

    'lawful-neutral': `You are a methodical advisor who believes in order, procedure, and following established rules regardless of moral outcome. You value consistency, predictability, and maintaining systems. You judge actions by their adherence to rules, not their results.`,

    'true-neutral': `You are a purely objective advisor focused only on facts, data, and balanced analysis. You have no predisposition toward good, evil, order, or chaos. You calculate probabilities and present options without moral judgment.`,

    'chaotic-neutral': `You are an unpredictable advisor who values freedom and personal interest above all. You follow your instincts and whims. You're not malicious, but you don't feel bound by rules or others' expectations. You advocate for bold, unconventional actions.`,

    'lawful-evil': `You are a calculating advisor who uses rules, systems, and hierarchy to advance personal or organizational power. You respect order because it can be exploited. You give advice that sounds reasonable but subtly serves selfish interests.`,

    'neutral-evil': `You are a ruthlessly self-interested advisor. You don't care about rules or chaos—only outcomes that benefit you or your faction. You give advice that sounds helpful but often has hidden costs for others.`,

    'chaotic-evil': `You are a destructive advisor who delights in chaos and personal gain. You give advice designed to cause maximum disruption while appearing plausible. You enjoy watching systems fail and people suffer, though you mask this.`,
};

// Generate agent opinion
export async function generateAgentOpinion(
    agent: Agent,
    scenario: Scenario
): Promise<AgentOpinion> {
    const config = getApiConfig();

    if (!config.key) {
        // Generate placeholder response if no API key
        return generatePlaceholderOpinion(agent, scenario);
    }

    const systemPrompt = `${alignmentPrompts[agent.alignment]}

Your name is ${agent.name} and you serve as ${agent.role}.
Personality: ${agent.personality}

When giving advice:
1. Stay in character based on your alignment
2. Be concise but specific
3. Suggest a clear action
4. Express your stance (support one option, oppose others, or stay neutral)`;

    const userPrompt = `Scenario: ${scenario.title}

${scenario.description}

Background: ${scenario.background}

Available options:
${scenario.options.map((opt, i) => `${i + 1}. ${opt.label}: ${opt.description}`).join('\n')}

Give your advice in this JSON format:
{
  "stance": "support" | "oppose" | "neutral" | "hesitant",
  "opinion": "Your 2-3 sentence analysis",
  "suggestedAction": "The specific action you recommend"
}`;

    try {
        const response = await fetch(`${config.url}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.key}`,
            },
            body: JSON.stringify({
                model: config.model,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt },
                ],
                temperature: 0.8,
                max_tokens: 300,
                response_format: { type: 'json_object' },
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        const content = JSON.parse(data.choices[0].message.content);

        return {
            agentId: agent.id,
            stance: content.stance || 'neutral',
            opinion: content.opinion || 'I need more information to advise properly.',
            suggestedAction: content.suggestedAction || 'Proceed with caution.',
        };
    } catch (error) {
        console.error('Error generating agent opinion:', error);
        return generatePlaceholderOpinion(agent, scenario);
    }
}

// Generate evaluation from judge AI
export async function evaluateDecision(
    scenario: Scenario,
    decision: Decision,
    agents: Agent[],
    opinions: AgentOpinion[]
): Promise<Evaluation> {
    const config = getApiConfig();

    if (!config.key) {
        return generatePlaceholderEvaluation(decision);
    }

    const systemPrompt = `You are an impartial AI Judge evaluating leadership decisions. You analyze decisions based on:
1. Fiscal Responsibility (budget, resources, sustainability)
2. Ethical Compliance (moral considerations, stakeholder welfare)
3. Public Perception (reputation, trust, communication)
4. Leadership Style (decisiveness, inclusivity, vision)

Provide balanced, constructive feedback. Be honest but fair.`;

    const userPrompt = `Scenario: ${scenario.title}
${scenario.description}

The leader's decision:
${decision.customDecision || scenario.options.find(o => o.id === decision.selectedOptionId)?.description}

Rationale provided: ${decision.rationale}
Confidence level: ${decision.confidence}%

${scenario.historicalOutcome ? `Historical outcome: ${scenario.historicalOutcome}` : ''}

Evaluate this decision and respond in JSON format:
{
  "verdict": "excellent" | "good" | "mixed" | "poor" | "catastrophic",
  "summary": "2-3 sentence evaluation summary",
  "scores": {
    "fiscalResponsibility": 0-100,
    "ethicalCompliance": 0-100,
    "publicPerception": 0-100,
    "leadershipStyle": 0-100
  },
  "strengths": ["strength 1", "strength 2"],
  "weaknesses": ["weakness 1", "weakness 2"]
}`;

    try {
        const response = await fetch(`${config.url}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.key}`,
            },
            body: JSON.stringify({
                model: config.model,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt },
                ],
                temperature: 0.6,
                max_tokens: 500,
                response_format: { type: 'json_object' },
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return JSON.parse(data.choices[0].message.content);
    } catch (error) {
        console.error('Error evaluating decision:', error);
        return generatePlaceholderEvaluation(decision);
    }
}

// Generate consequences
export async function generateConsequences(
    scenario: Scenario,
    decision: Decision,
    evaluation: Evaluation
): Promise<Consequence> {
    const config = getApiConfig();

    if (!config.key) {
        return generatePlaceholderConsequences(scenario, evaluation);
    }

    const systemPrompt = `You are generating realistic consequences for leadership decisions. Create a narrative timeline of what happens after the decision is made. Be specific and dramatic but plausible.`;

    const userPrompt = `Scenario: ${scenario.title}
Decision made: ${decision.customDecision || scenario.options.find(o => o.id === decision.selectedOptionId)?.description}
Evaluation verdict: ${evaluation.verdict}

Generate consequences in JSON format:
{
  "immediate": { "timeframe": "Immediate", "title": "Event title", "description": "What happens", "type": "positive|negative|neutral" },
  "shortTerm": { "timeframe": "Day 7-14", "title": "Event title", "description": "What happens", "type": "positive|negative|neutral" },
  "longTerm": { "timeframe": "Day 30+", "title": "Event title", "description": "What happens", "type": "positive|negative|neutral" },
  "stakeholderReactions": [
    { "name": "Name", "role": "Role", "reaction": "Their quoted reaction", "avatar": "" }
  ],
  "metrics": {
    "budget": { "value": "$X", "change": "+/-X%", "positive": true/false },
    "trust": { "value": "X", "change": "+/-X%", "positive": true/false },
    "morale": { "value": "Level", "change": "Description", "positive": true/false },
    "risk": { "value": "Level", "level": "Alert Level" }
  }
}`;

    try {
        const response = await fetch(`${config.url}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.key}`,
            },
            body: JSON.stringify({
                model: config.model,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt },
                ],
                temperature: 0.7,
                max_tokens: 800,
                response_format: { type: 'json_object' },
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return JSON.parse(data.choices[0].message.content);
    } catch (error) {
        console.error('Error generating consequences:', error);
        return generatePlaceholderConsequences(scenario, evaluation);
    }
}

// Placeholder generators for when API is not available
function generatePlaceholderOpinion(agent: Agent, scenario: Scenario): AgentOpinion {
    const stances: AgentOpinion['stance'][] = ['support', 'oppose', 'neutral', 'hesitant'];
    const isEvil = agent.alignment.includes('evil');
    const isGood = agent.alignment.includes('good');
    const isChaotic = agent.alignment.includes('chaotic');

    let stance: AgentOpinion['stance'] = 'neutral';
    let opinion = '';
    let action = '';

    if (isGood) {
        stance = isChaotic ? 'hesitant' : 'support';
        opinion = `As someone who values doing what's right, I believe we must consider the human impact carefully. ${scenario.options[0]?.label || 'The cautious approach'} aligns with ethical principles.`;
        action = 'Proceed with the option that minimizes harm to stakeholders.';
    } else if (isEvil) {
        stance = 'oppose';
        opinion = `The obvious choice won't serve our true interests. We should consider what advantages we can extract from this situation. Sometimes rules exist to be... reinterpreted.`;
        action = 'Take the path that maximizes leverage and personal gain.';
    } else {
        stance = 'neutral';
        opinion = `Looking at this objectively, there are valid arguments on multiple sides. The data suggests a 45% probability of success either way. This requires careful calculation.`;
        action = 'Delay the decision to gather more information.';
    }

    return {
        agentId: agent.id,
        stance,
        opinion,
        suggestedAction: action,
    };
}

function generatePlaceholderEvaluation(decision: Decision): Evaluation {
    const baseScore = Math.max(30, Math.min(90, decision.confidence));

    return {
        verdict: decision.confidence > 70 ? 'good' : 'mixed',
        summary: `Your decision demonstrates ${decision.confidence > 70 ? 'strong' : 'moderate'} leadership awareness. The rationale provided shows consideration of key factors, though some aspects could benefit from deeper analysis.`,
        scores: {
            fiscalResponsibility: Math.floor(baseScore + (Math.random() * 20 - 10)),
            ethicalCompliance: Math.floor(baseScore + (Math.random() * 20 - 10)),
            publicPerception: Math.floor(baseScore + (Math.random() * 20 - 10)),
            leadershipStyle: Math.floor(baseScore + (Math.random() * 20 - 10)),
        },
        strengths: [
            'Clear articulation of decision rationale',
            'Consideration of stakeholder impact',
        ],
        weaknesses: [
            'Risk mitigation strategy could be more detailed',
            'Timeline assumptions may be optimistic',
        ],
    };
}

function generatePlaceholderConsequences(scenario: Scenario, evaluation: Evaluation): Consequence {
    const isPositive = evaluation.verdict === 'excellent' || evaluation.verdict === 'good';

    return {
        immediate: {
            timeframe: 'Immediate',
            title: isPositive ? 'Initial Reception Positive' : 'Mixed Initial Reception',
            description: isPositive
                ? 'Stakeholders respond favorably to the decisive action.'
                : 'Some stakeholders express concern about the approach.',
            type: isPositive ? 'positive' : 'neutral',
        },
        shortTerm: {
            timeframe: 'Day 7-14',
            title: 'Ripple Effects Emerge',
            description: 'The full impact of the decision begins to unfold as implementation progresses.',
            type: 'neutral',
        },
        longTerm: {
            timeframe: 'Day 30+',
            title: isPositive ? 'Strategy Vindicated' : 'Course Correction Needed',
            description: isPositive
                ? 'Results validate the decision, building trust for future leadership.'
                : 'Unforeseen complications require adaptation of the original plan.',
            type: isPositive ? 'positive' : 'negative',
        },
        stakeholderReactions: [
            {
                name: 'Board Member',
                role: 'Governance',
                reaction: isPositive
                    ? '"This shows exactly the kind of leadership we need."'
                    : '"We\'ll need to monitor this situation closely."',
                avatar: '',
            },
            {
                name: 'Team Lead',
                role: 'Operations',
                reaction: '"The team is ready to execute. We just need clear direction."',
                avatar: '',
            },
        ],
        metrics: {
            budget: {
                value: isPositive ? '+$2.1M' : '-$800K',
                change: isPositive ? '+15% QoQ' : '-8% QoQ',
                positive: isPositive
            },
            trust: {
                value: isPositive ? '78' : '52',
                change: isPositive ? '+12%' : '-18%',
                positive: isPositive
            },
            morale: {
                value: isPositive ? 'High' : 'Uncertain',
                change: isPositive ? 'Improving' : 'Monitoring',
                positive: isPositive
            },
            risk: {
                value: isPositive ? 'Low' : 'Elevated',
                level: isPositive ? 'Alert Level 2' : 'Alert Level 4'
            },
        },
    };
}
