"use client";

import { useMemo, useState } from "react";

type Question = { question: string; options: string[]; answer: number; explanation: string };
type Quiz = { questions: Question[] };

const examples = ["Artificial Intelligence", "Space Exploration", "Python Programming", "Human Biology"];

export default function Home() {
  const [topic, setTopic] = useState("");
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const score = useMemo(() => quiz?.questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0) ?? 0, [quiz, answers]);

  async function generateQuiz(value = topic) {
    if (value.trim().length < 2) { setError("Please enter a topic with at least 2 characters."); return; }
    setLoading(true); setError(""); setQuiz(null); setAnswers([]); setSubmitted(false);
    try {
      const response = await fetch("/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic: value }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Something went wrong.");
      setTopic(value); setQuiz(data);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to generate your quiz."); }
    finally { setLoading(false); }
  }

  function restart() { setQuiz(null); setAnswers([]); setSubmitted(false); setError(""); }

  return (
    <main className="bg-grid min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/15 blur-3xl" />
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <button onClick={restart} className="flex items-center gap-3 text-left">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500 text-xl font-black shadow-lg shadow-violet-500/25">Q</span>
          <span className="text-lg font-bold tracking-tight">QuizCraft <span className="text-violet-400">AI</span></span>
        </button>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">✦ Powered by AI</span>
      </nav>

      <section className="relative mx-auto max-w-4xl px-6 pb-24 pt-12 sm:pt-20">
        {!quiz ? (
          <div className="glow mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-violet-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> YOUR PERSONAL AI QUIZ MAKER
            </div>
            <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-7xl">Turn curiosity into <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">knowledge.</span></h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">Pick any topic. Get five smart questions. Find out what you really know.</p>

            <div className="mx-auto mt-11 max-w-2xl rounded-3xl border border-white/10 bg-slate-900/80 p-3 text-left shadow-2xl shadow-black/30 sm:p-4">
              <label htmlFor="topic" className="mb-2 block px-2 text-xs font-bold uppercase tracking-[.18em] text-slate-400">What do you want to learn?</label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input id="topic" value={topic} onChange={e => setTopic(e.target.value)} onKeyDown={e => e.key === "Enter" && generateQuiz()} placeholder="e.g. Robotics, history, JavaScript..." maxLength={120} className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-slate-950 px-5 py-4 text-base text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/70" />
                <button onClick={() => generateQuiz()} disabled={loading} className="rounded-2xl bg-violet-500 px-7 py-4 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-400 disabled:cursor-wait disabled:opacity-60">{loading ? "Creating..." : "Generate quiz ↗"}</button>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 px-1">
                <span className="mr-1 text-xs text-slate-500">Try:</span>
                {examples.map(item => <button key={item} onClick={() => { setTopic(item); generateQuiz(item); }} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-400/10">{item}</button>)}
              </div>
            </div>
            {loading && <p className="mt-5 animate-pulse text-sm text-violet-300">✦ Thinking up five questions for you...</p>}
            {error && <div role="alert" className="mx-auto mt-5 max-w-2xl rounded-2xl border border-rose-400/20 bg-rose-400/10 px-5 py-4 text-left text-sm text-rose-200">{error}</div>}
            <div className="mt-14 grid grid-cols-3 gap-3 text-center">
              {[["05","Questions"],["04","Choices each"],["∞","Topics"]].map(([n,l]) => <div key={l} className="rounded-2xl border border-white/5 bg-white/[.025] p-4"><div className="text-2xl font-black text-white">{n}</div><div className="mt-1 text-xs text-slate-500">{l}</div></div>)}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[.2em] text-violet-300">YOUR QUIZ</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">{topic}</h1><p className="mt-2 text-sm text-slate-400">5 questions · Choose one answer for each</p></div>
              <button onClick={restart} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5">← New topic</button>
            </div>
            <div className="mb-7 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-violet-400 transition-all" style={{ width: `${(answers.filter(a => a !== undefined).length / 5) * 100}%` }} /></div>
            <div className="space-y-5">
              {quiz.questions.map((q, i) => (
                <article key={i} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 sm:p-7">
                  <div className="mb-4 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-widest text-violet-300">QUESTION 0{i + 1}</span>{submitted && <span className={answers[i] === q.answer ? "text-xs font-bold text-emerald-400" : "text-xs font-bold text-rose-400"}>{answers[i] === q.answer ? "✓ Correct" : "✕ Incorrect"}</span>}</div>
                  <h2 className="text-lg font-semibold leading-7 text-white">{q.question}</h2>
                  <div className="mt-5 grid gap-3">
                    {q.options.map((option, j) => {
                      const selected = answers[i] === j;
                      const correct = submitted && q.answer === j;
                      const wrong = submitted && selected && q.answer !== j;
                      return <button key={j} disabled={submitted} onClick={() => setAnswers(prev => { const next = [...prev]; next[i] = j; return next; })} className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${correct ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200" : wrong ? "border-rose-400/50 bg-rose-400/10 text-rose-200" : selected ? "border-violet-400/60 bg-violet-400/10 text-white" : "border-white/10 bg-white/[.025] text-slate-300 hover:border-white/25"}`}>
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-current/20 text-xs font-bold">{String.fromCharCode(65 + j)}</span><span className="flex-1">{option}</span>{correct && <span>✓</span>}{wrong && <span>✕</span>}
                      </button>;
                    })}
                  </div>
                  {submitted && <p className="mt-4 rounded-xl bg-white/[.04] px-4 py-3 text-sm leading-6 text-slate-300"><span className="font-bold text-violet-300">Why: </span>{q.explanation}</p>}
                </article>
              ))}
            </div>
            {!submitted ? <button disabled={Array.from({ length: 5 }, (_, i) => answers[i] === undefined).some(Boolean)} onClick={() => setSubmitted(true)} className="mt-7 w-full rounded-2xl bg-violet-500 px-6 py-4 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40">Check my answers</button> : (
              <div className="mt-7 rounded-3xl border border-violet-400/20 bg-violet-400/10 p-7 text-center">
                <p className="text-xs font-bold uppercase tracking-[.2em] text-violet-200">YOUR FINAL SCORE</p>
                <div className="my-3 text-6xl font-black">{score}<span className="text-3xl text-slate-500">/5</span></div>
                <p className="text-slate-300">{score === 5 ? "Perfect score! You nailed it. 🎉" : score >= 3 ? "Great work! Keep that momentum going. ✨" : "Good effort. Review the explanations and try again! 💪"}</p>
                <button onClick={restart} className="mt-6 rounded-xl bg-white px-6 py-3 font-bold text-slate-950 transition hover:bg-violet-100">Create another quiz ↗</button>
              </div>
            )}
          </div>
        )}
      </section>
      <footer className="relative border-t border-white/5 px-6 py-6 text-center text-xs text-slate-600">Made for curious minds · QuizCraft AI</footer>
    </main>
  );
}
