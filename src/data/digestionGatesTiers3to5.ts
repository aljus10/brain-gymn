import type { BookDigestionGate } from './digestionGatesTiers1to2';

export const DIGESTION_GATES_TIERS_3_TO_5: Record<string, BookDigestionGate> = {
  // =========================================================================
  // TIER 3: FINANCIAL LITERACY, LEVERAGE & INVESTING
  // =========================================================================
  'psychology-of-money-housel': {
    digestionChecklist: [
      'Calculated my true essential monthly living baseline and current emergency cash runway.',
      'Identified one area where ego/status spending was silently shrinking my savings gap.',
      'Set or verified an automated transfer into savings/investments right after income arrives.',
    ],
    masteryQuiz: [
      {
        id: 'pom-q1',
        scenario:
          'Your coworker wants to borrow 3× leverage to chase a hot tech stock that doubled last month so he can "catch up faster." Applying Housel’s core principles, what is the biggest danger?',
        options: [
          'His spreadsheet formula might be slightly off by 1%.',
          'Removing Room for Error risks a wipeout that breaks compounding—survival matters more than maximizing single-year returns.',
          'Tech stocks never go up two months in a row.',
        ],
        correctIndex: 1,
        explanation:
          'Staying wealthy requires Room for Error and avoiding fatal leverage; compounding only works if you stay in the game long enough.',
      },
      {
        id: 'pom-q2',
        scenario:
          'Two friends both earn the same income. Alex drives a financed luxury car with $1,000 in savings; Sam drives an older car and quietly owns 18 months of runway + investments. Who has true wealth?',
        options: [
          'Alex, because high visible lifestyle attracts business opportunities.',
          'Sam — wealth is the unspent assets you don’t see, buying autonomy and control over time.',
          'Both are equally wealthy because their salaries match.',
        ],
        correctIndex: 1,
        explanation:
          'Rich is visible current spending; Wealth is hidden financial assets not yet spent, giving you freedom over your calendar.',
      },
      {
        id: 'pom-q3',
        scenario:
          'Markets drop 22% and a new investor panics, thinking "I broke a rule and got punished—I should sell everything." How does Housel reframe volatility?',
        options: [
          'Treat volatility as a fee (the admission ticket for long-term returns), not a fine meaning you failed.',
          'Sell immediately and wait until headlines feel completely safe again.',
          'Switch into day-trading to recover the 22% this week.',
        ],
        correctIndex: 0,
        explanation:
          'Reframing market drops as an expected fee—rather than a fine—stops emotional panic-selling at the worst moment.',
      },
    ],
  },

  'simple-path-to-wealth-collins': {
    digestionChecklist: [
      'Audited all recurring subscriptions and any debt interest rates; cut at least 1 unnecessary drain.',
      'Computed my exact current savings rate (`Monthly Saved ÷ Net Income`) and set a 90-day target.',
      'Mapped out a simple, automated, low-fee broad-market investing plan rather than chasing random tips.',
    ],
    masteryQuiz: [
      {
        id: 'spw-q1',
        scenario:
          'Your friend has $5,000 spare cash and carries a credit card charging 24% APR while debating whether to buy stocks hoping for 10% returns. What does The Simple Path to Wealth say?',
        options: [
          'Invest in stocks first because compounding takes time.',
          'Pay off the 24% debt immediately—eliminating high-interest debt is a guaranteed, risk-free 24% return.',
          'Split it into 10 speculative picks to beat 24%.',
        ],
        correctIndex: 1,
        explanation:
          'Consumer debt compounds aggressively against you; paying off 24% debt beats almost any realistic market return with zero risk.',
      },
      {
        id: 'spw-q2',
        scenario:
          'Why does raising your savings rate from 10% to 40% dramatically shorten your years to financial independence?',
        options: [
          'It works from both ends simultaneously: you invest 4× more every month AND permanently lower the annual lifestyle cost your portfolio must cover.',
          'Banks automatically give higher interest rates to 40% savers.',
          'It removes all market volatility.',
        ],
        correctIndex: 0,
        explanation:
          'A higher savings rate accelerates compounding inflow while shrinking your required freedom target (`25× annual spending`).',
      },
      {
        id: 'spw-q3',
        scenario:
          'An advisor pitches an actively managed fund charging 1.75% annual fees claiming they will pick winning stocks. Why does Collins favor a broad low-cost index fund instead?',
        options: [
          'Index funds never drop during recessions.',
          'High fees silently compound against you over decades, while a total-market index self-cleanses—dropping losers and riding big winners automatically.',
          'Active funds are illegal for individual investors.',
        ],
        correctIndex: 1,
        explanation:
          'Buying the haystack at near-zero fee lets the self-cleansing market capture outsized winners without losing decades of compounding to fees.',
      },
    ],
  },

  'almanack-naval-ravikant': {
    digestionChecklist: [
      'Listed 3 skills/topics that feel like play to me but look like hard work to others (my Specific Knowledge intersection).',
      'Identified one manual task or insight I can package into Code or Media (permissionless leverage).',
      'Dropped one status-chasing comparison and redirected that energy toward building owned skills or assets.',
    ],
    masteryQuiz: [
      {
        id: 'nav-q1',
        scenario:
          'A talented freelancer keeps raising her hourly rate slightly, yet hits an income ceiling because there are only 24 hours in a day and vacations stop her pay. What core shift does Naval prescribe?',
        options: [
          'Work 16 hours a day and skip vacations for 5 years.',
          'Decouple income from hours by owning equity or products powered by permissionless leverage (code and media).',
          'Chase a more prestigious corporate job title.',
        ],
        correctIndex: 1,
        explanation:
          'Renting time scales linearly and caps fast. True wealth requires equity + leverage (especially zero-marginal-cost code/media) working while you sleep.',
      },
      {
        id: 'nav-q2',
        scenario:
          'Why does Naval say "in an age of infinite leverage, judgment is the most important skill"?',
        options: [
          'Because leverage multiplies both right and wrong directions—one wise call with high leverage beats 1,000 frantic hours headed the wrong way.',
          'Because hard work no longer matters at all.',
          'Because judgment lets you memorize stock tickers faster.',
        ],
        correctIndex: 0,
        explanation:
          'Leverage is a force multiplier: speed in the wrong direction just gets you lost faster. Calm, foundational judgment sets direction.',
      },
      {
        id: 'nav-q3',
        scenario:
          'Someone wants to copy a trendy dropshipping template that 50,000 people learned in a 2-hour course. Why does Naval warn this won’t build durable wealth?',
        options: [
          'If society can easily train anyone to do it in a weekend, competition drives margins to zero—real Specific Knowledge is uniquely earned through curiosity and obsession.',
          'Online commerce never makes money.',
          'Courses are always outdated.',
        ],
        correctIndex: 0,
        explanation:
          'Easily trainable skills become commodities. Specific Knowledge sits at the intersection of authentic curiosity, deep craft, and accountability.',
      },
    ],
  },

  'intelligent-investor-graham': {
    digestionChecklist: [
      'Wrote a 3-line personal Investment Policy Statement defining my lane (Defensive vs. Enterprising) and crash rule.',
      'Looked at a real business’s fundamentals (revenue, profit, debt) instead of only staring at its price chart.',
      'Applied Margin of Safety thinking to one financial or life commitment so downside can never knock me out.',
    ],
    masteryQuiz: [
      {
        id: 'ig-q1',
        scenario:
          'A solid, profitable business drops 30% in price during a broad market panic even though its real earnings and balance sheet barely changed. How does Graham’s "Mr. Market" allegory tell you to respond?',
        options: [
          'Assume Mr. Market knows a secret disaster and sell right away.',
          'Treat Mr. Market as an emotional partner offering a bargain—never let his mood dictate intrinsic value; either ignore him or buy with a Margin of Safety.',
          'Refresh the stock ticker every 5 minutes until it turns green.',
        ],
        correctIndex: 1,
        explanation:
          'Mr. Market is there to serve you with occasional mispriced offers, never to instruct you on what a real business is worth.',
      },
      {
        id: 'ig-q2',
        scenario:
          'What is the core operational meaning of Benjamin Graham’s "Margin of Safety"?',
        options: [
          'Never invest in equities at all—keep 100% in cash.',
          'Pay meaningfully less than conservative intrinsic value so analytical errors, bad luck, or downturns cannot cause permanent capital loss.',
          'Only buy companies that promise guaranteed 50% annual growth.',
        ],
        correctIndex: 1,
        explanation:
          'Like building a bridge rated for 30,000 lbs to carry a 10,000-lb truck, Margin of Safety absorbs inevitable human forecasting errors.',
      },
      {
        id: 'ig-q3',
        scenario:
          'A busy physician with 2 spare hours a month wants to pick individual turnaround stocks in his free time. Which Graham lane fits his real time budget?',
        options: [
          'Defensive Investor — low-maintenance, diversified, automated allocation rather than part-time speculative stock picking.',
          'Enterprising Investor — concentrated daily trading.',
          'Margin speculator — using borrowed funds to speed up returns.',
        ],
        correctIndex: 0,
        explanation:
          'Graham draws a sharp line: Enterprising investing requires serious, full-craft analysis. Without that time commitment, stay Defensive.',
      },
    ],
  },

  // =========================================================================
  // TIER 4: BUSINESS, STRATEGY & HIGH-LEVERAGE CREATION
  // =========================================================================
  'e-myth-revisited-gerber': {
    digestionChecklist: [
      'Documented one recurring workflow I do every week into a crisp 5-step checklist/SOP.',
      'Audited my week by ratio of Technician (doing tasks) vs. Manager (systems) vs. Entrepreneur (vision).',
      'Scheduled a weekly 45-minute "Work ON the System" review instead of only executing tickets.',
    ],
    masteryQuiz: [
      {
        id: 'emyth-q1',
        scenario:
          'A brilliant web designer quits her agency to start her own studio. Two years later she works 70 hours a week, handles every pixel and invoice herself, and cannot take a 3-day vacation. What trapped her?',
        options: [
          'She isn’t talented enough at design.',
          'The Fatal Assumption — mistaking technical craft skill for business-building skill, creating a grueling job instead of a repeatable system.',
          'Design agencies can never be profitable.',
        ],
        correctIndex: 1,
        explanation:
          'Great Technicians often open businesses without building Manager systems or Entrepreneur vision—trapping themselves inside manual delivery.',
      },
      {
        id: 'emyth-q2',
        scenario:
          'What does Gerber mean by building a "Franchise Prototype" even if you never plan to franchise?',
        options: [
          'Design every core workflow so cleanly documented and repeatable that ordinary trained people can deliver reliable excellence without founder heroics.',
          'Sell franchise licenses before your first product works.',
          'Make your brand look identical to fast-food chains.',
        ],
        correctIndex: 0,
        explanation:
          'Systems run the business and people run the systems. Designing like a Franchise Prototype frees the business from depending on one person’s memory and energy.',
      },
      {
        id: 'emyth-q3',
        scenario:
          'A founder discovers a slightly better onboarding email that doubles client activation, celebrates, and forgets to write it down. Which step of Gerber’s Business Development loop did he skip?',
        options: [
          'Innovation — coming up with the idea.',
          'Orchestration — locking the quantified winner permanently into the company playbook so it happens every single time.',
          'Primary Aim — picking a personal life goal.',
        ],
        correctIndex: 1,
        explanation:
          'Innovate → Quantify → Orchestrate. Without Orchestration, winning improvements vanish back into random habits.',
      },
    ],
  },

  '100m-offers-hormozi': {
    digestionChecklist: [
      'Scored my primary skill, product, or service across all 4 variables of Hormozi’s Value Equation (1–10).',
      'Listed the top 5 obstacles a customer/user hits and designed 1 concrete asset to remove friction.',
      'Rewrote one pitch or portfolio description around Dream Outcome + Speed + Low Effort instead of raw hours.',
    ],
    masteryQuiz: [
      {
        id: 'hrm-q1',
        scenario:
          'Two fitness coaches promise the exact same Dream Outcome ("lose 15 lbs"). Coach A sends a 90-page PDF to figure out alone; Coach B delivers pre-built 10-minute meal lists, grocery templates, and quick form checks. Using the Value Equation, why can Coach B charge 5× more?',
        options: [
          'Coach B uses fancier fonts in the PDF.',
          'Coach B crushes the denominator (Time Delay and Effort & Sacrifice) while raising Perceived Likelihood.',
          'Coach B promises an unrealistic dream outcome.',
        ],
        correctIndex: 1,
        explanation:
          'Value = (Dream Outcome × Likelihood) ÷ (Time Delay × Effort). Slashing effort and delay multiplies real perceived value massively.',
      },
      {
        id: 'hrm-q2',
        scenario:
          'A developer notices prospects keep comparing her quote strictly on hourly price against cheaper competitors. What is the real root problem according to $100M Offers?',
        options: [
          'She needs to drop her hourly rate 20% below everyone else.',
          'Her offer is positioned as an interchangeable commodity instead of a differentiated outcome-based Category of One.',
          'Clients never value software quality.',
        ],
        correctIndex: 1,
        explanation:
          'Price shopping happens when buyers see identical commodities. Solving every obstacle around a clear outcome exits commodity price wars.',
      },
      {
        id: 'hrm-q3',
        scenario:
          'Before perfecting branding or logos, what single factor does Hormozi say outweighs almost everything else when picking what to sell?',
        options: [
          'Finding a "Starving Crowd" — a growing market with urgent pain, purchasing power, and clear targeting.',
          'Choosing the trendiest logo and color palette.',
          'Pricing as cheaply as possible to get volume.',
        ],
        correctIndex: 0,
        explanation:
          'A solid offer in front of a starving crowd beats a brilliant offer pitched to people who feel no urgent pain.',
      },
    ],
  },

  'zero-to-one-thiel': {
    digestionChecklist: [
      'Wrote my honest answer to the Contrarian Question ("What important truth do most people in my field currently overlook?").',
      'Defined one narrow, winnable niche where I can deliver 10× better craft instead of copying a crowded mass market.',
      'Designed distribution/sharing directly into a project plan instead of hoping "build it and they will come."',
    ],
    masteryQuiz: [
      {
        id: 'zto-q1',
        scenario:
          'A startup pitches "We’re going after the $500 billion global food market—if we just capture 1%, we’ll be huge!" Why does Peter Thiel treat this pitch as a major red flag?',
        options: [
          'Food isn’t a big enough market.',
          'Starting huge plunges you straight into brutal commodity competition; durable category creators dominate a tiny concentrated niche first, then expand outward.',
          'Startups should never mention revenue numbers.',
        ],
        correctIndex: 1,
        explanation:
          'Small-market domination lets you achieve a 10× leap without getting crushed by incumbents—then expand concentrically.',
      },
      {
        id: 'zto-q2',
        scenario:
          'An engineering team builds a genuinely superior technical tool but refuses to spend time on sales or distribution because "great products sell themselves." What does Zero to One say?',
        options: [
          'They are right—sales is only for mediocre products.',
          'Poor distribution, not poor product, is the #1 cause of failure—distribution must be engineered alongside the product.',
          'They should open-source everything and hope it goes viral.',
        ],
        correctIndex: 1,
        explanation:
          'Even a 10× product dies unseen without deliberate distribution matched to its price point and customer acquisition math.',
      },
      {
        id: 'zto-q3',
        scenario:
          'Why does Thiel say "Competition is for losers"?',
        options: [
          'Because intense head-to-head rivalry erodes margins to survival level and traps founders in copying rivals instead of creating unique 0-to-1 value.',
          'Because competitors are always unethical.',
          'Because winning a market is purely luck.',
        ],
        correctIndex: 0,
        explanation:
          'Perfect competition strips away the profits needed to plan long-term; creating unique 0-to-1 value escapes zero-sum copycat wars.',
      },
    ],
  },

  'lean-startup-ries': {
    digestionChecklist: [
      'Identified the single riskiest "Leap-of-Faith" assumption in a project I am building or planning.',
      'Designed a fast, small MVP test I can put in front of real people within days instead of building in secret for months.',
      'Replaced one ego-flattering Vanity Metric with an Actionable retention or completion metric.',
    ],
    masteryQuiz: [
      {
        id: 'ls-q1',
        scenario:
          'A founder spends 9 months coding a sleek app with 25 features in secret without showing a single user, then launches to silence. Which Lean Startup failure occurred?',
        options: [
          'He didn’t add enough features before launch.',
          'He skipped tight Build → Measure → Learn loops and failed to test his Leap-of-Faith Value Hypothesis early with an MVP.',
          'He spent too much time talking to users.',
        ],
        correctIndex: 1,
        explanation:
          'Perfecting something nobody wants is the ultimate builder waste. An MVP tests your riskiest assumption as fast as possible.',
      },
      {
        id: 'ls-q2',
        scenario:
          'A team celebrates hitting "10,000 cumulative signups!" even though 97% of users never return after Day 1. What kind of metric is fooling them?',
        options: [
          'A Vanity Metric — cumulative totals always rise and flatter ego while hiding broken retention.',
          'An Actionable Cohort Metric showing strong product-market fit.',
          'A Leading Indicator of viral growth.',
        ],
        correctIndex: 0,
        explanation:
          'Vanity metrics stroke ego without revealing cause and effect; cohort retention tells you truthfully whether users actually get value.',
      },
      {
        id: 'ls-q3',
        scenario:
          'After three clean experiments show users ignore Feature A but repeatedly pay for a small workflow inside Feature B, what is a smart Pivot?',
        options: [
          'Abandon the company vision completely and start in an unrelated industry.',
          'Keep the core vision while pivoting the product strategy cleanly around the validated demand in Feature B.',
          'Hide the test results and keep pushing Feature A harder.',
        ],
        correctIndex: 1,
        explanation:
          'A Pivot is a structured strategic course correction grounded in validated learning—changing the engine while keeping the mission.',
      },
    ],
  },

  // =========================================================================
  // TIER 5: BIOLOGY, LONGEVITY & SYSTEMS MASTERY
  // =========================================================================
  'why-we-sleep-walker': {
    digestionChecklist: [
      'Locked a consistent wake/sleep time window and set a hard caffeine cutoff 8–10 hours before bed.',
      'Cleared bright screens 30–45 minutes before sleep and kept my bedroom cool and dark.',
      'Protected a full night’s sleep after an intense learning session so NREM/REM consolidation could run.',
    ],
    masteryQuiz: [
      {
        id: 'wws-q1',
        scenario:
          'Your classmate drinks a double espresso at 4:30 PM, sleeps fine at 11 PM, yet wakes up groggy every morning and wonders why. What biological mechanism explains this?',
        options: [
          'Caffeine has a long half-life (~5–7h), quietly blocking adenosine receptors and stripping deep slow-wave sleep quality even when you fall asleep.',
          'Coffee only affects people who sleep less than 5 hours.',
          'Espresso improves deep NREM sleep so he must just need more coffee.',
        ],
        correctIndex: 0,
        explanation:
          'Even if caffeine doesn’t stop you from falling asleep, residual caffeine reduces deep restorative NREM sleep depth dramatically.',
      },
      {
        id: 'wws-q2',
        scenario:
          'A designer routinely cuts her 8-hour sleep down to 6 hours on weekdays, thinking "I only lost 25% of my sleep." Why is her creativity and emotional steadiness hit way harder than 25%?',
        options: [
          'REM sleep is heavily concentrated in the final 2 hours of an 8-hour night—cutting those hours can wipe out 60%+ of REM.',
          'Deep NREM sleep only happens after 7 hours.',
          'Because 6 hours causes zero harm to REM.',
        ],
        correctIndex: 0,
        explanation:
          'Sleep architecture is back-loaded with REM in the final morning cycles, making the last 2 hours crucial for creative synthesis and emotional balance.',
      },
      {
        id: 'wws-q3',
        scenario:
          'Why does Walker say you need sleep BOTH before learning and after learning?',
        options: [
          'Sleep before clears short-term hippocampal inbox space to encode new facts; sleep after hits "Save," transferring facts into permanent long-term storage.',
          'Sleep only helps after learning; before learning doesn’t matter.',
          'Only napping counts for memory consolidation.',
        ],
        correctIndex: 0,
        explanation:
          'Sleep before prepares neural encoding capacity; deep NREM + REM sleep after consolidates and integrates the new memories.',
      },
    ],
  },

  'outlive-attia': {
    digestionChecklist: [
      'Wrote down 5 concrete physical tasks for my personal "Centenarian Decathlon" at age 80+.',
      'Audited my weekly movement across Attia’s 4 buckets (Zone 2 cardio, VO2 max, Strength, Stability) and scheduled my missing bucket.',
      'Reviewed my next proactive preventative health checkup / baseline metabolic markers rather than waiting for symptoms.',
    ],
    masteryQuiz: [
      {
        id: 'out-q1',
        scenario:
          'A healthy-feeling 34-year-old says, "My annual basic checkup was normal, so I’ll worry about heart health, metabolic health, and strength training in my 50s." How does Medicine 3.0 respond?',
        options: [
          'Wait until age 55—preventing disease early has no effect.',
          'The Four Horsemen (heart disease, cancer, neurodegeneration, metabolic dysfunction) develop silently over decades; Medicine 3.0 intervenes 20–30 years early to protect Healthspan.',
          'Just take painkillers if symptoms ever appear later.',
        ],
        correctIndex: 1,
        explanation:
          'Medicine 2.0 treats late-stage disease reactively; Medicine 3.0 acts decades earlier on upstream metabolic, vascular, and strength reserves.',
      },
      {
        id: 'out-q2',
        scenario:
          'A runner logs 40 miles a week of steady jogging but does zero resistance training or stability work. Using Attia’s framework, what major longevity risk is he leaving exposed?',
        options: [
          'Jogging has no cardiovascular benefits.',
          'He is neglecting Strength (muscle mass / bone density / metabolic sink) and Stability (fall & injury prevention) needed for his final decades.',
          'He should stop all cardio immediately.',
        ],
        correctIndex: 1,
        explanation:
          'Longevity requires all four pillars—Zone 2 aerobic base, peak VO2 max, Strength/muscle mass, and Stability—working together.',
      },
      {
        id: 'out-q3',
        scenario:
          'What is the practical purpose of Attia’s "Centenarian Decathlon" exercise?',
        options: [
          'Training to run an actual marathon at age 100.',
          'Back-casting from the exact daily physical capacities you want at 85 (lifting bags, climbing stairs, getting off the floor) so you build huge reserve strength today.',
          'Competing in track-and-field events in your 30s.',
        ],
        correctIndex: 1,
        explanation:
          'Because muscle and VO2 max decline naturally with age, training deliberately for high reserve now guarantees independence later.',
      },
    ],
  },

  'thinking-fast-slow-kahneman': {
    digestionChecklist: [
      'Paused on a fast gut decision to ask: "What counter-evidence or base rate is my System 1 ignoring (WYSIATI)?"',
      'Ran a 5-minute written Pre-Mortem on an active project/plan before committing more time or money.',
      'Pulled an honest "Outside View" timeline/base rate instead of relying purely on optimistic best-case planning.',
    ],
    masteryQuiz: [
      {
        id: 'tfs-q1',
        scenario:
          'A team estimates their software launch will take 3 weeks because every step looks smooth in their head—ignoring that their last 4 comparable launches each took 9–11 weeks. Which bias is running?',
        options: [
          'Planning Fallacy — relying on the optimistic Inside View while ignoring real historical Outside View base rates.',
          'Loss Aversion — being overly afraid of deadlines.',
          'System 2 over-analysis.',
        ],
        correctIndex: 0,
        explanation:
          'The Inside View imagines a friction-free story; checking Outside View base rates calibrates realistic timelines immediately.',
      },
      {
        id: 'tfs-q2',
        scenario:
          'An investor refuses to sell a clearly deteriorating stock solely because she doesn’t want to "lock in the loss" below what she originally paid, even though she would never buy it fresh today. Which Kahneman bias explains this?',
        options: [
          'Availability Bias.',
          'Loss Aversion & Sunk-Cost Trap — losses hurt roughly twice as intensely as equivalent gains, distorting rational decisions.',
          'Anchoring on future profits.',
        ],
        correctIndex: 1,
        explanation:
          'Loss Aversion causes people to take bad risks or hold dead bets just to avoid emotionally realizing a past loss.',
      },
      {
        id: 'tfs-q3',
        scenario:
          'Before signing a major 2-year partnership, everyone in the room feels excited and unanimous. What Kahneman debiasing exercise surfaces hidden risks before ego locks in?',
        options: [
          'Run a Pre-Mortem: imagine it is 1 year later and the partnership failed miserably—have everyone independently write down why it failed.',
          'Take a quick voice vote while enthusiasm is high.',
          'Trust System 1 intuition because everyone agrees.',
        ],
        correctIndex: 0,
        explanation:
          'A Pre-Mortem legitimizes constructive skepticism and bypasses groupthink and WYSIATI before resources are committed.',
      },
    ],
  },

  'thinking-in-systems-meadows': {
    digestionChecklist: [
      'Mapped one recurring life pattern as a Stock + Inflow/Outflow + Feedback Loop on paper.',
      'Spotted one place where I was "Shifting the Burden" to a short-term crutch (scrolling/caffeine) instead of fixing the root stock.',
      'Changed one high-leverage system rule or information feedback loop instead of trying to push brute willpower harder.',
    ],
    masteryQuiz: [
      {
        id: 'tis-q1',
        scenario:
          'Whenever Jamal feels drained from sleeping 5 hours, he chugs energy drinks to survive the day—which ruins his sleep again that night, making him need even more energy drinks tomorrow. Which systems trap is this?',
        options: [
          'Shifting the Burden to the Intervenor — a quick symptom crutch erodes the natural underlying capacity and deepens addiction.',
          'A healthy Balancing Feedback Loop.',
          'A high-leverage paradigm shift.',
        ],
        correctIndex: 0,
        explanation:
          'Quick symptom relief that undermines the system’s native healing capacity traps you in a worsening dependency spiral.',
      },
      {
        id: 'tis-q2',
        scenario:
          'Someone wants to change their daily execution permanently. According to Meadows’ Leverage Points hierarchy, which intervention has FAR higher leverage than "trying 10% harder with willpower"?',
        options: [
          'Tweak minor parameters like buying slightly different pens.',
          'Change system Information Flows (visible daily tracking), Rules (Not-To-Do guardrails), and core Paradigm/Identity ("I am a Pro").',
          'Push harder against the same broken schedule.',
        ],
        correctIndex: 1,
        explanation:
          'Tweaking numbers/effort sits at the bottom of leverage; shifting feedback loops, rules, goals, and paradigms transforms the entire system.',
      },
      {
        id: 'tis-q3',
        scenario:
          'Why do impatient learners or investors often wreck a working system right before it pays off?',
        options: [
          'Because Stocks change slowly with real Delays—yanking controls frantically when feedback lags causes wild overcorrection.',
          'Because delays mean the system is broken.',
          'Because feedback loops only exist in physics, not human habits.',
        ],
        correctIndex: 0,
        explanation:
          'When there is a natural delay between daily inflows and visible stock growth, impatiently changing strategy every week prevents compounding from ever taking hold.',
      },
    ],
  },
};
