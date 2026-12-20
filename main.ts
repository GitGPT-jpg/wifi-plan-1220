import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER =
  "When the Wi-Fi dies mid-call, our backup plan kicks in: hotspot from the bathroom (best signal in the house), ";

const PUNCH =
  "narrate everyone's frozen face like sports commentary, and blame Mercury retrograde before touching the router.";

const entry = OPENER + PUNCH;

function validate(text: string): void {
  if (text.length > 240) {
    throw new Error(`entry too long: ${text.length} > 240 chars`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text || text.length === 0) {
    throw new Error("entry must be non-empty with no surrounding whitespace");
  }
  if (/https?:\/\/|www\.|@\w/.test(text)) {
    throw new Error("entry must contain no links or account names");
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
