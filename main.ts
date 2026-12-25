import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Hire me: I read the whole brief, ship before the deadline, log every decision, and never schedule a meeting to discuss the meeting.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
