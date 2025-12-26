import { prisma } from './db';
import { getAIAnalysis } from './services/groq';

export const handleLegalAnalysis = async (text: string) => {
  const aiData = await getAIAnalysis(text);
  const saved = await prisma.analysis.create({
    data: {
      content: text,
      summary: aiData.summary,
      score: aiData.score,
      risks: JSON.stringify(aiData.risks),
    }
  });
  return { ...saved, risks: JSON.parse(saved.risks) };
};