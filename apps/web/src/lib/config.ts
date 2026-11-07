const CONFIGURED = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

/**
 * URL publique de l'API (Hetzner). En développement, quand le site est ouvert depuis une
 * autre machine du réseau local (téléphone sur le même Wi-Fi), « localhost » désignerait le
 * téléphone : l'API est alors cherchée sur la machine qui sert le site.
 */
export const API_URL =
  typeof window !== 'undefined' &&
  process.env.NODE_ENV === 'development' &&
  new URL(CONFIGURED).hostname === 'localhost' &&
  window.location.hostname !== 'localhost'
    ? CONFIGURED.replace('localhost', window.location.hostname)
    : CONFIGURED;
export const API_WS_URL = API_URL.replace(/^http/, 'ws');
