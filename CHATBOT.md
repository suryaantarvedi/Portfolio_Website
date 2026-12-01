# Portfolio chatbot (ASK_AI.EXE)

Hero PROFILE.JSON box -> click `[ AI ]` / "Chat with Surya's AI assistant".
Flow: question -> `/api/chat` -> Pinecone (integrated embeddings, top 3) -> Groq LLM (first-person, answers only from context) -> `{answer, source}`.

## Setup
1. `cp .env.example .env.local` and fill `PINECONE_API_KEY`, `GROQ_API_KEY`.
2. `npm install`
3. `node --env-file=.env.local scripts/ingest.mjs`   (creates index `surya-portfolio` if missing, upserts `data/surya_knowledge.json`)
4. `npm run dev`
5. Vercel: add the same env vars in Project Settings -> Environment Variables, redeploy.

## Updating answers
Edit `data/surya_knowledge.json` (id / question / answer / source) and re-run step 3.

## Notes
- `output: "export"` was removed from `next.config.mjs` so the API route works (needs Vercel/Node hosting, not GitHub Pages).
- Daily limit is in-memory per IP (`CHAT_DAILY_LIMIT`, default 20). It resets on cold starts; it's a cost guard, not strict security.
- Error states shown in the panel: OFFLINE, DAILY_LIMIT.
