// Checks the content files. Use --release before launch: it also fails on anything not yet approved.
import fs from 'node:fs';
const release = process.argv.includes('--release');
const read = p => JSON.parse(fs.readFileSync(new URL('../content/' + p, import.meta.url), 'utf8'));
const services = read('engineering/services.json'), lines = read('engineering/lines.json');
const industries = read('engineering/industries.json'), map = read('engineering/discipline-map.json').map;
const products = read('manufacturing/products.json'), claims = read('shared/claims.json').claims, company = read('shared/company.json');
const errors = [], open = [];
const slugs = new Set(services.map(s => s.slug)), claimIds = new Set(claims.map(c => c.id)), lineKeys = new Set(lines.map(l => l.key));
const unique = (items, key, label) => { const seen = new Set(); for (const i of items) { if (seen.has(i[key])) errors.push(`${label}: duplicate ${key} "${i[key]}"`); seen.add(i[key]); } };

unique(services, 'path', 'service'); unique(claims, 'id', 'claim');
for (const k of ['title', 'description']) { unique(services, k, 'service'); unique(products, k, 'product'); }
for (const p of [...services, ...products]) {
  if (p.title.length > 60) errors.push(`${p.slug}: title is ${p.title.length} characters (60 max)`);
  if (p.description.length > 155 || p.description.length < 70) errors.push(`${p.slug}: description is ${p.description.length} characters (70 to 155)`);
}
for (const s of services) {
  if (!lineKeys.has(s.line)) errors.push(`${s.slug}: unknown line "${s.line}"`);
  if (s.scope.length < 4) errors.push(`${s.slug}: scope is too thin`);
}
for (const [d, list] of Object.entries(map)) for (const x of list) if (!slugs.has(x)) errors.push(`discipline "${d}": no page "${x}"`);
const mapped = new Set(Object.values(map).flat());
for (const s of services) if (!mapped.has(s.slug)) errors.push(`${s.slug}: not in discipline-map.json`);
for (const i of industries) {
  for (const x of i.services) if (!slugs.has(x)) errors.push(`industry ${i.slug}: no page "${x}"`);
  for (const x of i.proof) if (!claimIds.has(x)) errors.push(`industry ${i.slug}: no claim "${x}"`);
}
for (const p of products) if (!fs.existsSync(new URL('../brand/product-photos/' + p.photo, import.meta.url))) errors.push(`${p.slug}: photo missing`);
const banned = /world[- ]class|cutting[- ]edge|revolutionary|seamless|one[- ]stop|empower|leverag(e|ing)\b/i;
for (const [n, d] of Object.entries({ services, lines, industries, products })) { const m = JSON.stringify(d).match(banned); if (m) errors.push(`${n}: banned wording "${m[0]}"`); }

for (const p of [...services, ...products, ...industries]) if (p.review.status !== 'approved') open.push(`${p.slug}: waiting for ${p.review.reviewer}`);
for (const p of products) for (const s of p.specifications) if (s.status === 'confirm') open.push(`${p.slug}: "${s.name}" not confirmed`);
for (const c of claims) if (c.status === 'confirm') open.push(`claim ${c.id} not confirmed`);
if (JSON.stringify(company).includes('"CONFIRM"')) open.push('company.json has CONFIRM values');

console.log(`${services.length} services, ${industries.length} industries, ${products.length} products, ${claims.length} claims`);
console.log(`${errors.length} errors, ${open.length} items waiting for approval`);
errors.forEach(e => console.log('ERROR ' + e));
if (release) open.forEach(o => console.log('OPEN  ' + o));
process.exit(errors.length || (release && open.length) ? 1 : 0);
