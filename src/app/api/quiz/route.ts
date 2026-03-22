import { NextRequest, NextResponse } from 'next/server';
import { generateJsonContent } from '@/lib/gemini';
import { GENERATE_QUIZ_PROMPT } from '@/lib/prompts';
import { QuizQuestion } from '@/types';

const VALID_SUBJECTS = ['math', 'science', 'english', 'history', 'biology', 'chemistry', 'physics', 'literature', 'government', 'economics', 'geography', 'art', 'general knowledge'];

export async function POST(req: NextRequest) {
  try {
    const { subject, topic } = await req.json();

    // Input validation
    if (!subject || typeof subject !== 'string') {
      return NextResponse.json(
        { error: 'Subject is required and must be a string' },
        { status: 400 }
      );
    }

    if (!topic || typeof topic !== 'string') {
      return NextResponse.json(
        { error: 'Topic is required and must be a string' },
        { status: 400 }
      );
    }

    if (subject.trim().length === 0 || subject.length > 100) {
      return NextResponse.json(
        { error: 'Subject must be between 1 and 100 characters' },
        { status: 400 }
      );
    }

    if (topic.trim().length === 0 || topic.length > 200) {
      return NextResponse.json(
        { error: 'Topic must be between 1 and 200 characters' },
        { status: 400 }
      );
    }

    // Generate prompt
    const prompt = GENERATE_QUIZ_PROMPT(subject, topic);

    // Get response from Groq
    const responseText = await generateJsonContent(prompt);

    if (!responseText) {
      return NextResponse.json(
        { error: 'Failed to generate quiz' },
        { status: 500 }
      );
    }

    // Parse and validate JSON response
    let quizData;
    try {
      quizData = JSON.parse(responseText);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError, 'Raw response:', responseText);
      return NextResponse.json(
        { error: 'Invalid response format from AI. Please try again.' },
        { status: 500 }
      );
    }

    // Validate quiz structure
    if (!quizData.questions || !Array.isArray(quizData.questions)) {
      return NextResponse.json(
        { error: 'Invalid quiz structure' },
        { status: 500 }
      );
    }

    // Validate each question has required fields
    const validQuestions: QuizQuestion[] = quizData.questions.filter((q: any) => {
      return (
        q.id !== undefined &&
        q.question &&
        Array.isArray(q.options) &&
        q.options.length === 4 &&
        q.correctAnswer &&
        q.options.includes(q.correctAnswer) &&
        q.explanation
      );
    });

    if (validQuestions.length === 0) {
      return NextResponse.json(
        { error: 'Failed to generate valid quiz questions' },
        { status: 500 }
      );
    }

    return NextResponse.json({ questions: validQuestions });

  } catch (error) {
    console.error('Quiz Gen Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate quiz. Please try again.' },
      { status: 500 }
    );
  }
}