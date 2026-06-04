# Prompts

Document all Claude prompt templates used by this service.

## Template Format

Each entry includes:
- **Name** — identifier used in `src/prompts/`
- **Purpose** — what this prompt does
- **Inputs** — variables injected at runtime
- **Expected output** — shape of the response

---

## messagePrompt

**File:** `src/prompts/messagePrompt.ts`

**Purpose:** Converts a natural language user message into a structured JSON action.

**Inputs:** User message string (passed as `user` turn content)

**Expected output:**
```json
{
  "success": boolean,
  "intent": "add_contact | update_contact | add_to_search | remove_from_search | add_note | unknown",
  "params": { "name": "...", "company": "...", "context": "..." },
  "confidence": 0.0–1.0,
  "explanation": "short plain-English summary",
  "graph_preview": { "nodes": [], "edges": [] }
}
```

**Prompt strategy:**
- Strict JSON-only output — no markdown, no prose
- Explicit intent list; no other values accepted
- Context extraction: interaction signals (met, had coffee, referred by, etc.) captured in `params.context`
- Graph preview: person/company nodes + `works_at` and `user -> person` edges when context is present
- No hallucination: fields omitted if not present in message
- Graceful unknown: gibberish or unclear input returns `intent: "unknown"`, `success: false`

---

## profilePrompt

**File:** `src/prompts/profilePrompt.ts`

**Purpose:** Analyzes a LinkedIn profile screenshot (image) and extracts structured profile data with personalized follow-up questions.

**Inputs:** Base64-encoded image passed as an `image` content block; fixed text prompt `"Analyze this LinkedIn profile screenshot."`

**Expected output:**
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
    "past_roles": [],
    "skills": [],
    "education": []
  },
  "follow_up_questions": [],
  "confidence": 0.0–1.0,
  "explanation": "..."
}
```

**Prompt strategy:**
- Strict JSON-only output — no markdown, no prose
- Two-phase approach: usability check first, then data extraction
- No hallucination: any field not clearly visible in the image is omitted
- Usability classification before extraction — avoids hallucinating data from bad images
- Personalized follow-up questions: must reference specific facts (company names, role transitions, skills); generic questions disallowed
- Too-thin profiles: follow_up_questions returns `[]` with explanation
- Graceful failure cases: blurry, cropped, non-LinkedIn, and unknown images all return clean structured responses with empty arrays
