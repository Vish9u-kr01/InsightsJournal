# InsightJournal

A cinematic, AI-powered sanctuary for reflection and growth. This application allows users to capture their thoughts in immersive environments and receive intelligent, emotional analysis of their journal entries.

## Features

- **Immersive Environments**: Choose between Forest, Ocean, and Mountain ambiences while writing.
- **AI Analysis**: Powered by Google Genkit and Gemini 2.5 Flash to identify emotions, extract keywords, and summarize reflections.
- **Cinematic UI**: A modern dark theme with fluid gradients and glassmorphism.
- **Personal Insights**: Visualize your emotional spectrum and recurring themes over time.
- **Timeline**: A searchable history of all your past reflections.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **UI Components**: ShadCN UI, Lucide Icons
- **Generative AI**: Google Genkit, Gemini 2.5 Flash
- **Charts**: Recharts
- **State Management**: LocalStorage (for prototyping)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up Environment**:
   Create a `.env` file and add your `GOOGLE_GENAI_API_KEY`.

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Explore the AI**:
   Navigate to `/journal/new` to start your first reflection.

## Architecture

For details on scaling, cost optimization, and security, please refer to [ARCHITECTURE.md](./ARCHITECTURE.md).
