import { useState } from "react";
import {
  Activity,
  ArrowUp,
  Bot,
  Check,
  CircleHelp,
  Database,
  Lightbulb,
  MessageSquare,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import "./SmartAdminAssistantPage.css";

const API_URL = "http://localhost:5050/api/assistant/chat";

const quickPrompts = [
  {
    icon: Users,
    title: "Analisis pengguna",
    prompt: "Apa saja yang perlu dianalisis dari data pengguna ByteBase?",
  },
  {
    icon: Activity,
    title: "Evaluasi aktivitas",
    prompt: "Bagaimana cara mengevaluasi aktivitas pengguna di ByteBase?",
  },
  {
    icon: Lightbulb,
    title: "Ide pengembangan",
    prompt: "Berikan ide untuk meningkatkan kualitas platform pembelajaran SQL.",
  },
  {
    icon: Database,
    title: "Evaluasi pembelajaran",
    prompt: "Apa indikator untuk mengevaluasi efektivitas materi pembelajaran SQL?",
  },
];

const initialMessages = [
  {
    id: 1,
    role: "assistant",
    content:
      "Halo, Administrator! Saya Smart Admin Assistant, asisten AI yang dirancang untuk membantu Anda memahami dan mengelola platform ByteBase.\n\nAnda dapat bertanya tentang pengelolaan pengguna, aktivitas platform, pembelajaran SQL, maupun ide pengembangan ByteBase.\n\nApa yang ingin Anda diskusikan hari ini?",
    time: "Sekarang",
  },
];

function getCurrentTime() {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

function SmartAdminAssistantPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async (value = input) => {
    const question = value.trim();

    if (!question || isLoading) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: question,
      time: getCurrentTime(),
    };

    // Ambil riwayat percakapan, kecuali salam pembuka.
    const conversationHistory = messages
      .filter((message) => message.id !== 1)
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    const requestMessages = [
      ...conversationHistory,
      {
        role: "user",
        content: question,
      },
    ];

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: requestMessages,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "AI gagal memproses pertanyaan."
        );
      }

      if (!result.answer) {
        throw new Error("AI tidak memberikan jawaban.");
      }

      const assistantMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: result.answer,
        time: getCurrentTime(),
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (err) {
      console.error("Smart Admin Assistant Error:", err);

      const errorMessage =
        err.message === "Failed to fetch"
          ? "Tidak dapat terhubung ke backend ByteBase AI. Pastikan backend berjalan di port 5050."
          : err.message;

      setError(errorMessage);

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 2,
          role: "assistant",
          content:
            "Maaf, saya belum dapat memproses pertanyaan Anda. Silakan periksa koneksi backend dan coba kembali.",
          time: getCurrentTime(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    if (isLoading) return;

    setMessages(initialMessages);
    setInput("");
    setError("");
  };

  return (
    <main className="smart-admin-page">
      <header className="smart-admin-header">
        <div>
          <div className="smart-admin-eyebrow">
            <Sparkles size={14} />
            BYTEBASE INTELLIGENCE
          </div>
          <h1>Smart Admin Assistant</h1>
          <p>
            Asisten digital untuk membantu analisis dan pengelolaan platform
            ByteBase.
          </p>
        </div>

        <button
          className="smart-admin-reset"
          onClick={resetChat}
          disabled={isLoading}
        >
          <Trash2 size={16} />
          <span>Reset percakapan</span>
        </button>
      </header>

      <div className="smart-admin-status">
        <div className="smart-admin-status-icon">
          <ShieldCheck size={18} />
        </div>
        <div>
          <strong>Smart AI Assistant</strong>
          <span>
            Terhubung ke layanan backend ByteBase AI. Jawaban diproses oleh
            Gemini.
          </span>
        </div>
        <span className="smart-admin-status-badge">AI</span>
      </div>

      <section className="smart-admin-workspace">
        <div className="smart-admin-chat">
          <div className="smart-admin-chat-heading">
            <div className="smart-admin-chat-avatar">
              <Bot size={21} />
            </div>
            <div>
              <strong>ByteBase Assistant</strong>
              <span>
                <i />
                {isLoading ? "Sedang berpikir..." : "Siap membantu"}
              </span>
            </div>
            <div className="smart-admin-chat-heading-icon">
              <MessageSquare size={18} />
            </div>
          </div>

          <div className="smart-admin-messages">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`smart-admin-message ${message.role}`}
              >
                {message.role === "assistant" && (
                  <div className="smart-admin-message-avatar">
                    <Bot size={17} />
                  </div>
                )}

                <div className="smart-admin-message-content">
                  <div className="smart-admin-message-name">
                    {message.role === "assistant"
                      ? "ByteBase Assistant"
                      : "Anda"}
                  </div>

                  <div className="smart-admin-message-bubble">
                    {message.content.split("\n").map((line, index) => (
                      <p key={`${message.id}-${index}`}>
                        {line || "\u00A0"}
                      </p>
                    ))}
                  </div>

                  <span className="smart-admin-message-time">
                    {message.time}
                    {message.role === "user" && <Check size={13} />}
                  </span>
                </div>
              </article>
            ))}

            {isLoading && (
              <article className="smart-admin-message assistant">
                <div className="smart-admin-message-avatar">
                  <Bot size={17} />
                </div>
                <div className="smart-admin-message-content">
                  <div className="smart-admin-message-name">
                    ByteBase Assistant
                  </div>
                  <div className="smart-admin-message-bubble">
                    <p>Gemini sedang menyusun jawaban...</p>
                  </div>
                </div>
              </article>
            )}
          </div>

          <div className="smart-admin-composer">
            {error && (
              <div
                role="alert"
                style={{
                  color: "#dc2626",
                  fontSize: "12px",
                  marginBottom: "10px",
                }}
              >
                {error}
              </div>
            )}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Tulis pertanyaan untuk Smart Admin Assistant..."
                rows={2}
                disabled={isLoading}
              />

              <div className="smart-admin-composer-footer">
                <span>
                  Enter untuk mengirim · Shift + Enter untuk baris baru
                </span>
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Kirim pesan"
                >
                  <ArrowUp size={19} />
                </button>
              </div>
            </form>
          </div>
        </div>

        <aside className="smart-admin-tools">
          <div className="smart-admin-tools-heading">
            <Sparkles size={17} />
            <h2>Mulai Percakapan</h2>
          </div>

          <p className="smart-admin-tools-description">
            Pilih topik berikut untuk mencoba kemampuan asisten.
          </p>

          <div className="smart-admin-prompt-list">
            {quickPrompts.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  className="smart-admin-prompt"
                  key={item.title}
                  onClick={() => sendMessage(item.prompt)}
                  disabled={isLoading}
                >
                  <span className="smart-admin-prompt-icon">
                    <Icon size={18} />
                  </span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.prompt}</small>
                  </span>
                  <Plus size={16} className="smart-admin-prompt-plus" />
                </button>
              );
            })}
          </div>

          <div className="smart-admin-help">
            <CircleHelp size={19} />
            <div>
              <strong>Tips penggunaan</strong>
              <p>
                Ajukan pertanyaan secara spesifik agar rekomendasi yang
                diberikan lebih terarah.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <footer className="smart-admin-footer">
        <span>
          <ShieldCheck size={14} />
          Ruang kerja khusus Administrator ByteBase
        </span>
        <span>Smart Admin Assistant · Gemini AI</span>
      </footer>
    </main>
  );
}

export default SmartAdminAssistantPage;
