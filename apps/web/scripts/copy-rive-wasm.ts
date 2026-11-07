// Copie le moteur Rive (WebAssembly) dans public/rive, pour le servir depuis le site :
// la CSP n'autorise aucun CDN tiers. La version suit celle du paquet installé.
import { copyFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const react = dirname(require.resolve('@rive-app/react-canvas/package.json'));
const canvas = dirname(require.resolve('@rive-app/canvas/package.json', { paths: [react] }));
const out = join(import.meta.dir, '..', 'public', 'rive');
mkdirSync(out, { recursive: true });
for (const f of ['rive.wasm', 'rive_fallback.wasm']) copyFileSync(join(canvas, f), join(out, f));
