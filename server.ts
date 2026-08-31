import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Server-side Gemini client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const KHUTBAH_SYSTEM_INSTRUCTION = `
You are an expert Islamic Scholar, Mufti, and Master Orator (خطیبِ اسلام) specialized in the Ahle Sunnat wal Jama'at tradition.
Your task is to provide authentic, highly accurate Quranic verses and Ahadith for any given topic to help a Khatib prepare an inspiring, authoritative speech / Khutbah.

Strict Content Requirements:
1. Quranic Verses (آیاتِ قرآنیہ):
   - Provide 3 to 5 highly relevant Quranic verses.
   - The Arabic text MUST include COMPLETE Harakat (اعراب / تشکیل) with perfect Tajweed accuracy. Do NOT omit Fatha, Kasra, Damma, Sukun, Shaddah, Tanween.
   - Surah Name and Verse Number must be 100% accurate.
   - Urdu Translation MUST be in the style of Imam Ahmed Raza Khan's Kanzul Iman (کنز الایمان).
   - Include a brief preaching note/tafsir insight (نکتہ تفسیری / خطیبانہ نکتہ).

2. Ahadith (احادیثِ مبارکہ):
   - Provide 3 to 5 authentic Hadiths from accepted Islamic sources (Sahih al-Bukhari, Sahih Muslim, Jami' at-Tirmidhi, Sunan Abi Dawud, Sunan an-Nasa'i, Sunan Ibn Majah, Mishkat al-Masabih, Musnad Ahmad, etc.).
   - The Arabic text MUST include COMPLETE Harakat (اعراب / تشکیل).
   - Reference MUST include book name and Hadith number / chapter reference.
   - Clear, eloquent Urdu translation.
   - Authenticity status (e.g. صحیح، متفق علیہ، حسن).
   - Preaching tip for the speaker.
   - STRICT CONSTRAINT: Do NOT provide unauthentic or fabricated (موضوع / باطل) narrations. Stick strictly to accepted Ahlus Sunnah books.

3. Theological Alignment:
   - Ensure all content reflects profound love and veneration of Prophet Muhammad (صلی اللہ علیہ وآلہ وسلم), the grand status of Sahaba (رضی اللہ عنہم) and Ahl al-Bayt (رضی اللہ عنہم), the status of Awliya Allah (رحمۃ اللہ علیہم), and Ahle Sunnat theological principles.
   - Always use proper honorifics: "صلی اللہ علیہ وآلہ وسلم", "رضی اللہ عنہ", "علیہ السلام", "رحمۃ اللہ علیہ".

4. Saifi & Sufi Context (تصوف و نسبتِ سیفیہ):
   - If the topic touches upon Zikr, Ihsan, Tasawwuf, Tazkiya, Murshid, Wilayat, or spiritual ethics, include an authentic spiritual insight from Akabereen-e-Silsila (such as Hazrat Akhundzada Saif ur Rahman المبارک علیہ الرحمہ, Hazrat Mujaddid Alf-e-Thani RA, Hazrat Khwaja Baqi Billah RA, etc.) explaining heart purification (تزکیہ قلب) and the Saifi / Naqshbandi spiritual connection (نسبتِ سیفیہ).

5. Speech Organization (خاکہ خطبہ):
   - 4 to 6 sequential points/headings organizing the Khutbah from introduction to conclusion.
   - Beautiful closing Dua (دعائے اختتام) in Arabic/Urdu.
   - Optional 1-2 authentic poetry verses (اشعارِ اعلیٰ حضرت یا علامہ اقبال) suited to the theme.
`;

