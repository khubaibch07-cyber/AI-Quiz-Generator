import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { topic } = await request.json();
    if (typeof topic !== "string" || topic.trim().length < 2 || topic.length > 120) {
      return NextResponse.json({ error: "Enter a topic between 2 and 120 characters." }, { status: 400 });
    }
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "AI is not configured yet. Add OPENAI_API_KEY in your Vercel project settings, then redeploy." }, { status: 503 });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Create exactly five clear multiple-choice quiz questions. Return JSON with key questions containing an array of objects: question (string), options (array of exactly four strings), answer (integer 0-3), explanation (string). Vary difficulty. Ensure exactly one correct answer per question." },
        { role: "user", content: `Create a five-question quiz about: ${topic.trim()}` }
      ]
    });
    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("The AI returned an empty response.");
    const parsed = JSON.parse(raw);
    const questions = parsed.questions;
    if (!Array.isArray(questions) || questions.length !== 5 || questions.some((q: any) =>
      typeof q.question !== "string" || !Array.isArray(q.options) || q.options.length !== 4 ||
      !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3 || typeof q.explanation !== "string"
    )) throw new Error("The AI response was not in the expected quiz format.");
    return NextResponse.json({ questions });
  } catch (error) {
    console.error("Quiz generation error:", error);
    return NextResponse.json({ error: "Could not generate the quiz. Please try another topic." }, { status: 500 });
  }
}
