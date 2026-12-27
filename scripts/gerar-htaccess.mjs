import { writeFile } from 'node:fs/promises';
import { renderHtaccess } from './htaccess.mjs';

await writeFile('dist/.htaccess', await renderHtaccess('dist'));
console.log('dist/.htaccess gerado.');
