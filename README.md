# ATS Resume Checker

A Next.js app that compares a CV against a job description and returns metric-level ATS compatibility feedback using Puter.js free LLMs.

## Features

- Paste a job description and upload a CV side by side
- Analyze the CV against the job requirements in the browser
- Show per-metric match percentages instead of a generic score only
- Provide targeted suggestions for every metric
- Support PDF and DOCX uploads with client-side text extraction

## Tech Stack

- Next.js 15 with TypeScript
- Tailwind CSS
- Puter.js free LLM API
- PDF text extraction with pdfjs-dist
- DOCX text extraction with mammoth

## Getting Started

1. Install dependencies.

   ```bash
   npm install
   ```

2. Start the development server.

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

## How It Works

The homepage loads Puter.js from `https://js.puter.com/v2/` and calls `puter.ai.chat()` directly in the browser. No API key is required.

Workflow:

1. Paste the job description.
2. Upload the CV.
3. Extract text from the CV in the browser.
4. Send both texts to Puter for structured ATS analysis.
5. Display metric-level match percentages and suggestions.

## Environment Variables

No LLM environment variables are required. The app still supports the existing app config variables if you use them elsewhere:

```
NEXT_PUBLIC_APP_NAME=ATS Resume Checker
NEXT_PUBLIC_MAX_FILE_SIZE=5242880
```

## Deployment

This project works on any platform that can serve a Next.js app.

For Vercel or Netlify, deploy as a normal Next.js app. No Gemini key is needed.

## Analysis Metrics

The result page focuses on metrics such as:

- Keyword alignment
- Skill coverage
- Experience relevance
- Achievement impact
- Role-specific tooling
- Formatting readiness
- Structure clarity
- Education and certification fit

## License

MIT License - feel free to use this project for your own purposes.
