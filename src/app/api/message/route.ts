import { getAnthropicClient, MODEL } from "@/lib/anthropic";
import { safeParseJson } from "@/lib/json";
import { MESSAGE_SYSTEM_PROMPT } from "@/prompts/messagePrompt";
import type { MessageActionResponse } from "@/types/capture";

const MALFORMED_RESPONSE: MessageActionResponse = {
  success: false,
  intent: "unknown",
  params: {},
  confidence: 0,
  explanation: "The AI response could not be processed.",
  error: "Malformed AI response",
};

function isValidResponse(data: unknown): data is MessageActionResponse {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.success === "boolean" &&
    typeof d.intent === "string" &&
    typeof d.params === "object" &&
    d.params !== null &&
    typeof d.confidence === "number" &&
    typeof d.explanation === "string"
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const message =
    body && typeof body === "object" && "message" in body
      ? (body as Record<string, unknown>).message
      : undefined;

  if (!message || typeof message !== "string" || message.trim() === "") {
    return Response.json(
      { error: "message must be a non-empty string" },
      { status: 400 }
    );
  }

  let client;
  try {
    client = getAnthropicClient();
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Server configuration error";
    return Response.json({ error: msg }, { status: 500 });
  }

  let rawText: string;
  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 700,
      temperature: 0,
      system: MESSAGE_SYSTEM_PROMPT,
      messages: [{ role: "user", content: message.trim() }],
    });

    const block = response.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      return Response.json(MALFORMED_RESPONSE, { status: 502 });
    }
    rawText = block.text;
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Upstream API error";
    return Response.json(
      { success: false, intent: "unknown", params: {}, confidence: 0, explanation: "The AI service returned an error.", error: msg },
      { status: 500 }
    );
  }

  const parsed = safeParseJson(rawText);
  if (!isValidResponse(parsed)) {
    return Response.json(MALFORMED_RESPONSE, { status: 502 });
  }

  return Response.json(parsed);
}
