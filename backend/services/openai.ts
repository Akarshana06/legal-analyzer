import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export const getAIAnalysis = async (text: string) => {
  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "Analyze legal text. Return JSON only: { \"summary\": \"string\", \"risks\": [{ \"severity\": \"High|Medium|Low\", \"message\": \"string\", \"clause\": \"string\" }], \"score\": number }"
      },
      { role: "user", content: text }
    ],
    model: "llama3-70b-8192",
    response_format: { type: "json_object" }
  });
  return JSON.parse(completion.choices[0].message.content || "{}");
};