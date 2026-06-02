import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lightbulb, Headphones, ChevronLeft } from "lucide-react";
import { chatbotConfig } from "../data/data";
import botSidebarIcon from "../assets/streamline-flex-color_ai-scanner-robot-flat.png";
import botBubbleIcon from "../assets/chatbot.png";
import heroIllustration from "../assets/Chat_bot-herro.png";
import sparkleIcon from "../assets/star.png";

const GROQ_API_KEY =
  "gsk_mohon-Tuhan-untuk-kali-ini-saja-beri-aku-kekuatan-tuk-menatap-matanya";

function getCurrentTime() {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function extractQuickReplies(text) {
  if (
    text.toLowerCase().includes("tambah") ||
    text.toLowerCase().includes("fitur")
  ) {
    return [
      "Tambah reservasi meja",
      "Integrasi pembayaran",
      "Manajemen stok bahan",
      "Lainnya",
    ];
  }
  if (
    text.toLowerCase().includes("estimasi") ||
    text.toLowerCase().includes("biaya")
  ) {
    return ["Ya, buatkan estimasi", "Nanti dulu"];
  }
  return [];
}

export default function Chatbot() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Halo!\nSaya Asisten Ruvida. Ceritakan kebutuhan aplikasi yang Anda butuhkan, nanti saya bantu rancang solusi terbaik.",
      time: getCurrentTime(),
      quickReplies: chatbotConfig.quickRepliesAwal,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text) {
    if (!text.trim() || loading) return;

    const userMsg = { role: "user", content: text, time: getCurrentTime() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const finalMessages = [
        {
          role: "system",
          content:
            chatbotConfig.systemPrompt ||
            "Kamu adalah asisten AI yang berguna.",
        },
        ...newMessages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      ];

      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: finalMessages,
            max_tokens: 600,
            temperature: 0.7,
          }),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error?.message || "Terjadi kesalahan pada API",
        );
      }

      const data = await response.json();
      const reply =
        data.choices?.[0]?.message?.content ||
        "Maaf, ada kesalahan. Coba lagi ya.";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: reply,
          time: getCurrentTime(),
          quickReplies: extractQuickReplies(reply),
        },
      ]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Maaf, koneksi bermasalah atau API Key tidak valid. Silakan coba lagi.",
          time: getCurrentTime(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero / Header Dark ── */}
      <div className="bg-[#0f2e2b] relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
          style={{ background: "#2A8B85" }}
        />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          {/* Grid: teks kiri, ilustrasi kanan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pb-20 pt-4">
            <div>
              <div className="mb-4">
                <button
                  onClick={() => navigate("/katalog")}
                  className="flex items-center gap-1.5 text-white/50 text-m hover:text-[#4db6ac] transition-colors"
                >
                  <ChevronLeft size={14} />
                  Kembali ke Katalog
                </button>
              </div>
              {/* Judul + Badge sejajar */}
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h1 className="text-white text-4xl font-extrabold leading-tight">
                  Custom Aplikasi
                </h1>
                {/* Badge AI Assistant */}
                <div className="inline-flex items-center gap-1.5 bg-[#2A8B85]/30 border border-[#2A8B85]/60 text-[#54c4bc] text-[11px] font-bold px-3 py-1.5 rounded-full">
                  <img
                    src={sparkleIcon}
                    alt="sparkle"
                    className="w-3 h-3 object-contain brightness-0 invert opacity-90"
                  />
                  AI Assistant
                </div>
              </div>

              {/* Deskripsi */}
              <p className="text-white/55 text-sm max-w-md leading-relaxed">
                Ceritakan kebutuhan bisnis Anda, kami akan membantu merancang
                solusi aplikasi &amp; website yang tepat.
              </p>
            </div>

            {/* Kanan: Ilustrasi */}
            <div className="hidden lg:flex justify-end items-end">
              <img
                src={heroIllustration}
                alt="AI Assistant Illustration"
                className="w-80 h-80 object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content Area ── */}
      <div className="max-w-6xl mx-auto px-6 py-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
          {/* ── Sidebar ── */}
          <div className="flex flex-col gap-4">
            {/* Card 1: Bot Profile + Informasi (menyatu) */}
            <div className="shadow-sm">
              {/* Atas: Profile — bg hijau tua */}
              <div className="bg-[#1e5350] p-6 flex flex-col items-center text-center text-white">
                {/* Frame dashed bot icon */}
                <div className="w-20 h-20 flex items-center justify-center">
                  <img
                    src={botSidebarIcon}
                    alt="Asisten Ruvida"
                    className="w- h-full object-contain"
                  />
                </div>
                <h3 className="font-bold text-lg mb-1">Asisten Ruvida</h3>
                <p className="text-white/65 text-xs leading-relaxed px-2">
                  Siap membantu Anda membuat aplikasi sesuai kebutuhan
                </p>
              </div>

              {/* Bawah: Informasi — bg krem/hijau muda */}
              <div className="bg-[#efffca61] px-5 py-4 border-t border-gray-100">
                <p className="text-[11px] font-bold text-gray-600 mb-5 tracking-widest uppercase">
                  Informasi
                </p>
                {[
                  "Akan merespon sesuai kebutuhan Anda",
                  "Estimasi & Penawaran akan diberikan",
                  "Gratis konsultasi tanpa komitmen",
                ].map((info) => (
                  <div key={info} className="flex items-start gap-2 mb-2.5">
                    <span className="text-[#2A8B85] text-xs font-bold mt-0.5 flex-shrink-0">
                      
                    </span>
                    <span className="text-gray-600 text-[11px] font-medium leading-relaxed mb-3">
                      {info}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Contoh Kebutuhan */}
            <div className="bg-[#2a8b8521] rounded-2xl p-5 border border-gray-600 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb size={20} className="text-gray-600" />
                <p className="text-[11px] font-bold text-gray-600 uppercase tracking-widest">
                  Contoh Kebutuhan
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {chatbotConfig.contohKebutuhan.map((contoh) => (
                  <button
                    key={contoh}
                    onClick={() => sendMessage(contoh)}
                    className="text-left text-xs text-gray-700 font-medium bg-[#2a8b8500] hover:bg-[#2A8B85] hover:text-white px-4 py-3 rounded-xl border border-[#2a8b8500] transition-all duration-200"
                  >
                    {contoh}
                  </button>
                ))}
              </div>
            </div>

            {/* Card 3: Butuh Bantuan */}
            <div className="bg-[#2a8b8521] rounded-2xl p-5 border border-[#2A8B85] shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center flex-shrink-0">
                  <Headphones size={30} className="text-[#2A8B85]" />
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">
                    Butuh bantuan?
                  </p>
                  <p className="text-gray-400 text-[11px] leading-tight">
                    Tim kami siap membantu Anda 24/7
                  </p>
                </div>
              </div>
              <button className="w-full bg-white text-[#2A8B85] hover:bg-[#2A8B85] hover:text-white text-xs font-bold py-2.5 rounded-xl transition-all duration-200">
                Hubungi Support
              </button>
            </div>
          </div>

          {/* ── Chat Box ── */}
          <div
            className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col"
            style={{ minHeight: "600px" }}
          >
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {/* Tanggal */}
              <div className="text-center">
                <span className="bg-gray-100 text-gray-400 text-xs px-3 py-1 rounded-full">
                  Hari ini
                </span>
              </div>

              {messages.map((msg, idx) => (
                <div key={idx}>
                  <div
                    className={`flex gap-3 ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {/* Avatar bot */}
                    {msg.role === "assistant" && (
                      <div className="w-8 h-8 rounded-full bg-[#e8f5f4] flex items-center justify-center flex-shrink-0 mt-1 overflow-hidden p-1">
                        <img
                          src={botBubbleIcon}
                          alt="bot"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    <div
                      className={`max-w-[75%] flex flex-col gap-1 ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                          msg.role === "user"
                            ? "bg-gray-100 text-gray-800 rounded-br-sm"
                            : "bg-[#f0faf9] border border-[#2A8B85]/15 text-gray-700 rounded-bl-sm"
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className="text-gray-300 text-xs px-1">
                        {msg.time}
                        {msg.role === "user" && (
                          <span className="ml-1 text-[#2A8B85]">✓✓</span>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Quick Replies */}
                  {msg.role === "assistant" && msg.quickReplies?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2 ml-11">
                      {msg.quickReplies.map((qr) => (
                        <button
                          key={qr}
                          onClick={() => sendMessage(qr)}
                          className={`text-xs border px-4 py-2 rounded-lg transition-all duration-200 font-medium
                            ${
                              qr.toLowerCase().includes("ya,") ||
                              qr.toLowerCase().includes("estimasi")
                                ? "bg-[#2A8B85] border-[#2A8B85] text-white hover:bg-[#1f6964]"
                                : "border-[#2A8B85]/30 text-[#2A8B85] bg-white hover:bg-[#2A8B85] hover:text-white hover:border-[#2A8B85]"
                            }`}
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Loading dots */}
              {loading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-[#e8f5f4] flex items-center justify-center flex-shrink-0 overflow-hidden p-1">
                    <img
                      src={botBubbleIcon}
                      alt="bot"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="bg-[#f0faf9] border border-[#2A8B85]/15 px-4 py-3 rounded-2xl rounded-bl-sm">
                    <div className="flex gap-1 items-center h-5">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="w-2 h-2 bg-[#2A8B85] rounded-full animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-100 p-4">
              <div className="flex gap-3 items-end">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ketik kebutuhan aplikasi Anda di sini..."
                  rows={1}
                  className="flex-1 resize-none border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2A8B85] transition-colors"
                  style={{ maxHeight: "120px" }}
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={loading || !input.trim()}
                  className="w-11 h-11 rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-gray-400 text-xs mt-2 text-center">
                Asisten AI dapat membuat kesalahan. Pastikan untuk memeriksa
                kembali informasi penting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
