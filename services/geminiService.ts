
import { GoogleGenAI } from "@google/genai";
import { Transaction, TransactionType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFinancialInsights = async (transactions: Transaction[]): Promise<string> => {
  if (!process.env.API_KEY || transactions.length === 0) {
    return "Adicione algumas transações para receber insights personalizados da nossa IA.";
  }

  const expenseSummary = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const prompt = `
    Como um consultor financeiro sênior, analise este resumo mensal de gastos em Reais (BRL):
    Resumo por categoria: ${JSON.stringify(expenseSummary)}
    Total de transações: ${transactions.length}

    Forneça 3 dicas curtas e práticas de economia baseadas nesses dados. 
    Seja amigável e direto. Use Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Não foi possível gerar insights no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocorreu um erro ao consultar o assistente de IA.";
  }
};
