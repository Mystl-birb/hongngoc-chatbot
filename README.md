# Hong Ngoc Hospital Assistant

A chat assistant that answers patients' questions about Hong Ngoc Phúc Trường Minh Hospital (opening hours, address, contact and prices), with a source link for every answer.

**Live demo:** https://hongngoc-chatbot.vercel.app

> ⚠️ Unofficial student project, not run by Hong Ngoc Hospital.
> For official help call 024 7300 8866. In an emergency call 115.

## Features
- Chat page with replies that stream in word by word
- Answers only from a hand-checked FAQ, each with its source page
- Says "I don't know" plus the hotline instead of guessing
- Emergency check (Vietnamese and English) that runs before anything else
- Refuses medical advice, diagnosis and medication questions
- Automated tests and CI on every pull request

## Tech stack
Next.js (App Router), TypeScript, Tailwind CSS, Vitest, GitHub Actions, Vercel.

## Run it locally
Requires Node.js 20 or newer.

```bash
git clone https://github.com/Mystl-birb/hongngoc-chatbot.git
cd hongngoc-chatbot
npm install
```

Create a file named `.env.local` containing:

```
MODEL_PROVIDER=fake
```

Then run:

```bash
npm run dev      # open http://localhost:3000
npm test         # run the tests
```

## How it works
1. The chat page sends the conversation to `/api/chat`.
2. The server checks for emergencies first, then for medical-advice questions.
3. Otherwise it finds the best-matching FAQ entry and streams the answer back with its source.

The AI model sits behind one function, `getModel()`, so the fake model can be swapped for a real one by changing an environment variable.

## Roadmap
- [x] Phase 1: FAQ bot with safety checks
- [ ] Phase 2: answer from the hospital website (scraping and search)
- [ ] Phase 3: doctor and price lookups, two languages, cost control

## Data use
Public pages of hongngochospital.vn are used with the hospital's permission. Scraped data is not stored in this repository.
