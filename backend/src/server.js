import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json({ limit: "1mb" }));

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY belum diatur di file .env");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const SYSTEM_INSTRUCTION = `
Anda adalah Smart Admin Assistant untuk platform pembelajaran SQL bernama ByteBase.

Tugas Anda:
- Membantu administrator memahami pengelolaan platform.
- Memberikan saran manajemen pengguna.
- Membantu evaluasi aktivitas dan pembelajaran SQL.
- Memberikan ide pengembangan platform.
- Menjelaskan konsep teknis dengan bahasa Indonesia yang mudah dipahami.

Aturan:
1. Selalu jawab dalam bahasa Indonesia.
2. Gunakan jawaban yang terstruktur dan mudah dibaca.
3. Berikan rekomendasi yang realistis dan relevan.
4. Jangan mengarang statistik, jumlah pengguna, aktivitas, atau data ByteBase.
5. Jika ditanya data aktual, jelaskan bahwa database ByteBase belum terhubung sehingga data tersebut belum dapat diketahui.
6. Jangan mengaku telah melakukan perubahan atau tindakan administrasi.
7. Jangan meminta atau menampilkan API key, password, maupun informasi rahasia.
`;

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "ByteBase AI Backend berjalan.",
  });
});

app.post("/api/assistant/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Pesan tidak boleh kosong.",
      });
    }

    const validMessages = messages
      .filter(
        (message) =>
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string" &&
          message.content.trim().length > 0
      )
      .slice(-12);

    if (
      validMessages.length === 0 ||
      validMessages[validMessages.length - 1].role !== "user"
    ) {
      return res.status(400).json({
        success: false,
        message: "Format percakapan tidak valid.",
      });
    }

    const contents = validMessages.map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content.slice(0, 5000) }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const answer = response.text?.trim();

    if (!answer) {
      throw new Error("Gemini tidak memberikan jawaban.");
    }

    return res.json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error("Gemini API error:", error);

    return res.status(500).json({
      success: false,
      message:
        "Maaf, Smart Admin Assistant belum dapat memproses pertanyaan. Silakan coba kembali.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`ByteBase AI Backend berjalan di http://localhost:${PORT}`);
});
