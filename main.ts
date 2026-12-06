// One pick, one reason, one line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Gold: central banks buy what no committee can print, while Bitcoin's crash shows its volatility still decides the year.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
