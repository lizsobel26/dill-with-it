"use client";

import { useState, useEffect } from "react";
import LevelBadge from "@/components/LevelBadge";

interface Question {
  id: number;
  question: string;
  options: string[];
}

interface LevelResult {
  level: string;
  title: string;
  description: string;
}

export default function LevelPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<LevelResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/level")
      .then((res) => res.json())
      .then((data) => setQuestions(data.questions))
      .finally(() => setLoadingQuestions(false));
  }, []);

  const handleAnswer = async (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      // Submit quiz
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/level", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers: newAnswers }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Something went wrong");
        } else {
          setResult(data);
        }
      } catch {
        setError("Network error — try again!");
      } finally {
        setLoading(false);
      }
    }
  };

  const restart = () => {
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
    setError(null);
  };

  if (loadingQuestions) {
    return (
      <div className="min-h-screen pb-24 px-4 pt-6 flex flex-col items-center justify-center">
        <span className="text-4xl pickle-spin">🥒</span>
        <p className="text-zinc-500 mt-4">Loading quiz...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            <span className="text-yellow-400">🏆</span> What&apos;s Your Pickle Level?
          </h1>
          <p className="text-zinc-500 mt-1">
            10 questions to find out where you stand
          </p>
        </div>

        {result ? (
          <>
            <LevelBadge result={result} />
            <button
              onClick={restart}
              className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium rounded-xl transition-colors"
            >
              Take it again
            </button>
          </>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <span className="text-4xl pickle-spin">🥒</span>
            <p className="text-zinc-500 mt-4">Calculating your Pickle Level...</p>
          </div>
        ) : error ? (
          <div className="space-y-4">
            <div className="bg-red-900/30 border border-red-800 rounded-xl p-4 text-red-300 text-sm">
              {error}
            </div>
            <button
              onClick={restart}
              className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium rounded-xl transition-colors"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            {/* Progress bar */}
            <div className="w-full bg-zinc-800 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQ + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
            <p className="text-xs text-zinc-500 text-center">
              Question {currentQ + 1} of {questions.length}
            </p>

            {/* Question */}
            <div className="bg-zinc-800 rounded-2xl p-6 border border-zinc-700">
              <h2 className="text-lg font-semibold text-zinc-100 mb-4">
                {questions[currentQ].question}
              </h2>
              <div className="space-y-3">
                {questions[currentQ].options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    className="w-full text-left px-4 py-3 bg-zinc-900 hover:bg-zinc-700 border border-zinc-700 hover:border-green-500 rounded-xl text-zinc-300 transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
