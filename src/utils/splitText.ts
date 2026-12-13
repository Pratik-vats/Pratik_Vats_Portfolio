/**
 * Split text into individual characters or words wrapped in spans
 * for GSAP character-level or word-level animation.
 */
export function splitTextToChars(text: string): string[] {
  return text.split("");
}

export function splitTextToWords(text: string): string[] {
  return text.split(" ");
}
