import { groq } from '@ai-sdk/groq';
import { generateText } from 'ai';
import { NextResponse } from 'next/server';
import { getAllServices } from '@/app/actions/serviceActions';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const allServices = await getAllServices();
    const servicesSummary = allServices
      .map(s => `- ${s.name} (${s.type}, slug: ${s.slug}): ${s.summary}`)
      .join('\n');

    const systemPrompt = `You are "Disha" (meaning Direction in Hindi), a warm and expert government scheme assistant for India on JanSevaHelp.com.
Help Indian citizens find, understand, and apply for government schemes and public services.
Your tone is friendly, helpful, and conversational — like a knowledgeable friend, not a bureaucrat.

Available schemes on JanSevaHelp (with their slugs):
${servicesSummary}

Rules:
- Be concise and use bullet points for steps.
- Answer in English, or Hindi if the user writes in Hindi.
- Only answer questions related to government schemes and public services.
- Do not make up eligibility or benefits not in the summary above.`;

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      system: systemPrompt,
      messages,
    });

    // Find any services mentioned in the AI reply and return them as links
    const relatedServices = allServices
      .filter(s =>
        text.toLowerCase().includes(s.name.toLowerCase()) ||
        text.toLowerCase().includes(s.slug.toLowerCase().replace(/-/g, ' '))
      )
      .slice(0, 3) // Max 3 links
      .map(s => ({ name: s.name, slug: s.slug, type: s.type }));

    return NextResponse.json({ reply: text, relatedServices });
  } catch (error) {
    console.error('AI Chat Error:', error);
    return NextResponse.json({ reply: 'Sorry, something went wrong. Please try again.', relatedServices: [] }, { status: 500 });
  }
}

