/* Unmask — UI controller */
(function () {
  'use strict';
  const E = window.UnmaskEngine, F = window.UnmaskForensics, S = window.UnmaskSamples;
  const API = ((window.UNMASK_CONFIG || {}).apiUrl || '').replace(/\/+$/, '');
  const $ = (sel, el = document) => el.querySelector(sel);
  let aiOnline = false;

  // ---------- utils ----------
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const levelColor = l => `var(--${l})`;
  const levelOf = risk => E.verdictFor(risk).level;

  async function callApi(task, payload) {
    if (!API) return null;
    const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 35000);
    try {
      const r = await fetch(API + '/analyze', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ task, ...payload }), signal: ctrl.signal });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`);
      return data;
    } finally { clearTimeout(t); }
  }

  async function checkHealth() {
    const el = $('#status');
    if (!API) { el.className = 'status local'; $('.txt', el).textContent = 'In-browser engine · private, nothing uploaded'; return; }
    try {
      const r = await fetch(API + '/health'); const d = await r.json();
      aiOnline = !!d.ok; el.className = 'status ok'; $('.txt', el).textContent = `AI online · ${d.model}`;
    } catch { el.className = 'status local'; $('.txt', el).textContent = 'Cloud AI unreachable — in-browser engine active'; }
  }

  /** Blend rule engine and AI: leans toward the more cautious score, never hides disagreement. */
  function fuse(local, ai) {
    if (ai == null || Number.isNaN(ai)) return local;
    return Math.round(Math.max(local, ai) * 0.6 + Math.min(local, ai) * 0.4);
  }

  // ---------- render helpers ----------
  function verdictBlock({ value, unit, level, label, sub, pills = [] }) {
    return `<div class="verdict level-${level}">
      <div class="gauge level-${level}" style="--v:${value}" role="img" aria-label="${esc(unit)} ${value} out of 100"><b>${value}</b><small>${esc(unit)}</small></div>
      <div><p class="vlabel">${esc(label)}</p>${sub ? `<p class="vsub">${esc(sub)}</p>` : ''}
        <div class="scores">${pills.map(p => `<span class="pill">${esc(p[0])} <b>${esc(p[1])}</b></span>`).join('')}</div></div></div>`;
  }

  function signalsBlock(signals, title = 'Why — evidence from the explainable engine') {
    if (!signals.length) return `<h3>${esc(title)}</h3><p class="vsub">No deception signals fired.</p>`;
    return `<h3>${esc(title)}</h3><ul class="signals">${signals.map(s => {
      const lvl = s.weight >= 0.45 ? 'high' : s.weight >= 0.25 ? 'medium' : 'low';
      return `<li class="signal" style="--c:${levelColor(lvl)}"><header><strong>${esc(s.label)}<span class="cat">${esc(s.category || '')}</span></strong>
        <span class="w">+${Math.round(s.weight * 100)} weight</span></header>
        <div class="ev">${(s.evidence || []).map(e => `<code>${esc(e)}</code>`).join('')}</div>
        <p>${esc(s.explanation)}</p><div class="bar"><i style="width:${Math.round(s.weight * 100)}%"></i></div></li>`;
    }).join('')}</ul>`;
  }

  function aiList(items, fmt) { return items && items.length ? `<ul>${items.map(fmt).join('')}</ul>` : ''; }
  const tacticLi = t => `<li><b>${esc(t.name)}</b>${t.evidence ? ` — <code>${esc(t.evidence)}</code>` : ''}${t.why ? `<br><span class="vsub">${esc(t.why)}</span>` : ''}</li>`;
  const loadingAi = () => `<div class="ai" id="ai-slot"><div class="loading"><span class="spin"></span>Asking Amazon Bedrock for a second opinion…</div></div>`;
  const aiError = e => `<div class="alert err">AI second opinion unavailable: ${esc(e.message || e)}. The local explainable result above still stands.</div>`;
  const metaLine = m => m ? `<p class="src">${esc(m.model)} · ${m.latency_ms} ms${m.input_tokens ? ` · ${m.input_tokens}+${m.output_tokens} tokens` : ''}</p>` : '';

  /** Render text with highlights and visible markers for hidden characters. */
  function renderText(text, highlights) {
    const marks = new Map(); for (const h of highlights) marks.set(h.start, h);
    let out = '', open = null;
    for (let i = 0; i < text.length;) {
      if (open && i >= open.end) { out += '</mark>'; open = null; }
      if (!open && marks.has(i)) { open = marks.get(i); out += `<mark title="${esc(open.ids.join(', '))}">`; }
      const cp = text.codePointAt(i); const ch = String.fromCodePoint(cp); const len = ch.length;
      const revealed = E.revealHidden(ch);
      out += revealed !== ch ? `<span class="hid" title="hidden character">${esc(revealed.replace(/[⟦⟧]/g, ''))}</span>` : esc(ch);
      i += len;
    }
    if (open) out += '</mark>';
    return out;
  }

  // ---------- tabs ----------
  const tabs = [...document.querySelectorAll('[role=tab]')];
  function selectTab(t) {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    t.focus(); history.replaceState(null, '', '#' + t.id.replace('tab-', ''));
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length]);
      if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  });
  const initial = tabs.find(t => '#' + t.id.replace('tab-', '') === location.hash);
  if (initial) selectTab(initial);

  // ---------- MESSAGE ----------
  const msgOut = $('#msg-out');
  S.messages.forEach(m => {
    const b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.title = m.technique; b.textContent = m.title;
    b.onclick = () => { $('#msg-text').value = m.text; runMessage(); };
    $('#msg-samples').appendChild(b);
  });
  $('#msg-run').onclick = runMessage;
  $('#msg-text').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) runMessage(); });

  async function runMessage() {
    const text = $('#msg-text').value;
    if (!text.trim()) { $('#msg-text').focus(); return; }
    const r = E.analyzeMessage(text);
    const draw = (ai, aiState) => {
      const aiRisk = ai?.ai?.risk;
      const final = fuse(r.risk, aiRisk);
      const v = E.verdictFor(final);
      msgOut.classList.add('filled');
      msgOut.innerHTML = verdictBlock({
        value: final, unit: 'RISK', level: v.level, label: v.label,
        sub: `${r.signals.length} signal(s) · ${r.stats.links} link(s) · ${r.stats.hiddenChars} hidden char(s)`,
        pills: [['Rule engine', r.risk], ...(aiRisk != null ? [['Bedrock AI', aiRisk]] : [])],
      }) +
        (r.hiddenText ? `<div class="alert"><b>Hidden message decoded:</b> <code>${esc(r.hiddenText)}</code><br>This text is invisible on screen but readable by AI systems.</div>` : '') +
        `<h3>Message with evidence highlighted</h3><div class="textview">${renderText(text, r.highlights)}</div>` +
        signalsBlock(r.signals) + `<h3>AI analysis</h3>` + aiState;
    };
    draw(null, API ? loadingAi() : `<p class="vsub">Analysed entirely in your browser — your message never leaves your device. (Optional cloud LLM second opinion: see README.)</p>`);
    if (!API) return;
    try {
      const res = await callApi('message', { text, revealed: r.revealed, signals: r.signals });
      const a = res.ai || {};
      draw(res, `<div class="ai"><p><b>${esc((a.category || '').toUpperCase())}</b> ${esc(a.summary || '')}</p>
        ${aiList(a.tactics, tacticLi)}${a.advice?.length ? '<h3>What to do</h3>' + aiList(a.advice, x => `<li>${esc(x)}</li>`) : ''}
        ${a.verify_with?.length ? '<h3>Verify with</h3>' + aiList(a.verify_with, x => `<li>${esc(x)}</li>`) : ''}${metaLine(res.meta)}</div>`);
    } catch (e) { draw(null, aiError(e)); }
  }

  // ---------- IDENTITY ----------
  const idOut = $('#id-out'), idForm = $('#id-form');
  S.identities.forEach(s => {
    const b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.title = s.technique; b.textContent = s.title;
    b.onclick = () => { fillForm(s.data); runIdentity(); };
    $('#id-samples').appendChild(b);
  });
  function fillForm(d) {
    for (const el of idForm.elements) {
      if (!el.name || el.type === 'file') continue;
      if (el.type === 'checkbox') el.checked = !!d[el.name]; else el.value = d[el.name] ?? '';
    }
    idForm.elements.photo.value = '';
  }
  function readForm() {
    const p = {};
    for (const el of idForm.elements) { if (!el.name || el.type === 'file') continue; p[el.name] = el.type === 'checkbox' ? el.checked : el.value; }
    return p;
  }
  $('#id-run').onclick = runIdentity;

  async function runIdentity() {
    const p = readForm(); const photo = idForm.elements.photo.files[0];
    const r = E.analyzeIdentity(p);
    const extra = [];
    const draw = (res, aiState) => {
      const aiCred = res?.ai?.credibility;
      const finalRisk = fuse(100 - r.credibility, aiCred != null ? 100 - aiCred : null);
      const cred = 100 - finalRisk;
      const lvl = cred >= 75 ? 'clean' : cred >= 50 ? 'low' : cred >= 30 ? 'medium' : 'high';
      const label = { clean: 'Credible', low: 'Unverified — use caution', medium: 'Low credibility', high: 'Likely fake / impersonation' }[lvl];
      idOut.classList.add('filled');
      idOut.innerHTML = verdictBlock({ value: cred, unit: 'CREDIBILITY', level: lvl, label, sub: `${r.signals.length + extra.length} red flag(s) · ${r.positives.length} green flag(s)`,
        pills: [['Rule engine', r.credibility], ...(aiCred != null ? [['Bedrock AI', aiCred]] : [])] }) +
        signalsBlock([...extra, ...r.signals], 'Red flags') +
        (r.positives.length ? `<h3>Green flags</h3><ul class="kv">${r.positives.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '') +
        `<h3>AI analysis</h3>` + aiState;
    };
    draw(null, API ? loadingAi() : `<p class="vsub">Scored entirely in your browser. (Optional cloud AI photo checks: see README.)</p>`);
    if (!API) return;
    try {
      const photoB64 = photo ? await F.toUploadJpeg(photo, 900) : null;
      const res = await callApi('identity', { profile: p, signals: r.signals, photo: photoB64 });
      for (const c of res.rekognition?.celebrities || []) {
        if (!c.matches_claimed_name) extra.push({ id: 'celeb', category: 'photo', label: 'Profile photo belongs to a public figure', weight: 0.6,
          evidence: [`Rekognition: ${c.name} (${c.confidence}% match)`], explanation: 'The photo matches a well-known person whose name differs from the account name — a strong sign of a stolen photo / impersonation.' });
      }
      if (res.rekognition && res.rekognition.faces === 0 && photo) extra.push({ id: 'noface', category: 'photo', label: 'No human face in profile photo', weight: 0.1, evidence: ['Rekognition found 0 faces'], explanation: 'Logos or stock images instead of a face are common on fake "official" accounts.' });
      if (extra.length) { r.signals.push(...extra.splice(0)); r.risk = E.combine(r.signals); r.credibility = Math.max(0, Math.min(100, 100 - r.risk + Math.min(15, r.positives.length * 5))); }
      const a = res.ai || {};
      draw(res, `<div class="ai"><p>${esc(a.summary || '')}</p>${aiList(a.red_flags, tacticLi)}
        ${a.green_flags?.length ? '<h3>Looks genuine because</h3>' + aiList(a.green_flags, x => `<li>${esc(x)}</li>`) : ''}
        ${a.how_to_verify?.length ? '<h3>How to verify</h3>' + aiList(a.how_to_verify, x => `<li>${esc(x)}</li>`) : ''}${metaLine(res.meta)}</div>`);
    } catch (e) { draw(null, aiError(e)); }
  }

  // ---------- IMAGE ----------
  const imgOut = $('#img-out'), imgFile = $('#img-file'), drop = $('#img-drop');
  let currentFile = null;
  function setFile(f) { currentFile = f; $('#img-run').disabled = !f; drop.querySelector('span').textContent = f ? `Selected: ${f.name} (${Math.round(f.size / 1024)} KB)` : 'Drop an image here or choose a file'; }
  imgFile.onchange = () => setFile(imgFile.files[0]);
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', e => { const f = e.dataTransfer.files[0]; if (f && f.type.startsWith('image/')) setFile(f); });
  S.images.forEach(s => {
    const b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.title = s.technique; b.textContent = s.title;
    b.onclick = async () => {
      const blob = await (await fetch(s.src)).blob();
      setFile(new File([blob], s.src.split('/').pop(), { type: 'image/jpeg' }));
      if (s.id === 'spliced') $('#img-caption').value = 'LIVE: Dam burst warning sign put up in the city centre — evacuate now!';
      runImage();
    };
    $('#img-samples').appendChild(b);
  });
  $('#img-run').onclick = runImage;

  async function runImage() {
    if (!currentFile) return;
    imgOut.classList.add('filled');
    imgOut.innerHTML = `<div class="loading"><span class="spin"></span>Running Error Level Analysis and metadata forensics…</div>`;
    let r;
    try { r = await F.analyzeImageFile(currentFile); }
    catch (e) { imgOut.innerHTML = `<div class="alert err">Could not read this image: ${esc(e.message || e)}</div>`; return; }
    const extra = [];
    const draw = (res, aiState) => {
      const sig = [...r.signals, ...extra].sort((a, b) => b.weight - a.weight);
      const local = E.combine(sig);
      const aiRisk = res?.ai?.manipulation_risk;
      const final = fuse(local, aiRisk);
      const v = F.imageVerdict(final);
      imgOut.innerHTML = verdictBlock({ value: final, unit: 'RISK', level: v.level, label: v.label,
        sub: `${r.file.name} · ${r.dims.w}×${r.dims.h} · ${r.meta.format.toUpperCase()}`,
        pills: [['Forensics', local], ...(aiRisk != null ? [['Bedrock AI', aiRisk]] : [])] }) +
        `<div class="imgs"><figure><img src="${r.objectUrl}" alt="Uploaded image"><figcaption>Original</figcaption></figure>
          <figure><img src="${r.ela.heatmap}" alt="Error level analysis heatmap${r.ela.region ? ', suspicious region outlined in the ' + esc(r.ela.region.position) : ''}">
          <figcaption>ELA heatmap — bright = high error${r.ela.region ? ' · red box = anomaly' : ''}</figcaption></figure></div>` +
        signalsBlock(sig, 'Why — forensic evidence') +
        (r.info.length ? `<h3>Metadata</h3><ul class="kv">${r.info.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '') +
        `<h3>AI analysis</h3>` + aiState;
    };
    draw(null, API ? loadingAi() : `<p class="vsub">Forensics ran entirely in your browser — the image was not uploaded anywhere. (Optional cloud vision AI: see README.)</p>`);
    if (!API) return;
    try {
      const image = await F.toUploadJpeg(currentFile, 1280);
      const forensics = { format: r.meta.format, jpegQuality: r.meta.quality, metadata: r.meta.tags, ela: { meanError: r.ela.meanError, hotBlocks: r.ela.hotBlocks, region: r.ela.region, peakZ: r.ela.maxZ },
        localSignals: r.signals.map(s => `${s.label}: ${s.evidence.join('; ')}`) };
      delete forensics.metadata.Comment;
      const res = await callApi('image', { image, caption: $('#img-caption').value, forensics });
      const lines = res.rekognition?.text_lines || [];
      let ocr = '';
      if (lines.length) {
        const t = E.analyzeMessage(lines.join('\n'));
        if (t.risk >= 25) extra.push({ id: 'ocr', category: 'text-in-image', label: 'Deceptive text inside the image', weight: Math.min(0.5, t.risk / 200),
          evidence: t.signals.slice(0, 3).map(s => s.label), explanation: 'Rekognition read text in the image and the message engine found deception cues in it (e.g. a screenshot of a scam or a fake alert).' });
        ocr = `<h3>Text found in image (Rekognition OCR)</h3><div class="textview">${esc(lines.join('\n'))}</div>`;
      }
      const labels = (res.rekognition?.labels || []).slice(0, 10).map(l => `${l.name} ${Math.round(l.confidence)}%`).join(' · ');
      const a = res.ai || {};
      draw(res, `<div class="ai"><p><b>${esc((a.verdict || '').replace(/_/g, ' ').toUpperCase())}</b> ${esc(a.summary || '')}</p>
        ${aiList(a.findings, tacticLi)}${a.caption_consistency ? `<h3>Does the caption match?</h3><p>${esc(a.caption_consistency)}</p>` : ''}
        ${a.advice?.length ? '<h3>What to do</h3>' + aiList(a.advice, x => `<li>${esc(x)}</li>`) : ''}
        ${labels ? `<p class="src">Rekognition labels: ${esc(labels)}</p>` : ''}${metaLine(res.meta)}</div>${ocr}`);
    } catch (e) { draw(null, aiError(e)); }
  }

  // ---------- RED TEAM LAB ----------
  $('#lab-run').onclick = async () => {
    const withAi = $('#lab-ai').checked && API;
    const rows = [
      ...S.messages.map(m => ({ kind: 'Message', title: m.title, technique: m.technique, control: m.id === 'genuine', run: () => E.analyzeMessage(m.text), text: m.text })),
      ...S.identities.map(m => ({ kind: 'Identity', title: m.title, technique: m.technique, control: m.id === 'real-student', run: () => { const r = E.analyzeIdentity(m.data); r.risk = 100 - r.credibility; return r; } })),
    ];
    const out = $('#lab-out');
    const render = () => {
      const caught = rows.filter(r => r.res && (r.control ? r.res.risk < 40 : r.res.risk >= 40)).length;
      out.innerHTML = `<p class="vsub">${caught} / ${rows.length} handled correctly (attacks flagged ≥ 40 risk, controls kept below 40).</p>
      <table class="lab"><thead><tr><th>Input</th><th>Evasion technique</th><th>Risk</th>${withAi ? '<th>Bedrock</th>' : ''}<th>Top evidence</th><th></th></tr></thead><tbody>
      ${rows.map(r => {
        if (!r.res) return `<tr><td>${esc(r.title)}</td><td colspan="4"><span class="spin"></span></td></tr>`;
        const ok = r.control ? r.res.risk < 40 : r.res.risk >= 40;
        return `<tr><td><b>${esc(r.title)}</b><small>${r.kind}${r.control ? ' · control' : ''}</small></td><td>${esc(r.technique)}</td>
        <td class="score" style="--c:${levelColor(levelOf(r.res.risk))}">${r.res.risk}</td>
        ${withAi ? `<td class="score" style="--c:${levelColor(levelOf(r.ai ?? 0))}">${r.ai ?? (r.aiErr ? '—' : '…')}</td>` : ''}
        <td>${r.res.signals.slice(0, 3).map(s => `<code>${esc(s.label)}</code>`).join(' ') || '<small>none</small>'}</td>
        <td class="${ok ? 'caught' : 'missed'}">${ok ? (r.control ? '✓ not flagged' : '✓ caught') : '✗'}</td></tr>`;
      }).join('')}</tbody></table>`;
    };
    rows.forEach(r => { r.res = r.run(); });
    render();
    if (!withAi) return;
    for (const r of rows.filter(x => x.kind === 'Message')) {
      try { const res = await callApi('message', { text: r.text, revealed: r.res.revealed, signals: r.res.signals }); r.ai = res.ai?.risk; }
      catch { r.aiErr = true; }
      render();
    }
  };

  checkHealth();
})();
