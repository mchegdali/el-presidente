'use client';

import { RuntimeLoader } from '@rive-app/react-canvas';

// Un seul fichier Rive pour tout le site (source : apps/web/rive/presidente, construit dans
// public/rive/presidente.riv). Ses octets sont téléchargés une fois ; chaque canevas en reçoit
// une copie, qu'il lit pour son propre compte.
export const RIVE_SRC = '/rive/presidente.riv';

let configured = false;
let bytes: Promise<ArrayBuffer> | null = null;

/** Le moteur WebAssembly est servi par le site lui-même (CSP : aucun CDN tiers). */
function configure() {
  if (configured) return;
  configured = true;
  RuntimeLoader.setWasmUrl('/rive/rive.wasm');
  RuntimeLoader.setWasmFallbackUrl('/rive/rive_fallback.wasm');
  RuntimeLoader.setWasmThreadsUrl(null);
}

export function loadRiveBytes(): Promise<ArrayBuffer> {
  configure();
  bytes ??= fetch(RIVE_SRC)
    .then((r) => {
      if (!r.ok) throw new Error(`Rive : ${r.status}`);
      return r.arrayBuffer();
    })
    .catch((e: unknown) => {
      bytes = null;
      throw e;
    });
  return bytes;
}

/** `#RRGGBB` → entier ARGB opaque, la forme qu'attend une couleur du modèle de vue. */
export const argb = (hex: string) => (0xff000000 | Number.parseInt(hex.replace('#', ''), 16)) >>> 0;
