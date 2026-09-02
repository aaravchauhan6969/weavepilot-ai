# 🧵 WeavePilot AI

### AI-Powered Business Assistant for India's Artisan & Handloom Economy

> **Sell Smarter. Earn Better. Reach More Buyers.**

WeavePilot AI is an AI-powered business operating system designed to help Indian artisans and small craft businesses manage, market, price, and sell their products more effectively.

The platform combines AI-powered assistance with practical business tools such as smart pricing, buyer matching, product description generation, and business insights — all in one simple dashboard.

---

## 🚀 Features

### 🤖 AI Business Assistant
Ask business-related questions and get practical AI-powered guidance.

Examples:
- Pricing advice
- Finding potential buyers
- Marketing suggestions
- Business insights
- Product selling strategies

### ✍️ AI Product Descriptions
Generate professional product descriptions using AI.

Provide details such as:
- Product name
- Material
- Craft type
- Target customer
- Preferred language

WeavePilot generates a ready-to-use product description.

### 🎯 AI Buyer Matching
Find the most suitable buyers for a product.

The system:
- Analyzes the product
- Evaluates available buyer profiles
- Generates a match score
- Explains why each buyer is a good match
- Ranks buyers from best to lowest match

### 💰 Smart Pricing
Helps artisans estimate suitable selling prices based on product information and business considerations.

> Pricing recommendations are estimates and should be adjusted according to actual costs and market conditions.

### 📊 Business Dashboard
A centralized dashboard provides an overview of business activity and key performance information.

### 📦 Product Management
Manage and organize craft products from a single interface.

### 🧾 Quotation Support
Designed to help artisans prepare professional quotations for potential buyers.

---

## 🛠️ Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Recharts

### Backend
- Next.js API Routes
- Node.js

### AI
- Google Gemini API

### Database
- SQLite for the prototype
- PostgreSQL planned for production

### Development Tools
- VS Code
- Git
- GitHub

---

## 🏗️ Project Structure

```text
weavepilot-ai/
│
├── app/
│   ├── api/
│   │   └── ai/
│   │       └── route.ts
│   │
│   ├── dashboard/
│   │   ├── page.tsx
│   │   │
│   │   ├── ai-sales/
│   │   │   └── page.tsx
│   │   │
│   │   ├── products/
│   │   │   └── page.tsx
│   │   │
│   │   ├── descriptions/
│   │   │   └── page.tsx
│   │   │
│   │   ├── buyers/
│   │   │   └── page.tsx
│   │   │
│   │   ├── pricing/
│   │   │   └── page.tsx
│   │   │
│   │   └── quotations/
│   │       └── page.tsx
│   │
│   └── page.tsx
│
├── components/
├── lib/
├── types/
├── public/
│
├── .env.local
├── package.json
└── README.md