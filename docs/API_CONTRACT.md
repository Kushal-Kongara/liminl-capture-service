# API Contract

## Base URL

`/api`

## Endpoints

### GET /api/health

Returns service health status.

**Response**

```json
{
  "ok": true,
  "service": "liminl-capture-service"
}
```

---

### POST /api/message

Converts a natural language message into a structured action using Claude.

**Request**

```json
{ "message": "I met Sarah from Stripe" }
```

| Field     | Type   | Required | Notes                  |
|-----------|--------|----------|------------------------|
| `message` | string | yes      | Non-empty user message |

**Response — 200 OK**

```json
{
  "success": true,
  "intent": "add_contact",
  "params": { "name": "Sarah", "company": "Stripe" },
  "confidence": 0.92,
  "explanation": "User met a person named Sarah who works at Stripe.",
  "graph_preview": {
    "nodes": [
      { "type": "person", "label": "Sarah" },
      { "type": "company", "label": "Stripe" }
    ],
    "edges": [
      { "from": "Sarah", "to": "Stripe", "type": "works_at" }
    ]
  }
}
```

**Response — unknown/low-confidence**

```json
{
  "success": false,
  "intent": "unknown",
  "params": {},
  "confidence": 0,
  "explanation": "The message does not contain recognizable information.",
  "error": "Message is not interpretable."
}
```

**Error Responses**

| Status | Cause                              |
|--------|------------------------------------|
| 400    | Missing or empty `message` field   |
| 500    | Claude API failure or server error |
| 502    | Claude returned malformed output   |

**Supported intents**

`add_to_search` · `remove_from_search` · `add_contact` · `update_contact` · `add_note` · `unknown`

---

### POST /api/profile

Analyzes a LinkedIn profile screenshot using Claude vision and returns structured profile data.

When the model detects a visible profile header photo, the server crops that region from the upload (via `sharp`) and returns `profile.avatar_url` as a JPEG data URL (~192px). If no photo is visible or cropping fails, `avatar_url` is omitted and the UI falls back to initials.

**Request**

`multipart/form-data`

| Field   | Type | Required | Notes                                          |
|---------|------|----------|------------------------------------------------|
| `image` | File | yes      | JPEG, PNG, GIF, or WebP. Max 10 MB.            |

**Response — 200 OK (usable profile)**

```json
{
  "success": true,
  "is_linkedin_profile": true,
  "usability": "usable",
  "profile": {
    "name": "Jane Doe",
    "headline": "Head of Product at Notion",
    "current_role": "Head of Product",
    "current_company": "Notion",
    "location": "San Francisco, CA",
    "past_roles": [
      { "title": "Senior PM", "company": "Figma", "duration": "2019–2022" }
    ],
    "skills": ["Product Strategy", "Roadmapping", "User Research"],
    "education": [
      { "school": "Stanford University", "degree": "BS", "field": "Computer Science", "dates": "2012–2016" }
    ],
    "avatar_url": "data:image/jpeg;base64,..."
  },
  "follow_up_questions": [
    "You moved from Figma to Notion — what drew you to the switch?",
    "How did your scope change moving into a Head of Product role?"
  ],
  "confidence": 0.91,
  "explanation": "Clear LinkedIn profile with sufficient career history to generate targeted questions."
}
```

**Response — 200 OK (unusable image)**

```json
{
  "success": true,
  "is_linkedin_profile": false,
  "usability": "blurry",
  "profile": { "past_roles": [], "skills": [], "education": [] },
  "follow_up_questions": [],
  "confidence": 0.1,
  "explanation": "Image is too blurry to extract profile data."
}
```

**Response — 200 OK (too-thin profile)**

```json
{
  "success": true,
  "is_linkedin_profile": true,
  "usability": "too_thin",
  "profile": {
    "name": "John Smith",
    "past_roles": [],
    "skills": [],
    "education": []
  },
  "follow_up_questions": [],
  "confidence": 0.6,
  "explanation": "LinkedIn profile visible but contains too little data to generate meaningful follow-up questions."
}
```

**Error Responses**

| Status | Cause                                      |
|--------|--------------------------------------------|
| 400    | No image, non-image file, unsupported type, or file over 10 MB |
| 500    | Claude API failure or server error         |
| 502    | Claude returned malformed output           |

**Usability values**

`usable` · `blurry` · `cropped` · `not_linkedin` · `too_thin` · `unknown`

---
