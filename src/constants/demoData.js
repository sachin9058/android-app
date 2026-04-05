// Mock data for DEMO_MODE — simulates a real chat experience

export const DEMO_USER = {
  uid: 'demo-user-001',
  displayName: 'Alex Rivera',
  email: 'alex@aura.chat',
  photoURL: null,
  isOnline: true,
  lastSeen: new Date(),
};

export const DEMO_CONTACTS = [
  {
    uid: 'user-002',
    displayName: 'Zara Chen',
    email: 'zara@aura.chat',
    photoURL: null,
    isOnline: true,
    lastSeen: new Date(),
  },
  {
    uid: 'user-003',
    displayName: 'Marcus Johnson',
    email: 'marcus@aura.chat',
    photoURL: null,
    isOnline: false,
    lastSeen: new Date(Date.now() - 3600000),
  },
  {
    uid: 'ai-assistant',
    displayName: 'Aura AI',
    email: 'ai@aura.chat',
    photoURL: null,
    isOnline: true,
    lastSeen: new Date(),
    isAI: true,
  },
  {
    uid: 'user-004',
    displayName: 'Priya Sharma',
    email: 'priya@aura.chat',
    photoURL: null,
    isOnline: false,
    lastSeen: new Date(Date.now() - 86400000),
  },
  {
    uid: 'user-005',
    displayName: 'Liam Torres',
    email: 'liam@aura.chat',
    photoURL: null,
    isOnline: true,
    lastSeen: new Date(),
  },
];

export const DEMO_CONVERSATIONS = [
  {
    id: 'conv-001',
    participants: ['demo-user-001', 'user-002'],
    otherUser: DEMO_CONTACTS[0],
    lastMessage: { text: 'Sounds great! See you then 🚀', timestamp: new Date(Date.now() - 300000), senderId: 'user-002' },
    unreadCount: 2,
  },
  {
    id: 'conv-ai',
    participants: ['demo-user-001', 'ai-assistant'],
    otherUser: DEMO_CONTACTS[2],
    lastMessage: { text: 'How can I assist you today?', timestamp: new Date(Date.now() - 600000), senderId: 'ai-assistant' },
    unreadCount: 0,
  },
  {
    id: 'conv-002',
    participants: ['demo-user-001', 'user-003'],
    otherUser: DEMO_CONTACTS[1],
    lastMessage: { text: 'Did you check out that new framework?', timestamp: new Date(Date.now() - 3600000), senderId: 'demo-user-001' },
    unreadCount: 0,
  },
  {
    id: 'conv-003',
    participants: ['demo-user-001', 'user-004'],
    otherUser: DEMO_CONTACTS[3],
    lastMessage: { text: 'The design looks amazing! 🎨', timestamp: new Date(Date.now() - 86400000), senderId: 'user-004' },
    unreadCount: 1,
  },
  {
    id: 'conv-004',
    participants: ['demo-user-001', 'user-005'],
    otherUser: DEMO_CONTACTS[4],
    lastMessage: { text: 'Let\'s catch up soon!', timestamp: new Date(Date.now() - 172800000), senderId: 'demo-user-001' },
    unreadCount: 0,
  },
];

let msgId = 1;
const mk = (senderId, text, minutesAgo, status = 'read', extra = {}) => ({
  id: `msg-${msgId++}`,
  senderId,
  text,
  timestamp: new Date(Date.now() - minutesAgo * 60000),
  status,
  imageUrl: null,
  isAI: false,
  ...extra,
});

export const DEMO_MESSAGES = {
  'conv-001': [
    mk('user-002', 'Hey! Are you free this weekend? 🎉', 60),
    mk('demo-user-001', 'Hey Zara! Yeah, I should be. What did you have in mind?', 55),
    mk('user-002', 'There\'s an amazing tech meetup downtown. React Native + AI focus 🚀', 50),
    mk('demo-user-001', 'That sounds perfect! I\'ve been diving deep into Expo lately.', 45),
    mk('user-002', 'Same! The new file-based routing in Expo Router is a game changer', 40),
    mk('demo-user-001', 'Absolutely. Combined with Firestore real-time listeners, you can build some insane stuff', 35),
    mk('user-002', 'Speaking of which, have you tried integrating Gemini AI into your apps?', 25),
    mk('demo-user-001', 'Just started! The smart reply feature in this app is powered by it 😄', 20),
    mk('user-002', 'That\'s so cool!! The typing assistant too?', 15),
    mk('demo-user-001', 'Yep! Start typing and watch it suggest the next sentence', 10),
    mk('user-002', 'Sounds great! See you then 🚀', 5, 'delivered'),
  ],
  'conv-ai': [
    mk('ai-assistant', 'Hello! I\'m Aura AI, your intelligent assistant. I can help you draft messages, summarize conversations, answer questions, and much more. How can I assist you today?', 30, 'read', { isAI: true }),
    mk('demo-user-001', 'Can you summarize what machine learning is in simple terms?', 25),
    mk('ai-assistant', 'Machine learning is like teaching a computer by example rather than rules. Instead of writing explicit instructions for every situation, you show the system thousands of examples and it figures out the patterns on its own. Think of it like teaching a child to recognize cats — you don\'t explain whiskers and fur, you just show them lots of cat photos! 🐱', 20, 'read', { isAI: true }),
    mk('demo-user-001', 'That\'s a great explanation! What about deep learning?', 15),
    mk('ai-assistant', 'Deep learning is a specialized subset of machine learning inspired by the human brain. It uses layered networks of mathematical functions (called neural networks) that process data in increasingly abstract ways. Each layer learns different features — the first might detect edges in an image, the next shapes, then objects, then faces. It\'s "deep" because of these many layers. 🧠', 10, 'read', { isAI: true }),
    mk('demo-user-001', 'How can I use AI in my React Native apps?', 5),
    mk('ai-assistant', 'How can I assist you today?', 2, 'read', { isAI: true }),
  ],
  'conv-002': [
    mk('user-003', 'Hey, have you been keeping up with all the new JS frameworks?', 200),
    mk('demo-user-001', 'Haha barely! Which one are you talking about?', 190),
    mk('user-003', 'There\'s a new one called Bun that\'s apparently 3x faster than Node for most tasks', 180),
    mk('demo-user-001', 'Oh I heard about that! The performance benchmarks looked insane', 170),
    mk('user-003', 'Did you check out that new framework?', 60),
  ],
  'conv-003': [
    mk('user-004', 'Alex! I just saw the AuraChat mockups you posted 🔥', 1500),
    mk('demo-user-001', 'Thanks Priya! Spent a lot of time on the design system', 1480),
    mk('user-004', 'The glassmorphism effects are *chef\'s kiss* ✨', 1460),
    mk('demo-user-001', 'I wanted it to feel premium, like something you\'d actually want to use daily', 1440),
    mk('user-004', 'The design looks amazing! 🎨', 1440),
  ],
  'conv-004': [
    mk('user-005', 'Long time no see! How\'s the app coming along?', 2900),
    mk('demo-user-001', 'Really well! Adding AI features now. The Gemini integration is smooth', 2880),
    mk('user-005', 'Sweet! We should catch up and you can demo it for me', 2860),
    mk('demo-user-001', 'Let\'s catch up soon!', 2880),
  ],
};

export const DEMO_SMART_REPLIES = [
  ["Sounds good! 👍", "Tell me more", "Interesting!"],
  ["That's great! 🎉", "I agree", "Let me think about it"],
  ["Sure, no problem!", "When works for you?", "Sounds like a plan 🚀"],
  ["Thanks for sharing!", "I'll check it out", "Really? Tell me more"],
];
