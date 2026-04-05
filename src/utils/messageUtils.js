// Message utility functions

export function isImageMessage(message) {
  return !!message?.imageUrl;
}

export function truncateText(text, maxLength = 50) {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
}

export function detectLinks(text) {
  if (!text) return [];
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const matches = [];
  let match;
  while ((match = urlRegex.exec(text)) !== null) {
    matches.push({ url: match[1], index: match.index, length: match[1].length });
  }
  return matches;
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getMessagePreview(message) {
  if (!message) return '';
  if (message.imageUrl) return '📷 Photo';
  return truncateText(message.text, 45);
}

export function sortByTimestamp(messages) {
  return [...messages].sort((a, b) => {
    const ta = a.timestamp?.toDate ? a.timestamp.toDate() : new Date(a.timestamp);
    const tb = b.timestamp?.toDate ? b.timestamp.toDate() : new Date(b.timestamp);
    return ta - tb;
  });
}
