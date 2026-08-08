import { groq } from '@ai-sdk/groq';
import { generateText } from 'ai';
import { NextResponse } from 'next/server';
import { getAllServices } from '@/app/actions/serviceActions';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const profile = await req.json();

    // 1. Fetch all schemes from database
    const allSchemes = await getAllServices('scheme');

    // 2. Simplify for the prompt
    const availableSchemes = allSchemes.map(s => ({
      id: s.slug,
      name: s.name,
      eligibility: s.eligibility.join(', '),
    }));

    // 3. Use generateText — works with ALL Groq models (no json_schema needed)
    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: `
        You are a government scheme expert for India.
        User profile:
        State: ${profile.state}, Age: ${profile.age}, Gender: ${profile.gender},
        Category: ${profile.category}, Occupation: ${profile.occupation}, Income: ₹${profile.income}

        Available schemes (id and eligibility only):
        ${JSON.stringify(availableSchemes)}

        Return ONLY a raw JSON array (no markdown, no explanation outside the JSON).
        Format:
        [
          { "slug": "<scheme-id>", "explanation": "<one sentence why user qualifies>" }
        ]
        Return the 1 to 4 most relevant schemes. If none match, return an empty array [].
      `,
    });

    // 4. Parse the plain text JSON response (strip markdown code fences if present)
    const cleaned = text.trim().replace(/^```json\n?/, '').replace(/\n?```$/, '');
    const matches: { slug: string; explanation: string }[] = JSON.parse(cleaned);

    // 5. Hydrate with full scheme data from DB
    const finalResults = matches.map(match => {
      const dbScheme = allSchemes.find(s => s.slug === match.slug);
      if (!dbScheme) return null;
      return {
        id: dbScheme.slug,
        name: dbScheme.name,
        category: dbScheme.category,
        benefit: match.explanation,
        bgColor: 'bg-emerald-100',
        iconColor: 'text-emerald-700',
      };
    }).filter(Boolean);

    return NextResponse.json({ results: finalResults });

  } catch (error) {
    console.error('AI Matching Error:', error);
    return NextResponse.json({ error: 'Failed to process AI matching' }, { status: 500 });
  }
}
