import { Bot, Loader2, Send, User } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MessageRole, useAddMessage } from "../hooks/useQueries";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatInterfaceProps {
  open: boolean;
  initialMessage: string;
}

function generateAIResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("uk") || lower.includes("united kingdom")) {
    return "Great choice! The UK is excellent for international students. Based on your profile:\n\n**Top UK Universities:**\n• University of Manchester — known for strong business programs\n• University of Birmingham — affordable & reputable\n• Coventry University — great for budget-conscious students\n\n**Visa Info:** UK Student Visa (Tier 4) requires CAS from university, IELTS 6.0+, and proof of funds (~£1,000-1,500/month). Typical budget: 20–30 lakhs/year including tuition + living.\n\nWould you like me to shortlist specific programs or generate your SOP?";
  }
  if (lower.includes("sop") || lower.includes("statement of purpose")) {
    return "I can generate a personalized SOP for you! 📝\n\nTo create the best SOP, I'll need:\n• Your academic background & GPA\n• Intended program & university\n• Work experience (if any)\n• Career goals\n\nYou can use the **SOP Generator** section below — just fill in your details and I'll craft a professional, compelling statement tailored to your target university.\n\nShall I scroll you to the Document Generator?";
  }
  if (
    lower.includes("budget") ||
    lower.includes("lakh") ||
    lower.includes("cost")
  ) {
    return "Smart to plan your budget early! Here are the best destinations by budget:\n\n**Under 20 Lakhs/year:**\n🇩🇪 Germany — tuition-free public universities!\n🇵🇱 Poland — affordable & EU-recognized degrees\n🇭🇺 Hungary — Stipendium scholarship available\n\n**20–35 Lakhs/year:**\n🇨🇦 Canada — excellent post-study work permits\n🇦🇺 Australia — top QS ranked universities\n🇬🇧 UK — 2-year post-study visa\n\n**Scholarships available:** Chevening (UK), DAAD (Germany), Destination Australia.\n\nWould you like detailed university options for a specific budget range?";
  }
  if (
    lower.includes("bcom") ||
    lower.includes("b.com") ||
    lower.includes("%") ||
    lower.includes("percent")
  ) {
    return "Based on your academic profile, here's what I recommend:\n\n**Profile Assessment:** Moderate-Strong ✅\n\nWith a BCom background, you're eligible for:\n• MBA / MSc Management\n• MSc Finance / Accounting\n• MSc International Business\n\n**Countries that accept 60%+ with BCom:**\n🇨🇦 Canada (most universities)\n🇬🇧 UK (many post-92 universities)\n🇦🇺 Australia (with IELTS 6.5+)\n🇩🇪 Germany (with relevant experience)\n\n**Tip:** A strong SOP and recommendation letters can significantly boost your application. Want me to assess your full profile?";
  }
  return "Hello! I'm Axisgrad AI, your personal study abroad advisor. 🎓\n\nBased on what you've shared, here's how I can help:\n\n**1. Profile Evaluation** — I'll analyze your academic background and give you a profile score\n**2. Country & University Match** — Curated list based on your GPA, budget, and goals\n**3. Document Generation** — SOP, LOR, and more\n**4. Visa Guidance** — Step-by-step visa process for your target country\n\nTell me more about yourself — your degree, GPA, budget, and dream country — and I'll create a personalized roadmap for you!";
}

