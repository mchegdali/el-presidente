import type { Env } from './env';

/**
 * Origines autorisées à appeler l'API : le site et l'API elle-même. En développement
 * seulement, aussi le site servi depuis une adresse du réseau local (192.168.x.x, 10.x.x.x,
 * 172.16-31.x.x) sur le même port, pour jouer depuis un téléphone branché sur le même Wi-Fi.
 */
export function originCheck(env: Pick<Env, 'WEB_ORIGIN' | 'API_ORIGIN' | 'NODE_ENV'>) {
  const exact = new Set([env.WEB_ORIGIN, env.API_ORIGIN]);
  const port = new URL(env.WEB_ORIGIN).port;
  const lan =
    env.NODE_ENV === 'development'
      ? new RegExp(
          String.raw`^http://(localhost|127\.0\.0\.1|10(\.\d{1,3}){3}|192\.168(\.\d{1,3}){2}|172\.(1[6-9]|2\d|3[01])(\.\d{1,3}){2})` +
            (port ? `:${port}` : '') +
            '$',
        )
      : null;
  return (origin: string | null | undefined): origin is string =>
    typeof origin === 'string' && (exact.has(origin) || (lan?.test(origin) ?? false));
}
