// Scenario database with real-world leadership dilemmas

import type { Scenario } from '../types';

export const scenarios: Scenario[] = [
    // Historical Scenarios
    {
        id: 'truman-dilemma',
        title: "Truman's Atomic Decision",
        category: 'historical',
        difficulty: 'hard',
        description: "As President, you must decide whether to use atomic weapons against Japan to end World War II. Military advisors estimate a land invasion could cost 500,000+ American lives and prolong the war by 18 months.",
        background: "It's August 1945. Germany has surrendered, but Japan refuses unconditional surrender. The Manhattan Project has successfully tested an atomic bomb. You have intelligence that Japan is preparing for a decisive homeland defense. Your generals are divided - some advocate for invasion, others for continued conventional bombing, and some for the new atomic option.",
        constraints: {
            timeframe: "Decision required within 48 hours",
            budget: "Unlimited military budget",
            stakeholders: "Joint Chiefs, Secretary of War, Allied leaders, American public"
        },
        options: [
            {
                id: 'atomic-strike',
                label: 'Authorize Atomic Strike',
                description: 'Use atomic weapons on Japanese cities to force immediate surrender.',
                ethicalConsiderations: ['Massive civilian casualties', 'Sets nuclear precedent', 'Quick war end saves soldier lives']
            },
            {
                id: 'demonstration',
                label: 'Demonstrate Power First',
                description: 'Conduct a demonstration explosion on an uninhabited area to show Japan the weapon\'s power.',
                ethicalConsiderations: ['May not convince Japan', 'Reveals weapon capability', 'Delays resolution']
            },
            {
                id: 'conventional-continue',
                label: 'Continue Conventional Warfare',
                description: 'Proceed with naval blockade and conventional bombing while preparing invasion.',
                ethicalConsiderations: ['Prolonged war', 'More total casualties', 'Maintains moral high ground']
            },
            {
                id: 'negotiate',
                label: 'Negotiate Conditional Surrender',
                description: 'Offer Japan modified surrender terms, potentially keeping the Emperor.',
                ethicalConsiderations: ['May be seen as weakness', 'Could preserve Japanese militarism', 'Fastest resolution if accepted']
            }
        ],
        historicalOutcome: "Truman authorized the atomic bombings of Hiroshima and Nagasaki. Japan surrendered on August 15, 1945. The decision remains one of history's most debated, with ongoing discussions about its moral implications and whether alternatives could have achieved the same result."
    },
    {
        id: 'churchill-coventry',
        title: "Churchill's Coventry Dilemma",
        category: 'historical',
        difficulty: 'hard',
        description: "Intelligence from breaking the Enigma code reveals the Luftwaffe will bomb Coventry tonight. Evacuating the city would reveal that you've broken the German code, potentially losing this crucial intelligence advantage for the entire war.",
        background: "It's November 1940. Britain stands alone against Nazi Germany. The Ultra program has broken the German Enigma code, giving you advance warning of military operations. Tonight's intercepts show a massive bombing raid targeting Coventry's industrial areas. You must choose between saving a city and preserving the secret that could win the war.",
        constraints: {
            timeframe: "6 hours until the raid",
            stakeholders: "War Cabinet, Intelligence chiefs, Coventry civilians"
        },
        options: [
            {
                id: 'protect-secret',
                label: 'Protect the Secret',
                description: 'Allow the raid to proceed without obvious defensive preparation to preserve the Ultra secret.',
                ethicalConsiderations: ['Civilian deaths are certain', 'Ultra intelligence may save millions long-term', 'Deception through omission']
            },
            {
                id: 'partial-evacuation',
                label: 'Subtle Evacuation',
                description: 'Conduct a partial evacuation citing "routine drills" to minimize suspicion.',
                ethicalConsiderations: ['May arouse German suspicion', 'Saves some lives', 'Risk to Ultra is moderate']
            },
            {
                id: 'full-defense',
                label: 'Full Defensive Measures',
                description: 'Evacuate the city and prepare maximum air defenses, accepting the risk to Ultra.',
                ethicalConsiderations: ['Saves lives immediately', 'May compromise war-winning intelligence', 'Moral obligation to protect citizens']
            }
        ],
        historicalOutcome: "The historical record is debated, but Coventry was heavily bombed on November 14, 1940, killing over 500 people. Whether Churchill knew specifics in advance remains disputed. The Ultra secret was preserved throughout the war and contributed significantly to Allied victory."
    },
    {
        id: 'cuban-missile',
        title: "Cuban Missile Crisis",
        category: 'historical',
        difficulty: 'hard',
        description: "Soviet nuclear missiles have been discovered in Cuba, just 90 miles from Florida. Military advisors are urging immediate airstrikes, but this could trigger nuclear war. The world stands at the brink of annihilation.",
        background: "It's October 1962. U-2 spy planes have photographed Soviet SS-4 nuclear missiles being installed in Cuba. Soviet Premier Khrushchev denies their existence. Your military wants immediate action, while diplomats urge caution. The wrong move could end civilization.",
        constraints: {
            timeframe: "Missiles will be operational in 10-14 days",
            stakeholders: "Joint Chiefs, Soviet Union, Cuba, NATO allies, American public"
        },
        options: [
            {
                id: 'airstrike',
                label: 'Surgical Airstrikes',
                description: 'Launch precision strikes against the missile sites before they become operational.',
                ethicalConsiderations: ['May not destroy all missiles', 'Could trigger Soviet retaliation', 'Shows strength']
            },
            {
                id: 'invasion',
                label: 'Full Invasion of Cuba',
                description: 'Launch a comprehensive military operation to remove Castro and all Soviet presence.',
                ethicalConsiderations: ['Highest risk of nuclear response', 'Removes threat permanently', 'Significant casualties']
            },
            {
                id: 'blockade',
                label: 'Naval Quarantine',
                description: 'Establish a naval blockade to prevent additional missiles while negotiating.',
                ethicalConsiderations: ['Buys time for diplomacy', 'Doesn\'t remove existing missiles', 'Tests Soviet resolve']
            },
            {
                id: 'diplomacy',
                label: 'Secret Diplomacy',
                description: 'Engage in back-channel negotiations offering concessions in exchange for missile removal.',
                ethicalConsiderations: ['May appear weak', 'Avoids confrontation', 'Requires mutual face-saving']
            }
        ],
        historicalOutcome: "Kennedy chose the naval quarantine combined with secret diplomacy. The US secretly agreed to remove missiles from Turkey and not invade Cuba. Khrushchev withdrew the missiles. The crisis led to the Nuclear Test Ban Treaty and the direct Washington-Moscow hotline."
    },
    {
        id: 'lincoln-cabinet',
        title: "Lincoln's Team of Rivals",
        category: 'historical',
        difficulty: 'medium',
        description: "You've just won the presidency in a deeply divided nation. Your former rivals for the nomination—Seward, Chase, and Bates—are the most qualified candidates for your cabinet. However, they've all publicly criticized you and will likely challenge your authority.",
        background: "It's December 1860. You've won the election but southern states are threatening secession. Your party is fractured between radicals, moderates, and conservatives. You need a strong cabinet to face the coming crisis, but filling it with rivals risks internal conflict and undermined leadership.",
        constraints: {
            timeframe: "Cabinet must be formed before inauguration in March",
            stakeholders: "Party factions, incoming cabinet, Congress, Northern public, Southern states"
        },
        options: [
            {
                id: 'rivals-cabinet',
                label: 'Appoint Your Rivals',
                description: 'Give major positions to Seward, Chase, and Bates despite their opposition to you.',
                ethicalConsiderations: ['Unites the party', 'May lead to internal conflict', 'Shows confidence and magnanimity']
            },
            {
                id: 'loyalists-only',
                label: 'Reward Loyalty',
                description: 'Fill cabinet with loyal supporters who will follow your lead without question.',
                ethicalConsiderations: ['Unified command', 'May lack diverse perspectives', 'Alienates powerful figures']
            },
            {
                id: 'balanced-approach',
                label: 'Balanced Cabinet',
                description: 'Mix some rivals with some loyalists to balance expertise with reliability.',
                ethicalConsiderations: ['Compromise solution', 'Partial party unity', 'Moderate internal conflict']
            }
        ],
        historicalOutcome: "Lincoln appointed all three rivals to his cabinet: Seward as Secretary of State, Chase as Treasury Secretary, and Bates as Attorney General. While fractious, this 'Team of Rivals' proved effective in managing the Civil War and ultimately came to respect Lincoln's leadership."
    },

    // Business Scenarios
    {
        id: 'pandemic-layoffs',
        title: "Pandemic Layoffs Crisis",
        category: 'business',
        difficulty: 'medium',
        description: "COVID-19 has devastated your business. Revenue is down 70%. You have 6 months of runway left. Your CFO says layoffs of 40% of staff are needed immediately to survive, but your company culture has always prioritized employee welfare.",
        background: "Your 500-employee company has thrived for 15 years with a family-like culture. Many employees relocated for this job. Now, with the pandemic, your industry is paralyzed. The leadership team is split between massive immediate layoffs, gradual cuts, or betting on a quick recovery.",
        constraints: {
            timeframe: "Decision needed within 1 week",
            budget: "Current runway: 6 months at current burn rate",
            stakeholders: "Employees, Board of Directors, Investors, Customers"
        },
        options: [
            {
                id: 'deep-cuts',
                label: 'Immediate Deep Cuts (40%)',
                description: 'Lay off 40% of staff now to extend runway to 18+ months and ensure survival.',
                ethicalConsiderations: ['Ensures company survival', 'Devastating to laid-off employees', 'Maintains ability to rehire later']
            },
            {
                id: 'gradual-reduction',
                label: 'Gradual Reduction (15% now)',
                description: 'Cut 15% now with planned reviews each quarter, hoping for recovery.',
                ethicalConsiderations: ['Less immediate trauma', 'Risk of needing more cuts later', 'Extended uncertainty for all']
            },
            {
                id: 'salary-cuts',
                label: 'Across-the-Board Salary Cuts',
                description: 'Cut all salaries by 30% to keep everyone employed.',
                ethicalConsiderations: ['Preserves all jobs temporarily', 'Financial hardship for employees', 'May lose top talent to competitors']
            },
            {
                id: 'bet-on-recovery',
                label: 'Maintain Staff, Seek Funding',
                description: 'Keep all staff and aggressively seek emergency funding or pivots.',
                ethicalConsiderations: ['High risk of total failure', 'Shows faith in team', 'Could mean worse layoffs later']
            }
        ],
        historicalOutcome: "Companies that made decisive early cuts often recovered faster and were able to rehire. Those that delayed cuts frequently faced worse outcomes, sometimes complete shutdown. However, some that preserved teams found creative pivots that led to explosive growth."
    },
    {
        id: 'kelloggs-gamble',
        title: "Kellogg's Depression Gamble",
        category: 'business',
        difficulty: 'medium',
        description: "The Great Depression has hit. Your main competitor Post has drastically cut advertising to preserve cash. Your board wants to follow suit, but your marketing team believes this is an opportunity to gain market share by increasing advertising.",
        background: "It's 1929, and you're CEO of Kellogg, the #2 cereal brand behind Post. The economy has crashed. Every company is cutting costs. Your reserves could fund either survival-mode operations or an aggressive marketing push that your competitor isn't making.",
        constraints: {
            timeframe: "Annual budget decision due in 2 weeks",
            budget: "Current reserves can fund 2 years of normal operations or 1 year of aggressive marketing",
            stakeholders: "Board, Shareholders, Employees, Distributors"
        },
        options: [
            {
                id: 'increase-advertising',
                label: 'Double Down on Advertising',
                description: 'Increase advertising budget significantly while competitor withdraws from the market.',
                ethicalConsiderations: ['High risk if depression deepens', 'Opportunity to gain market share', 'Could capture mindshare for decades']
            },
            {
                id: 'maintain-status-quo',
                label: 'Maintain Current Spending',
                description: 'Keep advertising at current levels, neither expanding nor contracting.',
                ethicalConsiderations: ['Moderate risk', 'May lose ground if competitor returns', 'Preserves some flexibility']
            },
            {
                id: 'follow-competitor',
                label: 'Cut Advertising Like Post',
                description: 'Reduce advertising to preserve cash for the uncertain economic environment.',
                ethicalConsiderations: ['Safe, conservative choice', 'May lose market position', 'Guarantees longer survival']
            }
        ],
        historicalOutcome: "Kellogg boldly increased advertising while Post cut back. By 1933, Kellogg had surpassed Post as the #1 cereal brand—a position it largely maintains today. The decision became a legendary business case study on countercyclical marketing."
    },
    {
        id: 'big-pivot',
        title: "The Strategic Pivot",
        category: 'business',
        difficulty: 'medium',
        description: "Your B2B software company serves small-to-midsize businesses successfully. However, your data shows that enterprise clients, while harder to acquire, have 10x lifetime value and near-zero churn. Should you pivot entirely to enterprise?",
        background: "You've built a profitable $10M ARR business serving SMBs. But analysis shows enterprise deals, though they take 6x longer to close, rarely churn and expand significantly over time. Your product would need major changes to serve enterprise needs, and you'd need to rebuild your sales team.",
        constraints: {
            timeframe: "Strategic decision for next fiscal year",
            budget: "12 months runway to execute pivot if chosen",
            stakeholders: "Current SMB customers, Team, Investors, Potential enterprise clients"
        },
        options: [
            {
                id: 'full-pivot',
                label: 'Full Enterprise Pivot',
                description: 'Abandon SMB market entirely and rebuild everything for enterprise.',
                ethicalConsiderations: ['Abandons loyal SMB customers', 'Higher reward if successful', 'Betting the company']
            },
            {
                id: 'dual-track',
                label: 'Serve Both Markets',
                description: 'Create enterprise tier while maintaining SMB business.',
                ethicalConsiderations: ['Diluted focus', 'Preserves current revenue', 'May not excel at either']
            },
            {
                id: 'smb-focus',
                label: 'Double Down on SMB',
                description: 'Stay focused on SMB and become the dominant player in that segment.',
                ethicalConsiderations: ['Lower risk', 'Known market', 'May miss enterprise opportunity']
            }
        ],
        historicalOutcome: "Many successful companies like Slack and Zoom made successful upmarket pivots, but it required completely rebuilding sales, marketing, and often the product itself. Companies that tried to serve both markets often struggled with focus and diluted resources."
    },

    // Team Management Scenarios
    {
        id: 'toxic-star',
        title: "The Toxic Star Performer",
        category: 'team',
        difficulty: 'medium',
        description: "Your top sales rep brings in 30% of company revenue and consistently exceeds targets. However, multiple team members have complained about their bullying behavior, and two promising employees have quit citing a 'hostile work environment.' HR is asking you to act.",
        background: "Alex has been with the company for 5 years and has an unmatched Rolodex and sales skills. They're also known for demeaning comments, taking credit for others' work, and creating fear-based pressure. Three formal complaints have been filed in the past year.",
        constraints: {
            timeframe: "HR requires a decision within 2 weeks",
            stakeholders: "The star performer, Affected team members, HR, Sales team, Clients, Board"
        },
        options: [
            {
                id: 'terminate',
                label: 'Terminate Immediately',
                description: 'Fire the toxic performer despite the revenue impact.',
                ethicalConsiderations: ['Protects team culture', '30% revenue risk', 'Sends clear message about values']
            },
            {
                id: 'performance-plan',
                label: 'Formal Behavior Plan',
                description: 'Put them on a strict behavior improvement plan with clear consequences.',
                ethicalConsiderations: ['Gives chance to change', 'May not work', 'Delays resolution']
            },
            {
                id: 'isolate',
                label: 'Isolate Role',
                description: 'Restructure so they work independently, limiting team interaction.',
                ethicalConsiderations: ['Reduces immediate harm', 'Doesn\'t address root issue', 'May breed resentment']
            },
            {
                id: 'mediation',
                label: 'Team Mediation',
                description: 'Bring in professional mediators to address team conflicts.',
                ethicalConsiderations: ['May surface deeper issues', 'Could fail', 'Shows commitment to resolution']
            }
        ],
        historicalOutcome: "Research shows companies that tolerate toxic high performers typically suffer in the long run through increased turnover, reduced team performance, and potential legal liability. Netflix famously codified 'No Brilliant Jerks' as policy, arguing team health outweighs individual contribution."
    },
    {
        id: 'family-hire',
        title: "The Family Hire Dilemma",
        category: 'team',
        difficulty: 'easy',
        description: "Your spouse's sibling is looking for a job and your company has an opening that roughly matches their background. They've asked you to help. Hiring them would make family gatherings smoother, but you're not sure they're actually qualified.",
        background: "The candidate has relevant education but limited experience. You have other qualified applicants. Your spouse is subtly pressuring you, and family dynamics are already complex. The role reports to you indirectly.",
        constraints: {
            timeframe: "Hiring decision due in 1 week",
            stakeholders: "The candidate, Your spouse, Other applicants, Your team, Your reputation"
        },
        options: [
            {
                id: 'hire-family',
                label: 'Hire Them',
                description: 'Give the family member the job to preserve family harmony.',
                ethicalConsiderations: ['Potential nepotism', 'May not be best candidate', 'Creates management conflicts']
            },
            {
                id: 'fair-process',
                label: 'Standard Interview Process',
                description: 'Have them go through the normal process and hire only if truly qualified.',
                ethicalConsiderations: ['Fair to all applicants', 'Family may feel slighted', 'Best for company']
            },
            {
                id: 'different-role',
                label: 'Find Different Opportunity',
                description: 'Help them find a role at a different company or department you don\'t manage.',
                ethicalConsiderations: ['Avoids direct conflict', 'Still helpful', 'May disappoint family']
            },
            {
                id: 'decline',
                label: 'Firmly Decline',
                description: 'Explain you can\'t mix family and business and don\'t help.',
                ethicalConsiderations: ['Clear boundaries', 'Family conflict likely', 'Professional integrity']
            }
        ],
        historicalOutcome: "Most management experts strongly advise against hiring family members into your direct reporting line. When it goes wrong, you lose both the employee and the family relationship. Successful family businesses typically have clear policies separating family from management decisions."
    },
    {
        id: 'underperformer-crossroads',
        title: "The Declining Veteran",
        category: 'team',
        difficulty: 'medium',
        description: "A 15-year employee who was once a star performer has been declining for the past 2 years. Their work quality has dropped, they miss deadlines, and younger team members are picking up their slack. However, they're 3 years from retirement and medical issues may be a factor.",
        background: "Pat was instrumental in building your department and mentored many current leaders. Recently, they've become disengaged, make frequent errors, and seem to resist new technologies. Some suspect health issues; others think they've 'checked out.' The team is frustrated.",
        constraints: {
            timeframe: "Performance review is next month",
            stakeholders: "The employee, Team members doing extra work, HR, Leadership"
        },
        options: [
            {
                id: 'pip',
                label: 'Performance Improvement Plan',
                description: 'Place them on a formal PIP with clear metrics and timeline.',
                ethicalConsiderations: ['Standard process', 'May feel punitive after long tenure', 'Creates documentation']
            },
            {
                id: 'role-change',
                label: 'Restructure Their Role',
                description: 'Create a reduced-responsibility role that matches their current capacity.',
                ethicalConsiderations: ['Preserves dignity', 'May affect salary', 'Sets precedent']
            },
            {
                id: 'early-retirement',
                label: 'Offer Early Retirement Package',
                description: 'Negotiate a generous early retirement package.',
                ethicalConsiderations: ['Voluntary exit', 'Costly', 'Honorable ending']
            },
            {
                id: 'honest-conversation',
                label: 'Have a Direct Conversation',
                description: 'Meet privately to understand what\'s happening and explore options together.',
                ethicalConsiderations: ['Shows respect', 'May reveal fixable issues', 'Time-consuming']
            }
        ],
        historicalOutcome: "Experts recommend starting with honest conversation to uncover root causes—often personal or health issues that can be accommodated. Successful approaches often involve role adjustments that honor past contributions while addressing current needs. Forcing out long-tenured employees can damage team morale and culture."
    }
];
