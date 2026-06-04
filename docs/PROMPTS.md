# Prompts

Claude prompt templates used by the Liminl Capture Service.

---

## messagePrompt

**File:** `src/prompts/messagePrompt.ts`

**Used by:** `POST /api/message`

**Purpose:** Converts a short natural language message into a typed structured action.

**Input:** User message passed as the `user` turn. No injected variables — the message is the full input.

**Output shape:**
```json
{
  "success": boolean,
  "intent": "add_contact | update_contact | add_to_search | remove_from_search | add_note | unknown",
  "params": { "name": "...", "company": "...", "context": "..." },
  "confidence": 0.0–1.0,
  "explanation": "short plain-English summary",
  "graph_preview": {
    "nodes": [{ "type": "person|company", "label": "..." }],
    "edges": [{ "from": "...", "to": "...", "type": "..." }]
  }
}
```

**Prompt strategy:**

- **Strict JSON only** — no markdown fences, no prose, no explanation outside the JSON object
- **Fixed intent list** — only the six defined intents are accepted; anything else maps to `unknown`
- **Context extraction** — interaction signals in the message (`met`, `had coffee`, `referred by`, `spoke with`, etc.) are extracted into `params.context`; omitted if not present
- **Graph preview** — for contact messages, generates person and company nodes, a `works_at` edge, and a `user → person` edge using the context signal as the edge type
- **No hallucination** — fields not present in the message are omitted; model is explicitly instructed not to invent names, companies, or locations
- **Graceful unknown** — gibberish or uninterpretable input returns `intent: "unknown"`, `success: false`, with a clear error

---

## profilePrompt

**File:** `src/prompts/profilePrompt.ts`

**Used by:** `POST /api/profile`

**Purpose:** Analyzes a LinkedIn profile screenshot image and returns structured profile data with personalized follow-up questions.

**Input:** Base64-encoded image as an `image` content block + fixed text `"Analyze this LinkedIn profile screenshot."` No injected variables.

**Output shape:**
```json
{
  "success": boolean,
  "is_linkedin_profile": boolean,
  "usability": "usable | blurry | cropped | not_linkedin | too_thin | unknown",
  "profile": {
    "name": "...",
    "headline": "...",
    "current_role": "...",
    "current_company": "...",
    "location": "...",
    "past_roles": [{ "title": "...", "company": "...", "duration": "...", "location": "..." }],
    "skills": ["..."],
    "education": [{ "school": "...", "degree": "...", "field": "...", "dates": "..." }],
    "avatar_bbox": { "left": 0.0–1.0, "top": 0.0–1.0, "width": 0.0–1.0, "height": 0.0–1.0 } (optional, model only)
  },
  "follow_up_questions": ["..."],
  "confidence": 0.0–1.0,
  "explanation": "..."
}
```

**Prompt strategy:**

- **Strict JSON only** — no markdown fences, no prose outside the JSON object
- **Two-phase approach** — usability check runs before extraction; Claude classifies image quality first, then extracts data only if usable. Prevents hallucinating data from blurry or non-LinkedIn images.
- **No hallucination** — any field not clearly visible in the image is omitted or returned as an empty string/array; model is explicitly instructed not to guess
- **Strict sourcing rules for `current_company`** — must come from the headline or a current/active Experience entry. Explicitly blocked: education badges, school logos, sidebar cards, "People also viewed", recommendations, ads, profile URL, and metadata sections
- **Strict sourcing rules for `skills`** — extracted from the Skills section, headline, About section, or experience descriptions. Not inferred from sidebar content, ads, or unrelated page elements
- **Personalized follow-up questions** — must reference specific facts from the profile (company names, role transitions, skills, education). Generic questions ("What are your career goals?") are explicitly disallowed
- **Too-thin profiles** — if the profile lacks enough background for meaningful questions, `follow_up_questions` returns `[]` with an explanation
- **Profile photo bbox** — for usable/too-thin LinkedIn screenshots, the model may return normalized `avatar_bbox` for the circular header photo; the API crops it server-side into `profile.avatar_url` (bbox is not returned to clients)
- **Graceful failure cases** — blurry, cropped, non-LinkedIn, and unknown images all return `success: false` with a clear `error` and empty arrays; no partial or invented data

**`success` field rules:**

| usability | success |
|-----------|---------|
| `usable` | `true` |
| `too_thin` | `true` |
| `not_linkedin` | `false` |
| `blurry` | `false` |
| `cropped` | `false` |
| `unknown` | `false` |

The API route also enforces these rules with a normalization step after parsing, so a prompt regression cannot accidentally return `success: true` for an unusable image.
