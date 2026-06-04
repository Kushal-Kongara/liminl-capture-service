import { getAnthropicClient, MODEL } from "@/lib/anthropic";
import { cropAvatarToDataUrl, normalizeAvatarBbox } from "@/lib/cropAvatar";
import { safeParseJson } from "@/lib/json";
import { PROFILE_SYSTEM_PROMPT } from "@/prompts/profilePrompt";
import type { ProfileAnalysisResponse } from "@/types/capture";

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

const SUPPORTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
] as const;

type SupportedMediaType = (typeof SUPPORTED_TYPES)[number];

function errorResponse(error: string, explanation = "No usable LinkedIn profile screenshot was provided."): ProfileAnalysisResponse {
  return {
    success: false,
    is_linkedin_profile: false,
    usability: "unknown",
    profile: { past_roles: [], skills: [], education: [] },
    follow_up_questions: [],
    confidence: 0,
    explanation,
    error,
  };
}

const MALFORMED_RESPONSE: ProfileAnalysisResponse = errorResponse(
  "Malformed AI response",
  "The AI response could not be processed."
);

function isSupportedType(type: string): type is SupportedMediaType {
  return (SUPPORTED_TYPES as readonly string[]).includes(type);
}

function isValidResponse(data: unknown): data is ProfileAnalysisResponse {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.success === "boolean" &&
    typeof d.is_linkedin_profile === "boolean" &&
    typeof d.usability === "string" &&
    typeof d.profile === "object" &&
    d.profile !== null &&
    Array.isArray((d.profile as Record<string, unknown>).past_roles) &&
    Array.isArray((d.profile as Record<string, unknown>).skills) &&
    Array.isArray((d.profile as Record<string, unknown>).education) &&
    Array.isArray(d.follow_up_questions) &&
    typeof d.confidence === "number" &&
    typeof d.explanation === "string"
  );
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(errorResponse("Please upload a LinkedIn profile screenshot image."), { status: 400 });
  }

  const file = formData.get("image");

  if (!file || !(file instanceof File)) {
    return Response.json(errorResponse("Please upload a LinkedIn profile screenshot image."), { status: 400 });
  }

  if (!file.type.startsWith("image/") || !isSupportedType(file.type)) {
    return Response.json(errorResponse("Uploaded file must be an image."), { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return Response.json(errorResponse("Image is too large. Please upload an image under 10 MB."), { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString("base64");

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
      max_tokens: 1200,
      temperature: 0,
      system: PROFILE_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: file.type,
                data: base64,
              },
            },
            {
              type: "text",
              text: "Analyze this LinkedIn profile screenshot.",
            },
          ],
        },
      ],
    });

    const block = response.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      return Response.json(MALFORMED_RESPONSE, { status: 502 });
    }
    rawText = block.text;
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Upstream API error";
    return Response.json(errorResponse(msg, "The AI service returned an error."), { status: 500 });
  }

  const parsed = safeParseJson(rawText);
  if (!isValidResponse(parsed)) {
    return Response.json(MALFORMED_RESPONSE, { status: 502 });
  }

  const UNUSABLE: ProfileAnalysisResponse["usability"][] = [
    "not_linkedin",
    "blurry",
    "cropped",
    "unknown",
  ];
  if (!parsed.is_linkedin_profile || UNUSABLE.includes(parsed.usability)) {
    parsed.success = false;
    parsed.follow_up_questions = [];
  }

  const bbox = normalizeAvatarBbox(parsed.profile.avatar_bbox);
  delete parsed.profile.avatar_bbox;

  const canCropAvatar =
    parsed.is_linkedin_profile &&
    parsed.success &&
    bbox !== null;

  if (canCropAvatar && bbox) {
    const avatarUrl = await cropAvatarToDataUrl(buffer, bbox);
    if (avatarUrl) {
      parsed.profile.avatar_url = avatarUrl;
    }
  }

  return Response.json(parsed);
}
