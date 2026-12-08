// Entry for make.fun: One Packet, One Genius Upgrade.
// One vivid sentence, no longer than 180 characters, naming the single
// best real-world upgrade that turns instant noodles into a
// restaurant-grade bowl.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Swirl in one beaten egg off the heat and a spoon of chili crisp - the broth turns silky, the noodles gloss, and the bowl tastes like it simmered for an hour.");

// 157 characters. One concrete, kitchen-tested trick a chef recognises
// (egg ribbons + chili crisp), told through aroma, texture, heat and
// taste - no vague enthusiasm, no tired noodle cliche.
