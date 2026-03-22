import { NextRequest, NextResponse } from 'next/server';
import { generateChatResponse } from '@/lib/gemini';
import { SYSTEM_INSTRUCTION_TUTOR } from '@/lib/prompts';

const VALID_SUBJECTS = ['math', 'science', 'english', 'history', 'biology', 'chemistry', 'physics', 'literature', 'government', 'economics', 'geography', 'art', 'general'];

export async function POST(req: NextRequest) {
  try {
    const { message, subject, history } = await req.json();

    // Input validation
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }

    if (message.trim().length === 0 || message.length > 2000) {
      return NextResponse.json(
        { error: 'Message must be between 1 and 2000 characters' },
        { status: 400 }
      );
    }

    if (!subject || typeof subject !== 'string') {
      return NextResponse.json(
        { error: 'Subject is required and must be a string' },
        { status: 400 }
      );
    }

    if (!VALID_SUBJECTS.includes(subject.toLowerCase())) {
      return NextResponse.json(
        { error: `Subject must be one of: ${VALID_SUBJECTS.join(', ')}` },
        { status: 400 }
      );
    }

    if (!Array.isArray(history)) {
      return NextResponse.json(
        { error: 'History must be an array' },
        { status: 400 }
      );
    }

    // Build conversation history with system instruction
    const messages: Array<{ role: string; content: string }> = [
      { role: 'user', content: SYSTEM_INSTRUCTION_TUTOR },
      { role: 'assistant', content: 'Understood. I am ready to help students with clear, simple, and locally relevant explanations.' }
    ];

    // Add previous messages (limit to last 6 to manage context)
    history.slice(-6).forEach((h: any) => {
      if (h.role === 'user' || h.role === 'model' || h.role === 'assistant') {
        messages.push({
          role: h.role === 'model' ? 'assistant' : h.role,
          content: String(h.content || '')
        });
      }
    });

    // Add current message with context
    messages.push({
      role: 'user',
      content: `Subject: ${subject}. Question: ${message}`
    });

    // Get response from Groq
    const response = await generateChatResponse(messages);

    if (!response) {
      return NextResponse.json(
        { error: 'Failed to generate response' },
        { status: 500 }
      );
    }

    return NextResponse.json({ reply: response });

  } catch (error) {
    console.error('AI Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return NextResponse.json(
      { error: 'Failed to generate response. Please try again.' },
      { status: 500 }
    );
  }
}