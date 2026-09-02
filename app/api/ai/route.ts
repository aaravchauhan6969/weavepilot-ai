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
- Answer in 4-6 short bullet points maximum.
- Keep the entire response under 100 words.
- Give the direct answer first.
- Do not repeat the user's question.
- Do not use long paragraphs.
- Do not use markdown headings.
- Do not use "###".
- Avoid unnecessary explanations.
- Do not add information that the user did not ask for.
- Ask for missing information only when it is absolutely necessary.
- For pricing questions, give a practical estimated price/range first.
- Clearly mention when a price is only an estimate.
- Use ₹ for Indian currency.
- Keep the tone friendly and simple, like a helpful business advisor.
- Short headings when useful
- Bullet points for multiple items
- Bold important numbers or recommendations
- Short paragraphs
- Tables only when they genuinely improve clarity
- Do not write one large paragraph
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
if (mode === "buyer-matching") {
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

  const buyerPrompt = `
You are WeavePilot AI, a buyer matching assistant for Indian artisans.

The artisan wants to sell this product:

Product:
${productName}

Here are the available buyer profiles:

1. Rangoli Boutique
Type: Premium Ethnic Fashion Retailer
Location: New Delhi
Interested in: Silk Sarees, Wedding Wear, Handloom

2. Heritage Exports
Type: Handicraft & Textile Exporter
Location: Jaipur
Interested in: Handloom, Textiles, Indian Crafts

3. Kala Collective
Type: Artisan Marketplace
Location: Mumbai
Interested in: Handmade Products, Sarees, Accessories

4. The Craft House
Type: Lifestyle & Home Store
Location: Bengaluru
Interested in: Handmade, Home Decor, Textiles

Rank these buyers from best to worst match for the product.

Return ONLY valid JSON in this exact format:

{
  "matches": [
    {
      "name": "Rangoli Boutique",
      "match": 94,
      "reason": "Short reason for the match."
    }
  ]
}

Rules:
- Include all 4 buyers.
- Match score must be between 0 and 100.
- Do not invent buyers.
- Keep each reason under 20 words.
- Sort from highest match to lowest match.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: buyerPrompt,
  });

  const text = response.text;

  let matches;

  try {
    matches = JSON.parse(text ?? "");
  } catch { 
    return NextResponse.json(
      {
        error: "AI returned an invalid buyer matching response.",
      },
      {
        status: 500,
      }
    );
  }

  return NextResponse.json({
    success: true,
    matches: matches.matches,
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