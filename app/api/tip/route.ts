import { NextResponse } from "next/server";
import { generateWithClaude } from "@/lib/claude";
import { TIP_SYSTEM_PROMPT } from "@/lib/prompts";

export async function GET() {
  try {
    const today = new Date().toISOString().split("T")[0];
    const userMessage = `Generate today's daily pickleball content. Today is ${today}. Make it fresh and unique.`;

    const response = await generateWithClaude(TIP_SYSTEM_PROMPT, userMessage);

    const data = JSON.parse(response);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Tip API error:", error);
    // Fallback content if API fails
    return NextResponse.json({
      tip: "Focus on getting to the kitchen line after every return of serve. The team that controls the net wins 80% of rec games.",
      joke: "Why did the pickleball player bring a ladder to the game? Because they heard the competition was on another level!",
      meme: {
        top: "Me: I'm going to play smart today",
        bottom: "Also me: *drives every third shot into the net*",
      },
      drill: "Kitchen Rally: Stand at the kitchen line with a partner and dink back and forth — crosscourt only. Goal: 20 in a row without popping up. Focus on soft hands and keeping the ball below net height.",
    });
  }
}
