// Usage: node tools/build-pdf.js <input.md> <output.pdf> [--dense] [--airy] [--color]
// Markdown + $math$ / $$math$$ (KaTeX) -> HTML (in build/) -> A4 PDF via headless Chrome.
// Set CHROME=/path/to/chrome if Chrome is not found automatically.
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const { marked } = require('marked');
const markedKatex = require('marked-katex-extension');

const [, , inp, out, ...flags] = process.argv;
const dense = flags.includes('--dense');
const airy = flags.includes('--airy');
const color = flags.includes('--color');
const src = fs.readFileSync(inp, 'utf8');

marked.use(markedKatex({ throwOnError: false, output: 'html', nonStandard: true }));
marked.use({ gfm: true, breaks: false });

const katexDir = path.join(__dirname, 'node_modules', 'katex', 'dist');
let katexCss = fs.readFileSync(path.join(katexDir, 'katex.min.css'), 'utf8');
const fontUrl = 'file:///' + path.join(katexDir, 'fonts').replace(/\\/g, '/') + '/';
katexCss = katexCss.replace(/url\(fonts\//g, 'url(' + fontUrl);

// --lines: one fact per line, like the interactive page. Breaks every prose line, list item and
// "Use when" quote at sentence ends, at ";" and at the " · " separators (never inside math);
// an indented continuation line of a list item starts on a new line too.
// Tables, headings, display math and HTML are left alone.
function oneFactPerLine(text) {
  const ABBR = /(?<!\bi\.i\.d\.|\be\.g\.|\bi\.e\.|\bresp\.|\bvs\.|\bcf\.|\bprob\.|\bindep\.|\ba\.s\.|\br\.v\.|\bEx\.|\bex\.|\bapprox\.|\bcont\.|\bch\.|\bp\.)/;
  // A sentence end, but not before a points mark like "(0.5)"; " · " only splits lines that hold formulas.
  const SENT = String.raw`(?<=[.?])` + ABBR.source + String.raw`\s+(?=[A-Z(\u0000*⚠])(?!\(\d)|(?<=;)\s+`;
  const SPLIT_MATH = new RegExp(SENT + String.raw`|\s+·\s+`), SPLIT_TEXT = new RegExp(SENT);
  const breakLine = (line) => {
    const math = [];
    const t = line.replace(/\$\$[\s\S]+?\$\$|\$(?:\\.|[^\\$\n])+?\$/g, (m) => `\u0000${math.push(m) - 1}\u0000`);
    return t.split(math.length ? SPLIT_MATH : SPLIT_TEXT).map((x) => x.replace(/\u0000(\d+)\u0000/g, (_, i) => math[+i]).trim()).filter(Boolean).join('<br>');
  };
  let inMath = false, prev = '';
  return text.split(/\r?\n/).map((l) => {
    const tr = l.trim(), before = prev; prev = tr;
    if (tr.startsWith('$$')) { if (!(tr.length > 2 && tr.endsWith('$$'))) inMath = !inMath; return l; }
    if (inMath || !tr || /^(\||#|<|---)/.test(tr)) return l;
    const m = /^(\s*(?:>\s*)?(?:[-*+]\s+|\d+\.\s+)?)(.*)$/.exec(l);
    const cont = !m[1].trim() && /^\s+/.test(l) && before && !/^(\||#|<|\$\$)/.test(before);
    return m[1] + (cont ? '<br>' : '') + breakLine(m[2]);
  }).join('\n');
}
const body = marked.parse(flags.includes('--lines') ? oneFactPerLine(src) : src);
const base = dense ? 9.6 : 11;
const css = `
@page { size: A4; margin: 11mm 11mm 12mm 11mm;
  @bottom-left { content: "Proba from zero · Probability I revision kit · Vibecoded by Alpharou9 with the help of Claude · CC BY-NC 4.0"; font: 6.5pt system-ui, sans-serif; color: #8a8f98; vertical-align: middle; }
  @bottom-right { content: counter(page) " / " counter(pages); font: 6.5pt system-ui, sans-serif; color: #8a8f98; vertical-align: middle; } }
html { -webkit-print-color-adjust: exact; }
body { font-family: "Segoe UI", Arial, sans-serif; font-size: ${base}pt; line-height: 1.32; color: #000; }
h1 { font-size: ${base + 7}pt; margin: 0 0 4pt; border-bottom: 2px solid #000; padding-bottom: 2pt; }
h2 { font-size: ${base + 3}pt; margin: 9pt 0 3pt; border-bottom: 1px solid #000; padding-bottom: 1pt; break-after: avoid; }
h3 { font-size: ${base + 1.2}pt; margin: 7pt 0 2pt; break-after: avoid; }
h4 { font-size: ${base + 0.3}pt; margin: 5pt 0 1pt; break-after: avoid; }
p { margin: 2pt 0 3pt; }
ul, ol { margin: 1pt 0 3pt; padding-left: 15pt; }
li { margin: 0.6pt 0; }
table { border-collapse: collapse; margin: 3pt 0 5pt; break-inside: avoid; }
th, td { border: 0.7pt solid #000; padding: 1.5pt 4pt; vertical-align: top; }
th { background: #e6e6e6; }
blockquote { margin: 3pt 0; padding: 2pt 6pt; border-left: 3pt solid #000; background: #f1f1f1; break-inside: avoid; }
blockquote p { margin: 1pt 0; }
code { font-family: Consolas, monospace; font-size: 0.95em; }
hr { border: 0; border-top: 0.8pt dashed #000; margin: 6pt 0; }
.pb { break-after: page; }
.box { border: 1pt solid #000; padding: 3pt 6pt; margin: 4pt 0; break-inside: avoid; }
.cols { column-count: 2; column-gap: 10pt; }
.cols h2, .cols h3 { break-after: avoid; }
.small { font-size: ${base - 1}pt; }
.katex { font-size: 1.05em; }
.katex-display { margin: 3pt 0; }
${airy ? `
body { line-height: 1.45; }
h3 { margin: 16pt 0 5pt; padding-top: 5pt; border-top: 0.6pt solid #000; }
h2 + h3 { border-top: none; padding-top: 0; margin-top: 8pt; }
ol > li { margin: 3.5pt 0; }
ul > li { margin: 1.5pt 0; }
li > ul, li > ol { margin-top: 1.5pt; }
p { margin: 3pt 0 5pt; }
blockquote { margin: 7pt 0 4pt; padding: 4pt 8pt; border-left: 3pt solid #000; }
.katex-display { margin: 5pt 0; }
` : ''}
${color ? `
h1 { color: #17365d; border-bottom: 2.5px solid #2e6bb0; }
h2 { color: #fff; background: #2e6bb0; border-bottom: none; padding: 2pt 6pt; border-radius: 2pt; }
h3 { color: #1d6b45; }
h4 { color: #7a3e00; }
strong { color: #10243f; }
blockquote { background: #eaf2fb; border-left: 3pt solid #2e6bb0; }
th { background: #2e6bb0; color: #fff; border-color: #2e6bb0; }
td { border-color: #9db8d8; }
tr:nth-child(even) td { background: #f2f7fc; }
td:first-child { color: #17365d; font-weight: 600; }
` : ''}
`;
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${path.basename(out, '.pdf')}</title>
<style>${katexCss}</style><style>${css}</style></head><body>${body}</body></html>`;
const buildDir = path.join(__dirname, '..', 'build');
fs.mkdirSync(buildDir, { recursive: true });
const htmlPath = path.join(buildDir, path.basename(out, '.pdf') + '.html');
fs.writeFileSync(htmlPath, html, 'utf8');

const candidates = [process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean);
const chrome = candidates.find(c => fs.existsSync(c));
if (!chrome) { console.error('Chrome/Edge not found: set CHROME=/path/to/chrome'); process.exit(1); }
const outAbs = path.resolve(out);
// Print to a temporary file and move it into place only when it exists, so a failed run never
// deletes the previous PDF. Chrome sometimes returns before the file is written: wait for it.
const tmpOut = outAbs.replace(/\.pdf$/, `.tmp-${process.pid}.pdf`);
const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
for (let attempt = 1; attempt <= 4 && !fs.existsSync(tmpOut); attempt++) {
  const tmpProfile = path.join(os.tmpdir(), `prob-pdf-${Date.now()}_${attempt}`);
  try {
    execFileSync(chrome, [
      '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      `--user-data-dir=${tmpProfile}`, '--no-pdf-header-footer',
      `--print-to-pdf=${tmpOut.replace(/\\/g, '/')}`, 'file:///' + path.resolve(htmlPath).replace(/\\/g, '/'),
    ], { stdio: 'pipe', timeout: 120000 });
  } catch (e) { console.error('chrome error', e.message); }
  const t0 = Date.now(); while (!fs.existsSync(tmpOut) && Date.now() - t0 < 20000) sleep(500);
}
if (fs.existsSync(tmpOut)) { sleep(500); fs.renameSync(tmpOut, outAbs); console.log('built ' + out); }
else { console.log('FAILED ' + out); process.exitCode = 1; }
