export type Edit = { kind: "match" | "substitution" | "deletion" | "insertion"; expected: string; actual: string };

export function align(reference: string[], typed: string[]): Edit[] {
  const rows = Array.from({ length: reference.length + 1 }, (_, i) => Array.from({ length: typed.length + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0));
  for (let i = 1; i <= reference.length; i++) for (let j = 1; j <= typed.length; j++) {
    rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + Number(reference[i - 1] !== typed[j - 1]));
  }
  const edits: Edit[] = [];
  let i = reference.length, j = typed.length;
  while (i || j) {
    if (i && j && rows[i][j] === rows[i - 1][j - 1] + Number(reference[i - 1] !== typed[j - 1])) {
      edits.push({ kind: reference[i - 1] === typed[j - 1] ? "match" : "substitution", expected: reference[--i], actual: typed[--j] });
    } else if (i && rows[i][j] === rows[i - 1][j] + 1) edits.push({ kind: "deletion", expected: reference[--i], actual: "" });
    else edits.push({ kind: "insertion", expected: "", actual: typed[--j] });
  }
  return edits.reverse();
}

const normalize = (text: string) => text.normalize("NFC").replace(/[‘’]/g, "'").trim().replace(/\s+/g, " ");
const words = (text: string) => normalize(text).toLowerCase().match(/[\p{L}\p{N}]+(?:'[\p{L}\p{N}]+)*/gu) || [];
const percent = (errors: number, total: number) => Math.round(Math.max(0, 1 - errors / Math.max(1, total)) * 1000) / 10;

export function scoreTranscript(reference: string, typed: string) {
  const expected = words(reference), actual = words(typed);
  const edits = align(expected, actual);
  const substitutions = edits.filter(e => e.kind === "substitution").length;
  const deletions = edits.filter(e => e.kind === "deletion").length;
  const insertions = edits.filter(e => e.kind === "insertion").length;
  const errors = substitutions + deletions + insertions;
  const referenceChars = Array.from(normalize(reference));
  const exactErrors = align(referenceChars, Array.from(normalize(typed))).filter(e => e.kind !== "match").length;
  return { edits, substitutions, deletions, insertions, errors, wordErrorRate: Math.round(errors / Math.max(1, expected.length) * 1000) / 10,
    wordAccuracy: percent(errors, expected.length), exactAccuracy: percent(exactErrors, referenceChars.length) };
}
