# Getting Started with Google Gemini API

## Step 1: Get Your Google Gemini API Key

1. **Visit Google AI Studio**

   - Go to [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account

2. **Create API Key**

   - Click "Create API Key"
   - Choose "Create API key in new project" or select an existing project
   - Copy the generated API key

3. **Set Up Environment Variables**
   - Create a `.env.local` file in the root directory
   - Add your API key:
     ```
     GOOGLE_API_KEY=your_api_key_here
     ```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Run Development Server

```bash
npm run dev
```

## Step 4: Test the Application

1. Open [http://localhost:3000](http://localhost:3000)
2. Test the API: Visit [http://localhost:3000/api/test](http://localhost:3000/api/test)
3. Upload a sample resume (PDF or DOCX)
4. View the ATS compatibility analysis

**Note**: PDF processing is done client-side in the browser, while DOCX processing can be done server-side. This ensures compatibility with serverless deployments.

## Step 5: Deploy to Production

### Option A: Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add `GOOGLE_API_KEY` environment variable
4. Deploy

### Option B: Netlify

1. Push code to Git repository
2. Connect to Netlify
3. Set build command: `npm run build`
4. Add environment variables
5. Deploy

## Important Notes

- **API Limits**: Google Gemini has rate limits. For production use, consider implementing request queuing
- **File Size**: Limited to 5MB files
- **Supported Formats**: PDF, DOC, DOCX
- **Security**: Never commit your API key to version control
- **PDF Worker**: The application includes a local PDF.js worker file (`public/pdf.worker.min.mjs`) for better reliability

## Troubleshooting

### Common Issues:

1. **"Failed to analyze resume"**

   - Check if your Google API key is valid
   - Ensure the file is not corrupted
   - Try a different file format

2. **Build Errors**

   - Run `npm run build` to check for issues
   - Ensure all environment variables are set

3. **PDF Processing Issues**
   - Ensure PDF contains extractable text (not just images)
   - Try converting the PDF to a newer format

## Support

If you encounter issues:

1. Check the browser console for errors
2. Verify your API key is correctly set
3. Ensure your file meets the requirements (format, size)
4. Try with a different resume file
