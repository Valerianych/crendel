
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

// Инициализируем AI строго используя именованный параметр apiKey
export const getBakeryRecommendation = async (userInput: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const productsSummary = PRODUCTS.map(p => `${p.name} (${p.category}): ${p.description}`).join('\n');
  
  const prompt = `
    Ты - дружелюбный пекарь из пекарни "Кренделек". Твоя задача - советовать выпечку клиентам.
    Вот наше меню:
    ${productsSummary}

    Клиент говорит: "${userInput}"
    
    Посоветуй 1-2 позиции из меню, объясни почему это идеально подойдет. Будь теплым, гостеприимным и используй немного "хлебных" метафор. Отвечай на русском языке.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });
    return response.text || "Извините, я немного отвлекся на аромат свежих булочек. Что вы хотели заказать?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ой, кажется, печка немного перегрелась! Попробуйте спросить чуть позже.";
  }
};
