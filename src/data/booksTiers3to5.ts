import type { BookSummary } from '../types/atlas';

export const BOOKS_TIERS_3_TO_5: BookSummary[] = [
  // =========================================================================
  // TIER 3: FINANCIAL LITERACY, LEVERAGE & INVESTING
  // =========================================================================
  {
    id: 'psychology-of-money-housel',
    tier: 3,
    orderInTier: 1,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Financial Behavior & Compounding',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Doing well with money has far less to do with how smart you are at spreadsheets and far more to do with how you behave—especially patience, humility, savings rate, and staying alive through downturns.',
    pillars: [
      {
        title: '1. Compounding & Survival Beat Brilliant Timing',
        points: [
          {
            lead: 'Time is the force multiplier of investing',
            detail: 'Most of Warren Buffett’s net worth arrived after age 65—not just from great returns, but from starting early and never getting wiped out.',
          },
          {
            lead: 'Getting wealthy vs. staying wealthy',
            detail: 'Getting wealthy takes optimism and risk; staying wealthy takes paranoia, frugality, and leaving room for error when plans break.',
          },
          {
            lead: 'Tail events drive massive outcomes',
            detail: 'You can be wrong half the time and still build extraordinary wealth as long as your winners compound and your mistakes are never fatal.',
          },
        ],
      },
      {
        title: '2. Wealth Is What You Don’t See',
        points: [
          {
            lead: 'Rich = current income; Wealth = unspent freedom',
            detail: 'Spending money to show people how much money you have is the fastest way to have less money. True wealth is hidden assets buying control over your time.',
          },
          {
            lead: 'Savings rate is the lever you actually control',
            detail: 'You cannot control market returns, but widening the gap between your income and your ego creates immediate financial flexibility.',
          },
          {
            lead: 'Know what "Enough" means',
            detail: 'Moving the goalposts endlessly causes smart people to risk what they have and need for what they don’t have and don’t need.',
          },
        ],
      },
      {
        title: '3. Reasonable Beats Strictly Rational',
        points: [
          {
            lead: 'Design a portfolio you can sleep through',
            detail: 'A mathematically "optimal" strategy you panic-sell during a crash loses to a slightly simpler strategy you actually hold for 20 years.',
          },
          {
            lead: 'Volatility is a fee, not a fine',
            detail: 'Treat market drops as the admission price of long-term compounding rather than a penalty meaning you did something wrong.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Wealth = Income − Ego', explanation: 'Controlling lifestyle inflation builds wealth faster than chasing risky high returns.' },
      { label: 'Volatility = Fee, Not Fine', explanation: 'Reframes temporary drawdowns as the normal ticket cost for long-term compounding.' },
      { label: 'Room for Error', explanation: 'Plan on your plan not going according to plan—never take leverage that can knock you out of the game.' },
    ],
    execution: {
      floor5Min: 'Write down your real monthly "freedom baseline" (essential living cost) and check how many months of cash runway you currently hold.',
      flow15Min: 'Automate a recurring monthly savings/investment transfer right after payday so wealth accumulates before discretionary spending.',
      notToDo: 'Never take on high-interest lifestyle debt or mimic the spending of people playing a completely different financial game.',
      teachBackPrompt: 'What is the difference between looking rich and building real unseen wealth in your own current habits?',
    },
    bottomLineDelta:
      'Opens Tier 3 by installing financial emotional maturity first—just as Tier 1 fixed learning mindset before techniques, Housel fixes money behavior before investing tactics.',
  },
  {
    id: 'simple-path-to-wealth-collins',
    tier: 3,
    orderInTier: 2,
    title: 'The Simple Path to Wealth',
    author: 'JL Collins',
    category: 'Personal Finance & Index Investing',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Financial independence does not require complex stock picking or financial advisors—it follows three boring, unstoppable rules: spend less than you earn, avoid debt, and invest the surplus into low-cost broad market index funds.',
    pillars: [
      {
        title: '1. The Foundation: F-You Money & Zero Consumer Debt',
        points: [
          {
            lead: 'Debt is an anchor chained to your future time',
            detail: 'High-interest debt compounds *against* you—paying off a 20% credit card is an instant, guaranteed 20% return.',
          },
          {
            lead: 'Savings rate determines your timeline to freedom',
            detail: 'Saving 10% takes decades to reach independence; raising your savings rate to 30–50% cuts the timeline dramatically because you simultaneously save more AND need less to live.',
          },
          {
            lead: 'F-You Money gives you leverage before retirement',
            detail: 'Even a 1–2 year runway gives you the calm power to walk away from toxic bosses, bad deals, or low-value work.',
          },
        ],
      },
      {
        title: '2. Why Broad Index Funds Win',
        points: [
          {
            lead: 'The market is a self-cleansing wealth machine',
            detail: 'Individual companies rise and go bankrupt, but a total-market index automatically drops fading businesses and lets emerging winners compound.',
          },
          {
            lead: 'Fees silently compound against you',
            detail: 'A 1%–2% active management fee looks tiny yearly, yet strips away a huge share of your lifetime compounding over 30 years.',
          },
          {
            lead: 'Most active pickers underperform over decades',
            detail: 'Rather than trying to find the needle in the haystack, buy the entire haystack at near-zero cost.',
          },
        ],
      },
      {
        title: '3. Staying Calm Through Inevitable Crashes',
        points: [
          {
            lead: 'Crashes are guaranteed—and always temporary historically',
            detail: 'Expect sharp drops along the way; selling at the bottom locks in permanent loss, whereas continuing to buy buys shares on sale.',
          },
          {
            lead: 'Keep wealth-building simple: Wealth Accumulation vs. Preservation',
            detail: 'In the accumulation phase, lean heavily toward broad equities and automate contributions; add bonds/cash buffers as you approach drawing income.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Spend Less · Avoid Debt · Invest the Surplus', explanation: 'The complete 3-part financial independence engine stripped of Wall Street noise.' },
      { label: 'Buy the Haystack', explanation: 'Broad low-cost index funds capture market winners automatically without guessing.' },
      { label: 'The 4% Rule Baseline', explanation: 'Rough benchmark: invested assets ≈ 25× annual spending create durable financial independence.' },
    ],
    execution: {
      floor5Min: 'List every recurring subscription and any debt interest rate you currently carry; cancel one unused drain today.',
      flow15Min: 'Calculate your exact current savings rate (`Monthly Saved ÷ Net Income`) and set a concrete target for the next 90 days.',
      notToDo: 'Never try to time market crashes or jump into hyped speculative picks before your automated index foundation is funded.',
      teachBackPrompt: 'Why does increasing your savings rate accelerate financial freedom from BOTH sides of the equation at once?',
    },
    bottomLineDelta:
      'Turns Housel’s money psychology into a clean, executable blueprint—giving you a low-maintenance default investment system so money doesn’t drain your daily mental bandwidth.',
  },
  {
    id: 'almanack-naval-ravikant',
    tier: 3,
    orderInTier: 3,
    title: 'The Almanack of Naval Ravikant',
    author: 'Eric Jorgenson',
    category: 'Specific Knowledge, Leverage & Judgment',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'You will not get wealthy renting out your time. Real wealth comes from owning equity built through Specific Knowledge, Accountability, and Permissionless Leverage (code and media) guided by calm judgment.',
    pillars: [
      {
        title: '1. Wealth vs. Status & Renting Time',
        points: [
          {
            lead: 'Seek wealth, not money or status',
            detail: 'Wealth is assets that earn while you sleep (businesses, software, equity, intellectual property). Status is a zero-sum rank game; wealth creation is positive-sum.',
          },
          {
            lead: 'Decouple outputs from hours worked',
            detail: 'When your income is linearly tied to hours, vacations stop income and ceiling hits fast; leverage breaks the 1-to-1 link between time and output.',
          },
        ],
      },
      {
        title: '2. Specific Knowledge + Permissionless Leverage',
        points: [
          {
            lead: 'Specific knowledge feels like play to you',
            detail: 'It is the rare intersection of your genuine curiosity, technical skill, and real-world obsession that cannot be easily trained in a generic classroom.',
          },
          {
            lead: 'The 4 forms of leverage',
            detail: 'Older leverage (Labor, Capital) requires permission from others. New leverage (Code and Media) has near-zero marginal cost of replication and requires zero permission.',
          },
          {
            lead: 'Embrace accountability under your own name',
            detail: 'Society rewards people who take clear responsibility for outcomes—without accountability, you rarely receive equity.',
          },
        ],
      },
      {
        title: '3. Judgment & Reading Foundations',
        points: [
          {
            lead: 'In an age of infinite leverage, judgment is everything',
            detail: 'Direction matters far more than raw speed; one clear, wise decision applied to high leverage beats 1,000 hours of frantic execution in the wrong direction.',
          },
          {
            lead: 'Master the foundations, not trendy hacks',
            detail: 'Reading science, microeconomics, game theory, logic, and persuasion gives you mental models that never expire.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Wealth = Specific Knowledge × Leverage × Accountability', explanation: 'The modern wealth equation—pair rare skills with code/media and own equity.' },
      { label: 'Permissionless Leverage', explanation: 'Software, digital products, and media work for you 24/7 with zero marginal replication cost.' },
      { label: 'Play Long-Term Games with Long-Term People', explanation: 'All real returns in wealth, knowledge, and relationships come from compound interest.' },
    ],
    execution: {
      floor5Min: 'Write down 3 skills or topics that feel like play to you but look like hard work to others—that is your Specific Knowledge edge.',
      flow15Min: 'Identify one repetitive output in your work/study that you could turn into a reusable Code or Media asset (tool, template, guide, or software).',
      notToDo: 'Never trade long-term reputation or equity-building skill growth for short-term status games.',
      teachBackPrompt: 'How can you pair your current technical or creative skills with permissionless leverage (code or media) this year?',
    },
    bottomLineDelta:
      'Bridges personal finance (saving/investing) into high-income asset creation—showing *how* to dramatically grow the surplus you feed into your compounding engine.',
  },
  {
    id: 'intelligent-investor-graham',
    tier: 3,
    orderInTier: 4,
    title: 'The Intelligent Investor',
    author: 'Benjamin Graham',
    category: 'Value Investing & Risk Discipline',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Investing is buying pieces of real businesses after thorough analysis with safety of principal and adequate return—never speculating on price tickers driven by crowd moods.',
    pillars: [
      {
        title: '1. Investor vs. Speculator',
        points: [
          {
            lead: 'Ownership mindset over ticker gambling',
            detail: 'A stock is not a flashing number on a phone screen—it is fractional ownership in an underlying operating business with cash flows and balance-sheet realities.',
          },
          {
            lead: 'First rule: protect principal from permanent loss',
            detail: 'A 50% loss requires a 100% gain just to break even; avoiding catastrophic mistakes is more decisive than chasing home runs.',
          },
        ],
      },
      {
        title: '2. Mr. Market: Servant, Never Guide',
        points: [
          {
            lead: 'Imagine an erratic business partner quoting prices daily',
            detail: 'Some days Mr. Market is euphoric and asks absurdly high prices; other days he is terrified and offers bargains. You are free to ignore him or take advantage of his panic—never let him dictate what a business is worth.',
          },
          {
            lead: 'Emotional temperament beats forecasting',
            detail: 'The investor’s chief problem—and worst enemy—is likely to be themselves when greed or panic peaks.',
          },
        ],
      },
      {
        title: '3. Margin of Safety & Defensive vs. Enterprising',
        points: [
          {
            lead: 'Margin of Safety absorbs human error',
            detail: 'Never pay full perfection price for an asset; buy with a clear cushion between price paid and conservative intrinsic value so bad luck doesn’t destroy you.',
          },
          {
            lead: 'Know whether you are Defensive or Enterprising',
            detail: 'Most people should stay Defensive (diversified, low-effort, dollar-cost averaged). Only become Enterprising if you treat business analysis like a serious full-time craft.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Mr. Market', explanation: 'The market is there to serve you with occasional mispriced offers, never to instruct you on value.' },
      { label: 'Margin of Safety', explanation: 'The three central words of sound investing—build a bridge rated for 30,000 lbs when driving a 10,000-lb truck.' },
      { label: 'Defensive vs. Enterprising Investor', explanation: 'Match your investing method honestly to the actual research hours you are willing to commit.' },
    ],
    execution: {
      floor5Min: 'Write a 3-line personal Investment Policy Statement: your chosen lane (Defensive vs. Enterprising), asset split, and rule for what you do during a 30% drop.',
      flow15Min: 'Pick one public company you admire and inspect its actual revenue, net profit, and debt rather than looking at its stock price chart.',
      notToDo: 'Never buy an investment solely because its chart went up recently or people online are euphoric about it.',
      teachBackPrompt: 'How does the Margin of Safety principle apply not just to investing, but also to your time buffers and business decisions?',
    },
    bottomLineDelta:
      'Caps Tier 3 with institutional-grade investing rigor—giving you the intellectual armor (Mr. Market + Margin of Safety) to never get swept up in hype cycles.',
  },

  // =========================================================================
  // TIER 4: BUSINESS, STRATEGY & HIGH-LEVERAGE CREATION
  // =========================================================================
  {
    id: 'e-myth-revisited-gerber',
    tier: 4,
    orderInTier: 1,
    title: 'The E-Myth Revisited',
    author: 'Michael E. Gerber',
    category: 'Business Systems & Franchise Thinking',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Most small businesses fail or trap their founders because skilled Technicians open a company thinking technical skill equals business skill—instead of building a repeatable system that runs without heroics.',
    pillars: [
      {
        title: '1. The Fatal Assumption & The Three Personas',
        points: [
          {
            lead: 'Knowing the craft ≠ knowing how to run a business of that craft',
            detail: 'A brilliant developer, designer, or baker who builds everything themselves doesn’t own a business—they just created the hardest job in the world.',
          },
          {
            lead: 'Balance the 3 internal roles',
            detail: 'The Entrepreneur (vision/future), the Manager (order/process/metrics), and the Technician (doing the daily craft). Most founders are 70% Technician and starve the other two.',
          },
        ],
      },
      {
        title: '2. Work ON the Business, Not Just IN It',
        points: [
          {
            lead: 'Build a turnkey Franchise Prototype',
            detail: 'Design every core workflow—sales, onboarding, delivery, QA—so clearly documented and repeatable that another trained person could run it reliably.',
          },
          {
            lead: 'Systems run the business; people run the systems',
            detail: 'Dependence on extraordinary willpower or memory breaks at scale; checklists, SOPs, and templates guarantee consistent quality.',
          },
        ],
      },
      {
        title: '3. Continuous Business Development Loop',
        points: [
          {
            lead: 'Innovation, Quantification, Orchestration',
            detail: 'Test a slightly better way to serve customers (Innovate), measure the real numerical impact (Quantify), then lock the winning version into your playbook (Orchestrate).',
          },
          {
            lead: 'Start with Primary Aim (life first, business second)',
            detail: 'Define what kind of life you actually want before designing a business—so the company serves your life instead of consuming it.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Working IN vs. Working ON', explanation: 'Working IN fulfills today’s task; working ON builds the repeatable machine that fulfills 1,000 tasks.' },
      { label: 'Entrepreneur · Manager · Technician', explanation: 'Every builder needs scheduled time wearing all three hats.' },
      { label: 'Innovate → Quantify → Orchestrate', explanation: 'The 3-step engine for turning lucky wins into durable business SOPs.' },
    ],
    execution: {
      floor5Min: 'Pick one task you repeat every week and write a crisp 5-step checklist so you never reinvent it from memory again.',
      flow15Min: 'Block 1 hour per week strictly for "Working ON" mode—reviewing bottlenecks, metrics, and checklists instead of doing technician tickets.',
      notToDo: 'Never build a project or freelance offer that depends 100% on heroic, undocumented manual effort every single time.',
      teachBackPrompt: 'In your current projects, what percentage of your week is spent as Technician vs. Manager vs. Entrepreneur?',
    },
    bottomLineDelta:
      'Opens Tier 4 by solving the exact builder trap at the business level—turning personal systems thinking (Tier 2) into scalable organizational systems.',
  },
  {
    id: '100m-offers-hormozi',
    tier: 4,
    orderInTier: 2,
    title: '$100M Offers',
    author: 'Alex Hormozi',
    category: 'Value Creation & Offer Architecture',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Stop competing on price in crowded commodity markets. Engineer a "Grand Slam Offer" so compellingly valuable, fast, low-effort, and de-risked that saying no feels irrational.',
    pillars: [
      {
        title: '1. The Value Equation',
        points: [
          {
            lead: 'Maximize the numerator: Dream Outcome × Perceived Likelihood',
            detail: 'People don’t buy features or hours—they buy a clear transformation and strong proof that it will actually work for *them*.',
          },
          {
            lead: 'Crush the denominator: Time Delay × Effort & Sacrifice',
            detail: 'The biggest untapped leverage isn’t promising bigger dreams—it’s slashing how long it takes to see the first win and removing painful friction.',
          },
        ],
      },
      {
        title: '2. Starving Crowd & Category of One',
        points: [
          {
            lead: 'Pick a market with Pain, Purchasing Power, Easy Targeting & Growth',
            detail: 'A mediocre offer in front of a starving crowd beats a genius offer pitched to people who don’t urgently care.',
          },
          {
            lead: 'Charge premium prices to fund superior delivery',
            detail: 'Higher margins let you invest more care, tools, and attention into client results—creating a virtuous cycle of stronger proof and higher value.',
          },
        ],
      },
      {
        title: '3. Trim & Stack + Risk Reversal',
        points: [
          {
            lead: 'List every obstacle between customer and result, then solve each one',
            detail: 'Turn every friction point into a high-value, low-cost-to-deliver asset (templates, checklists, onboarding kits, live troubleshooting).',
          },
          {
            lead: 'Reverse the risk with clean guarantees',
            detail: 'Removing buyer fear directly boosts Perceived Likelihood—just make sure your delivery system genuinely produces the promised outcome.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Value = (Dream Outcome × Likelihood) ÷ (Time Delay × Effort)', explanation: 'The single cleanest diagnostic equation for improving any product, service, or career pitch.' },
      { label: 'Denominator Leverage', explanation: 'Making a result 3× faster or 3× easier beats making louder promises every time.' },
      { label: 'Commodity vs. Category of One', explanation: 'If customers can easily price-shop you apples-to-apples, your offer isn’t differentiated enough.' },
    ],
    execution: {
      floor5Min: 'Score a product, service, or skill you offer across all 4 variables of the Value Equation (1–10) and circle your weakest variable.',
      flow15Min: 'List the top 5 obstacles a client/user hits when trying to get results with you, and design one concrete asset that eliminates each obstacle.',
      notToDo: 'Never slash your price to win attention before fixing the Time Delay and Effort inside your offer.',
      teachBackPrompt: 'Looking at your main skill or project, how could you cut Time Delay and Effort in half for the person you serve?',
    },
    bottomLineDelta:
      'Gives you the sharpest commercial engine in Tier 4—teaching you how real economic value is perceived and priced rather than guessing what people want.',
  },
  {
    id: 'zero-to-one-thiel',
    tier: 4,
    orderInTier: 3,
    title: 'Zero to One',
    author: 'Peter Thiel',
    category: 'Contrarian Strategy & Category Creation',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Horizontal progress copies what works (1 to n) and traps you in brutal competition. Vertical progress creates something fundamentally new (0 to 1), building durable 10× advantages grounded in overlooked secrets.',
    pillars: [
      {
        title: '1. Competition Is for Losers (Build Creative Monopolies)',
        points: [
          {
            lead: 'Perfect competition destroys profit margins',
            detail: 'When ten businesses sell interchangeable things, everyone works furiously just to survive. Unique category creators earn the margins required to think long-term.',
          },
          {
            lead: 'Start small and dominate a tiny niche first',
            detail: 'Capture a concentrated market too small for giants to care about, prove 10× superiority there, then expand concentrically outward.',
          },
        ],
      },
      {
        title: '2. Secrets & The 4 Pillars of Durable Advantage',
        points: [
          {
            lead: 'Ask the contrarian question',
            detail: '"What important truth do very few people agree with you on?" Every breakthrough company starts with an underappreciated secret about technology or human nature.',
          },
          {
            lead: 'Four moats that compound',
            detail: 'Proprietary 10× technology, Network Effects, Economies of Scale, and distinctive Brand—aim to stack more than one over time.',
          },
        ],
      },
      {
        title: '3. Definite Optimism & Distribution',
        points: [
          {
            lead: 'Plan deliberately instead of drifting ("Definite Optimism")',
            detail: 'Don’t treat the future like a lottery ticket; form a clear thesis about what you want to build and engineer toward it step by step.',
          },
          {
            lead: 'Poor distribution kills great products',
            detail: 'Engineers often assume great products sell themselves—distribution must be designed into the product from Day 1, not bolted on later.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: '0 → 1 vs. 1 → n', explanation: 'Creating a unique 10× leap vs. copying an existing crowd.' },
      { label: 'The Contrarian Question', explanation: 'What valuable truth do most people currently overlook or dismiss?' },
      { label: 'Last-Mover Advantage', explanation: 'Being first doesn’t matter if someone else captures the final durable cash flows of the category.' },
    ],
    execution: {
      floor5Min: 'Answer the contrarian question for your industry or craft in 2 honest sentences—where is everyone copying each other blindly?',
      flow15Min: 'Audit a project idea across Thiel’s 7 questions (Engineering 10×, Timing, Monopoly niche, Team, Distribution, Durability, Secret).',
      notToDo: 'Never enter a crowded market promising only a "10% better" clone—either differentiate 10× or narrow to a winnable niche.',
      teachBackPrompt: 'What tiny niche could you realistically dominate 10× better than anyone else before trying to go broad?',
    },
    bottomLineDelta:
      'Elevates you from tactical offer design ($100M Offers) to high-altitude strategic thinking—ensuring you build on ground that compounds instead of fighting commodity price wars.',
  },
  {
    id: 'lean-startup-ries',
    tier: 4,
    orderInTier: 4,
    title: 'The Lean Startup',
    author: 'Eric Ries',
    category: 'Validated Learning & Anti-Perfectionist Shipping',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'The biggest waste in building is crafting something nobody wants with exquisite precision. Shrink uncertainty rapidly through tight Build → Measure → Learn loops, Minimum Viable Products, and honest metrics.',
    pillars: [
      {
        title: '1. Validated Learning Over Builder’s Illusion',
        points: [
          {
            lead: 'Progress isn’t lines of code—it’s verified truth',
            detail: 'Shipping features in isolation feels productive, yet real progress only happens when real user behavior confirms or refutes your core assumption.',
          },
          {
            lead: 'Identify your Leap-of-Faith assumptions first',
            detail: 'Before building a cathedral, test the two make-or-break hypotheses: Value Hypothesis (does it genuinely deliver value?) and Growth Hypothesis (how do users discover it?).',
          },
        ],
      },
      {
        title: '2. Build → Measure → Learn & The True MVP',
        points: [
          {
            lead: 'Minimum Viable Product = fastest learning vehicle',
            detail: 'An MVP is not sloppy junk; it is the smallest clean version that tests your riskiest assumption with real users immediately.',
          },
          {
            lead: 'Minimize total time through the feedback loop',
            detail: 'Speed through Build → Measure → Learn beats polishing version 1.0 in secret for six months.',
          },
        ],
      },
      {
        title: '3. Actionable Metrics & Pivot vs. Persevere',
        points: [
          {
            lead: 'Reject Vanity Metrics',
            detail: 'Total page views or cumulative signups always go up and flatter ego. Track Actionable Metrics instead—retention cohorts, repeat daily usage, and conversion rates.',
          },
          {
            lead: 'Pivot strategy while keeping vision',
            detail: 'A pivot is a structured course correction based on evidence—changing the engine, audience, or channel without abandoning the mission.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Build → Measure → Learn', explanation: 'Plan backward from what you need to learn, choose the metric, then build the smallest test.' },
      { label: 'Vanity vs. Actionable Metrics', explanation: 'Vanity metrics stroke ego; actionable metrics tell you clearly what cause produced what effect.' },
      { label: 'Pivot or Persevere', explanation: 'Scheduled evidence checkpoints stop you from stubbornly grinding a broken path.' },
    ],
    execution: {
      floor5Min: 'Write down the #1 untested assumption behind your current project—and name one 1-day test that would prove or disprove it.',
      flow15Min: 'Replace one vanity metric you watch (total views/hours) with one actionable cohort metric (weekly active reps or real conversions).',
      notToDo: 'Never spend weeks secretly polishing v2 features before testing whether real users love v1.',
      teachBackPrompt: 'Where in your current projects or habits are you mistaking "building more" for real validated progress?',
    },
    bottomLineDelta:
      'Completes Tier 4 by grounding Thiel’s big vision in scientific execution—protecting builders from spending months perfecting things before testing reality.',
  },

  // =========================================================================
  // TIER 5: BIOLOGY, LONGEVITY & SYSTEMS MASTERY
  // =========================================================================
  {
    id: 'why-we-sleep-walker',
    tier: 5,
    orderInTier: 1,
    title: 'Why We Sleep',
    author: 'Matthew Walker',
    category: 'Neurobiology & Cognitive Recovery',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Sleep is not passive downtime or a sign of laziness—it is an active biological necessity that consolidates memory, repairs metabolic and immune hardware, cleans neurotoxins, and calibrates emotional judgment.',
    pillars: [
      {
        title: '1. The Two Sleep Engines (Circadian + Adenosine)',
        points: [
          {
            lead: 'Circadian rhythm vs. sleep pressure',
            detail: 'Your internal ~24-hour clock sets wakefulness waves while adenosine accumulates every hour you stay awake, creating sleep pressure.',
          },
          {
            lead: 'Caffeine masks fatigue—it doesn’t erase it',
            detail: 'Caffeine blocks adenosine receptors with a long half-life (~5–7 hours); afternoon coffee quietly shreds deep slow-wave sleep even if you still fall asleep easily.',
          },
          {
            lead: 'Alcohol sedates rather than restores',
            detail: 'Nightcaps fragment sleep architecture and strongly suppress REM sleep, robbing you of memory integration and emotional reset.',
          },
        ],
      },
      {
        title: '2. NREM vs. REM: Your Nightly Memory Upgrade',
        points: [
          {
            lead: 'Deep NREM sleep moves facts from short-term to permanent storage',
            detail: 'During early-night deep sleep, your hippocampus transfers the day’s learning into long-term cortical vaults—and clears space to absorb tomorrow’s learning.',
          },
          {
            lead: 'REM sleep wires creativity and emotional steadiness',
            detail: 'Concentrated in the final hours of an 8-hour night, REM cross-links distant ideas for problem-solving and strips painful emotional charge from hard memories.',
          },
          {
            lead: 'Cutting sleep from 8h to 6h steals disproportionately from REM',
            detail: 'Losing the last 2 hours of sleep can cut 60%+ of your REM dreaming cycle, hitting creativity and impulse control hardest.',
          },
        ],
      },
      {
        title: '3. Practical Sleep Hygiene Protocol',
        points: [
          {
            lead: 'Regularity is king',
            detail: 'Going to bed and waking at the same time every day—even weekends—is the single strongest anchor for sleep depth.',
          },
          {
            lead: 'Cool, dark, screen-free wind-down',
            detail: 'Your core body temperature must drop ~1°C to initiate sleep; bright blue screens delay melatonin release and trick the brain into daytime mode.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Sleep Before = Prep · Sleep After = Save', explanation: 'Without sleep before learning, encoding drops; without sleep after, the Save button never fires.' },
      { label: 'NREM = Transfer · REM = Connect', explanation: 'Deep sleep saves raw facts; REM weaves facts into original insight and emotional calm.' },
      { label: 'Adenosine Crash', explanation: 'Caffeine only pauses the sleep-pressure timer—when it clears, the backlog hits all at once.' },
    ],
    execution: {
      floor5Min: 'Set a hard caffeine cutoff (8–10 hours before bed) and a recurring "Start Wind-Down" alarm 45 minutes before target sleep.',
      flow15Min: 'Optimize your bedroom tonight: cool room, pitch dark, phone charging away from your pillow so you wake naturally without doomscrolling.',
      notToDo: 'Never pull a short-sleep "hustle night" before heavy learning or major decisions—sleep debt impairs judgment like mild intoxication.',
      teachBackPrompt: 'Why does cutting 2 hours off an 8-hour night damage creativity and emotional control much more than 25%?',
    },
    bottomLineDelta:
      'Opens Tier 5 by giving you the hard neuroscience behind Kwik’s Key #7—showing why protecting sleep is the #1 cognitive multiplier for everything in Tiers 1–4.',
  },
  {
    id: 'outlive-attia',
    tier: 5,
    orderInTier: 2,
    title: 'Outlive: The Science & Art of Longevity',
    author: 'Peter Attia',
    category: 'Medical Literacy & Medicine 3.0',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Conventional Medicine 2.0 waits until disease strikes and tries to extend lifespan late in the game. Medicine 3.0 intervenes decades early to extend Healthspan—keeping mind, strength, and metabolism sharp into your final decade.',
    pillars: [
      {
        title: '1. Medicine 3.0 & The Four Horsemen',
        points: [
          {
            lead: 'Lifespan vs. Healthspan',
            detail: 'Adding extra frail years isn’t the goal; the target is squaring the curve so physical mobility and cognitive clarity stay high for decades.',
          },
          {
            lead: 'Prevent the Four Horsemen decades early',
            detail: 'Atherosclerotic cardiovascular disease, Cancer, Neurodegenerative disease (Alzheimer’s/dementia), and Metabolic dysfunction (insulin resistance / Type 2 diabetes) brew silently for 20–30 years before symptoms.',
          },
          {
            lead: 'Metabolic health is the common soil',
            detail: 'Insulin resistance and chronic inflammation amplify risk across all four chronic diseases—monitoring ApoB, fasting insulin, and visceral fat early changes trajectories.',
          },
        ],
      },
      {
        title: '2. Exercise Is the Most Potent Longevity Drug',
        points: [
          {
            lead: 'Train four distinct pillars—not just one',
            detail: 'Zone 2 aerobic base (mitochondrial efficiency), VO2 max intervals (strongest statistical predictor of longevity), Strength/muscle mass (metabolic & fall armor), and Stability (injury prevention).',
          },
          {
            lead: 'Train for the "Centenarian Decathlon"',
            detail: 'Work backward from the 10 physical tasks you want to perform at 85 (lifting luggage, climbing stairs, getting up off the floor) and build huge strength reserve today.',
          },
        ],
      },
      {
        title: '3. Nutritional Biochemistry & Emotional Health',
        points: [
          {
            lead: 'Skip tribal diet wars—focus on outcomes',
            detail: 'Prioritize adequate protein to preserve muscle mass, avoid chronic energy surplus/insulin spikes, and evaluate nutrition by real biomarkers and energy.',
          },
          {
            lead: 'Longevity without emotional health misses the point',
            detail: 'Why live longer if you are chronically miserable? Emotional self-mastery and deep relationships are core medical pillars, not afterthoughts.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Medicine 2.0 vs. Medicine 3.0', explanation: 'Reactive late treatment vs. proactive early prevention tailored to individual risk.' },
      { label: 'The Four Horsemen', explanation: 'Heart disease, Cancer, Neurodegeneration, Metabolic dysfunction—all share upstream preventive levers.' },
      { label: 'Centenarian Decathlon', explanation: 'Back-casting your physical training today from the strength and balance you want decades from now.' },
    ],
    execution: {
      floor5Min: 'Write down 5 physical activities you want to still do effortlessly at age 80—and add one 20-minute brisk Zone 2 walk today.',
      flow15Min: 'Audit your weekly movement across Attia’s 4 buckets (Zone 2 cardio, VO2 max, Strength, Stability) and fill the missing bucket on your calendar.',
      notToDo: 'Never treat health checkups as passive "wait until something hurts"—track basic biomarkers and movement proactively.',
      teachBackPrompt: 'Which of Attia’s 4 exercise pillars (Zone 2, VO2 max, Strength, Stability) is currently your biggest blind spot?',
    },
    bottomLineDelta:
      'Equips you with medical-grade preventative literacy—giving your brain and body a multi-decade runway so your learning, wealth, and business gains actually pay off.',
  },
  {
    id: 'thinking-fast-slow-kahneman',
    tier: 5,
    orderInTier: 3,
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    category: 'Decision Science & Cognitive Biases',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Your mind operates through two modes—fast, intuitive, automatic System 1 and slow, effortful, analytical System 2. System 1 is brilliant for everyday navigation, yet predictably hijacks high-stakes judgment with systematic biases.',
    pillars: [
      {
        title: '1. System 1 vs. System 2 & WYSIATI',
        points: [
          {
            lead: 'System 2 is lazy by evolutionary design',
            detail: 'Deliberate analysis burns real cognitive effort, so System 2 routinely rubber-stamps System 1’s quick snap story unless intentionally triggered.',
          },
          {
            lead: 'WYSIATI: "What You See Is All There Is"',
            detail: 'Your brain jumps to confident conclusions from whatever tiny fragment of information sits right in front of you—ignoring missing base rates and unseen counter-evidence.',
          },
        ],
      },
      {
        title: '2. High-Cost Biases to Catch in Real Time',
        points: [
          {
            lead: 'Anchoring & Availability Bias',
            detail: 'The first number you hear silently pulls your estimate toward it; vivid recent headlines make rare risks feel common and silent compounding risks feel invisible.',
          },
          {
            lead: 'Loss Aversion & Sunk-Cost Trap',
            detail: 'Losses hurt roughly twice as intensely as equivalent gains feel good—causing people to hold losing investments, dead projects, or bad habits far too long.',
          },
          {
            lead: 'Planning Fallacy (Inside View vs. Outside View)',
            detail: 'We imagine best-case timelines ("Inside View") while ignoring how long similar projects actually took others ("Outside View" base rates).',
          },
        ],
      },
      {
        title: '3. Debiasing Tools for High-Stakes Decisions',
        points: [
          {
            lead: 'Run a Pre-Mortem before committing',
            detail: 'Imagine it is 12 months from now and this decision failed catastrophically—write down all the reasons why. This unlocks honest skepticism before ego locks in.',
          },
          {
            lead: 'Always pull the Outside View (Base Rates)',
            detail: 'Before forecasting a business, investment, or timeline, ask: "What is the real historical success rate and average timeline for comparable attempts?"',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'System 1 (Fast/Auto) vs. System 2 (Slow/Check)', explanation: 'Trust System 1 in well-practiced regular environments; force System 2 on rare, high-stakes bets.' },
      { label: 'WYSIATI', explanation: 'Confidence reflects story coherence, not completeness of evidence—always ask what information is missing.' },
      { label: 'The Pre-Mortem', explanation: 'Time-traveling to a future failure surfaces hidden blind spots before you spend time or money.' },
    ],
    execution: {
      floor5Min: 'On your next significant decision, pause 2 minutes and ask: "What base rate or missing counter-evidence is my System 1 ignoring?"',
      flow15Min: 'Run a written 10-minute Pre-Mortem on your biggest current goal or project—list 5 ways it could fail and add 1 guardrail for each.',
      notToDo: 'Never mistake a smooth, confident gut feeling for verified evidence on complex financial, medical, or business choices.',
      teachBackPrompt: 'Which cognitive bias (Anchoring, Loss Aversion, Availability, or Planning Fallacy) has cost you the most time or money recently?',
    },
    bottomLineDelta:
      'Upgrades your thinking hardware directly—protecting your investing (Tier 3), business bets (Tier 4), and health choices (Tier 5) from predictable brain glitches.',
  },
  {
    id: 'thinking-in-systems-meadows',
    tier: 5,
    orderInTier: 4,
    title: 'Thinking in Systems',
    author: 'Donella H. Meadows',
    category: 'Systems Architecture & Leverage Points',
    sourceType: 'curated-briefing',
    readTimeMin: 6,
    coreThesis:
      'Complex problems in health, habits, finance, and business rarely stem from isolated events—they emerge from underlying Stocks, Flows, and Feedback Loops. Lasting mastery comes from pulling high-leverage structural points instead of fighting symptoms.',
    pillars: [
      {
        title: '1. Stocks, Flows & Feedback Loops',
        points: [
          {
            lead: 'See the bathtub, not just the splash',
            detail: 'A Stock is what accumulates (knowledge, savings, muscle, trust). Flows are the daily inflows and outflows. Stocks change slowly—giving systems both inertia and resilience.',
          },
          {
            lead: 'Balancing vs. Reinforcing loops',
            detail: 'Balancing loops seek stability (thermostat, body homeostasis, burnout brakes); Reinforcing loops compound exponentially in either direction (virtuous skill/wealth growth or vicious doomscroll spirals).',
          },
          {
            lead: 'Delays cause overcorrection',
            detail: 'When results lag behind action (like learning, dieting, or investing), impatiently yanking knobs causes wild oscillation and quitting right before compounding kicks in.',
          },
        ],
      },
      {
        title: '2. Why Systems Break (Traps & Bottlenecks)',
        points: [
          {
            lead: 'Shifting the Burden to the Intervenor (Addiction)',
            detail: 'Quick symptom fixes (caffeine for sleep debt, scrolling for stress) temporarily relieve pain while eroding the underlying natural capacity—making you more dependent on the crutch.',
          },
          {
            lead: 'Fix the bottleneck, not non-constraints',
            detail: 'Optimizing an already-fast part of a system changes nothing; find the single limiting rate-factor governing the whole loop.',
          },
        ],
      },
      {
        title: '3. High-Leverage Intervention Points',
        points: [
          {
            lead: 'Parameters are weak; rules, goals, and paradigms are massive',
            detail: 'Tweaking tiny numbers (pushing willpower 10% harder) is low leverage. Changing information feedback (visible tracking), system rules (Not-To-Do guardrails), goals, and core paradigms ("I am...") transforms the entire system effortlessly.',
          },
          {
            lead: 'Stay humble and dance with systems',
            detail: 'You cannot control complex living systems by brute force—listen to feedback, expose mental models to reality, and iterate calmly.',
          },
        ],
      },
    ],
    mentalModels: [
      { label: 'Stock · Inflow · Outflow', explanation: 'Every area of life (energy, cash, mastery) is a stock governed by daily inflow and outflow rates.' },
      { label: 'Reinforcing vs. Balancing Loops', explanation: 'Spot whether a habit is compounding in your favor or pulling you quietly back to an old baseline.' },
      { label: 'Leverage Points Hierarchy', explanation: 'Paradigm & Goals > Rules & Information Flows > Brute-force parameter pushing.' },
    ],
    execution: {
      floor5Min: 'Sketch one Reinforcing Loop in your life (good or bad) on paper and identify the single rule or cue that flips its direction.',
      flow15Min: 'Audit your personal weekly operating system as a Meadows diagram: identify your #1 bottleneck stock (sleep, focus, cash, or skill reps) and adjust one structural rule.',
      notToDo: 'Never keep pushing harder on low-leverage willpower when changing an environment rule or feedback loop solves the problem permanently.',
      teachBackPrompt: 'Where in your daily life are you "shifting the burden" to a short-term comfort fix that weakens your long-term capacity?',
    },
    bottomLineDelta:
      'The capstone meta-framework of the entire 5-Tier Staircase—unifying mindset, habits, finance, business, and health into one coherent systems-design lens.',
  },
];
