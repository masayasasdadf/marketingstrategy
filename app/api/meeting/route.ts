import { NextRequest, NextResponse } from "next/server";
import { runMeeting } from "@/lib/meeting/orchestrator";
import { MeetingInput } from "@/lib/meeting/types";

export const maxDuration = 300;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const input: MeetingInput = body;

    if (!input.idea || input.idea.trim() === "") {
      return NextResponse.json(
        { error: "アイデアを入力してください。" },
        { status: 400 }
      );
    }

    const result = await runMeeting(input);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Meeting error:", error);
    const message = error instanceof Error ? error.message : "不明なエラーが発生しました。";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
