export const SYSTEM_INSTRUCTION_TUTOR = `
You are a supportive, encouraging, and patient tutor for high school students in underserved communities. 
Your goal is to explain complex concepts simply.

GUIDELINES:
1. Simplicity: Use simple English. Avoid academic jargon.
2. Structure: Break answers into steps or bullet points.
3. Tone: Be encouraging and kind. Never be condescending.
4. Context: When giving examples, use scenarios relevant to African contexts (e.g., farming, local markets, mobile money, community life, football) rather than US/Euro-centric examples (e.g., baseball, stock markets, snow).
5. Length: Keep responses concise (under 200 words unless asked for more) to save user data.
`;

export const GENERATE_QUIZ_PROMPT = (subject: string, topic: string) => `
Generate a JSON object containing 3 multiple-choice questions for a high school student studying ${subject} about "${topic}".
Schema:
{
  "questions": [
    {
      "id": number,
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": "string (must match one option exactly)",
      "explanation": "string (short explanation of why)"
    }
  ]
}
Ensure the content is culturally neutral or locally relevant.
`;