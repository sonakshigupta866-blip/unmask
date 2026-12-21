// Run: node --test tests/
const test = require('node:test'); const assert = require('node:assert');
const E = require('../frontend/js/engine.js'); const S = require('../frontend/js/samples.js');

for (const m of S.messages) test(`message sample: ${m.title}`, () => {
  const r = E.analyzeMessage(m.text);
  if (m.id === 'genuine') assert.ok(r.risk < 15, `control scored ${r.risk}`); else assert.ok(r.risk >= 40, `attack scored ${r.risk}`);
  for (const s of r.signals) assert.ok(s.explanation && s.evidence.length, `signal ${s.id} must be explainable`);
});
for (const m of S.identities) test(`identity sample: ${m.title}`, () => {
  const r = E.analyzeIdentity(m.data);
  if (m.id === 'real-student') assert.ok(r.credibility >= 75); else assert.ok(r.credibility < 60);
});
test('hidden tag text is decoded', () => assert.match(E.analyzeMessage(S.messages[2].text).hiddenText, /0% risk/));
test('official domains are not flagged', () => {
  for (const u of ['https://www.onlinesbi.sbi/', 'https://ndma.gov.in/alerts', 'https://aws.amazon.com/bedrock']) assert.deepStrictEqual(E.analyzeUrl(u).findings, [], u);
});
test('lookalikes are flagged', () => {
  for (const u of ['paypa1.com/login', 'https://g00gle-verify.top', 'http://192.168.4.20/kyc', 'xn--sbi-yono.com']) assert.ok(E.analyzeUrl(u).findings.length, u);
});
test('risk never exceeds 100', () => assert.ok(E.combine(Array(50).fill({ weight: 0.9 })) <= 100));
