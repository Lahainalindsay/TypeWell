// Reproducible bundled synthetic speech; requires FFmpeg built with libflite.
import { readFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const source = readFileSync("src/features/transcription/clips.ts", "utf8");
mkdirSync("public/audio/transcription", { recursive: true });
for (const match of source.matchAll(/id: "([a-z-]+)".*?transcript: "([^"]+)"/g)) {
  const [, id, text] = match;
  if (/[':\\]/.test(text)) throw new Error("Update filter escaping before adding special punctuation.");
  execFileSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", `flite=text='${text}':voice=slt`, "-af", "loudnorm=I=-18:TP=-2:LRA=7", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "64k", `public/audio/transcription/${id}.mp3`]);
  console.log(`Generated ${id}.mp3`);
}
