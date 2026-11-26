/** Google Maps embed URL (no API key needed) for a search query. */
export function mapEmbedUrl(query) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=m&z=14&output=embed`;
}
