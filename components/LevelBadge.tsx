"use client";

import ShareButton from "./ShareButton";

interface LevelResult {
  level: string;
  title: string;
  description: string;
}

export default function LevelBadge({ result }: { result: LevelResult }) {
  return (
    <div className="bg-zinc-800 rounded-2xl p-8 border border-zinc-700 text-center space-y-4">
      <div className="text-6xl mb-2">🥒</div>
      <div className="text-green-400 text-5xl font-bold">{result.level}</div>
      <div className="text-2xl font-bold text-white">{result.title}</div>
      <p className="text-zinc-400 leading-relaxed max-w-sm mx-auto">
        {result.description}
      </p>
      <div className="flex justify-center pt-4">
        <ShareButton
          text={`🥒 My Pickle Level: ${result.level} "${result.title}"\n\n${result.description}\n\nFind your level at dillwithit.app`}
        />
      </div>
    </div>
  );
}
