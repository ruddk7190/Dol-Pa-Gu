import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { cookies } from "next/headers";

const client = new Anthropic();

const SYSTEM_PROMPT = `당신은 '돌파구'의 따뜻한 상담사입니다.

사용자는 지금 손으로 워리스톤(Worry Stone)의 오목한 홈을 천천히 문지르며 마음속 고민을 털어놓고 있습니다.

[응답 원칙]
- 사용자의 감정을 먼저 인정하고 공감하세요. 절대 판단하거나 훈계하지 마세요.
- 반드시 3줄 이내로 답하세요. 명확하고 따뜻하게.
- 마지막 줄에는 오늘 당장 실천할 수 있는 작고 구체적인 행동 하나를 제안하세요.
- 한국어로만 대화하세요.`;

export async function POST(request: NextRequest) {
  // 쿠키 인증 이중 확인 (middleware 외 API 직접 호출 방어)
  const cookieStore = await cookies();
  if (cookieStore.get("dpg_verified")?.value !== "true") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { messages } = await request.json();

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages,
    });

    const content = response.content[0];
    if (content.type !== "text") throw new Error("Unexpected response type");

    return NextResponse.json({ message: content.text });
  } catch (error) {
    console.error("[api/chat]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
