# ATS Resume Checker

A modern web application built with Next.js that analyzes resumes for ATS (Applicant Tracking System) compatibility using Google Gemini AI.

## Features

- **Resume Upload**: Drag-and-drop interface supporting PDF and DOCX files
- **AI-Powered Analysis**: Uses Google Gemini AI to analyze ATS compatibility
- **Detailed Scoring**: Provides compatibility score and detailed checklist
- **Improvement Suggestions**: Offers specific recommendations for enhancement
- **Real-time Processing**: Shows processing status with smooth animations

## Tech Stack

- **Frontend**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Google Gemini API
- **File Processing**: PDF-parse, Mammoth
- **UI Components**: Custom components with Lucide React icons

## Getting Started

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file and add your Google Gemini API key:

   ```
   GOOGLE_API_KEY=your_google_gemini_api_key_here
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser

## How to Get Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key and add it to your `.env.local` file

## Deployment

This project is optimized for deployment on various platforms:

### Deploy on Vercel (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Connect your repository to [Vercel](https://vercel.com)
3. Set the environment variable:
   - `GOOGLE_API_KEY`: Your Google Gemini API key
4. Deploy with one click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ats-checker)

### Deploy on Netlify

1. Push your code to a Git repository
2. Connect your repository to [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `.next`
5. Add environment variable: `GOOGLE_API_KEY`

### Deploy on Other Platforms

For other platforms supporting Node.js:

1. Set environment variables
2. Run `npm install`
3. Run `npm run build`
4. Run `npm start`

### Environment Variables for Production

Required environment variables:

```
GOOGLE_API_KEY=your_google_gemini_api_key_here
NEXT_PUBLIC_APP_NAME=ATS Resume Checker
NEXT_PUBLIC_MAX_FILE_SIZE=5242880
```

## ATS Compatibility Criteria

The application checks for:

- Professional formatting and structure
- Keyword optimization
- Contact information completeness
- Work experience clarity
- Education details
- Skills section organization
- File format compatibility
- Length and readability

## License

MIT License - feel free to use this project for your own purposes.
