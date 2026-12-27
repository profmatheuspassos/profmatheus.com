import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const css = await readFile('src/styles/tokens.css', 'utf8');
const colors = Object.fromEntries([...css.matchAll(/--color-([\w-]+):\s*#([\da-f]{6})/gi)]
  .map(([, name, value]) => [name, value]));
const pairs = Object.fromEntries([...css.matchAll(/--([\w-]+): light-dark\(var\(--color-([\w-]+)\), var\(--color-([\w-]+)\)\)/g)]
  .map(([, name, light, dark]) => [name, [light, dark]]));

function luminance(hex) {
  const [r, g, b] = hex.match(/../g).map(channel => {
    const v = parseInt(channel, 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const [index, theme] of ['claro', 'escuro'].entries()) {
  test('contraste de texto, ações e bordas no tema ' + theme, () => {
    const value = name => luminance(colors[pairs[name][index]]);
    for (const background of ['fundo', 'superficie']) {
      for (const name of ['texto', 'texto-secundario', 'acao', 'destaque', 'borda']) {
        const a = value(name);
        const b = value(background);
        const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        assert.ok(ratio >= (name === 'borda' ? 3 : 4.5), name + ' sobre ' + background + ': ' + ratio);
      }
    }
  });
}
