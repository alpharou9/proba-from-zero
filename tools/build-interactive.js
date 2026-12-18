// Builds interactive/data.js (exercises, mock exam, real finals) from the Markdown in content/,
// and copies KaTeX into interactive/assets/katex/. Run: node tools/build-interactive.js
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const katex = require('katex');

const root = path.join(__dirname, '..');
const outDir = path.join(root, 'interactive');
const read = (f) => fs.readFileSync(path.join(root, 'content', f), 'utf8')
  .replace(/\r\n/g, '\n')
  .replace(/^<style>[\s\S]*?<\/style>\n*/m, '')
  .replace(/^<div class="pb"><\/div>\s*$/gm, '');

// ---------- Markdown -> HTML, math left as <span class="tex"> for KaTeX in the browser ----------
const texErrors = [];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function checkTex(t, display) {
  try { katex.renderToString(t, { displayMode: display, throwOnError: true }); }
  catch (e) { texErrors.push(`${t.slice(0, 70)}  ::  ${e.message.slice(0, 90)}`); }
}
marked.use({
  gfm: true,
  extensions: [
    {
      name: 'mathBlock', level: 'block',
      start(src) { const m = /(^|\n)[ \t]*\$\$/.exec(src); return m ? m.index + (m[1] ? 1 : 0) : undefined; },
      tokenizer(src) {
        const m = /^[ \t]*\$\$([\s\S]+?)\$\$[ \t]*(?:\n|$)/.exec(src);
        if (m) return { type: 'mathBlock', raw: m[0], text: m[1].trim() };
      },
      renderer(t) { checkTex(t.text, true); return `<div class="tex d">${esc(t.text)}</div>\n`; },
    },
    {
      name: 'mathInline', level: 'inline',
      start(src) { const i = src.indexOf('$'); return i < 0 ? undefined : i; },
      tokenizer(src) {
        let m = /^\$\$([^$]+?)\$\$/.exec(src);
        if (m) return { type: 'mathInline', raw: m[0], text: m[1], display: true };
        m = /^\$((?:\\.|[^\\$\n])+?)\$/.exec(src);
        if (m) return { type: 'mathInline', raw: m[0], text: m[1], display: false };
      },
      renderer(t) { checkTex(t.text, t.display); return `<span class="tex${t.display ? ' d' : ''}">${esc(t.text)}</span>`; },
    },
  ],
});
const md = (s) => (s && s.trim() ? marked.parse(s.trim()) : '');

