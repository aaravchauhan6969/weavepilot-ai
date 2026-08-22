import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

   const {
  mode,
  productName,
  material,
  craft,
  targetCustomer,
  language,
  question,
} = body;
    if (mode === "assistant") {
  if (!question?.trim()) {
    return NextResponse.json(
      {
        error: "Question is required.",
      },
      {
        status: 400,
      }
    );
  }

  const assistantPrompt = `
You are WeavePilot AI, a helpful business assistant
for Indian artisans and small craft businesses.

The user is an artisan or small business owner.

Answer the user's question in a practical, simple and
easy-to-understand way.

Important rules:
- Do not invent facts.
- Do not guarantee profits.
- If information is missing, clearly say what is missing.
- Give actionable suggestions.
- When discussing pricing, explain that the recommendation
  is an estimate and depends on actual costs and market conditions.
- Keep the response concise and useful.
- Use Indian Rupees (₹) when discussing money.

User's question:
${question}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: assistantPrompt,
  });

  return NextResponse.json({
    success: true,
    answer: response.text,
  });
}
    if (!productName?.trim()) {
      return NextResponse.json(
        {
          error: "Product name is required.",
        },
        {
          status: 400,
        }
      );
    }

    const prompt = `
You are WeavePilot AI, an AI business assistant designed for
Indian artisans and small craft businesses.

Create a professional product description for an online marketplace.

Product Name:
${productName}

Material:
${material || "Not provided"}

Craft / Style:
${craft || "Not provided"}

Target Customer:
${targetCustomer || "Not provided"}

Language:
${language || "English"}

Requirements:
- Write an attractive but truthful description.
- Highlight craftsmanship and product value.
- Do not invent certifications, awards, materials, or claims.
- Make it suitable for an online marketplace.
- Keep the language natural and easy to understand.
- Keep it around 100-150 words.
- Do not add headings.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const description = response.text;

    return NextResponse.json({
      success: true,
      description,
    });
  } catch (error) {
    console.error("Gemini AI error:", error);

    return NextResponse.json(
      {
        error: "Failed to generate AI response.",
      },
      {
        status: 500,
      }
    );
  }
}