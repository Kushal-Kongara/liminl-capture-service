# Test Cases

Manual test cases for the Liminl Capture Service. Run against `http://localhost:3000` with the dev server running and a valid `ANTHROPIC_API_KEY` in `.env.local`.

---

## Health

- [ ] `GET /api/health` returns 200 with `{ "ok": true, "service": "liminl-capture-service" }`

---

## POST /api/message

### TC-M1 — Clear contact message (success)

**Input:** `{ "message": "I met Sarah from Stripe" }`

**Expected:**
- `success: true`
- `intent: "add_contact"`
- `params.name: "Sarah"`, `params.company: "Stripe"`, `params.context: "met"`
- `confidence` ≥ 0.8
- `graph_preview` includes a `user → Sarah` edge with type `"met"` and a `Sarah → Stripe` edge with type `"works_at"`

---

### TC-M2 — Search intent

**Input:** `{ "message": "add Chicago to my search" }`

**Expected:**
- `success: true`
- `intent: "add_to_search"`
- `params` contains location or query related to Chicago

---

### TC-M3 — Unclear / gibberish message

**Input:** `{ "message": "asdfghjkl" }`

**Expected:**
- `success: false`
- `intent: "unknown"`
- `confidence` close to 0
- `error` field present with a human-readable message

---

### TC-M4 — Empty message

**Input:** `{ "message": "" }`

**Expected:**
- HTTP 400
- Response contains `error` field

---

### TC-M5 — Missing message field

**Input:** `{}`

**Expected:**
- HTTP 400
- Response contains `error` field

---

## POST /api/profile

### TC-P1 — Valid LinkedIn screenshot (success)

**Input:** A clear LinkedIn profile screenshot with name, headline, experience, and skills visible.

**Expected:**
- `success: true`
- `is_linkedin_profile: true`
- `usability: "usable"`
- `profile.name` and `profile.headline` populated
- `profile.skills` not empty if visible
- `follow_up_questions` has 2–3 questions referencing specific profile facts (not generic)
- `current_company` is NOT populated from education badges or sidebar content
- `profile.avatar_url` is present when the header profile photo is clearly visible in the screenshot

---

### TC-P1b — Profile photo cropped out of screenshot

**Input:** A LinkedIn screenshot where the circular header avatar is not visible (banner-only or avatar cut off).

**Expected:**
- Analysis may still succeed for text fields
- `profile.avatar_url` is omitted
- UI shows initials fallback in profile results header

---

### TC-P2 — Non-LinkedIn image

**Input:** Any image that is not a LinkedIn profile (e.g. a photo, logo, or screenshot of something else).

**Expected:**
- `success: false`
- `is_linkedin_profile: false`
- `usability: "not_linkedin"`
- `error: "This does not appear to be a LinkedIn profile screenshot."`
- `follow_up_questions: []`

---

### TC-P3 — Missing image field

**Input:** `POST /api/profile` with no file attached.

**Expected:**
- HTTP 400
- `success: false`
- `error: "Please upload a LinkedIn profile screenshot image."`

---

### TC-P4 — Wrong file type

**Input:** Upload a `.txt` or `.pdf` file as the image field.

**Expected:**
- HTTP 400
- `success: false`
- `error: "Uploaded file must be an image."`

---

### TC-P5 — Thin LinkedIn profile

**Input:** A LinkedIn profile screenshot with only a name and headline visible (no experience, no skills, no education).

**Expected:**
- `success: true`
- `is_linkedin_profile: true`
- `usability: "too_thin"`
- `follow_up_questions: []`
- `explanation` mentions insufficient background for personalized questions

---

### TC-P6 — Blurry or unreadable screenshot

**Input:** A heavily blurred or low-resolution screenshot.

**Expected:**
- `success: false`
- `usability: "blurry"`
- `follow_up_questions: []`
- Profile arrays all empty

---

### TC-P7 — School badge misidentification regression

**Input:** A LinkedIn profile where a university badge/logo appears near the header, but the Experience section has no current employer.

**Expected:**
- `current_company: ""` (empty string — NOT the school name)
- School appears under `profile.education` only

---

### TC-P8 — Skills in headline

**Input:** A LinkedIn profile where the headline contains technology names (e.g. "React, Node.js, AWS").

**Expected:**
- `profile.skills` includes those technologies
- Skills are not empty just because a dedicated Skills section is not visible

---

## Graceful failure expectations

### TC-G1 — Claude API down or key missing

If `ANTHROPIC_API_KEY` is missing or the Claude API is unreachable:

**Expected:**
- HTTP 500
- `success: false`
- `error` field with a human-readable message
- No stack trace or raw API key exposed in the response

---

### TC-G2 — Claude returns malformed JSON

If Claude's response cannot be parsed:

**Expected:**
- HTTP 502
- `success: false`
- `error: "Malformed AI response"`
- Service does not crash
