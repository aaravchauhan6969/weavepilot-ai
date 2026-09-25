import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const PRIMARY_MODEL = "gemini-3.6-flash";
const FALLBACK_MODEL = "gemini-3.6-flash";

function isRetryableGeminiError(error: unknown) {
  const status =
    typeof error === "object" &&
    error !== null &&
    "status" in error
      ? Number((error as { status?: unknown }).status)
      : undefined;

  const message = error instanceof Error ? error.message : String(error);

  return (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    message.includes("429") ||
    message.includes("500") ||
    message.includes("502") ||
    message.includes("503") ||
    message.includes("504") ||
    message.includes("UNAVAILABLE") ||
    message.includes("high demand") ||
    message.includes("RESOURCE_EXHAUSTED")
  );
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateWithFallback(contents: unknown, config?: unknown) {
  const models = [PRIMARY_MODEL, FALLBACK_MODEL];
  let lastError: unknown;

  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        if (attempt > 0) {
          await sleep(1500 * 2 ** (attempt - 1));
        }

        console.log(
          `Gemini request: model=${model}, attempt=${attempt + 1}`
        );

        return await ai.models.generateContent({
          model,
          contents: contents as any,
          ...(config ? { config: config as any } : {}),
        });
      } catch (error) {
        lastError = error;

        if (!isRetryableGeminiError(error)) {
          throw error;
        }

        console.warn(
          `Gemini ${model} unavailable on attempt ${attempt + 1}.`
        );
      }
    }

    console.warn(`Switching Gemini model: ${model} → next fallback.`);
  }

  throw lastError;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      mode,
      productName,
      material,
      craft,
      category,
      targetCustomer,
      language,
      question,
      image,
      quantity,
      unitPrice,
      buyerName,
      buyerLocation,
      materialCost,
      labourCost,
      otherCost,
      products,
      revenue,
      productionCost,
      marketingCost,
      operationsCost,
    } = body;

    /* =====================================================
       AI ASSISTANT
    ===================================================== */

    if (mode === "assistant") {
      if (!question?.trim()) {
        return NextResponse.json(
          { error: "Question is required." },
          { status: 400 }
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
- Ask for missing information only when absolutely necessary.
- For pricing questions, give a practical estimated price/range first.
- Clearly mention when a price is only an estimate.
- Use ₹ for Indian currency.
- Keep the tone friendly and simple.

User's question:
${question}
`;

      const response = await generateWithFallback(assistantPrompt);

      return NextResponse.json({
        success: true,
        answer: response.text,
      });
    }

    /* =====================================================
       SMART PRICING
    ===================================================== */

    if (mode === "pricing") {
      if (!productName?.trim()) {
        return NextResponse.json(
          { error: "Product name is required." },
          { status: 400 }
        );
      }

      const material = Number(materialCost) || 0;
      const labour = Number(labourCost) || 0;
      const other = Number(otherCost) || 0;

      const totalCost = material + labour + other;

      if (totalCost <= 0) {
        return NextResponse.json(
          { error: "At least one valid production cost is required." },
          { status: 400 }
        );
      }

      const pricingPrompt = `
You are WeavePilot AI, an intelligent pricing advisor
for Indian artisans and small craft businesses.

Analyze the following product and production costs.

Product:
${productName}

Category:
${category || "Not provided"}

Material:
${material || 0}

Labour:
${labour || 0}

Other Costs:
${other || 0}

Total Production Cost:
${totalCost}

Create a practical pricing recommendation.

You must return ONLY valid JSON in exactly this format:

{
  "totalCost": ${totalCost},
  "minimumPrice": 0,
  "recommendedPrice": 0,
  "premiumPrice": 0,
  "profitAtRecommended": 0,
  "marginAtRecommended": 0,
  "strategy": "Short pricing strategy",
  "reason": "Short explanation of why this price is recommended",
  "marketPosition": "Budget | Mid-range | Premium"
}

Rules:
- All prices must be in INR.
- minimumPrice must protect the artisan from selling below a reasonable profit.
- recommendedPrice should be the best balanced selling price.
- premiumPrice should represent a higher-value positioning.
- profitAtRecommended = recommendedPrice - totalCost.
- marginAtRecommended = profitAtRecommended / recommendedPrice * 100.
- Do not guarantee sales or profits.
- Do not invent exact competitor prices.
- Do not claim access to live market data.
- Base the recommendation primarily on production cost, product category and perceived positioning.
- Keep strategy under 25 words.
- Keep reason under 35 words.
- marketPosition must be exactly one of: Budget, Mid-range, Premium.
- Return ONLY JSON.
- Do not use markdown.
`;

      const response = await generateWithFallback(pricingPrompt);

      const text = response.text;

      let pricing;

      try {
        pricing = JSON.parse(text ?? "");
      } catch {
        return NextResponse.json(
          {
            error: "AI returned an invalid pricing response.",
          },
          {
            status: 500,
          }
        );
      }

      return NextResponse.json({
        success: true,
        pricing,
      });
    }

    /* =====================================================
       DEMAND PREDICTION
    ===================================================== */

    if (mode === "demand-prediction") {
      if (!Array.isArray(products) || products.length === 0) {
        return NextResponse.json(
          { success: false, error: "Product inventory is required." },
          { status: 400 }
        );
      }

      const demandPrompt = `
You are WeavePilot AI, a demand intelligence advisor for Indian
weavers, artisans and small craft businesses.

Analyze the following current inventory:

${JSON.stringify(products, null, 2)}

Create a practical demand outlook for the next 30 days.

Important:
- This is an AI estimate, not live market data.
- Do not claim access to real-time sales or competitor data.
- Consider product category, current stock, product positioning,
  likely seasonal/festival relevance and general buying behavior.
- Keep recommendations practical for a small artisan business.
- Do not guarantee sales.

Return ONLY valid JSON in exactly this structure:

{
  "overview": {
    "overallScore": 0,
    "outlook": "Positive",
    "recommendation": "Short practical recommendation"
  },
  "products": [
    {
      "productName": "Exact product name",
      "category": "Exact category",
      "currentStock": 0,
      "demandScore": 0,
      "demandLevel": "High",
      "trend": "Rising",
      "expectedDemand": 0,
      "recommendedProduction": 0,
      "seasonalImpact": "Short seasonal explanation",
      "reason": "Short explanation",
      "action": "Short action"
    }
  ],
  "insights": [
    "Short insight",
    "Short insight",
    "Short insight"
  ]
}

Rules:
- overallScore must be 0-100.
- demandScore must be 0-100.
- demandLevel must be exactly High, Medium or Low.
- trend must be exactly Rising, Stable or Falling.
- expectedDemand must be a realistic estimate relative to current stock.
- recommendedProduction must never be negative.
- Keep each reason under 30 words.
- Keep each seasonalImpact under 12 words.
- Keep each action under 6 words.
- Return all provided products.
- Return ONLY JSON.
- Do not use markdown.
`;

      try {
        const response = await generateWithFallback(demandPrompt);

        let demand;

        try {
          demand = JSON.parse(response.text ?? "");
        } catch {
          return NextResponse.json(
            {
              success: false,
              error: "AI returned an invalid demand response.",
            },
            { status: 500 }
          );
        }

        return NextResponse.json({
          success: true,
          demand,
        });
      } catch (error) {
        console.error("Demand prediction error:", error);

        return NextResponse.json(
          {
            success: false,
            error: "Failed to generate demand prediction.",
          },
          { status: 500 }
        );
      }
    }

    /* =====================================================
       FINANCE
    ===================================================== */

    if (mode === "finance") {
      const revenueAmount = Number(revenue) || 0;
      const productionAmount = Number(productionCost) || 0;
      const marketingAmount = Number(marketingCost) || 0;
      const operationsAmount = Number(operationsCost) || 0;
      const otherAmount = Number(otherCost) || 0;

      if (revenueAmount <= 0) {
        return NextResponse.json(
          {
            success: false,
            error: "Revenue is required.",
          },
          { status: 400 }
        );
      }

      const totalExpenses =
        productionAmount +
        marketingAmount +
        operationsAmount +
        otherAmount;

      const profit = revenueAmount - totalExpenses;

      const financePrompt = `
You are WeavePilot AI, a practical financial health advisor
for Indian weavers, artisans and small craft businesses.

Analyze the following monthly business figures.

Revenue:
${revenueAmount}

Production Cost:
${productionAmount}

Marketing Cost:
${marketingAmount}

Operations Cost:
${operationsAmount}

Other Expenses:
${otherAmount}

Total Expenses:
${totalExpenses}

Estimated Profit:
${profit}

Return ONLY valid JSON in exactly this structure:

{
  "summary": {
    "revenue": ${revenueAmount},
    "expenses": ${totalExpenses},
    "profit": ${profit},
    "profitMargin": 0,
    "cashFlow": 0,
    "healthScore": 0,
    "healthLabel": "Healthy"
  },
  "breakdown": {
    "production": ${productionAmount},
    "marketing": ${marketingAmount},
    "operations": ${operationsAmount},
    "other": ${otherAmount}
  },
  "insights": [
    "Short practical insight",
    "Short practical insight",
    "Short practical insight"
  ],
  "recommendations": [
    "Short action",
    "Short action",
    "Short action"
  ]
}

Rules:
- All amounts are INR.
- profit = revenue - total expenses.
- profitMargin = profit / revenue * 100.
- cashFlow should be a practical estimate based on revenue and expenses.
- healthScore must be between 0 and 100.
- healthLabel must be exactly one of:
  Excellent, Healthy, Needs Attention, At Risk.
- Consider profitability, expense levels and cash flow.
- Do not claim access to bank accounts or live financial data.
- Do not guarantee profits.
- Keep insights under 25 words each.
- Keep recommendations under 8 words each.
- Return ONLY JSON.
- Do not use markdown.
`;

      try {
        const response = await generateWithFallback(financePrompt);

        let finance;

        try {
          finance = JSON.parse(response.text ?? "");
        } catch {
          return NextResponse.json(
            {
              success: false,
              error: "AI returned an invalid finance response.",
            },
            { status: 500 }
          );
        }

        return NextResponse.json({
          success: true,
          finance,
        });
      } catch (error) {
        console.error("Finance analysis error:", error);

        return NextResponse.json(
          {
            success: false,
            error: "Failed to generate financial analysis.",
          },
          { status: 500 }
        );
      }
    }

    /* =====================================================
       QUOTATION GENERATION
    ===================================================== */

    if (mode === "quotation") {
      if (!productName?.trim()) {
        return NextResponse.json(
          { error: "Product name is required." },
          { status: 400 }
        );
      }

      if (!quantity || Number(quantity) <= 0) {
        return NextResponse.json(
          { error: "Valid quantity is required." },
          { status: 400 }
        );
      }

      if (!unitPrice || Number(unitPrice) <= 0) {
        return NextResponse.json(
          { error: "Valid unit price is required." },
          { status: 400 }
        );
      }

      const totalAmount = Number(quantity) * Number(unitPrice);

      const quotationPrompt = `
You are WeavePilot AI, a quotation assistant for Indian artisans
and small craft businesses.

Create a professional wholesale quotation using ONLY the information provided.

Product:
${productName}

Material:
${material || "Not provided"}

Craft / Style:
${craft || "Not provided"}

Buyer:
${buyerName || "Not provided"}

Buyer Location:
${buyerLocation || "Not provided"}

Quantity:
${quantity}

Unit Price:
₹${unitPrice}

Total Amount:
₹${totalAmount}

Return ONLY valid JSON in this exact format:

{
  "productName": "${productName}",
  "buyerName": "${buyerName || "Not provided"}",
  "quantity": ${Number(quantity)},
  "unitPrice": ${Number(unitPrice)},
  "totalAmount": ${totalAmount},
  "currency": "INR",
  "material": "${material || "Not provided"}",
  "craft": "${craft || "Not provided"}",
  "notes": "Short professional quotation note."
}

Rules:
- Do not invent missing information.
- Do not change the provided price.
- Do not change the provided quantity.
- Calculate totalAmount as quantity × unitPrice.
- Use Indian Rupees.
- Keep notes under 30 words.
- Return ONLY JSON.
`;

      const response = await generateWithFallback(quotationPrompt);

      let quotation;

      try {
        quotation = JSON.parse(response.text ?? "");
      } catch {
        return NextResponse.json(
          {
            error: "AI returned an invalid quotation response.",
          },
          {
            status: 500,
          }
        );
      }

      return NextResponse.json({
        success: true,
        quotation,
      });
    }

    /* =====================================================
       BUYER MATCHING
    ===================================================== */

    if (mode === "buyer-matching") {
      if (!productName?.trim()) {
        return NextResponse.json(
          { error: "Product name is required." },
          { status: 400 }
        );
      }

      const buyerPrompt = `
You are WeavePilot AI, a buyer matching assistant for Indian artisans.

The artisan wants to sell this product:

Product:
${productName}

Available buyer profiles:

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

Rank these buyers from best to worst match.

Return ONLY valid JSON:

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

      const response = await generateWithFallback(buyerPrompt);

      let matches;

      try {
        matches = JSON.parse(response.text ?? "");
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

    /* =====================================================
       IMAGE ANALYSIS
    ===================================================== */

    if (mode === "image-analysis") {
      if (!image || typeof image !== "string") {
        return NextResponse.json(
          {
            success: false,
            error: "Valid product image data is required.",
          },
          { status: 400 }
        );
      }

      // Frontend may send either:
      // data:image/jpeg;base64,XXXX
      // or plain base64:
      // XXXX
      const imageParts = image.split(",");

      let mimeType = "image/jpeg";
      let base64Image = image;

      if (imageParts.length > 1) {
        const header = imageParts[0];
        base64Image = imageParts.slice(1).join(",");

        const mimeMatch = header.match(/^data:([^;]+);base64$/i);

        if (mimeMatch?.[1]) {
          mimeType = mimeMatch[1];
        }
      }

      if (!base64Image || base64Image.length < 100) {
        return NextResponse.json(
          {
            success: false,
            error: "Product image data is invalid or empty.",
          },
          { status: 400 }
        );
      }

      const imagePrompt = `
You are WeavePilot AI, an AI product analysis assistant
for Indian weavers, artisans and small craft businesses.

Analyze the uploaded product image carefully.

Identify only what can reasonably be observed from the image.

Return ONLY valid JSON in exactly this structure:

{
  "productName": "Suggested product name",
  "category": "Product category",
  "material": "Likely material or Unknown",
  "craft": "Likely craft or weaving style",
  "colors": ["Color 1", "Color 2"],
  "pattern": "Visible pattern or Unknown",
  "description": "Short marketplace-ready description",
  "confidence": 85
}

Rules:
- Do not invent facts.
- Do not claim a material with certainty if it cannot be identified visually.
- If material is unclear, use "Unknown" or "Likely ...".
- Do not invent certifications, awards or geographical claims.
- Describe only visible characteristics.
- Product name should be short and useful for an online catalogue.
- Description should be around 50-80 words.
- Colors should contain only clearly visible colors.
- Confidence must be between 0 and 100.
- Return ONLY JSON.
`;

      console.log(
        `Photo AI request: model=gemini-3.6-flash, mimeType=${mimeType}, base64Length=${base64Image.length}`
      );

      const response = await generateWithFallback(
        [
          {
            role: "user",
            parts: [
              {
                text: imagePrompt,
              },
              {
                inlineData: {
                  mimeType,
                  data: base64Image,
                },
              },
            ],
          },
        ],
        {
          responseMimeType: "application/json",
        }
      );

      const rawText = response.text ?? "";

      console.log("PHOTO AI RAW RESPONSE:", rawText);

      let analysis;

      try {
        analysis = JSON.parse(rawText);
      } catch (parseError) {
        console.error("PHOTO AI JSON PARSE ERROR:", parseError);
        console.error("PHOTO AI RAW RESPONSE:", rawText);

        return NextResponse.json(
          {
            success: false,
            error: "Gemini returned an invalid image analysis response.",
          },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        analysis,
      });
    }

    /* =====================================================
       PRODUCT DESCRIPTION
    ===================================================== */

    if (!productName?.trim()) {
      return NextResponse.json(
        { error: "Product name is required." },
        { status: 400 }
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

    const response = await generateWithFallback(prompt);

    return NextResponse.json({
      success: true,
      description: response.text,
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