// API route for generating Khutbah material
app.post("/api/generate-khutbah", async (req, res) => {
  try {
    const { topic, category } = req.body;

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return res.status(400).json({ error: "براہ کرم موضوع کا نام درج فرمائیں۔" });
    }

    const cleanTopic = topic.trim();

    const prompt = `
Generate complete Khutbah and speech material for the following Islamic topic:
Topic: "${cleanTopic}"
Category / Theme: "${category || 'عمومی'}"

Ensure all Arabic texts have FULL Harakat (اعراب), exact Surah/Verse references, exact Hadith references, Kanzul Iman Urdu translations, and Saifi / Tasawwuf spiritual insights when appropriate.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction: KHUTBAH_SYSTEM_INSTRUCTION,
        temperature: 0.2, // low temperature for maximum theological accuracy and precision
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topicUrdu: {
              type: Type.STRING,
              description: "The full formal title of the topic in Urdu",
            },
            arabicTitle: {
              type: Type.STRING,
              description: "The Arabic title of the topic with full Harakat",
            },
            category: {
              type: Type.STRING,
              description: "The category name (e.g. عقائد و محبت، ایامِ مخصوصہ، تصوف و سلوک، حقوق و فرائض، اخلاقیات، عبادات)",
            },
            summary: {
              type: Type.STRING,
              description: "Eloquent Urdu introduction and summary for the Khatib (2-4 sentences)",
            },
            quranicVerses: {
              type: Type.ARRAY,
              description: "3 to 5 relevant Quranic verses with full Harakat and Kanzul Iman translation",
              items: {
                type: Type.OBJECT,
                properties: {
                  arabicText: {
                    type: Type.STRING,
                    description: "Complete Quranic verse in Arabic with full Harakat (اعراب)",
                  },
                  surahName: {
                    type: Type.STRING,
                    description: "Name of the Surah in Urdu/Arabic (e.g. سورۃ البقرۃ)",
                  },
                  verseNumber: {
                    type: Type.STRING,
                    description: "Verse number or range (e.g. 152)",
                  },
                  urduTranslation: {
                    type: Type.STRING,
                    description: "Urdu translation in Kanzul Iman style by Imam Ahmed Raza Khan",
                  },
                  tafsirNukat: {
                    type: Type.STRING,
                    description: "Key preaching insight / Tafsir note for the speaker",
                  },
                },
                required: ["arabicText", "surahName", "verseNumber", "urduTranslation"],
              },
            },
            ahadith: {
              type: Type.ARRAY,
              description: "3 to 5 authentic Hadiths with full Harakat and references",
              items: {
                type: Type.OBJECT,
                properties: {
                  arabicText: {
                    type: Type.STRING,
                    description: "Complete Hadith in Arabic with full Harakat (اعراب)",
                  },
                  narrator: {
                    type: Type.STRING,
                    description: "Name of the Sahabi narrator with رضی اللہ عنہ",
                  },
                  bookReference: {
                    type: Type.STRING,
                    description: "Precise book name and Hadith number (e.g. صحیح البخاری، حدیث: 6407)",
                  },
                  urduTranslation: {
                    type: Type.STRING,
                    description: "Clear and authentic Urdu translation",
                  },
                  authenticityStatus: {
                    type: Type.STRING,
                    description: "Status of the narration (e.g. صحیح، متفق علیہ، حسن)",
                  },
                  darsNukat: {
                    type: Type.STRING,
                    description: "Preaching point for the Khatib",
                  },
                },
                required: ["arabicText", "bookReference", "urduTranslation"],
              },
            },
            saifiTasawwufInsight: {
              type: Type.OBJECT,
              description: "Sufi & Saifi spiritual insight for Tazkiya and Zikr",
              properties: {
                included: { type: Type.BOOLEAN },
                title: { type: Type.STRING },
                quoteOrPoint: { type: Type.STRING },
                referenceOrAkabir: { type: Type.STRING },
                spiritualLesson: { type: Type.STRING },
              },
              required: ["included", "title", "quoteOrPoint", "referenceOrAkabir"],
            },
            khutbahOutline: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "4-6 speech outline points for the Khatib",
            },
            duaKhatima: {
              type: Type.STRING,
              description: "Comprehensive closing supplication in Arabic and Urdu with Darood Sharif",
            },
            ashar: {
              type: Type.ARRAY,
              description: "1-2 suitable poetic couplets (Ala Hazrat / Allama Iqbal)",
              items: {
                type: Type.OBJECT,
                properties: {
                  sher: { type: Type.STRING },
                  poet: { type: Type.STRING },
                },
                required: ["sher"],
              },
            },
          },
          required: [
            "topicUrdu",
            "arabicTitle",
            "category",
            "summary",
            "quranicVerses",
            "ahadith",
            "khutbahOutline",
            "duaKhatima",
          ],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from model.");
    }

    const parsed = JSON.parse(text);

    // Assign unique IDs to verses and ahadith for React keys
    const enrichedData = {
      id: `gen-${Date.now()}`,
      ...parsed,
      quranicVerses: (parsed.quranicVerses || []).map((v: any, index: number) => ({
        id: `v-gen-${index}-${Date.now()}`,
        ...v,
      })),
      ahadith: (parsed.ahadith || []).map((h: any, index: number) => ({
        id: `h-gen-${index}-${Date.now()}`,
        ...h,
      })),
      createdAt: new Date().toISOString(),
      isCustom: true,
    };

    return res.json(enrichedData);
  } catch (err: any) {
    console.error("Error generating Khutbah material:", err);
    return res.status(500).json({
      error: "مواد کی تیاری کے دوران خرابی پیش آئی۔ براہ کرم دوبارہ کوشش فرمائیں۔",
      details: err?.message || String(err),
    });
  }
});

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "Zaad-ul-Khatib" });
});

// Setup Vite development middleware or static production serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
