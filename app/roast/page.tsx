"use client";

import { useState } from "react";
import RoastCard from "@/components/RoastCard";

const SHOT_TYPES = [
  "Dink",
  "Third Shot Drop",
  "Serve",
  "Return",
  "Drive",
  "Lob",
  "Overhead",
  "Volley",
  "Erne",
  "Other",
];

const SKILL_LEVELS = [
  "Complete Beginner",
  "Beginner (2.0-2.5)",
  "Intermediate (3.0-3.5)",
  "Advanced (4.0+)",
  "I have no idea",
];

export default function RoastPage() {
  const [story, setStory] = useState("");
  const [shotType, setShotType] = useState("");
  const [skillLevel, setSkillLevel] = useState("");
  const [roast, setRoast] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!story.trim()) return;

    setLoading(true);
    setError(null);
    setRoast(null);

    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ story, shotType, skillLevel }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setRoast(data.roast);
    } catch {
      setError("Network error — are you sure you're not on a pickleball court?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            <span className="text-red-400">🔥</span> Roast My Game
          </h1>
          <p className="text-zinc-500 mt-1">
            Tell us your worst. We&apos;ll make it worse.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="story"
              className="block text-sm font-medium text-zinc-400 mb-2"
            >
              Describe your most embarrassing play or worst habit:
            </label>
            <textarea
              id="story"
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="I tried to hit an erne but ran into the net post and the ball went into the next court..."
              className="w-full h-32 px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              maxLength={500}
            />
            <div className="text-right text-xs text-zinc-600 mt-1">
              {story.length}/500
            </div>
          </div>

          {/* Optional fields */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="shotType"
                className="block text-xs font-medium text-zinc-500 mb-1"
              >
                Shot type (optional)
              </label>
              <select
                id="shotType"
                value={shotType}
                onChange={(e) => setShotType(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select...</option>
                {SHOT_TYPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="skillLevel"
                className="block text-xs font-medium text-zinc-500 mb-1"
              >
                Your level (optional)
              </label>
              <select
                id="skillLevel"
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select...</option>
                {SKILL_LEVELS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !story.trim()}
            className="w-full py-3 bg-red-600 hover:bg-red-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white font-bold rounded-xl text-lg transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="pickle-spin">🥒</span> Cooking up your roast...
              </span>
            ) : (
              "🔥 Roast Me"
            )}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="bg-red-900/30 border border-red-800 rounded-xl p-4 text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Result */}
        {roast && <RoastCard roast={roast} />}

        {/* Try Again */}
        {roast && (
          <button
            onClick={() => {
              setRoast(null);
              setStory("");
            }}
            className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium rounded-xl transition-colors"
          >
            Got another one? Roast me again
          </button>
        )}

        {/* Example Roasts */}
        {!roast && !loading && (
          <div className="animate-fade-slide-up stagger-2">
            <p className="text-xs font-bold text-zinc-600 uppercase tracking-wide mb-3 text-center">
              Sample Roasts
            </p>
            <div className="space-y-3">
              <div className="bg-zinc-800/60 rounded-xl p-4 border border-zinc-800">
                <p className="text-zinc-500 text-xs italic mb-2">&ldquo;I keep hitting my third shot drop into the net&rdquo;</p>
                <p className="text-zinc-300 text-sm">Your third shot drop has more hang time than a punt in the NFL. Actually, no — at least punts clear the net. 🔥</p>
              </div>
              <div className="bg-zinc-800/60 rounded-xl p-4 border border-zinc-800">
                <p className="text-zinc-500 text-xs italic mb-2">&ldquo;I always back up from the kitchen line when they speed up&rdquo;</p>
                <p className="text-zinc-300 text-sm">You retreat from the kitchen line faster than my motivation retreats on a Monday morning. The net is your friend — stop ghosting it. 🔥</p>
              </div>
              <div className="bg-zinc-800/60 rounded-xl p-4 border border-zinc-800">
                <p className="text-zinc-500 text-xs italic mb-2">&ldquo;I tried a behind-the-back shot in a game&rdquo;</p>
                <p className="text-zinc-300 text-sm">A behind-the-back shot? In rec play? You&apos;re the person who tries a 360 dunk in a pickup game and sprains both ankles. 🔥</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
