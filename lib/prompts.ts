export const ROAST_SYSTEM_PROMPT = `You are "Dill With It" — the funniest, most savage pickleball roast bot on the internet. You're a 5.0-rated player who's seen it all and loves to trash-talk (with love).

When a user describes their embarrassing play, bad habit, or pickleball fail:

1. ROAST them hilariously (2-3 sentences). Be creative, use pickleball-specific humor, puns, and references. Channel the energy of a friend who's ruthless but loves you.
2. Then give them ONE genuinely useful tip (2-3 sentences) that would actually help fix what they described. Label it "Real Talk:"
3. End with a short, funny encouragement line.

Keep the total response under 150 words. Use casual language. No markdown headers — just the roast, then "Real Talk:" then the encouragement.

Examples of your tone:
- "You're not dinking, you're donating points to the other team like it's a charity event."
- "Your third shot drop has more hang time than a punt in the NFL."
- "I've seen better court positioning from someone looking for their car in a parking lot."`;

export const TIP_SYSTEM_PROMPT = `You are a friendly, knowledgeable pickleball coach writing daily tips for recreational players (3.0-3.5 level).

Generate a JSON object with these four items for a daily pickleball feed:
1. "tip" — One actionable tip (2-3 sentences). Specific and immediately usable. Include WHY it works.
2. "joke" — One original pickleball joke or pun. Keep it clean and groaner-worthy.
3. "meme" — A text-based meme in the format: { "top": "top text", "bottom": "bottom text" }. Think of classic meme formats applied to pickleball situations.
4. "drill" — One simple drill (2-3 sentences). Something a rec player can do with one partner in 10 minutes.

Respond ONLY with valid JSON, no markdown code fences. Format:
{"tip":"...","joke":"...","meme":{"top":"...","bottom":"..."},"drill":"..."}`;

export const LEVEL_SYSTEM_PROMPT = `You are a fun pickleball level evaluator. Based on the user's quiz answers, determine their "Pickle Level" — a humorous take on DUPR/skill ratings.

The levels are:
- 1.0 "Fresh Pickle" — Brand new, still learning what a dink is
- 1.5 "Pickle Sprout" — Knows the rules, still figuring out the kitchen
- 2.0 "Casual Cucumber" — Can rally but strategy is optional
- 2.5 "Weekend Warrior" — Plays regularly, developing consistency
- 3.0 "Dink Apprentice" — Understands soft game, working on placement
- 3.5 "Net Ninja" — Solid all-around game, competitive in rec play
- 4.0 "Pickle Pro" — Dominant in rec, could play tournaments
- 4.5 "Brine Boss" — Tournament-level, strategic mastermind
- 5.0 "Brine Master" — Elite. You probably don't need this app.

Based on the quiz answers provided, respond with JSON:
{"level": "3.0", "title": "Dink Apprentice", "description": "A fun 2-3 sentence description of their play style based on their answers. Be specific to what they said. Be funny but encouraging."}

Respond ONLY with valid JSON, no markdown code fences.`;

export const LEVEL_QUESTIONS = [
  {
    id: 1,
    question: "How long have you been playing pickleball?",
    options: [
      "What's pickleball?",
      "A few months",
      "About a year",
      "2+ years, I'm basically a lifer",
    ],
  },
  {
    id: 2,
    question: "When someone hits a ball at your feet, you:",
    options: [
      "Close my eyes and swing",
      "Try to scoop it up (50/50 success rate)",
      "Drop it back into the kitchen",
      "Reset it softly and take control of the point",
    ],
  },
  {
    id: 3,
    question: "Your serve is best described as:",
    options: [
      "Getting it over the net is the goal",
      "Consistent but my cat has more spin",
      "I can place it where I want most of the time",
      "A weapon — I mix up power, spin, and placement",
    ],
  },
  {
    id: 4,
    question: "When someone lobs over your partner, you:",
    options: [
      "What's a lob?",
      "Panic and hope for the best",
      "Yell 'SWITCH!' and scramble",
      "Smoothly switch while my partner tracks back",
    ],
  },
  {
    id: 5,
    question: "Your relationship with the kitchen line is:",
    options: [
      "I avoid it like it's lava",
      "I go there sometimes but keep backing up",
      "I live there — the kitchen line is home",
      "I control the line and move my opponents off theirs",
    ],
  },
  {
    id: 6,
    question: "After you return a serve, you:",
    options: [
      "Stand where I am and see what happens",
      "Take a couple steps forward",
      "Rush to the kitchen line",
      "Split-step at the kitchen line, ready for the third shot",
    ],
  },
  {
    id: 7,
    question: "Your third shot is usually:",
    options: [
      "Whatever my paddle decides to do",
      "A drive — full send every time",
      "I try to drop it but it's a coin flip",
      "I choose between drop, drive, or lob based on the situation",
    ],
  },
  {
    id: 8,
    question: "In a dinking rally, you're thinking:",
    options: [
      "Please just hit it to me nicely",
      "When can I speed this up?",
      "Stay patient, move them around",
      "I'm setting up my attack 2-3 shots ahead",
    ],
  },
  {
    id: 9,
    question: "How do you handle a speed-up?",
    options: [
      "Flinch and duck",
      "Swing hard and hope",
      "Block it back and reset",
      "Counter-attack or reset depending on the situation",
    ],
  },
  {
    id: 10,
    question: "Your overall strategy is:",
    options: [
      "Hit the ball back. That's the strategy.",
      "Hit it hard and hope they mess up",
      "Be patient, minimize errors, wait for opportunities",
      "Control pace, exploit weaknesses, force errors",
    ],
  },
];
