import { NextRequest, NextResponse } from "next/server";
import { generateWithClaude } from "@/lib/claude";
import { ROAST_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(request: NextRequest) {
  try {
    const { story, shotType, skillLevel } = await request.json();

    if (!story || story.trim().length === 0) {
      return NextResponse.json(
        { error: "Come on, give us something to roast!" },
        { status: 400 }
      );
    }

    let userMessage = story;
    if (shotType) userMessage += `\n\nShot type involved: ${shotType}`;
    if (skillLevel) userMessage += `\nSelf-reported skill level: ${skillLevel}`;

    const roast = await generateWithClaude(ROAST_SYSTEM_PROMPT, userMessage);

    return NextResponse.json({ roast });
  } catch (error) {
    console.error("Roast API error:", error);
    return NextResponse.json(
      { error: "The roast bot got pickled. Try again!" },
      { status: 500 }
    );
  }
}
