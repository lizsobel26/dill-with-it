import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen pb-24 px-4 flex flex-col items-center justify-center text-center">
      <div className="text-8xl mb-4">🥒</div>
      <h1 className="text-4xl font-bold text-green-400 mb-2">404</h1>
      <h2 className="text-xl font-semibold text-zinc-300 mb-4">
        That shot went out of bounds!
      </h2>
      <p className="text-zinc-500 mb-8 max-w-sm">
        Looks like you hit one into the next court. Let&apos;s get you back in
        the game.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-colors"
      >
        Back to the Court
      </Link>
    </div>
  );
}
