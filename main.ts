// Writes a four-line game pitch to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Night Stamp\nYou are the only clerk at a foggy border kiosk, and every passport is almost legal.\nIn the first thirty seconds you drag a stamp, check the ink color against tonight's rule slip, and approve or refuse a traveler before the line piles up.\nEach night the rule slip changes, returning faces carry new stamps, and a quiet smuggler learns from every refusal, so no two shifts use the same tells.");
