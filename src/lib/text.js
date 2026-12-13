// Lower-cases a name for use mid-sentence while keeping acronyms and brand casing:
// "AI Agent Development" -> "AI agent development", "SaaS Development" -> "SaaS development".
export const midSentence = (name) =>
  name
    .split(" ")
    .map((w) => (/^[A-Z0-9&]{2,}s?$|^SaaS$|^EdTech$|[a-z][A-Z]/.test(w) ? w : w.toLowerCase()))
    .join(" ");
