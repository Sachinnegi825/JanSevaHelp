import fs from "fs";
import dotenv from "dotenv";
import mongoose from "mongoose";
// Uses Groq OpenAI-compatible API directly for reliable JSON mode and reasoning_effort control

dotenv.config({ path: fs.existsSync(".env.local") ? ".env.local" : ".env" });

const DELAY_MS = 26000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const ServiceSchema = new mongoose.Schema(
  {
    name: String,
    slug: String,
    type: String,
    summary: String,
    description: String,
    eligibility: [String],
    documents: [String],
    steps: [String],
    faqs: [{ question: String, answer: String }],
    hi: {
      name: String,
      summary: String,
      description: String,
      eligibility: [String],
      documents: [String],
      steps: [String],
      faqs: [{ question: String, answer: String }],
    },
  },
  { strict: false }
);

const Service = mongoose.models.Service || mongoose.model("Service", ServiceSchema);

function extractJson(text) {
  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("No JSON object found in model output");
  }
  return JSON.parse(cleaned.slice(start, end + 1));
}

async function translateItem(doc) {
  const payload = {
    name: doc.name || "",
    summary: doc.summary || "",
    description: doc.description || "",
    eligibility: doc.eligibility || [],
    documents: doc.documents || [],
    steps: doc.steps || [],
    faqs: (doc.faqs || []).map((f) => ({
      question: f.question || "",
      answer: f.answer || "",
    })),
  };

  const prompt = `Translate the following Indian government scheme/service JSON into simple, natural Hindi (Devanagari script) for everyday Indian citizens.

Rules:
1. Return ONLY a valid JSON object with the exact same keys: name, summary, description, eligibility, documents, steps, faqs.
2. Keep official terms like Aadhaar, PAN, OTP, DBT, e-KYC, IFSC, UPI, PM-KISAN, PFMS, and any URLs or numbers clear and accurate (e.g. आधार (Aadhaar), पैन कार्ड (PAN Card), ओटीपी (OTP)).
3. If description contains HTML tags (<p>, <h3>, <ul>, <li>, <strong>, <br>), preserve the exact HTML tags and only translate the inner text.
4. Keep array lengths identical (especially eligibility, documents, steps, and faqs). If an array element is an empty string "", keep it as "".
5. Do not add markdown fences or commentary outside the JSON.

Input JSON:
${JSON.stringify(payload)}`;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b",
      temperature: 0.2,
      max_tokens: 4096,
      reasoning_effort: "low",
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || `HTTP ${res.status}`);
  }
  const text = data.choices?.[0]?.message?.content || "";

  return extractJson(text);
}

async function main() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing in .env");
  }
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing in .env");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  const pending = await Service.find({
    $or: [{ "hi.name": { $exists: false } }, { "hi.name": "" }, { hi: null }],
  }).sort({ _id: 1 });

  console.log(`Found ${pending.length} items needing Hindi translation.`);

  let success = 0;
  let failed = 0;

  for (let i = 0; i < pending.length; i++) {
    const doc = pending[i];
    console.log(`[${i + 1}/${pending.length}] Translating: ${doc.name} (${doc.slug})`);

    try {
      const hiData = await translateItem(doc);
      await Service.updateOne(
        { _id: doc._id },
        {
          $set: {
            hi: {
              name: hiData.name || doc.name,
              summary: hiData.summary || doc.summary,
              description: hiData.description || doc.description,
              eligibility: Array.isArray(hiData.eligibility) ? hiData.eligibility : [],
              documents: Array.isArray(hiData.documents) ? hiData.documents : [],
              steps: Array.isArray(hiData.steps) ? hiData.steps : [],
              faqs: Array.isArray(hiData.faqs) ? hiData.faqs : [],
            },
          },
        }
      );
      success++;
      console.log(`  Saved Hindi translation.`);
    } catch (err) {
      failed++;
      console.error(`  Failed (${doc.slug}):`, err.message);
      if (String(err.message).toLowerCase().includes("rate")) {
        console.log("  Rate limit hit — waiting 20s before continuing...");
        await sleep(20000);
      }
    }

    if (i < pending.length - 1) {
      await sleep(DELAY_MS);
    }
  }

  console.log(`Done! Translated: ${success}, Failed: ${failed}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
