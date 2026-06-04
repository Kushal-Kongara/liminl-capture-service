# Project Scope

## What This Is

Liminl Capture Service is a trial AI microservice for the Liminl onboarding flow. It takes two types of messy user input — short freeform messages and LinkedIn profile screenshots — and returns clean structured JSON that downstream systems can act on.

It is not a production system. It is a working prototype to validate Claude-based extraction quality and explore the shape of the data contract.

---

## What It Does

### Message capture (`POST /api/message`)
Accepts a short natural language message and returns:
- A typed intent (`add_contact`, `update_contact`, `add_to_search`, `remove_from_search`, `add_note`, `unknown`)
- Extracted params (name, company, context signal, etc.)
- A confidence score
- A graph preview of nodes and edges when relevant

### LinkedIn screenshot analysis (`POST /api/profile`)
Accepts a screenshot image (JPEG, PNG, WebP) and returns:
- Usability classification (`usable`, `blurry`, `cropped`, `not_linkedin`, `too_thin`, `unknown`)
- Structured profile data: name, headline, current role, current company, location, past roles, skills, education
- 2–3 personalized follow-up questions grounded in specific profile facts
- Clear failure responses for unusable or non-LinkedIn images

### Web interface
A single-page mobile-responsive UI for testing both endpoints manually without any tooling.

---

## What It Does Not Do

- **No authentication** — there is no login, user accounts, or API key gating on the frontend
- **No database** — nothing is persisted; all processing is stateless and in-memory
- **No LinkedIn scraping** — only screenshot uploads are supported; no URL-based profile fetching
- **No resume upload** — PDF or document parsing is not implemented
- **No webhook or queue** — responses are synchronous only
- **No rate limiting** — not hardened for public traffic

---

## Milestones

- [x] Phase 1: Health endpoint + project scaffold
- [x] Phase 2: `POST /api/message` — message to structured action
- [x] Phase 3: `POST /api/profile` — LinkedIn screenshot analysis
- [x] Phase 4: Mobile-responsive web UI
- [x] Phase 5: Docs and handoff
