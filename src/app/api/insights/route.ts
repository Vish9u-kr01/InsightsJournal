import { NextResponse } from 'next/server';
import { generateInsights } from '@/ai/flows/generate-insights';

/**
 * @fileOverview API endpoint for generating deep AI insights from multiple entries.
 */

export async function POST(req: Request) {
  try {
    const { entries } = await req.json();

    if (!entries || !Array.isArray(entries) || entries.length === 0) {
      return NextResponse.json({ error: 'Entries are required for analysis' }, { status: 400 });
    }

    // Call the Genkit flow for aggregate analysis
    const insights = await generateInsights({ 
      entries: entries.map((e: any) => ({
        content: e.content,
        date: e.date,
        emotion: e.aiAnalysis?.emotion
      }))
    });

    return NextResponse.json(insights);
  } catch (error) {
    console.error('Insights API Error:', error);
    return NextResponse.json({ error: 'Failed to generate insights' }, { status: 500 });
  }
}
