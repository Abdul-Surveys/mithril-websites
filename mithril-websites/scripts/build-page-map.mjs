// Writes seo/page-map.csv from the content files, so titles and addresses never drift apart.
import fs from 'node:fs';
const read = p => JSON.parse(fs.readFileSync(new URL('../content/' + p, import.meta.url), 'utf8'));
const q = v => /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
const E = 'engineering', M = 'manufacturing', rows = [['site', 'path', 'type', 'title', 'topic', 'reader_intent']];
const add = (...r) => rows.push(r);
add('gateway', '/', 'gateway', 'Mithril Technologies', 'Mithril Technologies', 'Find the right company');
add(E, '/', 'home', 'Mithril Engineering | Integrity, Safety, Software and AI', 'industrial engineering and transformation company, Egypt', 'Understand and trust');
for (const l of read('engineering/lines.json')) add(E, l.path, 'line', `${l.name} | Mithril`, l.name, 'Compare services');
for (const s of read('engineering/services.json')) add(E, s.path, s.line === 'software' ? 'software' : 'service', s.title, s.primary_topic, s.line === 'software' ? 'Compare software, ask for a demo' : 'Find a provider for this work');
add(E, '/industries/', 'hub', 'Industries We Serve | Mithril Engineering', 'industrial sectors', 'Check fit');
for (const i of read('engineering/industries.json')) add(E, i.path, 'industry', `${i.name} | Mithril Engineering`, `integrity, safety and reliability services for ${i.name.toLowerCase()}`, 'Check sector experience');
for (const [p, t, k, n] of [['/projects/', 'Projects | Mithril Engineering', 'track record', 'Verify'], ['/about/', 'About Mithril Engineering', 'company, people, ISO 9001', 'Verify'], ['/ai-native/', 'AI-Native Product, Coming Soon | Mithril', 'coming product', 'Register interest'], ['/insights/', 'Engineering Insights | Mithril', 'technical articles', 'Learn'], ['/contact/', 'Talk to an Engineer | Mithril Engineering', 'contact', 'Enquire'], ['/privacy/', 'Privacy | Mithril Engineering', 'privacy', 'Check']]) add(E, p, 'page', t, k, n);
add(M, '/', 'home', 'Corrosion Monitoring Equipment, Egypt | Mithril', 'corrosion monitoring equipment manufacturer Egypt', 'Find a supplier');
add(M, '/products/', 'hub', 'Corrosion Monitoring Products | Mithril', 'corrosion monitoring products', 'Browse the range');
for (const p of read('manufacturing/products.json')) add(M, p.path, 'product', p.title, p.search_topics.join('; '), 'Check the specification and get a quote');
for (const [p, t, k, n] of [['/how-coupon-monitoring-works/', 'How Corrosion Coupon Monitoring Works | Mithril', 'corrosion coupon monitoring, corrosion rate calculation', 'Learn'], ['/specifications/', 'Specifications and Materials | Mithril Manufacturing', '2 inch access system, coupon materials', 'Check fit'], ['/gcc-supply/', 'Supply to the GCC | Mithril Manufacturing', 'corrosion coupons supplier Saudi Arabia, UAE, Kuwait, Qatar, Oman, Bahrain', 'Check delivery and terms'], ['/about/', 'About Mithril Manufacturing', 'manufacturer, made in Egypt, ISO 9001', 'Verify'], ['/quote/', 'Get a Quote | Mithril Manufacturing', 'quote', 'Enquire'], ['/contact/', 'Contact Mithril Manufacturing', 'contact', 'Enquire'], ['/privacy/', 'Privacy | Mithril Manufacturing', 'privacy', 'Check']]) add(M, p, 'page', t, k, n);
const seen = new Set(), titles = new Set();
for (const r of rows.slice(1)) { const a = r[0] + r[1], t = r[0] + r[3]; if (seen.has(a) || titles.has(t) || r[3].length > 60) { console.error('Problem row:', r[0], r[1], r[3], r[3].length); process.exitCode = 1; } seen.add(a); titles.add(t); }
fs.writeFileSync(new URL('../seo/page-map.csv', import.meta.url), rows.map(r => r.map(q).join(',')).join('\n') + '\n');
console.log(rows.length - 1, 'pages');
