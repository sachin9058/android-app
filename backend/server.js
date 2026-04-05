require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Initialize Gemini
let genAI = null;
if (GEMINI_API_KEY && GEMINI_API_KEY !== 'your_gemini_api_key_from_aistudio') {
  genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  console.log('✅ Gemini AI initialized');
} else {
  console.warn('⚠️  GEMINI_API_KEY not set — using demo responses');
}

function getModel() {
  if (!genAI) return null;
  return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
}

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'AuraChat AI Backend', gemini: !!genAI });
});

// ─── Smart Replies ────────────────────────────────────────────────────────────
app.post('/ai/smart-replies', async (req, res) => {
  const { messages } = req.body;
  const model = getModel();

  if (!model) {
    return res.json({ suggestions: ['Sounds good! 👍', 'Tell me more', 'Interesting!'] });
  }

  try {
    const conversation = messages
      .slice(-8)
      .map((m) => `${m.role === 'user' ? 'User' : 'Other'}: ${m.content}`)
      .join('\n');

    const prompt = `You are a smart messaging assistant. Given this conversation:

${conversation}

Generate exactly 3 short, natural reply suggestions for the user (last message's sender). 
- Keep each under 8 words
- Match the tone and context
- Return ONLY a JSON array of 3 strings, nothing else
Example: ["Sounds good!", "Tell me more", "I'll check it out"]`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    const clean = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const suggestions = JSON.parse(clean);
    res.json({ suggestions });
  } catch (err) {
    console.error('Smart replies error:', err.message);
    res.json({ suggestions: ['Sounds good!', 'Tell me more', 'Got it!'] });
  }
});

// ─── Chat Summarization ───────────────────────────────────────────────────────
app.post('/ai/summarize', async (req, res) => {
  const { messages } = req.body;
  const model = getModel();

  if (!model) {
    return res.json({
      summary: `This conversation contains ${messages.length} messages. The participants discussed various topics in a friendly manner.`,
    });
  }

  try {
    const conversation = messages
      .map((m) => `${m.senderId}: ${m.text}`)
      .join('\n');

    const prompt = `Summarize this chat conversation in 2-3 concise sentences. Focus on the main topics, key decisions, and overall tone. Be informative but brief.

Conversation:
${conversation}

Summary:`;

    const result = await model.generateContent(prompt);
    const summary = result.response.text().trim();
    res.json({ summary });
  } catch (err) {
    console.error('Summarize error:', err.message);
    res.status(500).json({ error: 'Failed to summarize' });
  }
});

// ─── Typing Assistant ─────────────────────────────────────────────────────────
app.post('/ai/typing-assistant', async (req, res) => {
  const { partial, context } = req.body;
  const model = getModel();

  if (!model || !partial || partial.length < 5) {
    return res.json({ suggestion: '' });
  }

  try {
    const ctxText = context?.length
      ? `Recent messages:\n${context.join('\n')}\n\n`
      : '';

    const prompt = `${ctxText}The user is typing this message: "${partial}"
    
Complete this message naturally in the same style and tone. Return ONLY the complete message text (including the original partial text), nothing else. Keep it concise.`;

    const result = await model.generateContent(prompt);
    const suggestion = result.response.text().trim().replace(/^["']|["']$/g, '');
    res.json({ suggestion });
  } catch (err) {
    res.json({ suggestion: '' });
  }
});

// ─── Auto Reply ─────────────────────────────────────────────────────────────
app.post('/ai/auto-reply', async (req, res) => {
  const { messages } = req.body;
  const model = getModel();

  if (!model) {
    return res.json({ reply: "Thanks for your message! I'll get back to you soon." });
  }

  try {
    const conversation = messages
      .map((m) => `${m.role === 'user' ? 'Other person' : 'Me'}: ${m.content}`)
      .join('\n');

    const prompt = `You're composing an auto-reply for a messaging app. Given this conversation, write a friendly, brief, contextually appropriate reply (max 15 words).

${conversation}

Auto-reply:`;

    const result = await model.generateContent(prompt);
    const reply = result.response.text().trim().replace(/^["']|["']$/g, '');
    res.json({ reply });
  } catch (err) {
    res.json({ reply: "Thanks! I'll get back to you soon." });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 AuraChat AI Backend running on http://localhost:${PORT}`);
  console.log(`   Gemini: ${genAI ? '✅ Connected' : '⚠️  Demo mode (set GEMINI_API_KEY)'}\n`);
});
