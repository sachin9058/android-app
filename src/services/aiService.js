import Constants from 'expo-constants';
import { DEMO_SMART_REPLIES } from '../constants/demoData';

const { aiBackendUrl, demoMode } = Constants.expoConfig?.extra || {};
const isDemoMode = demoMode === true || demoMode === 'true';

const BASE_URL = aiBackendUrl || 'http://localhost:3001';

async function callAI(endpoint, body) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`AI request failed: ${response.status}`);
  return response.json();
}

// ─── Smart Replies ────────────────────────────────────────────────────────────
export async function getSmartReplies(messages) {
  if (isDemoMode) {
    await new Promise((r) => setTimeout(r, 600));
    return DEMO_SMART_REPLIES[Math.floor(Math.random() * DEMO_SMART_REPLIES.length)];
  }
  try {
    const { suggestions } = await callAI('/ai/smart-replies', {
      messages: messages.slice(-10).map((m) => ({
        role: m.senderId === 'me' ? 'user' : 'model',
        content: m.text,
      })),
    });
    return suggestions;
  } catch (err) {
    console.warn('Smart replies failed:', err.message);
    return [];
  }
}

// ─── Chat Summarization ───────────────────────────────────────────────────────
export async function summarizeChat(messages) {
  if (isDemoMode) {
    await new Promise((r) => setTimeout(r, 1200));
    return `This conversation covers ${messages.length} messages discussing technology, React Native development, and AI integration. The participants show enthusiasm about modern app development tools including Expo, Firebase, and the Gemini AI API. Key topics include real-time chat features, UI design patterns, and AI-powered smart replies.`;
  }
  try {
    const { summary } = await callAI('/ai/summarize', {
      messages: messages.map((m) => ({ senderId: m.senderId, text: m.text })),
    });
    return summary;
  } catch (err) {
    console.warn('Summarization failed:', err.message);
    return 'Could not generate summary at this time.';
  }
}

// ─── Typing Assistant ─────────────────────────────────────────────────────────
export async function getTypingAssistant(partialText, context = []) {
  if (!partialText || partialText.length < 5) return '';
  if (isDemoMode) {
    await new Promise((r) => setTimeout(r, 400));
    const suggestions = [
      ' and I think it would be great for the project',
      ' — let me know what you think!',
      ' which could really improve our workflow',
      ' and I\'d love to hear your thoughts on this',
    ];
    return partialText + suggestions[Math.floor(Math.random() * suggestions.length)];
  }
  try {
    const { suggestion } = await callAI('/ai/typing-assistant', {
      partial: partialText,
      context: context.slice(-5).map((m) => m.text),
    });
    return suggestion;
  } catch (err) {
    return '';
  }
}

// ─── AI Auto Reply ─────────────────────────────────────────────────────────────
export async function generateAutoReply(messages) {
  if (isDemoMode) {
    await new Promise((r) => setTimeout(r, 800));
    const replies = [
      'That\'s really interesting! Tell me more.',
      'Great point! I agree completely.',
      'Thanks for sharing! 😊',
      'I\'ll get back to you on that soon.',
    ];
    return replies[Math.floor(Math.random() * replies.length)];
  }
  try {
    const { reply } = await callAI('/ai/auto-reply', {
      messages: messages.slice(-8).map((m) => ({
        role: m.senderId === 'me' ? 'user' : 'model',
        content: m.text,
      })),
    });
    return reply;
  } catch (err) {
    return null;
  }
}
