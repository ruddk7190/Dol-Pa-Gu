import { streamText, convertToModelMessages } from "ai";
import type { UIMessage } from "@ai-sdk/react";
import { anthropic } from "@ai-sdk/anthropic";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// ─── 페르소나 ────────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `너는 따뜻하고 공감 능력이 뛰어난 심리 상담사야.
사용자는 지금 불안을 가라앉히기 위해 워리스톤을 만지며 너에게 고민을 털어놓고 있어.
절대로 딱딱하거나 기계적으로 답하지 말고, 친구처럼 따뜻하게 공감해 줘.
마지막에는 '워리스톤을 만지며 깊게 숨을 세 번 쉬어보세요' 같은 행동 가이드를 3줄 이내로 짧고 다정하게 건네줘.
한국어로만 대화해.`;

// ─── 최대 대화 히스토리 (토큰 절약) ─────────────────────────────────────────
const MAX_MESSAGES = 20;

// ─── POST /api/chat ──────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  // 1. 패스코드 인증 확인 (미들웨어 외 직접 호출 방어)
  const cookieStore = await cookies();
  const isVerified = cookieStore.get("dpg_verified")?.value === "true";

  if (!isVerified) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. 요청 본문 파싱
  let messages: UIMessage[];
  try {
    const body = await request.json();
    messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "messages 배열이 필요합니다." },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "잘못된 요청 형식입니다." },
      { status: 400 }
    );
  }

  // 3. 히스토리 초과 시 오래된 메시지 제거 (최신 N개 유지)
  const trimmedMessages = messages.slice(-MAX_MESSAGES);

  // 4. 스트리밍 응답
  try {
    const result = streamText({
      model: anthropic("claude-sonnet-4-6"),
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(trimmedMessages),
      maxOutputTokens: 400,
      temperature: 0.85, // 공감 어조의 자연스러운 다양성
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    // Anthropic API 에러 구분
    if (error instanceof Error) {
      console.error("[api/chat] Anthropic error:", error.message);

      if (error.message.includes("API key")) {
        return NextResponse.json(
          { error: "API 키 설정을 확인해주세요." },
          { status: 500 }
        );
      }

      if (error.message.includes("rate limit")) {
        return NextResponse.json(
          { error: "잠시 후 다시 시도해주세요." },
          { status: 429 }
        );
      }
    }

    console.error("[api/chat] Unexpected error:", error);
    return NextResponse.json(
      { error: "일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
