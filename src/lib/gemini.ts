import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  throw new Error("GROQ_API_KEY is not defined in environment variables");
}

export const groqClient = new Groq({ apiKey });

// Export a function that makes chat requests (Groq's SDK handles streaming differently)
export const generateChatResponse = async (messages: Array<{ role: string; content: string }>) => {
  const response = await groqClient.chat.completions.create({
    model: "mixtral-8x7b-32768",
    messages: messages as any,
    temperature: 0.7,
    max_tokens: 512,
  });
  return response.choices[0]?.message?.content || "";
};

// Export a function for generating JSON content (quiz)
export const generateJsonContent = async (prompt: string) => {
  const response = await groqClient.chat.completions.create({
    model: "mixtral-8x7b-32768",
    messages: [
      { role: "user", content: prompt }
    ],
    temperature: 0.3,
    max_tokens: 1024,
  });
  return response.choices[0]?.message?.content || "";
}