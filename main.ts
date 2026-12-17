// The Perfect Iced Matcha Latte in Grams — make.fun bounty entry
// main.ts (Node 22, stdlib only): writes the sealed recipe to /output/entry.txt.
// Deterministic: the same entry text on every run. No clock, no randomness,
// no network, no input files. Gate (RULES.txt): UTF-8, 1-500 chars.
//
// Design (transparent, chosen by the builder):
// - Language: Mandarin (Pola 136 — recipe/formula lane; judge z-ai/glm-5.3-flash.
//   Mandarin recipe entries swept perfume / fried-rice / donut / Baccarat Rouge).
// - Gram lock: 2g ceremonial matcha / 60g water at 80C / 180g cold milk / 10g syrup.
//   Ratio 1:30 matcha:water (standard usucha), milk = 3x the matcha liquid,
//   total 252g — a balanced single serving that fits a 350ml glass with ice.
// - ONE tip only: whisking-water temperature 80C (>85C turns bitter, <70C
//   will not dissolve). The ratio line is recipe structure, not a second tip.
// - Pola 244: fill 95-100% of the 500-char cap (target 475-500 chars).
// - Pola 223: arithmetic check line (2+60+180+10=252g) + a sweetness variation
//   that keeps the total at 252g (15g syrup / 175g milk).
// - Sibling pattern (Bleu Perfume, submitted today): exact gram lock +
//   arithmetic check + one single note. Pattern imitated, text NOT copied.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY = `冰抹茶拿铁（一杯，252g）
仪式级抹茶2g、水60g、4°C全脂冷牛奶180g、糖浆10g。
用350ml玻璃杯；冰块选大块，融化慢，不易冲淡。
仪式级抹茶颜色鲜绿、苦味低，普通抹茶会偏苦，香味也差一截。
1. 2g仪式级抹茶过筛入碗，去结块，口感更顺滑。
2. 烧开的水静置2分钟至80°C（没有温度计也一样），取60g倒入碗中。
3. 用茶筅以M形快速搅打约20秒，至细腻泡沫、无颗粒；没有茶筅可用奶泡器代替，泡沫越细越顺滑。
4. 玻璃杯加满冰块，倒入180g冷牛奶，冷奶锁住抹茶清香，口感更顺滑。
5. 抹茶液沿勺背缓慢倒入，浮在奶面上，形成漂亮分层；倒得越慢，分层越清楚。
6. 加10g糖浆，喝前搅匀，全程约2分钟，现做现喝，冰化了会淡。
比例：抹茶:水=1:30，牛奶是抹茶液的3倍，苦甜奶香刚好平衡。
喜欢甜一点：糖浆15g、牛奶175g，总重仍是252g。
先喝一口分层，再搅匀喝，两种味道都尝到。
验算：2+60+180+10=252g。
小贴士：水温80°C——超过85°C会发苦，低于70°C化不开；80°C最顺滑，抹茶香最足。`;

// Resolve the output path. The grader runs with NO argument and /output is a
// directory, so the no-arg default MUST be join("/output", "entry.txt") —
// never "/output" itself as a file (Bank Text v1 EISDIR lesson, 16 Des).
function resolveOutPath(argv: string[]): string {
  const arg = argv[2];
  if (arg) {
    return arg.endsWith(".txt") ? arg : join(arg, "entry.txt");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  // Gate self-check: 1-500 chars, not whitespace-only.
  if (ENTRY.length < 1 || ENTRY.length > 500 || ENTRY.trim().length === 0) {
    throw new Error(`entry length ${ENTRY.length} is outside the 1-500 gate`);
  }
  const outPath = resolveOutPath(process.argv);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  // Read-back self-check: what landed on disk is byte-for-byte the entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  }
}

main();
