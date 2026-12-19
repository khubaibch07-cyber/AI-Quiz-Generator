# QuizCraft AI — AI Quiz Generator

A responsive Next.js app that turns any topic into a five-question multiple-choice quiz. Users select answers, check them, read explanations, and see their final score.

## Features
- Generate exactly five MCQs for any topic using OpenAI.
- Four answer choices per question.
- Instant answer checking and explanations.
- Final score out of five and restart flow.
- Responsive dark interface with topic suggestions.

## Tech stack
Next.js 15, React 19, TypeScript, Tailwind CSS, OpenAI API.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Create `.env.local` and add your key:
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```
4. Run `npm run dev` and open http://localhost:3000.

## Deploy on Vercel
Import this GitHub repository into Vercel, select Next.js, and add `OPENAI_API_KEY` under Project Settings → Environment Variables for Production, Preview, and Development. Redeploy after adding it.

**Security:** Never put your OpenAI key in frontend code, commit it to GitHub, or share it in chat. The key is read only by the server-side API route.

Without the environment variable, the interface displays a setup message rather than exposing or inventing quiz results.
