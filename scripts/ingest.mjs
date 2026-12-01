// Usage:  node --env-file=.env.local scripts/ingest.mjs
// Creates the Pinecone index (integrated embeddings) if missing, then upserts data/surya_knowledge.json.
import { readFile } from "node:fs/promises"
import { Pinecone } from "@pinecone-database/pinecone"

const { PINECONE_API_KEY, PINECONE_INDEX = "surya-portfolio", PINECONE_NAMESPACE = "surya-notes" } = process.env
if (!PINECONE_API_KEY) throw new Error("PINECONE_API_KEY is missing (use --env-file=.env.local)")

const pc = new Pinecone({ apiKey: PINECONE_API_KEY })
const existing = (await pc.listIndexes()).indexes?.map((i) => i.name) ?? []

if (!existing.includes(PINECONE_INDEX)) {
  console.log(`Creating index "${PINECONE_INDEX}"...`)
  await pc.createIndexForModel({
    name: PINECONE_INDEX,
    cloud: "aws",
    region: "us-east-1",
    embed: { model: "llama-text-embed-v2", fieldMap: { text: "chunk_text" } },
    waitUntilReady: true,
  })
}

const entries = JSON.parse(await readFile(new URL("../data/surya_knowledge.json", import.meta.url), "utf8"))
const records = entries.map((e) => ({
  id: e.id,
  // only the notes are embedded - no pre-written questions. The visitor's question is matched against this text.
  chunk_text: `${e.topic}: ${e.text}`,
  topic: e.topic,
  text: e.text,
  source: e.source,
}))

const index = pc.index({ name: PINECONE_INDEX, namespace: PINECONE_NAMESPACE })
await index.upsertRecords({ records })
console.log(`Upserted ${records.length} records into "${PINECONE_INDEX}" / "${PINECONE_NAMESPACE}".`)
