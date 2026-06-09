# Liminl Capture Service

A standalone AI capture service that turns messy user messages and LinkedIn profile screenshots into structured onboarding context.

Built as a trial project to explore Claude-powered data extraction for the Liminl onboarding flow.

Live link: https://liminl.vercel.app/

---

## Features

- **Message to structured action** — converts freeform text ("I met Sarah from Stripe") into a typed intent, extracted params, and a graph preview
- **LinkedIn screenshot to structured profile** — extracts name, headline, current role, past roles, skills, education, and location from an uploaded screenshot
- **Personalized follow-up questions** — generates 2–3 questions grounded in specific profile facts (not generic filler)
- **Graceful handling of bad inputs** — blurry images, non-LinkedIn screenshots, unclear messages, and thin profiles all return clean structured error responses
- **Mobile-responsive web interface** — works on phone for on-the-go capture

GitHub workflow practice branch

---

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS
- Anthropic Claude API (`@anthropic-ai/sdk`)
- Vercel-ready deployment

---

## Local Setup

```bash
npm install
```

Create `.env.local` in the project root:

```env
ANTHROPIC_API_KEY=your_key_here
ANTHROPIC_MODEL=claude-sonnet-4-6
```

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## API Endpoints

### `GET /api/health`

Returns service status.

```bash
curl http://localhost:3000/api/health
```

```json
{ "ok": true, "service": "liminl-capture-service" }
```

---

### `POST /api/message`

Converts a natural language message into a structured action.

```bash
curl -X POST http://localhost:3000/api/message \
  -H "Content-Type: application/json" \
  -d '{"message": "I met Sarah from Stripe"}'
```

```json
{
  "success": true,
  "intent": "add_contact",
  "params": { "name": "Sarah", "company": "Stripe", "context": "met" },
  "confidence": 0.92,
  "explanation": "User met a person named Sarah who works at Stripe.",
  "graph_preview": {
    "nodes": [
      { "type": "person", "label": "Sarah" },
      { "type": "company", "label": "Stripe" }
    ],
    "edges": [
      { "from": "Sarah", "to": "Stripe", "type": "works_at" },
      { "from": "user", "to": "Sarah", "type": "met" }
    ]
  }
}
```

---

### `POST /api/profile`

Analyzes a LinkedIn profile screenshot. Accepts `multipart/form-data` with field `image`.

```bash
curl -X POST http://localhost:3000/api/profile \
  -F "image=@/path/to/screenshot.png"
```

See [docs/API_CONTRACT.md](docs/API_CONTRACT.md) for full response shape and examples.

---

## Data & Privacy

- No login or authentication
- No database
- No permanent storage
- Uploaded screenshots are processed in memory and immediately discarded — nothing is saved to disk or any external service

---

## Deployment

Deploy to Vercel or any Node.js host. Set the following environment variables in your deployment environment:

```
ANTHROPIC_API_KEY=your_key_here
ANTHROPIC_MODEL=claude-sonnet-4-6
```

`ANTHROPIC_MODEL` is optional and defaults to `claude-sonnet-4-6` if not set.

---

## Project Docs

| Doc | Description |
|-----|-------------|
| [docs/PROJECT_SCOPE.md](docs/PROJECT_SCOPE.md) | What this project does and does not do |
| [docs/API_CONTRACT.md](docs/API_CONTRACT.md) | Full endpoint contracts and response shapes |
| [docs/PROMPTS.md](docs/PROMPTS.md) | Claude prompt strategy and templates |
| [docs/TEST_CASES.md](docs/TEST_CASES.md) | Manual test cases |
