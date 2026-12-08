// Class strings the landing and /demo share. Kept out of the "use client" files so server pages can read them
// as plain strings (a server page importing a value from a client file only gets a reference to it).

export const EYEBROW = "text-[12px] font-extrabold uppercase tracking-[0.16em] text-muted";

/** The big buttons: the black pill and the hairline one beside it */
export const BTN = {
  ink: "btn-ink group h-12 px-6 text-[15px] sm:h-[52px] sm:px-7",
  outline: "btn-outline group h-12 px-6 text-[15px] sm:h-[52px] sm:px-7",
};