export default function ChatInterface({
  open,
  initialMessage,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const addMessage = useAddMessage();

  const handleSend = useCallback(
    async (text?: string) => {
      const content = (text ?? input).trim();
      if (!content) return;
      setInput("");
      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: "user",
        content,
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);
      addMessage.mutate({ content, role: MessageRole.user });
      await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));
      const aiResponse = generateAIResponse(content);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
      addMessage.mutate({ content: aiResponse, role: MessageRole.assistant });
    },
    [input, addMessage],
  );

  useEffect(() => {
    if (open && initialMessage && !initialized) {
      setInitialized(true);
      handleSend(initialMessage);
    }
  }, [open, initialMessage, initialized, handleSend]);

  // Scroll to bottom on every render when open
  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  });

  if (!open) return null;

  return (
    <section
      className="py-16 px-4 sm:px-6"
      style={{ background: "oklch(0.11 0.030 240)" }}
      data-ocid="chat.panel"
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: "oklch(0.82 0.14 190 / 0.15)",
              border: "1px solid oklch(0.82 0.14 190 / 0.4)",
            }}
          >
            <Bot size={20} style={{ color: "oklch(0.82 0.14 190)" }} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Axisgrad AI</h2>
            <p className="text-xs text-muted-foreground">
              Your personal study abroad advisor
            </p>
          </div>
          <div
            className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
            style={{
              background: "oklch(0.82 0.14 190 / 0.1)",
              color: "oklch(0.82 0.14 190)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Online
          </div>
        </div>

        <div
          className="rounded-2xl border p-4 space-y-4 min-h-64 max-h-[500px] overflow-y-auto mb-4"
          style={{
            background: "oklch(0.12 0.032 240 / 0.8)",
            borderColor: "oklch(0.82 0.14 190 / 0.15)",
          }}
          data-ocid="chat.table"
        >
          {messages.length === 0 && (
            <div
              className="flex items-center justify-center h-40 text-muted-foreground text-sm"
              data-ocid="chat.empty_state"
            >
              Start a conversation with Axisgrad AI
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse animate-slide-in-right" : "flex-row animate-slide-in-left"}`}
              data-ocid={`chat.item.${idx + 1}`}
            >
              <div
                className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center"
                style={{
                  background:
                    msg.role === "user"
                      ? "oklch(0.65 0.18 230 / 0.2)"
                      : "oklch(0.82 0.14 190 / 0.15)",
                  border: `1px solid ${msg.role === "user" ? "oklch(0.65 0.18 230 / 0.4)" : "oklch(0.82 0.14 190 / 0.4)"}`,
                }}
              >
                {msg.role === "user" ? (
                  <User size={14} style={{ color: "oklch(0.65 0.18 230)" }} />
                ) : (
                  <Bot size={14} style={{ color: "oklch(0.82 0.14 190)" }} />
                )}
              </div>
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === "user" ? "rounded-tr-sm" : "rounded-tl-sm"}`}
                style={{
                  background:
                    msg.role === "user"
                      ? "oklch(0.55 0.14 195 / 0.25)"
                      : "oklch(0.15 0.035 240 / 0.9)",
                  border: `1px solid ${msg.role === "user" ? "oklch(0.82 0.14 190 / 0.3)" : "oklch(0.22 0.04 240)"}`,
                  color: "oklch(0.90 0.01 240)",
                  whiteSpace: "pre-line",
                }}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3" data-ocid="chat.loading_state">
              <div
                className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center"
                style={{
                  background: "oklch(0.82 0.14 190 / 0.15)",
                  border: "1px solid oklch(0.82 0.14 190 / 0.4)",
                }}
              >
                <Bot size={14} style={{ color: "oklch(0.82 0.14 190)" }} />
              </div>
              <div
                className="px-4 py-3 rounded-2xl rounded-tl-sm text-sm"
                style={{
                  background: "oklch(0.15 0.035 240 / 0.9)",
                  border: "1px solid oklch(0.22 0.04 240)",
                }}
              >
                <div className="flex items-center gap-1">
                  <span className="text-xs text-muted-foreground mr-2">
                    Axisgrad AI is thinking
                  </span>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full typing-dot"
                      style={{
                        background: "oklch(0.82 0.14 190)",
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div
          className="flex gap-2 rounded-2xl border p-2"
          style={{
            background: "oklch(0.13 0.032 240 / 0.9)",
            borderColor: "oklch(0.82 0.14 190 / 0.3)",
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Ask Axisgrad AI about universities, requirements, or visas…"
            className="flex-1 bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none"
            data-ocid="chat.input"
          />
          <button
            type="button"
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-40"
            style={{
              background: input.trim()
                ? "oklch(0.82 0.14 190)"
                : "oklch(0.22 0.04 240)",
              color: "oklch(0.10 0.028 240)",
            }}
            data-ocid="chat.submit_button"
          >
            {isTyping ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Send size={15} />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
