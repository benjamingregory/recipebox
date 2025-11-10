/**
 * Parse multi-line text into an array of trimmed, non-empty lines
 * @param text - Text with newline-separated items
 * @returns Array of trimmed, non-empty strings
 */
export function parseLines(text: string): string[] {
  return text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);
}

/**
 * Format minutes into a human-readable time string
 * @param minutes - Total minutes
 * @returns Formatted string like "45m" or "1h 30m"
 */
export function formatTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}