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
