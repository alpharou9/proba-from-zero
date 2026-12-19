// Rebuilds every PDF in pdf/ and the interactive page in interactive/.
// Usage (from the repo root):  node tools/build-all.js            (everything)
//                              node tools/build-all.js pdf        (PDFs only)
//                              node tools/build-all.js interactive
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const pdfs = [
  ['1-prerequisites-from-zero', '1-prerequisites-from-zero', ['--lines']],
  ['2-summary', '2-summary-color', ['--dense', '--color', '--lines']],
  ['2-summary', '2-summary-bw', ['--dense', '--lines']],
  ['3-exercises', '3-exercises', ['--airy', '--lines']],
  ['4-exam-patterns', '4-exam-patterns', ['--lines']],
  ['5-mock-exam', '5-mock-exam', ['--lines']],
  ['5-mock-exam-solutions', '5-mock-exam-solutions', ['--airy', '--lines']],
  ['6-real-finals', '6-real-finals', ['--lines']],
  ['6-real-finals-solutions', '6-real-finals-solutions', ['--airy', '--lines']],
];

const what = process.argv[2] || 'all';
if (what === 'all' || what === 'pdf') {
  for (const [src, out, flags] of pdfs) {
    const md = path.join(root, 'content', src + '.md');
    const pdf = path.join(root, 'pdf', out + '.pdf');
    // Headless Chrome sometimes fails on a cold start: try up to 3 times.
    const before = fs.existsSync(pdf) ? fs.statSync(pdf).mtimeMs : 0;
    for (let i = 0; i < 3; i++) {
      try { execFileSync(process.execPath, [path.join(__dirname, 'build-pdf.js'), md, pdf, ...flags], { stdio: 'inherit' }); } catch (e) { /* retry */ }
      if (fs.existsSync(pdf) && fs.statSync(pdf).mtimeMs > before) break;
    }
    const html = fs.readFileSync(path.join(root, 'build', out + '.html'), 'utf8');
    const errors = (html.match(/katex-error/g) || []).length;
    if (errors) console.warn(`  ! ${errors} math error(s) in ${src}.md`);
  }
}
if (what === 'all' || what === 'interactive') {
  execFileSync(process.execPath, [path.join(__dirname, 'build-interactive.js')], { stdio: 'inherit' });
}
