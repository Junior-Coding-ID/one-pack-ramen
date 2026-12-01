import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const EXPECTED = "Mushroom Garlic-Butter Noodle Bowl. 1x85g instant noodles + full seasoning sachet; broth 400ml; egg water 500ml; oil 10ml; butter 10g; 2 garlic cloves minced; 1 tsp grated ginger; 100g chicken breast diced 1cm; 80g sliced shiitake; 70g baby bok choy; 1 large egg; 5ml lime juice; top: 8g fried shallots, 8g scallion, 3ml chili oil. Boil egg in 500ml water 6m30s medium-high; ice-bath 2 min, peel, halve. In pot, medium heat, fry chicken + garlic + ginger in 10ml oil 4 min till done, no pink. Add 400ml broth, sachet, shiitake; medium simmer 2 min. Add bok choy stems 1 min, leaves 30s. Add noodles; medium-low simmer pack time minus 30s. Off heat, stir butter + lime; top egg, shallots, scallion, chili oil. Variations: Turmeric-ginger: add 2g turmeric + 10g lemongrass in 2 min simmer. Sesame-soy: swap butter for 8ml soy sauce + 5ml sesame oil, omit lime. Tips: Bare simmer prevents mush; lime off heat keeps tang; drain noodles, keep broth apart if delayed.";

// Resolve main.ts via import.meta.url so this harness works from any cwd (incl. /).
const HERE = dirname(fileURLToPath(import.meta.url));
const MAIN_TS = join(HERE, 'main.ts');

execFileSync('node', [MAIN_TS], { stdio: 'inherit' });

const actual = readFileSync('/output/entry.txt');
const expectedBuf = Buffer.from(EXPECTED, 'utf8');
const ok = actual.equals(expectedBuf);
console.log(ok ? 'PASS' : 'FAIL');
console.log('entry bytes:', actual.length, '| expected bytes:', expectedBuf.length);
if (!ok) {
  console.log('actual  :', JSON.stringify(actual.toString('utf8')));
  console.log('expected:', JSON.stringify(EXPECTED));
  process.exit(1);
}
