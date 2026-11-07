import { expect, test } from 'bun:test';
import { originCheck } from './origins';

const base = { WEB_ORIGIN: 'http://localhost:3000', API_ORIGIN: 'http://localhost:4000' };

test('le site et l’API sont toujours acceptés', () => {
  const allowed = originCheck({ ...base, NODE_ENV: 'production' });
  expect(allowed('http://localhost:3000')).toBe(true);
  expect(allowed('http://localhost:4000')).toBe(true);
  expect(allowed(undefined)).toBe(false);
});

test('réseau local : en développement seulement, sur le port du site', () => {
  const dev = originCheck({ ...base, NODE_ENV: 'development' });
  expect(dev('http://192.168.1.54:3000')).toBe(true);
  expect(dev('http://10.0.0.7:3000')).toBe(true);
  expect(dev('http://172.20.1.2:3000')).toBe(true);
  expect(dev('http://192.168.1.54:5000')).toBe(false);
  expect(dev('http://172.40.1.2:3000')).toBe(false);
  expect(dev('https://evil.example:3000')).toBe(false);
  expect(dev('http://192.168.1.54.evil.example:3000')).toBe(false);

  const prod = originCheck({ ...base, NODE_ENV: 'production' });
  const inTests = originCheck({ ...base, NODE_ENV: 'test' });
  expect(prod('http://192.168.1.54:3000')).toBe(false);
  expect(inTests('http://192.168.1.54:3000')).toBe(false);
});
