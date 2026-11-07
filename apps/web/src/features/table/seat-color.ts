// Couleur d'une place à la table (jetons --seat-0 … --seat-7 de globals.css).
export const seatColor = (seat: number) => `var(--seat-${((seat % 8) + 8) % 8})`;

/** Initiales pour une pastille : « Pancho Villa » → « PV », « lupita » → « LU ». */
export function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  const letters = words.length > 1 ? words[0]!.charAt(0) + words[1]!.charAt(0) : words[0]!.slice(0, 2);
  return letters.toUpperCase();
}
