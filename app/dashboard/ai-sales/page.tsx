"use client";

import ReactMarkdown from "react-markdown";
import {
  Bot,
  Send,
  Sparkles,
  IndianRupee,
  Users,
  PenLine,
  TrendingUp,
  User,
  Mic,
  MicOff,
  FileText,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  {
    icon: IndianRupee,
    title: "Pricing advice",
    prompt: "What price should I charge for my Banarasi Silk Saree?",
  },
  {
    icon: Users,
    title: "Find buyers",
    prompt: "How can I find more buyers for my handloom products?",
  },
  {
    icon: PenLine,
    title: "Product description",
    prompt: "Write a product description for my handwoven scarf.",
  },
  {
    icon: TrendingUp,
    title: "Business insight",
    prompt: "Which products should I make more of?",
  },
  {
    icon: FileText,
    title: "Create quotation",
    prompt: "Create a quotation for 10 Banarasi Silk Sarees.",
  },
];

export default function AISalesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // =====================================================
  // SEND MESSAGE
  // =====================================================

  async function sendMessage(customMessage?: string) {
    const question = customMessage ?? input.trim();

    if (!question || loading) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: question,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode: "assistant",
          question,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get AI response.");
      }

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: data.answer,
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (error) {
      console.error("AI Assistant error:", error);

      const errorMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          "Sorry, I couldn't generate a response right now. Please try again.",
      };

      setMessages((current) => [...current, errorMessage]);
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // SUBMIT
  // =====================================================

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    sendMessage();
  }

  // =====================================================
  // CREATE QUOTATION ACTION
  // =====================================================

  function createQuotation() {
    const lastUserMessage = [...messages]
      .reverse()
      .find((message) => message.role === "user");

    const question = lastUserMessage?.content || "";

    let quantity = 1;

    const quantityMatch = question.match(
      /(\d+)\s*(?:pieces?|pcs?|sarees?|units?|items?)/i
    );

    if (quantityMatch) {
      quantity = Number(quantityMatch[1]);
    }

    let product = "Banarasi Silk Saree";

    if (/banarasi/i.test(question)) {
      product = "Banarasi Silk Saree";
    } else if (/scarf/i.test(question)) {
      product = "Handwoven Scarf";
    } else if (/dupatta/i.test(question)) {
      product = "Handwoven Dupatta";
    } else if (/shawl/i.test(question)) {
      product = "Handwoven Shawl";
    } else if (/stole/i.test(question)) {
      product = "Handwoven Stole";
    }

    const url = new URL(
      "/dashboard/quotations",
      window.location.origin
    );

    url.searchParams.set("product", product);
    url.searchParams.set("quantity", String(quantity));

    window.location.href = url.toString();
  }

  // =====================================================
  // VOICE INPUT
  // =====================================================

  function startVoiceInput() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Voice input is not supported in this browser. Please use Google Chrome or Microsoft Edge."
      );
      return;
    }

    if (isListening) return;

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;

      setInput((previous) =>
        previous.trim()
          ? `${previous.trim()} ${transcript}`
          : transcript
      );
    };

    recognition.onerror = (event: any) => {
      console.error("Voice recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }

  // =====================================================
  // CHECK IF MESSAGE CAN CREATE QUOTATION
  // =====================================================

  function canCreateQuotation(message: Message) {
    if (message.role !== "assistant") return false;

    const previousMessages = messages.slice(
      0,
      messages.findIndex((item) => item.id === message.id)
    );

    const lastUserMessage = [...previousMessages]
      .reverse()
      .find((item) => item.role === "user");

    if (!lastUserMessage) return false;

    const text = lastUserMessage.content.toLowerCase();

    return (
      text.includes("quotation") ||
      text.includes("quote") ||
      text.includes("quotation bana") ||
      text.includes("quote bana") ||
      text.includes("quotation create") ||
      text.includes("create quotation")
    );
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="flex min-h-[calc(100vh-120px)] flex-col">
      {/* Header */}

      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-950 text-amber-400">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-indigo-950 sm:text-3xl">
              AI Business Assistant
            </h1>

            <p className="mt-1 text-sm text-stone-500">
              Ask WeavePilot about pricing, buyers, products and your
              business.
            </p>
          </div>
        </div>
      </div>

      {/* Chat Container */}

      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        {/* Chat Header */}

        <div className="flex items-center gap-3 border-b border-stone-200 p-4">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-950 text-amber-400">
              <Bot className="h-5 w-5" />
            </div>

            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
          </div>

          <div>
            <p className="text-sm font-semibold text-indigo-950">
              WeavePilot AI
            </p>

            <p className="text-xs text-emerald-600">
              Online
            </p>
          </div>
        </div>

        {/* Messages */}

        <div className="flex-1 overflow-y-auto p-5 sm:p-8">
          {messages.length === 0 ? (
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-950 text-amber-400">
                <Sparkles className="h-7 w-7" />
              </div>

              <h2 className="mt-5 text-xl font-semibold text-indigo-950">
                How can I help your business today?
              </h2>

              <p className="mt-2 max-w-lg text-sm leading-relaxed text-stone-500">
                Ask me about product pricing, finding buyers, writing
                product descriptions or understanding your business
                performance.
              </p>

              <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
                {suggestions.map((suggestion) => {
                  const Icon = suggestion.icon;

                  return (
                    <button
                      key={suggestion.title}
                      onClick={() => sendMessage(suggestion.prompt)}
                      className="group rounded-xl border border-stone-200 bg-stone-50 p-4 text-left transition hover:border-indigo-200 hover:bg-indigo-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-indigo-900 shadow-sm">
                          <Icon className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-indigo-950">
                            {suggestion.title}
                          </p>

                          <p className="mt-1 text-xs text-stone-500">
                            Ask WeavePilot
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-5">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-950 text-amber-400">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div className="flex max-w-[80%] flex-col gap-2">
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-indigo-950 text-white"
                          : "border border-stone-200 bg-stone-50 text-stone-700"
                      }`}
                    >
                      <ReactMarkdown
                        components={{
                          h3: ({ children }) => (
                            <h3 className="mb-2 mt-4 text-sm font-semibold text-indigo-950">
                              {children}
                            </h3>
                          ),

                          p: ({ children }) => (
                            <p className="mb-2 leading-relaxed">
                              {children}
                            </p>
                          ),

                          ul: ({ children }) => (
                            <ul className="mb-3 list-disc space-y-1 pl-5">
                              {children}
                            </ul>
                          ),

                          li: ({ children }) => (
                            <li>{children}</li>
                          ),

                          strong: ({ children }) => (
                            <strong className="font-semibold text-indigo-950">
                              {children}
                            </strong>
                          ),
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>

                    {/* AI ACTION */}

                    {canCreateQuotation(message) && (
                      <button
                        onClick={createQuotation}
                        className="group flex w-fit items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-semibold text-indigo-950 transition hover:border-indigo-300 hover:bg-indigo-100"
                      >
                        <FileText className="h-4 w-4 text-indigo-700" />

                        Create Quotation

                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    )}
                  </div>

                  {message.role === "user" && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-200 text-stone-600">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-950 text-amber-400">
                    <Bot className="h-4 w-4" />
                  </div>

                  <div className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-500">
                    WeavePilot is thinking...
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input */}

        <div className="border-t border-stone-200 p-4">
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-3xl items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 p-2"
          >
            <input
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              placeholder={
                isListening
                  ? "Listening..."
                  : "Ask WeavePilot anything..."
              }
              className="flex-1 bg-transparent px-3 py-2 text-sm text-stone-900 outline-none placeholder:text-stone-500"
            />

            {/* Voice Button */}

            <button
              type="button"
              onClick={startVoiceInput}
              disabled={loading}
              className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition ${
                isListening
                  ? "bg-red-100 text-red-600"
                  : "bg-indigo-100 text-indigo-900 hover:bg-indigo-200"
              } disabled:cursor-not-allowed disabled:opacity-40`}
              title={
                isListening
                  ? "Listening..."
                  : "Speak to WeavePilot"
              }
            >
              {isListening ? (
                <>
                  <span className="absolute inset-0 animate-ping rounded-lg bg-red-200 opacity-60" />

                  <MicOff className="relative h-4 w-4" />
                </>
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </button>

            {/* Send Button */}

            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-950 text-white transition hover:bg-indigo-900 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <span className="text-xs">...</span>
              ) : (
                <Send className="h-4 w-4" />
              )}
            </button>
          </form>

          <p className="mx-auto mt-2 max-w-3xl text-center text-[11px] text-stone-400">
            WeavePilot AI provides business suggestions based on your
            available business data.
          </p>
        </div>
      </div>
    </div>
  );
}