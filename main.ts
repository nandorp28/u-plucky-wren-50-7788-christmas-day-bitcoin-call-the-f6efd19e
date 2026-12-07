import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Christmas Day 2026 Bitcoin call. 775 characters, pure ASCII, no trailing
// newline. Drivers are 7 Dec 2026 figures: BTC ~$47,600 after a $40,833
// weekend low; spot ETF flows Dec 1-4; the Dec 9 Fed meeting; halving
// issuance of 450 BTC/day; a 61.8% retrace of the $59,640-$40,833 crash.
const ENTRY =
  "Bitcoin trades $47,600 on 7 Dec after a $40,833 weekend low, the worst week since June 2022 (-23%, -37% in 30 days). The quantum scare that drove the flush eased on 7 Dec as AI developers said the cryptography is not broken, and negative funding with a crowded short side sets up a squeeze toward $50,000-$53,000. Spot ETFs still bleed: -$1.4B in December's first four sessions, -$6.2B in November, outflows on 22 of 25 sessions since 30 Oct. The Dec 9 Fed meeting, a hike all but certain, caps the rally, and halving supply keeps new issuance at 450 BTC a day. A 61.8% retrace of the $59,640-$40,833 crash lands at $52,456. The call fails if ETFs lose another $1B this week or a daily close breaks $43,079. Christmas Day 2026: $52,500, range $48,000-$56,000, 55% confidence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 800) {
  throw new Error(`entry must be 1-800 characters, got ${ENTRY.length}`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