// Exercise statements are written on one line in the Markdown (compact for the PDF).
// For the web page:
//  - each question "(a) … (b) …" or "1. … 2. …" goes on its own line;
//  - each sentence (". ", "; ", "? ") starts a new line;
//  - in the intro, each given fact after a comma ("$V(X_1)=1$, $V(X_2)=2$") starts a new line.
// Math ($…$) is protected first, so nothing inside a formula is ever split.
const IMPERATIVE = /^(Compute|Find|Show|Bound|Using|Use|Determine|Give|Deduce|Check|Approximate|With|Write|Sketch|Study|Compare|Same|Without|Why|Does|Is|Are|Recognize|Prove|Let)\b/;
// Same line-breaking for one line of Markdown (used for solution steps): returns the line with
// "<br>" between sentences, and between given facts after a comma ("$f_X=2x$, $f_Y=2y$").
function breakLine(line, facts) {
  const math = [];
  const t = line.replace(/\$\$[\s\S]+?\$\$|\$(?:\\.|[^\\$\n])+?\$/g, (m) => `\u0000${math.push(m) - 1}\u0000`);
  const back = (x) => x.replace(/\u0000(\d+)\u0000/g, (_, i) => math[+i]).trim();
  const isFact = (x) => { const m = /^\u0000(\d+)\u0000\s*(=)?/.exec(x); return !!m && (!!m[2] || /=|\\sim|\\in\b|\\le|\\ge|<|>/.test(math[+m[1]])); };
  const out = [];
  for (const sentence of t.split(/(?<=[.?])(?<!\bi\.i\.d\.|\be\.g\.|\bi\.e\.|\bresp\.|\bvs\.|\bcf\.)\s+(?=[A-Z(\u0000])|(?<=;)\s+/)) {
    if (!facts || IMPERATIVE.test(sentence)) { out.push(sentence); continue; }
    const parts = sentence.split(/,\s+/); let cur = parts[0];
    for (const p of parts.slice(1)) { if (isFact(p)) { out.push(cur + ','); cur = p; } else cur += ', ' + p; }
    out.push(cur);
  }
  return out.map(back).filter(Boolean).join('<br>');
}
// A solution step: break every prose line or list item; leave display math, tables and quotes alone.
function stepHtml(text) {
  let inMath = false;
  const lines = text.split('\n').map((l) => {
    const tr = l.trim();
    if (tr.startsWith('$$')) { if (!(tr.length > 2 && tr.endsWith('$$') && tr !== '$$')) inMath = !inMath; return l; }
    if (inMath || !tr || /^(\||>|<)/.test(tr)) return l;
    const m = /^(\s*(?:[-*+]|\d+\.)\s+)?(.*)$/.exec(l);
    return (m[1] || '') + breakLine(m[2], true);
  });
  return md(lines.join('\n'));
}

function statementHtml(text) {
  const math = [];
  const t = text.trim().replace(/\s*\n\s*/g, ' ').replace(/\$\$[\s\S]+?\$\$|\$(?:\\.|[^\\$\n])+?\$/g, (m) => `\u0000${math.push(m) - 1}\u0000`);
  const back = (x) => x.replace(/\u0000(\d+)\u0000/g, (_, i) => math[+i]).trim();
  const mathAt = (x) => { const m = /^\u0000(\d+)\u0000\s*(=)?/.exec(x); return m ? (m[2] ? '=' : math[+m[1]]) : ''; };
  const isFact = (x) => /=|\\sim|\\in\b|\\le|\\ge|<|>/.test(mathAt(x));
  // Split a text into lines at sentence ends; in the intro also before each given fact.
  const lines = (x, facts) => {
    const out = [];
    for (const sentence of x.split(/(?<=[.?])(?<!\bi\.i\.d\.|\be\.g\.|\bi\.e\.|\bresp\.|\bvs\.|\bcf\.)\s+(?=[A-Z(\u0000])|(?<=;)\s+/)) {
      if (!facts || IMPERATIVE.test(sentence)) { out.push(sentence); continue; }
      const parts = sentence.split(/,\s+/); let cur = parts[0];
      for (const p of parts.slice(1)) { if (isFact(p)) { out.push(cur + ','); cur = p; } else cur += ', ' + p; }
      out.push(cur);
    }
    return out.map(back).filter(Boolean).map((l) => marked.parseInline(l));
  };
  const find = (re, label) => {
    const hits = []; let m; let want = 0;
    while ((m = re.exec(t))) { if (m[1] === label(want)) { hits.push({ at: m.index, end: m.index + m[0].length, label: m[1] }); want++; } }
    return hits;
  };
  let hits = find(/(?:^|(?<=\s))\(([a-h])\)\s/g, (i) => 'abcdefgh'[i]);
  let letters = true;
  if (hits.length < 2) { hits = find(/(?:^|(?<=\s))(\d{1,2})\.\s/g, (i) => String(i + 1)); letters = false; }
  const introText = hits.length >= 2 ? t.slice(0, hits[0].at) : t;
  const intro = lines(introText.trim(), true);
  let html = intro.length ? `<div class="given">${intro.map((l) => `<div>${l}</div>`).join('')}</div>` : '';
  if (hits.length >= 2) {
    html += '<ol class="qs">' + hits.map((h, i) => {
      const body = t.slice(h.end, i + 1 < hits.length ? hits[i + 1].at : t.length).trim();
      return `<li><span class="ql">${letters ? `(${h.label})` : `${h.label}.`}</span><div>${lines(body, false).join('<br>')}</div></li>`;
    }).join('') + '</ol>';
  }
  return html;
}

// ---------- helpers ----------
// Split a Markdown text on headings of one level: returns { pre, parts: [{ title, body }] }.
function sections(text, level) {
  const re = new RegExp(`^${'#'.repeat(level)} (.+)$`, 'gm');
  const parts = []; let last = null; let pre = text; let m;
  while ((m = re.exec(text))) {
    if (last) last.body = text.slice(last.start, m.index);
    else pre = text.slice(0, m.index);
    last = { title: m[1].trim(), start: m.index + m[0].length };
    parts.push(last);
  }
  if (last) last.body = text.slice(last.start);
  return { pre: pre.trim(), parts: parts.map(({ title, body }) => ({ title, body: body.trim() })) };
}

// A solution block: **Tool.** … **Steps.** 1. … > **Answer.** … **Trap.** …
function solution(text) {
  const buf = { intro: [], tool: [], steps: [], answer: [], after: [], trap: [] };
  let mode = 'intro';
  for (const l of text.split('\n')) {
    if (/^\*\*Tool\.\*\*/.test(l)) { mode = 'tool'; buf.tool.push(l.replace(/^\*\*Tool\.\*\*\s*/, '')); continue; }
    const sp = /^\*\*Steps(?: (\([a-z]\)))?\.\*\*\s*(.*)$/.exec(l);
    if (sp) { mode = 'steps'; buf.steps.push(sp[1] ? `@@PART ${sp[1]} ${sp[2]}` : sp[2]); continue; }
    if (/^>\s*\*\*Answer\.\*\*/.test(l)) { mode = 'answer'; buf.answer.push(l.replace(/^>\s*\*\*Answer\.\*\*\s*/, '')); continue; }
    if (mode === 'answer') {
      if (/^>/.test(l)) { buf.answer.push(l.replace(/^>\s?/, '')); continue; }
      mode = 'after';
    }
    if (/^\*\*Trap\.\*\*/.test(l)) { mode = 'trap'; buf.trap.push(l.replace(/^\*\*Trap\.\*\*\s*/, '')); continue; }
    if (/^---\s*$/.test(l)) continue;
    buf[mode].push(l);
  }
  // One entry per top-level numbered item; continuation lines are dedented by up to 3 spaces.
  const items = []; let cur = null; let part = '';
  for (const l of buf.steps.join('\n').split('\n')) {
    const pm = /^@@PART (\S+) ?(.*)$/.exec(l);
    if (pm) { if (cur) items.push(cur); cur = null; part = `**Part ${pm[1]}.** ${pm[2]}`.trim() + '\n\n'; continue; }
    const m = /^\d+\.\s+(.*)$/.exec(l);
    if (m) { if (cur) items.push(cur); cur = [part + m[1]]; part = ''; }
    else if (cur) cur.push(l.replace(/^ {1,3}/, ''));
    else if (l.trim()) cur = [l];
  }
  if (cur) items.push(cur);
  return {
    intro: stepHtml(buf.intro.join('\n')),
    tool: stepHtml(buf.tool.join('\n')),
    steps: items.map((it) => stepHtml(it.join('\n'))).filter(Boolean),
    answer: stepHtml(buf.answer.join('\n')),
    after: stepHtml(buf.after.join('\n')),
    trap: stepHtml(buf.trap.join('\n')),
  };
}

// ---------- exercises ----------
const exText = read('3-exercises.md');
const [stmtPart, solPart] = exText.split(/^# Solutions.*$/m);
const exercises = []; const levels = [];
{
  const { parts } = sections(stmtPart, 2);
  for (const lv of parts) {
    const level = { title: lv.title.replace(/\s+—\s+/, ' — '), note: '', ids: [] };
    levels.push(level);
    const chunks = lv.body.split(/\n(?=\*\*Ex \d+|\*\*From )/);
    let preface = '';
    for (const c of chunks) {
      const m = /^\*\*Ex (\d+) (★+)\s*\(([^)]*(?:\([^)]*\)[^)]*)*)\)\.\*\*\s*([\s\S]*)$/.exec(c.trim());
      if (!m) {
        if (/^\*\*From /.test(c.trim())) preface = stepHtml(c);
        else level.note += stepHtml(c);
        continue;
      }
      const id = +m[1];
      exercises.push({ id, stars: m[2].length, tag: m[3], level: levels.length - 1, preface, statement: statementHtml(m[4]) });
      preface = '';
      level.ids.push(id);
    }
  }
}
{
  const { parts } = sections(solPart, 3);
  for (const p of parts) {
    const m = /^Ex (\d+)\s*—\s*(.+)$/.exec(p.title);
    if (!m) continue;
    const ex = exercises.find((e) => e.id === +m[1]);
    // The body can end with the next level's "## Level" heading: cut it.
    ex.title = m[2];
    ex.solution = solution(p.body.split(/^## /m)[0]);
  }
}
const exIntro = sections(solPart, 2).pre;

// ---------- exams ----------
function examFromFiles(stmtFile, solFile, opts) {
  const st = read(stmtFile); const so = read(solFile);
  const stExams = opts.multi ? sections(st, 2) : { pre: '', parts: [{ title: sections(st, 1).parts[0].title, body: sections(st, 1).parts[0].body }] };
  const soExams = opts.multi
    ? sections(so, 1).parts.filter((p) => /^\d+\./.test(p.title))
    : [{ title: '', body: sections(so, 1).parts[0].body }];
  return {
    intro: stepHtml(stExams.pre),
    exams: stExams.parts.map((e, i) => {
      const exLevel = opts.multi ? 3 : 2;
      const stEx = sections(e.body, exLevel);
      const soEx = sections(soExams[i].body, 2);
      return {
        id: opts.idOf(e.title, i),
        title: e.title,
        header: stepHtml(stEx.pre),
        solIntro: stepHtml(soEx.pre),
        exercises: stEx.parts.map((x, j) => {
          const sx = soEx.parts[j];
          const qs = sections(sx ? sx.body : '', 3);
          const questions = qs.parts.length
            ? qs.parts.map((q) => ({ title: q.title, ...solution(q.body) }))
            : [{ title: 'Solution', ...solution(sx ? sx.body : '') }];
          return { title: x.title, statement: stepHtml(x.body), solTitle: sx ? sx.title : '', solPre: stepHtml(qs.parts.length ? qs.pre : ''), questions };
        }),
      };
    }),
  };
}
const mock = examFromFiles('5-mock-exam.md', '5-mock-exam-solutions.md', { multi: false, idOf: () => 'mock' });
const finals = examFromFiles('6-real-finals.md', '6-real-finals-solutions.md', {
  multi: true,
  idOf: (t) => 'final-' + t.replace(/^Final exam — /, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
});

const data = { built: new Date().toISOString().slice(0, 10), levels, exercises, exIntro: stepHtml(exIntro), mock, finals };

// ---------- checks ----------
const missing = exercises.filter((e) => !e.solution || !e.solution.steps.length || !e.solution.answer).map((e) => e.id);
const qCount = [mock, finals].flatMap((g) => g.exams).flatMap((e) => e.exercises).flatMap((x) => x.questions);
console.log(`exercises: ${exercises.length} (levels ${levels.length}), without steps/answer: ${missing.join(',') || 'none'}`);
console.log(`exams: ${1 + finals.exams.length}, questions: ${qCount.length}, questions without answer: ${qCount.filter((q) => !q.answer).length}`);
if (texErrors.length) { console.log(`math errors: ${texErrors.length}`); texErrors.slice(0, 10).forEach((e) => console.log('  ' + e)); }
else console.log('math errors: 0');

fs.writeFileSync(path.join(outDir, 'data.js'), '// Generated by tools/build-interactive.js from content/*.md. Do not edit.\nwindow.PROB_DATA = ' + JSON.stringify(data) + ';\n');

// ---------- KaTeX assets (woff2 fonts only) ----------
const kd = path.join(path.dirname(require.resolve('katex/package.json')), 'dist');
const ka = path.join(outDir, 'assets', 'katex');
fs.mkdirSync(path.join(ka, 'fonts'), { recursive: true });
fs.copyFileSync(path.join(kd, '..', 'LICENSE'), path.join(ka, 'LICENSE'));
fs.copyFileSync(path.join(kd, 'katex.min.js'), path.join(ka, 'katex.min.js'));
let css = fs.readFileSync(path.join(kd, 'katex.min.css'), 'utf8');
css = css.replace(/,url\(fonts\/[^)]+\.woff\) format\("woff"\)/g, '').replace(/,url\(fonts\/[^)]+\.ttf\) format\("truetype"\)/g, '');
fs.writeFileSync(path.join(ka, 'katex.min.css'), css);
for (const f of fs.readdirSync(path.join(kd, 'fonts'))) if (f.endsWith('.woff2')) fs.copyFileSync(path.join(kd, 'fonts', f), path.join(ka, 'fonts', f));
console.log('wrote interactive/data.js and interactive/assets/katex/');
