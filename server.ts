import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const getAiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// API Endpoint for AI Japanese Learning Tutor
app.post('/api/ai/tutor', async (req, res) => {
  try {
    const { prompt, mode } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not configured in environment variables.',
      });
    }

    let systemInstruction = `আপনি জাপানি ভাষা শেখানোর একজন অভিজ্ঞ এআই শিক্ষক (Sensei)। ব্যবহারকারী বাংলা ভাষী শিক্ষার্থী।
আপনার কাজ জাপানি ভাষার বর্ণ, শব্দ, ব্যাকরণ, উচ্চারণ এবং বাক্য গঠন সহজ বাংলায় সুন্দরভাবে বুঝিয়ে দেওয়া।
উত্তর দেওয়ার সময় প্রয়োজনীয় স্থানে হিরাগানা/কাটাকানা/কানজি, রোমাজি (Romaji) এবং বাংলায় সঠিক অর্থ পরিষ্কারভাবে উল্লেখ করবেন।`;

    if (mode === 'sentence_breakdown') {
      systemInstruction += ` ব্যবহারকারী একটি জাপানি বা বাংলা বাক্য সরবরাহ করবেন। আপনি সেটির শব্দে শব্দে বিশ্লেষণ (Word-by-word breakdown), ব্যাকরণগত স্ট্রাকচার (যেমন SOV, Particle usage), রোমাজি উচ্চারণ এবং বাংলায় ভাবানুবাদ বুঝিয়ে দেবেন।`;
    } else if (mode === 'practice_check') {
      systemInstruction += ` ব্যবহারকারীর লেখা জাপানি বাক্যটি পর্যবেক্ষণ করুন। সেটি সঠিক নাকি ভুল তা বলুন, ভুল থাকলে সঠিক বাক্যটি শিখিয়ে দিন এবং কেন ভুল ছিল তা ব্যাখ্যা করুন।`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    res.json({ result: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Error executing AI request' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
