"use client";

import { useState, useEffect } from "react";

interface DailyContent {
  tip: string;
  joke: string;
  meme: { top: string; bottom: string };
  drill: string;
}

export default function HomePage() {
  const [content, setContent] = useState<DailyContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/tip")
      .then((res) => res.json())
      .then((data) => setContent(data))
      .catch(() =>
        setContent({
          tip: "Always get to the kitchen line after returning serve. The net is your friend!",
          joke: "Why do pickleball players make great friends? Because they always stay out of the kitchen... wait, no they don't.",
          meme: {
            top: "Nobody:",
            bottom: "Pickleball players at 6am: LET'S GOOOOO",
          },
          drill: "Wall Dinks: Stand 7 feet from a wall and practice soft dinks. 50 in a row without the ball bouncing above your waist.",
        })
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="max-w-md mx-auto space-y-6 overflow-hidden">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-green-400">🥒 Dill With It</h1>
          <p className="text-zinc-500 mt-1">Your daily pickleball fix</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <span className="text-4xl pickle-spin">🥒</span>
            <p className="text-zinc-500 mt-4">Loading today&apos;s goodies...</p>
          </div>
        ) : content ? (
          <div className="space-y-4">
            {/* Tip of the Day */}
            <div className="bg-zinc-800 rounded-2xl p-5 border border-zinc-700 animate-fade-slide-up stagger-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">💡</span>
                <span className="text-sm font-bold text-yellow-400 uppercase tracking-wide">
                  Tip of the Day
                </span>
              </div>
              <p className="text-zinc-200 leading-relaxed">{content.tip}</p>
            </div>

            {/* Meme of the Day */}
            <div className="bg-zinc-800 rounded-2xl p-5 border border-zinc-700 animate-fade-slide-up stagger-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">😂</span>
                <span className="text-sm font-bold text-purple-400 uppercase tracking-wide">
                  Meme of the Day
                </span>
              </div>
              <div className="bg-zinc-900 rounded-xl p-6 text-center">
                <p className="text-white font-bold text-lg uppercase">
                  {content.meme.top}
                </p>
                <div className="my-3 border-t border-zinc-700" />
                <p className="text-white font-bold text-lg uppercase">
                  {content.meme.bottom}
                </p>
              </div>
            </div>

            {/* Joke of the Day */}
            <div className="bg-zinc-800 rounded-2xl p-5 border border-zinc-700 animate-fade-slide-up stagger-3">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🤣</span>
                <span className="text-sm font-bold text-blue-400 uppercase tracking-wide">
                  Joke of the Day
                </span>
              </div>
              <p className="text-zinc-200 leading-relaxed">{content.joke}</p>
            </div>

            {/* Drill of the Day */}
            <div className="bg-zinc-800 rounded-2xl p-5 border border-zinc-700 animate-fade-slide-up stagger-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🏓</span>
                <span className="text-sm font-bold text-green-400 uppercase tracking-wide">
                  Drill of the Day
                </span>
              </div>
              <p className="text-zinc-200 leading-relaxed">{content.drill}</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
