/** Starts a line of text with a capital letter. */
export const capitalized = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Keeps a "·" on the line it follows, so a wrapped title never starts with a dot. */
export const withDots = (text: string) => text.replaceAll(" · ", "\u00a0· ");
