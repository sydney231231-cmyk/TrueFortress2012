// Turns the small markdown subset used in the revert data into safe HTML.
// Everything is escaped first, so data text can never inject markup.
const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const inline = (value: string) =>
  escape(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*\(([^)]+)\)\*/g, '<em class="approx">($1)</em>')
    .replace(/\[([^\]]+)\]/g, '<span class="when">$1</span>');

export type Note = string | { text: string; children?: Note[] };
