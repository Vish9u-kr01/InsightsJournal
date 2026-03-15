import { NextResponse } from 'next/server';
import { analyzeJournalEntry } from '@/ai/flows/analyze-journal-entry';

/**
 * @fileOverview API endpoint for journal entries.
 * Handles AI analysis and preparation for storage.
 */

export async function POST(req: Request) {
  try {
    const { content } = await req.json();

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    // Call the AI analysis flow
    const analysis = await analyzeJournalEntry({ entryText: content });

    return NextResponse.json({
      success: true,
      analysis,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Journal API Error:', error);
    return NextResponse.json({ error: 'Failed to process entry' }, { status: 500 });
  }
}

export async function GET() {
  // In a production app, this would fetch from Firestore.
  // For now, it indicates the API is ready for global scaling.
  return NextResponse.json({ 
    message: "Journal API is active. Connect to Firestore in ARCHITECTURE.md for persistence." 
  });
}
