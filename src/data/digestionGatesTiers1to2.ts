import type { BookQuizQuestion } from '../types/atlas';

export interface BookDigestionGate {
  digestionChecklist: string[];
  masteryQuiz: BookQuizQuestion[];
}

export const DIGESTION_GATES_TIERS_1_TO_2: Record<string, BookDigestionGate> = {
  'limitless-expanded': {
    digestionChecklist: [
      'Named which of the 3 Ms (Mindset, Motivation, or Methods) is my biggest bottleneck this week.',
      'Completed one active encoding rep without outsourcing it to my phone (Memory Palace, Chain, or Name hook).',
      'Ran one focused study/reading block with notifications silenced to block the 4 Digital Supervillains.',
    ],
    masteryQuiz: [
      {
        id: 'lim-q1',
        scenario:
          'Your friend Carla knows all the study tips and genuinely wants to pass her exam, yet she keeps staring at the textbook exhausted and never starts. Using Limitless (Motivation = P × E × S3), what should she troubleshoot first?',
        options: [
          'Buy a more advanced speed-reading course to add more Methods.',
          'Check Energy (sleep/fuel) and shrink the opening step into a Small Simple Step (S3).',
          'Force herself to study for 4 straight hours to prove her willpower.',
        ],
        correctIndex: 1,
        explanation:
          'When Purpose is already there, zero Energy or an oversized first step zeroes out Motivation (P × E × S3). Fix energy and shrink to an S3 step.',
      },
      {
        id: 'lim-q2',
        scenario:
          'A colleague says, "I can’t remember what I read yesterday because I just wasn’t born with a photographic memory." Applying F.A.S.T.E.R. and M.O.M., what is the sharper diagnosis?',
        options: [
          'Memory is mostly genetic, so she should highlight more text while passively re-reading.',
          'She likely read passively without active creation, emotional state, or a planned review/teach-back.',
          'She needs to read much slower so her inner voice pronounces every syllable.',
        ],
        correctIndex: 1,
        explanation:
          'F.A.S.T.E.R. shows retention comes from Active creation, State (emotion), Teach-back, and Review—not passive re-reading or innate genetics.',
      },
      {
        id: 'lim-q3',
        scenario:
          'Every time David forgets a detail, he instantly reaches for Google or his phone notes before trying to recall it for even 3 seconds. Which Digital Supervillain is he feeding?',
        options: [
          'Digital Dementia — outsourcing biological memory until recall muscles atrophy.',
          'Digital Deluge — simply having too many browser tabs open.',
          'Subvocalization — reading words aloud in his head.',
        ],
        correctIndex: 0,
        explanation:
          'Digital Dementia occurs when relying on devices as an external brain replaces active recall, weakening biological memory pathways.',
      },
    ],
  },

  'jim-kwik-decoded': {
    digestionChecklist: [
      'Kept my phone untouched (no feeds/messages) for the first 30 minutes after waking up.',
      'Wrote a daily Not-To-Do list with at least 2 specific distractions I refused today.',
      'Scheduled one real 15-minute learning/reading block directly on my calendar during an alert hour.',
    ],
    masteryQuiz: [
      {
        id: 'jkd-q1',
        scenario:
          'Your friend Marco buys 10 self-improvement books, listens to 2 hours of podcasts daily, yet his actual routine hasn’t changed in a year. How does Jim Kwik Decoded diagnose this?',
        options: [
          'He needs to increase his reading speed to 600 WPM so he consumes more books.',
          'He is practicing "shelf-help" — knowledge is only potential power until scheduled and applied.',
          'He lacks natural talent for habits and should wait until motivation spikes.',
        ],
        correctIndex: 1,
        explanation:
          'Common sense is not common practice. Knowledge only turns into power when you schedule and execute it instead of collecting "shelf-help."',
      },
      {
        id: 'jkd-q2',
        scenario:
          'Elena wakes up at 6:30 AM and immediately checks Slack and social media in bed "just to stay informed," then feels reactive and scattered all morning. Which metaphor from the book fits best?',
        options: [
          'She is acting like a thermometer (reacting to other people’s agendas) instead of a thermostat (setting her state first).',
          'She is practicing healthy social collaboration too early in the day.',
          'She is multitasking efficiently by clearing her inbox during waking hours.',
        ],
        correctIndex: 0,
        explanation:
          'Waking up in a suggestible state and opening your inbox wires distraction and reactivity. Be a thermostat first—protect the opening hour.',
      },
      {
        id: 'jkd-q3',
        scenario:
          'A teammate constantly jokes, "Haha, I’m terrible with names, I always blank out," right before networking events. Why does Kwik warn strongly against even joking like this?',
        options: [
          'It sounds impolite to clients even though it has no effect on actual memory.',
          'Your brain acts like a supercomputer eavesdropping on your self-talk—whatever follows "I am..." runs as an unconscious program.',
          'Because names can only be remembered through sleep, not mindset.',
        ],
        correctIndex: 1,
        explanation:
          'Your mind treats self-talk—especially "I am..." statements—as operating instructions. Fighting for your limitations guarantees you keep them.',
      },
    ],
  },

  'mindset-dweck': {
    digestionChecklist: [
      'Caught myself avoiding a small rep because "I already know this" and deliberately ran the imperfect rep anyway.',
      'Logged an honest first-attempt baseline score without hiding or retrying to protect my ego.',
      'Replaced one fixed label ("I am bad at X") with a "Not Yet" trajectory statement.',
    ],
    masteryQuiz: [
      {
        id: 'mnd-q1',
        scenario:
          'A sharp engineer avoids timed algorithm drills because scoring 5/10 feels embarrassing when everyone thinks she is naturally brilliant. Which mindset dynamic is driving her avoidance?',
        options: [
          'A Growth Mindset conserving energy for harder real-world problems.',
          'A Fixed Mindset protecting a "smart" identity by avoiding tests that might reveal an unpolished baseline.',
          'Simple time-management optimization.',
        ],
        correctIndex: 1,
        explanation:
          'In a Fixed Mindset, every drill feels like a verdict on innate intelligence—so ego prefers unspent potential over humbling practice.',
      },
      {
        id: 'mnd-q2',
        scenario:
          'Your younger cousin worked hard on a math test and still scored poorly. Which feedback builds a genuine Growth Mindset according to Dweck?',
        options: [
          '"You’re so smart, the test was just unfair—don’t worry about it."',
          '"You didn’t get it yet—let’s inspect which strategy broke down and try a different approach on those problems."',
          '"Just try twice as hard doing the exact same study method next time."',
        ],
        correctIndex: 1,
        explanation:
          'True Growth Mindset is not blind effort; it pairs "Not Yet" with diagnosing strategy, seeking feedback, and iterating the method.',
      },
      {
        id: 'mnd-q3',
        scenario:
          'After getting critical feedback on a design, Sam immediately feels defensive and wants to prove the reviewer wrong. What is Dweck’s practical first move?',
        options: [
          'Recognize that his fixed-mindset persona was just triggered, name it, and shift from "proving" to asking what useful signal is inside the critique.',
          'Conclude he permanently has a Fixed Mindset and can’t change.',
          'Ignore outside feedback completely to protect his confidence.',
        ],
        correctIndex: 0,
        explanation:
          'Everyone carries both mindsets. Naming your fixed-mindset trigger lets you step back from ego defense and extract process data.',
      },
    ],
  },

  'war-of-art-pressfield': {
    digestionChecklist: [
      'Caught Resistance disguising itself as a "smart excuse" (tweaking tools or researching more) and started the real task within 60 seconds.',
      'Showed up to my scheduled daily work/training appointment even when my mood said skip.',
      'Focused on private Territory (doing the rep cleanly) instead of checking for external validation.',
    ],
    masteryQuiz: [
      {
        id: 'woa-q1',
        scenario:
          'Whenever Devon sits down to build his real product, he suddenly feels an urgent need to reorganize his folders, watch tutorials, and tweak color themes for two hours. What is actually happening?',
        options: [
          'He is demonstrating high standards and thorough preparation.',
          'Resistance is wearing a rational, productive-sounding disguise to steer him away from the scary core work.',
          'He simply chose the wrong project and should quit it.',
        ],
        correctIndex: 1,
        explanation:
          'Resistance rarely says "be lazy"—it uses smart-sounding rationalization and endless preparation to keep you from shipping what actually grows you.',
      },
      {
        id: 'woa-q2',
        scenario:
          'A friend asks how to keep writing when she "just isn’t feeling inspired this week." How would Pressfield’s Professional answer?',
        options: [
          'Take the week off until strong emotional inspiration returns naturally.',
          'Amateurs wait for mood; Pros keep their scheduled seat and let momentum arrive after starting.',
          'Switch to a brand-new project that feels exciting again.',
        ],
        correctIndex: 1,
        explanation:
          'Turning Pro means showing up on schedule regardless of mood. Resistance peaks right before starting and weakens once you begin.',
      },
      {
        id: 'woa-q3',
        scenario:
          'Why does Pressfield say Resistance actually functions like a reliable compass?',
        options: [
          'Because you feel the strongest Resistance toward the work that matters most to your growth—never toward mindless scrolling.',
          'Because you should always steer away from whatever triggers friction.',
          'Because Resistance only appears when you lack technical skills.',
        ],
        correctIndex: 0,
        explanation:
          'Resistance is proportional to significance: the stronger the invisible pull toward distraction, the clearer the signal that the task matters.',
      },
    ],
  },

  'atomic-habits-clear': {
    digestionChecklist: [
      'Changed my physical or phone environment to hide 1 comfort cue and place 1 growth cue directly in sight.',
      'Wrote and executed a 2-Minute Gateway habit stacked onto an existing daily anchor.',
      'Applied "Never Miss Twice" (or tracked a real daily completion without chasing perfection).',
    ],
    masteryQuiz: [
      {
        id: 'ah-q1',
        scenario:
          'Tariq tries to stop late-night doomscrolling by telling himself "I just need stronger willpower," while keeping his phone unlocked right beside his pillow. Using Clear’s 4 Laws, what actually fixes this?',
        options: [
          'Write a bigger goal poster on the wall reminding himself why sleep matters.',
          'Invert Laws 1 & 3: make the phone invisible and harder to reach by charging it outside the bedroom.',
          'Force himself to scroll only educational videos at night.',
        ],
        correctIndex: 1,
        explanation:
          'Disciplined people win by environment design, not raw willpower. Inverting the 4 Laws makes bad cues invisible and high-friction.',
      },
      {
        id: 'ah-q2',
        scenario:
          'After 10 days of consistent 15-minute training, Maya feels discouraged because she doesn’t see dramatic results yet and considers quitting. Which concept explains what’s happening?',
        options: [
          'The Plateau of Latent Potential (ice-cube effect) — early work is stored energy before crossing the breakthrough threshold.',
          'She chose a habit that doesn’t match her personality.',
          'She should quadruple her daily duration immediately to force faster output.',
        ],
        correctIndex: 0,
        explanation:
          'Just like warming an ice cube from 25°F to 31°F, early reps store invisible compounding before the visible melt at 32°F.',
      },
      {
        id: 'ah-q3',
        scenario:
          'Luis missed his daily practice yesterday because of a family emergency and now feels "my streak is ruined, I’ll start fresh next Monday." What rule saves him?',
        options: [
          'Double tomorrow’s session to punish the missed day.',
          '"Never Miss Twice" — do a 2-minute Floor rep today so missing once stays an accident rather than a new habit.',
          'Reset all goals and design a brand-new tracker app.',
        ],
        correctIndex: 1,
        explanation:
          'Missing once is normal life; missing twice starts a sliding pattern. A tiny 2-minute rep today preserves identity momentum.',
      },
    ],
  },

  'deep-work-newport': {
    digestionChecklist: [
      'Completed at least one unbroken 45-minute monotasking block with phone in another room or Airplane Mode.',
      'Practiced boredom tolerance (waited in line or took a break without reaching for a feed).',
      'Ran a clean end-of-day Shutdown Ritual (wrote tomorrow’s priority and closed open tabs/loops).',
    ],
    masteryQuiz: [
      {
        id: 'dw-q1',
        scenario:
          'While writing a hard proposal, Nina checks WhatsApp for 20 seconds every 12 minutes so teammates get fast replies. She claims it costs her less than 2 minutes per hour. Why is she losing far more?',
        options: [
          'Typing on a phone physically tires her thumbs.',
          'Attention Residue keeps part of her working memory stuck on the chat long after she returns, slashing deep reasoning speed.',
          'Messaging apps drain laptop battery faster during work.',
        ],
        correctIndex: 1,
        explanation:
          'Switching targets leaves lingering Attention Residue for 15–20 minutes, preventing your brain from ever reaching full deep intensity.',
      },
      {
        id: 'dw-q2',
        scenario:
          'Owen works intensely at his desk for an hour, then instantly scrolls short videos every time he stands in an elevator or waits for coffee. Why does Newport warn this ruins deep work?',
        options: [
          'Short videos are bad for eyesight.',
          'Eliminating every micro-moment of boredom wires the brain to panic without stimulation, eroding focus endurance.',
          'It uses up his daily phone data plan.',
        ],
        correctIndex: 1,
        explanation:
          'If your brain never tolerates 60 seconds of boredom, it will reflexively flee to distraction the moment hard work feels slow.',
      },
      {
        id: 'dw-q3',
        scenario:
          'A founder constantly checks work email at 10 PM "just in case," yet wakes up foggy and unfocused. Which Deep Work habit fixes both clarity and recovery?',
        options: [
          'Install a strict Shutdown Ritual: capture tomorrow’s plan, say "shutdown complete," and let the resting brain recharge completely.',
          'Answer emails faster so he finishes by 10:30 PM.',
          'Drink more espresso the next morning to offset the fog.',
        ],
        correctIndex: 0,
        explanation:
          'Unfinished evening loops prevent genuine neural recovery and degrade tomorrow’s deep focus intensity.',
      },
    ],
  },

  'essentialism-mckeown': {
    digestionChecklist: [
      'Listed all competing side quests/tasks, chose ONE essential priority for this week, and moved the rest to a "Not Now" list.',
      'Applied the 90% ("Hell yes or no") filter to decline or defer at least one non-essential request or idea.',
      'Added realistic time buffer around a key task instead of packing my schedule back-to-back.',
    ],
    masteryQuiz: [
      {
        id: 'ess-q1',
        scenario:
          'Your friend is juggling 5 "pretty good" side projects simultaneously—working 12 hours a day yet none of them has launched after 6 months. Which Essentialism principle diagnoses this?',
        options: [
          'He needs a faster task manager to squeeze in 2 more hours daily.',
          'Spreading energy 1mm across 5 directions produces zero breakthroughs; good opportunities are the #1 enemy of the vital few.',
          'He should hire freelancers for all 5 projects immediately.',
        ],
        correctIndex: 1,
        explanation:
          'The Energy Vector principle: pouring concentrated force into 1 essential direction achieves a breakthrough where 5 diluted vectors stall.',
      },
      {
        id: 'ess-q2',
        scenario:
          'An acquaintance invites you to join a mildly interesting weekend committee. You rate your genuine excitement at 65 out of 100. Using McKeown’s 90% Rule, what is your score and decision?',
        options: [
          '65 is passing, so say yes and squeeze it into Sunday night.',
          'Treat anything under 90 as a 0—deliver a clear, graceful "no" so your essential priorities stay protected.',
          'Say "maybe later" and keep thinking about it all week.',
        ],
        correctIndex: 1,
        explanation:
          'The 90% Rule eliminates mediocre commitments cleanly: if it isn’t a clear 90+ ("Hell yes"), treat it as zero.',
      },
      {
        id: 'ess-q3',
        scenario:
          'Why does Essentialism call sleep and unscheduled thinking space "protecting the asset"?',
        options: [
          'Because exhausted people lose discernment and end up saying yes to trivial busywork that burns them out further.',
          'Because essentialists work only 2 hours a day.',
          'Because sleep replaces the need for planning.',
        ],
        correctIndex: 0,
        explanation:
          'Your mind’s ability to discern vital from trivial is the primary asset; starving it of rest destroys priority judgment.',
      },
    ],
  },

  'make-time-knapp-zeratsky': {
    digestionChecklist: [
      'Chose ONE clear daily Highlight before the day began and protected it on my calendar.',
      'Removed Infinity Pool apps (social/shorts/news) from my phone’s first home screen and placed Memory Atlas in my thumb spot.',
      'Did a 2-minute evening reflection noting whether I hit my Highlight and one small tweak for tomorrow.',
    ],
    masteryQuiz: [
      {
        id: 'mt-q1',
        scenario:
          'Priya crosses off 18 tiny emails and admin chores by 5 PM yet feels strangely empty because her main creative project didn’t move at all. Which default trap caught her?',
        options: [
          'The Busy Bandwagon — reacting to endless small urgent items without selecting one daily Highlight.',
          'Lack of ambition.',
          'Too much morning rest.',
        ],
        correctIndex: 0,
        explanation:
          'Without one intentional daily Highlight on the calendar, the Busy Bandwagon fills every minute with low-impact reactivity.',
      },
      {
        id: 'mt-q2',
        scenario:
          'Your brother says, "I only meant to check reels for 3 minutes, and somehow 50 minutes vanished." How does Make Time explain and solve this?',
        options: [
          'He has weak character and needs to delete his entire phone.',
          'He fell into an Infinity Pool (bottomless feed with no stopping cue); log out or remove the app from the home screen to add friction.',
          'He should set a timer inside the same social app.',
        ],
        correctIndex: 1,
        explanation:
          'Infinity Pools are engineered with zero natural stopping cues. Removing them from prime thumb territory breaks the automatic reflex.',
      },
      {
        id: 'mt-q3',
        scenario:
          'If a Make Time tactic doesn’t work on Tuesday, what mindset does the book recommend during the evening Reflect step?',
        options: [
          'Admit the system failed and abandon scheduling altogether.',
          'Treat every day like a scientist running a lightweight experiment—tweak one knob tomorrow without self-judgment.',
          'Force the exact same tactic harder for 30 days straight.',
        ],
        correctIndex: 1,
        explanation:
          'Make Time stays anti-burnout because it treats tactics as experiments to calibrate rather than rigid rules to feel guilty over.',
      },
    ],
  },
};
