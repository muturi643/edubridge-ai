import { NextRequest, NextResponse } from 'next/server';
import { model } from '@/lib/gemini';
import { SYSTEM_INSTRUCTION_TUTOR } from '@/lib/prompts';

export async function POST(req: NextRequest) {
  try {
    const { message, subject, history } = await req.json();

    if (!message) return NextResponse.json({ error: 'Message required' }, { status: 400 });

    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: SYSTEM_INSTRUCTION_TUTOR }] },
        { role: 'model', parts: [{ text: "Understood. I am ready to help students with clear, simple, and locally relevant explanations." }] },
        ...history.map((h: any) => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.content }],
        }))
      ],
    });

    const result = await chat.sendMessage(`Context: Subject is ${subject}. Question: ${message}`);
    const response = result.response.text();

    return NextResponse.json({ reply: response });

  } catch (error) {
    console.error('AI Error:', error);
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}