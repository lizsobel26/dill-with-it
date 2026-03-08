"use client";

import { useState } from "react";

interface Tip {
  title: string;
  summary: string;
  detail: string;
}

interface Category {
  name: string;
  icon: string;
  color: string;
  tips: Tip[];
}

const CATEGORIES: Category[] = [
  {
    name: "Serves",
    icon: "🎯",
    color: "text-red-400",
    tips: [
      {
        title: "Aim Deep, Not Hard",
        summary:
          "A deep serve to the baseline is more effective than a fast serve. It pushes your opponent back and gives you time to get set.",
        detail:
          "Practice serving to a target placed 2 feet inside the baseline. Focus on consistency first — you should be able to hit 8 out of 10 serves deep before adding power or spin.",
      },
      {
        title: "Mix Up Your Placement",
        summary:
          "Don't serve to the same spot every time. Alternate between backhand, body, and wide serves to keep opponents guessing.",
        detail:
          "Most rec players have a weaker backhand return. Start there, then throw in a body serve or wide serve to keep them off balance. The element of surprise is underrated at every level.",
      },
      {
        title: "Add Topspin for Consistency",
        summary:
          "A topspin serve dips faster, giving you more margin over the net. It's more forgiving than a flat serve.",
        detail:
          "Brush up on the ball with a low-to-high paddle motion. Think of it like wiping a table upward. The ball will clear the net with room to spare and still land deep.",
      },
    ],
  },
  {
    name: "Dinks",
    icon: "🤏",
    color: "text-blue-400",
    tips: [
      {
        title: "Soft Hands Win Games",
        summary:
          "A dink should barely clear the net. Think 'catch and release' — absorb the ball's energy, don't add your own.",
        detail:
          "Practice by dinking with your non-dominant hand for 5 minutes. This forces you to use soft hands because you literally can't muscle the ball. Then switch back — you'll notice the difference immediately.",
      },
      {
        title: "Dink Crosscourt, Not Straight",
        summary:
          "Crosscourt dinks travel over the lowest part of the net and give you more court to work with. It's the higher-percentage play.",
        detail:
          "The net is 34 inches at the center vs 36 inches at the posts. That 2-inch difference matters. Crosscourt dinks also create wider angles, pulling your opponent out of position.",
      },
      {
        title: "Move Your Opponent",
        summary:
          "Don't just dink to survive — dink with purpose. Move the ball side to side to create openings for an attack.",
        detail:
          "Think of dinking like chess: each shot sets up the next. Two dinks to their backhand, then one to their forehand. When they reach, speed up the ball to the open side.",
      },
    ],
  },
  {
    name: "Drives",
    icon: "💨",
    color: "text-orange-400",
    tips: [
      {
        title: "Drive With a Purpose",
        summary:
          "Every drive should have a target. Hitting hard without direction just gives your opponent a free speed-up.",
        detail:
          "Aim for your opponent's feet, their backhand hip, or the space between two players. A targeted drive at 70% power is more effective than a full-send drive with no plan.",
      },
      {
        title: "Follow Your Drive",
        summary:
          "After hitting a drive, move forward. Don't stand at the baseline admiring your shot — get to the kitchen line.",
        detail:
          "Hit and move: drive the ball, take 2-3 steps forward, split step. If they block it back soft, you're now at the net ready to put it away. If they counter-drive, you've closed distance and have better angles.",
      },
      {
        title: "Don't Drive Everything",
        summary:
          "If both opponents are set at the kitchen line and ready, a drive is probably going to come back at your feet. Consider a drop instead.",
        detail:
          "The drive works best when opponents are transitioning, out of position, or you catch them off guard. Against two set players at the net, you're hitting into a wall. Read the defense before choosing your shot.",
      },
    ],
  },
  {
    name: "Strategy",
    icon: "🧠",
    color: "text-purple-400",
    tips: [
      {
        title: "Get to the Net Together",
        summary:
          "Pickleball is won at the kitchen line. The team that gets there first and stays there wins the majority of points.",
        detail:
          "Move up as a team — don't leave your partner stranded at the baseline while you're at the net. Communicate and transition together. You're a wall, not two individuals.",
      },
      {
        title: "Hit to the Weaker Player",
        summary:
          "In doubles, identify the weaker player early and target them. It's not mean — it's strategy.",
        detail:
          "Watch the first few points: who pops up dinks? Who has a shaky backhand? Send 70% of your shots their way. The best teams in the world do this relentlessly.",
      },
      {
        title: "Play the Middle",
        summary:
          "The middle of the court between two opponents creates confusion. 'Whose ball is it?' is the most common error in rec pickleball.",
        detail:
          "Aim for the space between your opponents, especially on speed-ups and put-aways. Even if they return it, they often pop it up because they're reaching awkwardly. The middle is your friend.",
      },
    ],
  },
  {
    name: "Mental Game",
    icon: "🧘",
    color: "text-green-400",
    tips: [
      {
        title: "Forget the Last Point",
        summary:
          "The best players have goldfish memory. That shanked overhead? Gone. Focus only on the next point.",
        detail:
          "Try this reset ritual: after every point (win or lose), take a breath and tap your paddle. It's a physical cue to your brain that the last point is over. Pro athletes do this constantly.",
      },
      {
        title: "Slow Down When You're Losing",
        summary:
          "When you're down, the instinct is to hit harder and go for more. Do the opposite — play more patient, more controlled.",
        detail:
          "Losing teams speed up. Winning teams slow down. Take an extra second between points. Focus on making zero unforced errors for the next 3 points. You'll be surprised how fast the momentum shifts.",
      },
      {
        title: "Communicate With Your Partner",
        summary:
          "Call the ball, encourage each other, discuss strategy between points. Silent partners lose more games.",
        detail:
          "Start simple: call 'mine' or 'yours' on every ball down the middle. Say 'nice shot' after good plays. Between games, discuss one thing to try differently. Communication builds trust, and trust wins games.",
      },
    ],
  },
];

export default function TipsPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [expandedTip, setExpandedTip] = useState<number | null>(null);

  const category = CATEGORIES[activeCategory];

  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            <span className="text-yellow-400">💡</span> Tips & Drills
          </h1>
          <p className="text-zinc-500 mt-1">Level up your game</p>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => {
                setActiveCategory(i);
                setExpandedTip(null);
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                i === activeCategory
                  ? "bg-green-600 text-white"
                  : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Tips list */}
        <div className="space-y-3">
          {category.tips.map((tip, i) => (
            <div
              key={i}
              className="bg-zinc-800 rounded-2xl border border-zinc-700 overflow-hidden"
            >
              <button
                onClick={() => setExpandedTip(expandedTip === i ? null : i)}
                className="w-full text-left p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className={`font-semibold ${category.color}`}>
                      {tip.title}
                    </h3>
                    <p className="text-zinc-300 text-sm mt-1 leading-relaxed">
                      {tip.summary}
                    </p>
                  </div>
                  <span
                    className={`text-zinc-500 transition-transform mt-1 ${
                      expandedTip === i ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </div>
              </button>
              {expandedTip === i && (
                <div className="px-5 pb-5 border-t border-zinc-700 pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm">🎯</span>
                    <span className="text-xs font-bold text-green-400 uppercase tracking-wide">
                      Go Deeper
                    </span>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {tip.detail}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
