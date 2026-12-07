import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Christmas Day Bitcoin Call v2 — a tight, checkable BTC outlook for
// Christmas Day 2026, built from live figures as of 7 December 2026:
// BTC ~$47,200 (+3.1% in 24h), 24h range $45,508-$48,737, -20% in 7 days,
// -38% in 30 days, ~63% below the $126,080 all-time high.
const entry = `Bitcoin trades near $47,200 on 7 December, up 3.1% in 24 hours after a sharp sell-off: down 20% in a week, 38% in a month, and 63% below its $126,080 all-time high. The bounce off the $45,508 low is real, but it is a relief move inside a heavy decline — the downtrend is not broken.

Into Christmas Day, dip-buyers step in after a 38% monthly fall, while tax-loss selling and holiday de-risking push the other way. The assumption is that dip-buying keeps absorbing the selling; with 18 days to go, the base case is a slow drift higher, not a recovery to the highs.

Falsifiers: a daily close below $45,500 re-opens the lows and breaks the call; a break and hold above $48,700 points to the top of the range.

Christmas Day call: $49,000, range $42,000–$55,000, confidence 50%.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
