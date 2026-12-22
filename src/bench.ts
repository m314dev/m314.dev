// The benchmark numbers on the home page, read from the table in m314dl's own README
// (src/content/docs/m314dl.md), so `npm run sync-docs` updates both at once.
import md from './content/docs/m314dl.md?raw';

const table = md.match(/^\| Case \|.*\n\|[-| ]+\n((?:\|.*\n)+)/m);
if (!table) throw new Error('no benchmark table in src/content/docs/m314dl.md');

const cells = (row: string) => row.split('|').slice(1, -1).map((c) => c.replace(/\*/g, '').trim());
export const tools = cells(table[0].split('\n')[0]).slice(1); // m314dl first
export const cases = table[1].trim().split('\n').map(cells).map(([name, ...times]) => ({ name, times: times.map(parseFloat) }));
export const wins = cases.filter(({ times: [ours, ...rest] }) => ours < Math.min(...rest)).length;

const cenc = cases.find((c) => c.name.includes('CENC'));
if (!cenc || cenc.times.some(Number.isNaN)) throw new Error('no DASH CENC row in the benchmark table');
export const dashCenc = cenc;
