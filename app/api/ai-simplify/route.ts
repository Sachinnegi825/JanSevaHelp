import { groq } from '@ai-sdk/groq';
import { generateText } from 'ai';
import { NextResponse } from 'next/server';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { name, description, eligibility, steps } = await req.json();

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: `
        You are Disha, a friendly government scheme expert for India.
        Simplify the following government scheme for a common Indian citizen.
        Use very simple Hindi-English (Hinglish) friendly language.
        Format your response as:
        
        **In Simple Words:** (1-2 lines explaining what this scheme is)
        
        **Who Can Apply:**
        • (bullet points, max 4)
        
        **What You Get:**
        • (bullet points describing benefits)
        
        **How to Apply (Short):**
        1. (numbered steps, max 5)

        Scheme Name: ${name}
        Description: ${description?.slice(0, 800)}
        Eligibility: ${eligibility?.join(', ')}
        Steps: ${steps?.slice(0, 5).join(' | ')}
      `,
    });

    return NextResponse.json({ simplified: text });
  } catch (error) {
    console.error('Simplify Error:', error);
    return NextResponse.json({ error: 'Failed to simplify' }, { status: 500 });
  }
}
