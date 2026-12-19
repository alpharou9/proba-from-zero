/* Proba from zero — Probability I interactive revision kit. No framework, no network: data.js + KaTeX. */
(function () {
  'use strict';
  const D = window.PROB_DATA;
  const app = document.getElementById('app');
  const STORE = 'prob-kit-v1';

  // ---------- saved state (this browser only) ----------
  const state = load();
  function load() {
    try { return Object.assign({ ex: {}, exams: {}, theme: '' }, JSON.parse(localStorage.getItem(STORE) || '{}')); }
    catch (e) { return { ex: {}, exams: {}, theme: '' }; }
  }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* private mode */ } }

  // ---------- small helpers ----------
  const h = (tag, attrs, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  };
  function renderMath(root) {
    if (!window.katex) return;
    root.querySelectorAll('.tex:not([data-ok])').forEach((el) => {
      const display = el.classList.contains('d');
      try { katex.render(el.textContent, el, { displayMode: display, throwOnError: false }); } catch (e) { /* keep the TeX */ }
      el.dataset.ok = '1';
    });
  }
  const html = (s) => { const d = h('div', { class: 'md', html: s }); return d; };
  // Plain text with $…$ math -> HTML with KaTeX placeholders.
  const inl = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\$([^$]+)\$/g, '<span class="tex">$1</span>');
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const noPts = (s) => s.replace(/\s*\(\d+(?:\.\d+)?\s*pts?\)\s*$/, '');
  const stars = (n) => h('span', { class: 'stars', title: ['', 'warm-up', 'course level', 'exam level'][n] }, '★'.repeat(n));
  const STATUS = { ok: 'Got it', shaky: 'Shaky', missed: 'Missed' };

  // ---------- step-by-step solution widget ----------
  function solutionView(sol) {
    const steps = sol.steps.map((s, i) => h('li', { hidden: true, html: s, 'data-n': i + 1 }));
    const tool = sol.tool ? h('section', { class: 'box tool', hidden: true }, h('div', { class: 'box-label' }, 'Tool'), html(sol.tool)) : null;
    const intro = sol.intro ? h('div', { class: 'sol-intro md', hidden: true, html: sol.intro }) : null;
    const answer = h('section', { class: 'box answer', hidden: true }, h('div', { class: 'box-label' }, 'Answer'), html(sol.answer));
    const after = sol.after ? h('div', { class: 'md after', hidden: true, html: sol.after }) : null;
    const trap = sol.trap ? h('section', { class: 'box trap', hidden: true }, h('div', { class: 'box-label' }, 'Trap'), html(sol.trap)) : null;
    const counter = h('span', { class: 'counter' });
    let shown = 0;
    const show = (el) => { if (el) { el.hidden = false; el.classList.add('pop'); } };
    const update = () => {
      counter.textContent = steps.length ? `${shown} / ${steps.length} steps` : '';
      bNext.textContent = shown < steps.length ? (shown ? 'Next step' : 'First step') : 'Show answer';
      bNext.disabled = shown >= steps.length && !answer.hidden;
    };
    const next = () => {
      if (shown < steps.length) { if (intro) show(intro); show(steps[shown++]); steps[shown - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      else { show(answer); show(after); show(trap); answer.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      update();
    };
    const all = () => { show(tool); show(intro); steps.forEach(show); shown = steps.length; show(answer); show(after); show(trap); update(); };
    const reset = () => { [tool, intro, answer, after, trap, ...steps].forEach((el) => el && (el.hidden = true, el.classList.remove('pop'))); shown = 0; update(); };
    const bTool = sol.tool ? h('button', { class: 'btn', onclick: () => show(tool), title: 'Shortcut: T' }, 'Hint: the tool') : null;
    const bNext = h('button', { class: 'btn primary', onclick: next, title: 'Shortcut: N or Space' }, 'First step');
    const bAll = h('button', { class: 'btn', onclick: all }, 'All steps');
    const bAns = h('button', { class: 'btn', onclick: () => { show(answer); show(after); show(trap); update(); }, title: 'Shortcut: A' }, 'Answer only');
    const bReset = h('button', { class: 'btn ghost', onclick: reset }, 'Hide');
    const root = h('div', { class: 'sol' },
      h('div', { class: 'sol-bar' }, bTool, bNext, bAll, bAns, bReset, counter),
      h('div', { class: 'sol-body' }, tool, intro, h('ol', { class: 'steps' }, steps), answer, after, trap));
    root._keys = { next, tool: () => show(tool), answer: () => { show(answer); show(after); show(trap); update(); } };
    update();
    return root;
  }

  // ---------- exercises ----------
  function exStats() {
    const v = Object.values(state.ex);
    return { ok: v.filter((s) => s === 'ok').length, review: v.filter((s) => s === 'shaky' || s === 'missed').length, total: D.exercises.length };
  }
  function viewExercises(id) {
    const ex = D.exercises.find((e) => e.id === id) || D.exercises[0];
    const st = exStats();
    const filter = state.filter || 'all';
    const side = h('aside', { class: 'side' },
      h('div', { class: 'progress-card' },
        h('div', { class: 'progress-top' }, h('strong', {}, `${st.ok} / ${st.total}`), h('span', {}, ' mastered'), st.review ? h('span', { class: 'pill warn' }, `${st.review} to review`) : null),
        h('div', { class: 'bar' }, h('span', { style: `width:${(100 * st.ok) / st.total}%` }))),
      h('div', { class: 'filters', role: 'group', 'aria-label': 'Filter' },
        ...[['all', 'All'], ['todo', 'To do'], ['review', 'To review']].map(([k, label]) =>
          h('button', { class: 'chip-btn' + (filter === k ? ' on' : ''), onclick: () => { state.filter = k; save(); route(); } }, label))),
      ...D.levels.map((lv) => {
        const ids = lv.ids.filter((i) => {
          const s = state.ex[i];
          return filter === 'all' || (filter === 'todo' && !s) || (filter === 'review' && (s === 'shaky' || s === 'missed'));
        });
        if (!ids.length) return null;
        return h('div', { class: 'lv' },
          h('div', { class: 'lv-title' }, lv.title),
          h('div', { class: 'chips' }, ids.map((i) => h('a', {
            class: `chip st-${state.ex[i] || 'todo'}${i === ex.id ? ' current' : ''}`, href: `#/exercises/${i}`,
            title: `Exercise ${i}: ${D.exercises.find((e) => e.id === i).tag}${state.ex[i] ? ' — ' + STATUS[state.ex[i]] : ''}`,
          }, String(i)))));
      }));

    const lv = D.levels[ex.level];
    const idx = D.exercises.indexOf(ex);
    const prev = D.exercises[idx - 1]; const nextEx = D.exercises[idx + 1];
    const sol = solutionView(ex.solution);
    const rate = h('div', { class: 'rate' },
      h('span', {}, 'How did it go?'),
      ...Object.entries(STATUS).map(([k, label]) => h('button', {
        class: `btn rate-${k}${state.ex[ex.id] === k ? ' on' : ''}`,
        onclick: () => { if (state.ex[ex.id] === k) delete state.ex[ex.id]; else state.ex[ex.id] = k; save(); route(); },
      }, label)));
    const card = h('article', { class: 'card ex-card' },
      h('div', { class: 'eyebrow' }, h('span', {}, `Exercise ${ex.id}`), stars(ex.stars), h('span', { class: 'muted' }, lv.title.split(' — ')[0])),
      h('h1', { class: 'ex-title', html: inl(cap(ex.title || ex.tag)) }),
      h('div', { class: 'muted small' }, lv.title.split(' — ').slice(1).join(' — ')),
      lv.ids[0] === ex.id && lv.note ? h('div', { class: 'note md', html: lv.note }) : null,
      ex.preface ? h('div', { class: 'note md', html: ex.preface }) : null,
      h('div', { class: 'statement md', html: ex.statement }),
      h('p', { class: 'tip' }, 'Try it on paper first (10–15 min). Then reveal the solution one step at a time.'),
      sol, rate,
      h('nav', { class: 'pager' },
        prev ? h('a', { class: 'btn', href: `#/exercises/${prev.id}` }, `← Exercise ${prev.id}`) : h('span'),
        nextEx ? h('a', { class: 'btn primary', href: `#/exercises/${nextEx.id}` }, `Exercise ${nextEx.id} →`) : h('a', { class: 'btn primary', href: '#/exams' }, 'Exams →')));
    app.replaceChildren(h('div', { class: 'layout' }, side, h('section', { class: 'main' }, card)));
    renderMath(app);
    keys = {
      ArrowLeft: () => prev && (location.hash = `#/exercises/${prev.id}`),
      ArrowRight: () => nextEx && (location.hash = `#/exercises/${nextEx.id}`),
      n: sol._keys.next, ' ': sol._keys.next, t: sol._keys.tool, a: sol._keys.answer,
    };
  }

  // ---------- exams ----------
  const allExams = () => [...D.mock.exams.map((e) => ({ ...e, kind: 'mock' })), ...D.finals.exams.map((e) => ({ ...e, kind: 'final' }))];
  const pts = (t) => { const m = /\((\d+(?:\.\d+)?)\s*pts?\)/.exec(t); return m ? +m[1] : null; };
  function niceTitle(e) { return e.kind === 'mock' ? 'Mock final exam' : e.title.replace(/^Final exam — /, ''); }

  function viewExamList() {
    const cards = allExams().map((e) => {
      const total = e.exercises.reduce((s, x) => s + (pts(x.title) || 0), 0);
      const saved = state.exams[e.id];
      return h('a', { class: 'card exam-tile', href: `#/exams/${e.id}` },
        h('div', { class: 'eyebrow' }, e.kind === 'mock' ? 'Practice paper' : 'Real ESPRIT final', saved && saved.score !== '' && saved.score != null ? h('span', { class: 'pill ok' }, `${saved.score}/20`) : null),
        h('h2', {}, niceTitle(e)),
        h('p', { class: 'muted' }, `${e.exercises.length} exercises · ${e.exercises.reduce((s, x) => s + x.questions.length, 0)} solved questions · 1 h 30` + (total ? ` · ${total} pts` : '')),
        h('ul', { class: 'mini' }, e.exercises.map((x) => h('li', { html: inl(cap(noPts(x.solTitle ? x.solTitle.replace(/^Exercise \d+\s*(—\s*)?/, '') : x.title))) }))));
    });
    app.replaceChildren(h('section', { class: 'page' },
      h('h1', {}, 'Exams'),
      h('p', { class: 'lead' }, 'Sit each paper in 1 h 30, closed book, no calculator. Use the timer, write on paper, then open the correction exercise by exercise. Recommended order: mock, January 2021, March 2019, then the 2018 papers.'),
      h('div', { class: 'grid' }, cards)));
    renderMath(app);
    keys = {};
  }

  let timer = { left: 90 * 60, running: false, last: 0, id: null };
  function viewExam(id) {
    const e = allExams().find((x) => x.id === id);
    if (!e) { location.hash = '#/exams'; return; }
    const saved = state.exams[e.id] || (state.exams[e.id] = {});
    const clock = h('span', { class: 'clock' });
    const fmt = (s) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const paint = () => { clock.textContent = fmt(Math.max(0, Math.round(timer.left))); clock.classList.toggle('late', timer.left <= 600); bStart.textContent = timer.running ? 'Pause' : (timer.left < 5400 ? 'Resume' : 'Start 1 h 30'); };
    const tick = () => { const now = Date.now(); timer.left -= (now - timer.last) / 1000; timer.last = now; if (timer.left <= 0) { timer.left = 0; timer.running = false; clearInterval(timer.id); } paint(); };
    const bStart = h('button', { class: 'btn primary', onclick: () => {
      if (timer.running) { timer.running = false; clearInterval(timer.id); } else { timer.running = true; timer.last = Date.now(); clearInterval(timer.id); timer.id = setInterval(tick, 500); }
      paint();
    } });
    const bReset = h('button', { class: 'btn ghost', onclick: () => { timer.running = false; clearInterval(timer.id); timer.left = 90 * 60; paint(); } }, 'Reset');
    if (timer.running) { clearInterval(timer.id); timer.id = setInterval(tick, 500); }
    const score = h('input', { type: 'number', min: 0, max: 20, step: 0.25, value: saved.score ?? '', 'aria-label': 'My score out of 20',
      oninput: (ev) => { saved.score = ev.target.value; save(); } });
    paint();

    const exs = e.exercises.map((x, i) => {
      const body = h('div', { class: 'corr', hidden: true });
      let built = false;
      const btn = h('button', { class: 'btn', 'aria-expanded': 'false', onclick: () => {
        if (!built) {
          if (x.solPre) body.append(html(x.solPre));
          x.questions.forEach((q) => body.append(h('div', { class: 'q' }, h('h3', { class: 'q-title', html: inl(q.title) }), solutionView(q))));
          renderMath(body); built = true;
        }
        body.hidden = !body.hidden; btn.setAttribute('aria-expanded', String(!body.hidden));
        btn.textContent = body.hidden ? `Show the correction (${x.questions.length} question${x.questions.length > 1 ? 's' : ''})` : 'Hide the correction';
      } }, `Show the correction (${x.questions.length} question${x.questions.length > 1 ? 's' : ''})`);
      return h('article', { class: 'card exam-ex' },
        h('div', { class: 'eyebrow' }, `Exercise ${i + 1}`, pts(x.title) ? h('span', { class: 'pill' }, `${pts(x.title)} pts`) : null),
        h('h2', { html: inl(cap(noPts((x.solTitle || x.title).replace(/^Exercise \d+\s*(—\s*)?/, '')))) || `Exercise ${i + 1}` }),
        h('div', { class: 'statement md', html: x.statement }), btn, body);
    });

    app.replaceChildren(h('section', { class: 'page exam' },
      h('a', { class: 'back', href: '#/exams' }, '← All exams'),
      h('h1', {}, niceTitle(e)),
      h('div', { class: 'exam-bar' }, h('div', { class: 'timer' }, clock, bStart, bReset),
        h('label', { class: 'score' }, 'My score ', score, ' / 20')),
      e.header ? h('div', { class: 'md exam-header', html: e.header }) : null,
      e.kind === 'final' && D.finals.exams[0].id === e.id && D.finals.intro ? h('details', { class: 'about' }, h('summary', {}, 'About these papers'), html(D.finals.intro)) : null,
      ...exs));
    renderMath(app);
    keys = {};
  }

  // ---------- PDFs and help ----------
  const PDFS = [
    ['1-prerequisites-from-zero.pdf', 'Prerequisites from zero', 5, 'Sets, counting, series, derivatives, integrals, double integrals, complex numbers, matrices. Start here if your basics are shaky.'],
    ['2-summary-color.pdf', 'Summary (color)', 10, 'Every definition, theorem and formula of Chapters 1–5, each with a "use when" cue, plus the one-page decision card and the errata.'],
    ['2-summary-bw.pdf', 'Summary (black & white)', 10, 'Same content, for a black-and-white printer.'],
    ['3-exercises.pdf', 'Exercises', 26, '41 exercises from warm-up to exam level, with step-by-step solutions at the end.'],
    ['4-exam-patterns.pdf', 'Exam patterns', 6, 'What the real finals and DS papers ask, ranked by frequency, with a recipe for each pattern.'],
    ['5-mock-exam.pdf', 'Mock exam', 2, 'A 1 h 30 practice final in the style of the real ones.'],
    ['5-mock-exam-solutions.pdf', 'Mock exam — solutions', 8, 'Step-by-step solutions with the points.'],
    ['6-real-finals.pdf', 'Real finals 2018–2021', 6, 'The 5 real ESPRIT finals, translated into English, one per page.'],
    ['6-real-finals-solutions.pdf', 'Real finals — solutions', 17, 'Step-by-step solutions to the 5 finals, checked numerically.'],
  ];
  function viewPdfs() {
    app.replaceChildren(h('section', { class: 'page' },
      h('h1', {}, 'Printable PDFs'),
      h('p', { class: 'lead' }, 'A4, one-sided. Print the summary in color if you can; everything else prints well in black and white. Keep the two solution files apart so you do not see them while practising.'),
      h('div', { class: 'grid' }, PDFS.map(([f, t, p, d]) => h('a', { class: 'card pdf-tile', href: `../pdf/${f}`, target: '_blank', rel: 'noopener' },
        h('div', { class: 'eyebrow' }, `${p} pages`), h('h2', {}, t), h('p', { class: 'muted' }, d), h('span', { class: 'link' }, f))))));
    keys = {};
  }
  function viewHelp() {
    app.replaceChildren(h('section', { class: 'page narrow' },
      h('div', { class: 'hook' },
        h('div', { class: 'hook-big' }, 'From zero to exam-ready in about 45 hours'),
        h('div', { class: 'hook-grid' },
          [['4 h', 'prerequisites'], ['5 h', 'course summary'], ['20 h', '41 exercises'], ['15 h', 'mock + 5 real finals']].map(([t, l]) => h('div', {}, h('strong', {}, t), h('span', {}, l)))),
        h('div', { class: 'hook-sub' }, 'About 3 weeks at 2 hours a day. Already solid on the basics? Count about 30 hours.')),
      h('h1', {}, 'How to use this kit'),
      h('p', {}, h('a', { class: 'btn primary', href: '#/exercises' }, 'Start the exercises →')),
      h('ol', { class: 'howto' },
        h('li', {}, h('strong', {}, 'Learn one chapter at a time. '), 'Read its section of the summary, then do its exercises here. Do not read the whole summary first.'),
        h('li', {}, h('strong', {}, 'Always try on paper first. '), 'Then reveal the solution one step at a time: stop at the first step you did differently, and understand it before going on.'),
        h('li', {}, h('strong', {}, 'Rate every exercise. '), '"Shaky" and "Missed" go to the "To review" filter: redo them two days later.'),
        h('li', {}, h('strong', {}, 'Finish with the exams. '), 'Mock first, then the 5 real finals, timed (1 h 30, no notes, no calculator).')),
      h('h2', {}, 'Keyboard shortcuts (exercises)'),
      h('table', { class: 'keys' },
        [['N or Space', 'next step'], ['T', 'show the tool (hint)'], ['A', 'show the answer'], ['← →', 'previous / next exercise']].map(([k, v]) => h('tr', {}, h('td', {}, h('kbd', {}, k)), h('td', {}, v)))),
      h('h2', {}, 'How the solutions are written'),
      html(D.exIntro),
      h('h2', {}, 'Found a mistake?'),
      h('p', {}, 'Send an email to ', h('a', { href: 'mailto:nakkach.farouk@esprit.tn?subject=Proba%20from%20zero%3A%20mistake%20report' }, 'nakkach.farouk@esprit.tn'), ' with the exercise or exam number and what looks wrong. Thank you!'),
      h('h2', {}, 'Your progress'),
      h('p', {}, 'Your ratings and scores are saved in this browser only (nothing is sent anywhere).'),
      h('button', { class: 'btn ghost', onclick: () => { if (confirm('Erase all your ratings and scores in this browser?')) { state.ex = {}; state.exams = {}; save(); route(); } } }, 'Reset my progress'),
      h('p', { class: 'muted small' }, `Content built on ${D.built}. Vibecoded by Alpharou9 with the help of Claude. Licensed under CC BY-NC 4.0 (share and adapt with credit, not for commercial use). Not an official ESPRIT document: past exam statements belong to their authors and are shared for revision only.`)));
    renderMath(app);
    keys = {};
  }

  // ---------- router, keys, theme ----------
  let keys = {};
  function route() {
    const [, sec, arg] = (location.hash || '#/help').split('/');
    document.querySelectorAll('.tabs a').forEach((a) => a.classList.toggle('on', a.dataset.tab === (sec || 'help')));
    if (sec === 'exams') arg ? viewExam(arg) : viewExamList();
    else if (sec === 'pdfs') viewPdfs();
    else if (!sec || sec === 'help') viewHelp();
    else viewExercises(+arg || +(state.lastEx || 1));
    if (sec === 'exercises' && arg) { state.lastEx = +arg; save(); }
  }
  window.addEventListener('hashchange', () => { route(); window.scrollTo({ top: 0 }); });
  document.addEventListener('keydown', (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || /INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName) && ev.key === ' ') return;
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const f = keys[ev.key] || keys[ev.key.toLowerCase()];
    if (f) { ev.preventDefault(); f(); }
  });
  document.getElementById('theme').addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    state.theme = dark ? 'light' : 'dark'; document.documentElement.dataset.theme = state.theme; save();
  });
  route();
})();
