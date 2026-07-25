import React, { useState } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { Language, TRANSLATIONS } from "../../data/translations";

interface FloatingAiAssistantProps {
  language: Language;
}

export const FloatingAiAssistant: React.FC<FloatingAiAssistantProps> = ({ language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: "ai" | "user"; text: string }>>([
    {
      sender: "ai",
      text:
        language === "fa"
          ? "سلام! من دستیار هوشمند کاریاب AI هستم. چطور می‌توانم در ساخت رزومه، پیدا کردن شغل یا آماده‌سازی برای مصاحبه به شما کمک کنم؟"
          : language === "ps"
          ? "سلام! زه د کاریاب AI ځیرک مرستیال یم. څنګه کولی شم ستاسو سره د سی وي جوړولو یا دندې موندلو کې مرسته وکړم؟"
          : "Hello! I am Karyab AI's virtual co-pilot. How can I help you build your resume, match top vacancies, or prepare for technical interviews today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      let reply = language === "fa"
        ? "من می‌توانم رزومه شما را تحلیل کنم و بهترین فرصت‌های شغلی مرتبط را پیشنهاد دهم!"
        : language === "ps"
        ? "زه کولی شم ستاسو سي وي و ارزم او غوره دندې درته وپېژنم!"
        : "I can analyze your resume and recommend top matching job vacancies with over 90% accuracy!";

      if (userMsg.toLowerCase().includes("resume") || userMsg.includes("رزومه") || userMsg.includes("سی وی")) {
        reply = language === "fa"
          ? "موتور رزومه‌ساز هوشمند ما دستاوردهای شما را بهینه‌سازی کرده و نمره ATS شما را افزایش می‌دهد."
          : language === "ps"
          ? "زموږ ځیرک سی وي جوړوونکی ستاسو د سی وي کیفیت لوړوي او ATS نمره درکوي."
          : "Our Gemini 2.5 Flash Resume Engine optimizes your bullet points with quantified achievements and improves your ATS score in seconds.";
      } else if (userMsg.toLowerCase().includes("interview") || userMsg.includes("مصاحبه") || userMsg.includes("مرکه")) {
        reply = language === "fa"
          ? "مربی هوشمند مصاحبه ما را امتحان کنید! مصاحبه مجازی برگزار کرده و پاسخ‌های شما را ارزیابی می‌کند."
          : language === "ps"
          ? "زموږ د مرکې روزونکی وکاروئ! مجازي مرکه له تاسو اخلي او ارزونه یې کوي."
          : "Try our AI Interview Coach! It conducts virtual interviews and grades your answers using the STAR method.";
      }

      setMessages((prev) => [...prev, { sender: "ai", text: reply }]);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`fixed bottom-6 z-50 ${isRtl ? "left-6" : "right-6"}`}
    >
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 rounded-full bg-gradient-to-tr from-emerald-600 via-indigo-600 to-purple-600 text-white shadow-2xl shadow-emerald-900/50 hover:scale-105 transition-all flex items-center gap-2 group border border-emerald-400/30"
        >
          <Bot className="w-6 h-6 animate-pulse" />
          <span className="text-xs font-bold font-mono tracking-wide hidden sm:inline">
            {t.aiAssistant || "KARYAB AI Assistant"}
          </span>
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl w-80 sm:w-96 shadow-2xl overflow-hidden animate-fadeIn flex flex-col h-[480px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  {t.aiAssistant}
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </h4>
                <p className="text-[10px] text-slate-400">Powered by Gemini 2.5 Flash</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Message List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender === "ai" && (
                  <div className="w-6 h-6 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-xl max-w-[80%] leading-relaxed ${
                    m.sender === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-slate-950 text-slate-200 border border-slate-800 rounded-bl-none"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2 text-slate-500 text-xs items-center font-mono">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                {t.loading}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={t.askAiAnything}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
            <button
              onClick={handleSend}
              className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl"
            >
              <Send className={`w-4 h-4 ${isRtl ? "rtl-flip" : ""}`} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
