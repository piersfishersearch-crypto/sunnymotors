import { LINKS } from '../data/links';

export function buildWhatsAppUrl(
  fields: Record<string, string | undefined>,
  heading = 'Hello Sunny Motors Lekki'
): string {
  const lines = [heading];

  for (const [label, value] of Object.entries(fields)) {
    const trimmed = value?.trim();
    if (trimmed) {
      lines.push(`${label}: ${trimmed}`);
    }
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `${LINKS.whatsapp}?text=${encoded}`;
}
