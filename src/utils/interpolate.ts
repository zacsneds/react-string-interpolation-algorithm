/**
 * String interpolation function that substitutes dictionary values into token placeholders.
 * Tokens are delimited by square brackets: [tokenName]
 * Double brackets are treated as escape sequences: [[ becomes [ and ]] becomes ]
 * 
 * @param template - The template string containing tokens to interpolate
 * @param values - Dictionary of key-value pairs for token substitution
 * @returns The interpolated string with tokens replaced by their values
 */
export function interpolate(template: string, values: Record<string, string>): string {
  return template.replace(/\[\[|\]\]|\[([^\]]*)\]/g, (match) => {
    if (match === '[[') return '[';
    if (match === ']]') return ']';
    const key = match.slice(1, -1);
    return values[key] ?? match;
  });
}
