"use client";

import ShareButton from "./ShareButton";

export default function RoastCard({ roast }: { roast: string }) {
  // Split roast into the burn and the "Real Talk:" tip
  const parts = roast.split(/Real Talk:/i);
  const burn = parts[0]?.trim();
  const tip = parts[1]?.trim();

  // Find the last line as encouragement (if it exists after the tip)
  let encouragement = "";
  let mainTip = tip || "";
  if (tip) {
    const tipLines = tip.split("\n").filter((l) => l.trim());
    if (tipLines.length > 1) {
      encouragement = tipLines[tipLines.length - 1];
      mainTip = tipLines.slice(0, -1).join("\n");
    }
  }

  return (
    <div className="bg-zinc-800 rounded-2xl p-6 space-y-4 border border-zinc-700">
      {/* The Roast */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">🔥</span>
          <span className="text-sm font-bold text-red-400 uppercase tracking-wide">
            The Roast
          </span>
        </div>
        <p className="text-zinc-100 text-lg leading-relaxed">{burn}</p>
      </div>

      {/* Real Talk */}
      {mainTip && (
        <div className="border-t border-zinc-700 pt-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🎯</span>
            <span className="text-sm font-bold text-green-400 uppercase tracking-wide">
              Real Talk
            </span>
          </div>
          <p className="text-zinc-300 leading-relaxed">{mainTip}</p>
        </div>
      )}

      {/* Encouragement */}
      {encouragement && (
        <p className="text-green-400 italic text-sm border-t border-zinc-700 pt-4">
          {encouragement}
        </p>
      )}

      {/* Share */}
      <div className="flex justify-end pt-2">
        <ShareButton text={`🔥 Pickleball Roast from Dill With It:\n\n${burn}${mainTip ? `\n\n🎯 Real Talk: ${mainTip}` : ""}\n\nGet roasted at dillwithit.app`} />
      </div>
    </div>
  );
}
