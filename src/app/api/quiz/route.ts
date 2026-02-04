import { NextRequest, NextResponse } from 'next/server';
import { jsonModel } from '@/lib/gemini';
import { GENERATE_QUIZ_PROMPT } from '@/lib/prompts';

export async function POST(req: NextRequest) {
  try {
    const { subject, topic } = await req.json();
    
    const prompt = GENERATE_QUIZ_PROMPT(subject, topic);
    const result = await jsonModel.generateContent(prompt);
    const responseText = result.response.text();
    
    const quizData = JSON.parse(responseText);

    return NextResponse.json(quizData);

  } catch (error) {
    console.error('Quiz Gen Error:', error);
    return NextResponse.json({ error: 'Failed to generate quiz' }, { status: 500 });
  }
}