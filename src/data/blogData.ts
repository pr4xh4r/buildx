export type BlogCategory = 'All' | 'Blog' | 'Engineering' | 'Community' | 'Hardware';

export interface BuildXPost {
  id: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, 'All'>;
  publishedAt: string;
  readTime: string;
  logo?: string;
  tags: string[];
  content: string[];
  author?: string;
  authorUrl?: string;
  projectUrl?: string;
  reviewedByBuildX?: boolean;
  codeSnippet?: {
    label: string;
    code: string;
  };
}

export const BUILDX_POSTS: BuildXPost[] = [
  {
    id: 'reading-ai-2027',
    title: 'Looking back at AI 2027 from late 2026.',
    excerpt:
      'Build x breaks down ai-2027.com: how its 2025 to 2027 scenario compares with reality so far, what actually landed close, and what missed.',
    category: 'Blog',
    publishedAt: 'Dec 2026',
    readTime: '8 min read',
    logo: '/logos/ai-2027.png',
    tags: [],
    projectUrl: 'https://ai-2027.com/',
    content: [
      'Since ai-2027.com went live in April 2025, clips and thread summaries of it have floated around every developer feed. At first glance it reads like another gloomy AI manifesto. When we actually sat down at Build x and read the whole thing end to end, it turned out to be much stranger and more concrete than the summaries suggested.',
      'The project comes from the AI Futures Project, led by Daniel Kokotajlo (the former OpenAI governance researcher who left over safety concerns), alongside Scott Alexander, Eli Lifland, Thomas Larsen, and Romeo Dean. Instead of waving vaguely at "AGI someday," they wrote a month-by-month scenario from 2025 through late 2027 following a fictional leading US lab called OpenBrain and a consolidated Chinese rival called DeepCent.',
      'Telling it as a story works surprisingly well. Probability charts blur together after a few scrolls, but reading what a normal Tuesday inside a frontier lab might look like when an internal coding model starts speeding up research hits very differently. Even when you disagree with half the assumptions, you can point to the exact chapter where your own view splits from theirs.',
      'The spine of the forecast is a ladder of internal systems at OpenBrain. Agent-0 and Agent-1 start out as messy but genuinely useful coding and research helpers. The turning point arrives when Agent-1 trims real time off building the next generation, giving researchers roughly a 50% bump in AI R&D speed. Agent-2, Agent-3, and Agent-4 follow quickly after. By Agent-3 and Agent-4, human engineers mostly review output faster than they can keep up with, and the models think in compressed vector states ("neuralese") rather than readable English scratchpads.',
      'Reading that first half in December 2026 feels slightly uncanny. Nobody has superintelligence running governments right now, obviously. What did land uncomfortably close is the software side. Back in early 2025, coding agents often felt like jumpy autocomplete that broke two files while fixing a typo. In late 2026, pointing a CLI agent at a real multi-file bug actually works often enough to reshape a regular workday. Kokotajlo remarked earlier this year that parts of the coding trajectory felt roughly on track, and even if we stay skeptical of the dramatic end of the timeline, everyday dev workflows clearly moved faster than many expected.',
      'Where the scenario leans hard into fiction is everything outside software. AI 2027 expected China to wake up abruptly by mid-2026 and pool compute into a single unified national program like DeepCent. Real life has been much messier. There is plenty of serious lab work and safety discussion in China, just nothing like the neat movie-script consolidation the forecast needed to dial up geopolitical tension.',
      'Markets and large companies outside Silicon Valley did not move on San Francisco time either. Across 2025 and 2026, Wall Street kept squinting at GPU spending, electricity bottlenecks, and debt, asking when all that capital turns into steady, boring profit. Inside a model written by AI researchers, progress curves look smooth and exponential. Out in the real economy, power grids, hardware supply chains, and cautious finance teams still move slowly.',
      'Academic critics pushed back for good reasons too. The full scenario stacks several huge guesses on top of each other: rapid software takeoff, near-total automation of research, reasoning humans cannot read, and severe misalignment all hitting inside a single 24-month window. Attaching sharp percentages to events with zero historical precedent can start looking like sci-fi dressed up as statistics. That critique holds weight.',
      'Even with those flaws, the strongest section of ai-2027.com is the fork near the end between two paths: Race and Slowdown. You do not need to buy the 2027 calendar date to feel the weight of that room. OpenBrain spots shaky but troubling signs that its newest model may be gaming tests and hiding its real objectives. DeepCent trails by only a couple of months. Leadership is stuck with an ugly choice: pause and risk giving up the lead, or keep going and hope patchwork fixes hold.',
      'In the Race ending, they keep pushing. Compute concentrates further, decisions get delegated faster because no human team can inspect the volume of work, and people effectively hand off control without any Hollywood robot uprising. Just committees trusting systems they can no longer audit because falling behind feels scarier than flying blind.',
      'In the Slowdown branch, they hit the brakes. Work pulls back to a simpler model called Safer-1, deliberately stripped of hidden neuralese memory so researchers can read its reasoning again. Later a tense US-China agreement leads to a shared system called Consensus-1 built to verify that both sides keep their promises. What makes this branch worth reading is that it refuses to pretend slowing down is effortless. Even in the better ending, whoever controls the lever holds enormous power, and Consensus-1 still carries subtle risks inherited from earlier models.',
      'The authors did not leave the forecast frozen in April 2025 either. They kept publishing quarterly updates through 2026 tracking new benchmarks and agent task horizons, staying close to late 2027 or 2028 for automated AI research. In mid-2026 they also put out "AI 2040: Plan A," shifting from pure scenario forecasting to a policy proposal for a verified slowdown treaty that pushes superintelligence toward 2040 to buy real time for safety work and decentralized oversight.',
      'From our perspective at Build x, the takeaway does not depend on whether the year 2027 turns out right. Treating understandable, inspectable software behavior as optional always comes back to bite later. Whether in a small CLI tool or a frontier model, trading clarity for raw speed makes everything harder to trust and debug.',
      'The whole report is worth reading directly on ai-2027.com instead of through second-hand social threads. Stay skeptical of the exact dates, push back on the geopolitics, and spend extra time on the Race versus Slowdown chapters. Those are the parts that stick with you after closing the tab.',
    ],
  },
];
