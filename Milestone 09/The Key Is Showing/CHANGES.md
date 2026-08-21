# Security Change Record

## The Problem

The original `src/App.jsx` sent notes directly to OpenAI and placed `VITE_OPENAI_API_KEY` in the browser bundle. The `Authorization` header therefore exposed the credential in browser network traffic. The captured before-state evidence is included as [`before-devtools.png`](./before-devtools.png).

## What Was Changed

Created `backend/services/aiService.js`, which is the only application file that reads `process.env.OPENAI_API_KEY` and calls the OpenAI API. Added `POST /api/summarize` in `backend/index.js`; it validates the request body, delegates to the AI service, and returns `{ success: true, data: { summary } }`. Updated `src/App.jsx` to call `/api/summarize` with the notes only. Added `.env.example` as setup documentation and ensured `.env` remains ignored.

## Why This Matters

A client-side API key is readable by every visitor and can be reused for unauthorized requests, creating both a security and billing risk. Keeping credentials in a server-only environment variable establishes a clear trust boundary: the browser can request a summary, but it never receives the provider credential or calls the provider directly.

## After

The captured after-state evidence is included as [`after-devtools.png`](./after-devtools.png). Browser traffic now contains only the application request to `/api/summarize`; no OpenAI URL, API key, or bearer credential appears in the frontend source or request headers.

## Verification

The frontend grep check is expected to return no matches:

```bash
grep -RniE 'openai|OPENAI|api.openai|Bearer sk-' src/
```

The backend route also rejects missing or blank notes with HTTP 400 and returns a structured error when the upstream service is unavailable.
