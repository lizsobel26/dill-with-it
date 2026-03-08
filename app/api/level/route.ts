import { NextRequest, NextResponse } from "next/server";
import { generateWithClaude } from "@/lib/claude";
import { LEVEL_SYSTEM_PROMPT, LEVEL_QUESTIONS } from "@/lib/prompts";

export async function POST(request: NextRequest) {
  try {
    const { answers } = await request.json();

    if (!answers || answers.length !== LEVEL_QUESTIONS.length) {
      return NextResponse.json(
        { error: "Answer all questions to get your Pickle Level!" },
        { status: 400 }
      );
    }

    const formatted = LEVEL_QUESTIONS.map((q, i) => {
      return `Q: ${q.question}\nA: ${q.options[answers[i]]}`;
    }).join("\n\n");

    const userMessage = `Here are the quiz answers:\n\n${formatted}`;

    const response = await generateWithClaude(LEVEL_SYSTEM_PROMPT, userMessage);
    const data = JSON.parse(response);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Level API error:", error);
    return NextResponse.json(
      { error: "The level calculator got confused. Try again!" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ questions: LEVEL_QUESTIONS });
}
