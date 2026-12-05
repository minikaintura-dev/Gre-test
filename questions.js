<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GRE Quant Simulator</title>
<style>
:root{--bar:#4a2a5a;--sub:#ecdfe6;--accent:#6b3f80;--ok:#1e7d32;--bad:#c62828}
*{box-sizing:border-box}
body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#efefef;color:#111}
.hidden{display:none!important}
button{font:inherit}
.btn{background:var(--accent);color:#fff;border:0;padding:9px 16px;border-radius:4px;cursor:pointer;margin:4px 6px 4px 0}
.btn:hover{filter:brightness(1.1)}
.btn.ghost{background:#fff;color:var(--accent);border:1px solid var(--accent)}
.btn.danger{background:var(--bad)}
.panel{max-width:820px;margin:30px auto;background:#fff;padding:28px 32px;border:1px solid #ddd;border-radius:6px}
.panel h1{margin-top:0;color:var(--bar)}
.card{border:1px solid #ddd;border-radius:6px;padding:14px 18px;margin:12px 0}
.card h3{margin:0 0 4px}
.muted{color:#666;font-size:14px}
table.list{width:100%;border-collapse:collapse;font-size:14px}
table.list th,table.list td{border-bottom:1px solid #e3e3e3;padding:7px 6px;text-align:left;vertical-align:top}
.topbar{background:var(--bar);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:7px 12px;gap:10px;flex-wrap:wrap}
.topbar .name{font-weight:bold;font-size:15px}
.tools{display:flex;gap:6px;flex-wrap:wrap}
.tb{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.55);padding:6px 13px;border-radius:3px;cursor:pointer;font-size:14px}
.tb:hover{background:rgba(255,255,255,.15)}
.tb.on{background:#fff;color:var(--bar)}
.tb:disabled{opacity:.4;cursor:default}
.subbar{background:var(--sub);display:flex;justify-content:space-between;align-items:center;padding:6px 14px;font-size:14px;border-bottom:1px solid #cdb9c4}
#timer{font-weight:bold}
#timer.low{color:var(--bad)}
.link{background:none;border:0;cursor:pointer;color:#333;font-size:13px;margin-left:8px;text-decoration:underline}
.sheet{background:#fff;max-width:1000px;margin:14px auto;min-height:72vh;padding:36px 56px;border:1px solid #bbb;font-family:"Times New Roman",Times,serif;font-size:18px;line-height:1.55}
.stem{margin:0 0 18px}
.center{text-align:center}
.figure{text-align:center;margin:6px 0 18px}
.figure svg{max-width:100%;height:auto}
.qc{display:grid;grid-template-columns:1fr 1fr;gap:30px;text-align:center;margin:18px 0 24px}
.qc h4{margin:0 0 8px;font-weight:normal;text-decoration:underline}
.choices{max-width:680px;margin:0 auto}
.choice{display:flex;align-items:center;gap:14px;margin:8px 0;padding:5px 10px;border-radius:4px;cursor:pointer}
.choice:hover{background:#f4eef7}
.bubble{width:26px;height:17px;border:1.5px solid #333;border-radius:50%;flex-shrink:0;position:relative}
.box{width:18px;height:18px;border:1.5px solid #333;flex-shrink:0;position:relative}
.sel .bubble::after{content:"";position:absolute;inset:3px 5px;background:#222;border-radius:50%}
.sel .box::after{content:"✔";position:absolute;top:-5px;left:2px;font-size:17px}
.reveal .choice{cursor:default}
.reveal .choice:hover{background:none}
.choice.correct{background:#e3f4e5;outline:1px solid var(--ok)}
.choice.wrong{background:#fbe5e5;outline:1px solid var(--bad)}
.numeric{text-align:center;margin:22px 0}
.numeric input{width:150px;font-size:18px;padding:5px 8px;border:2px solid #222;font-family:inherit}
.hint{text-align:center;margin-top:34px}
.hint span{background:#ddd;padding:6px 14px;font-family:Arial,sans-serif;font-size:14px}
.explain{margin-top:18px;padding:12px 16px;background:#f7f3f9;border-left:4px solid var(--accent);font-family:Arial,sans-serif;font-size:15px}
.frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.92em;margin:0 2px;line-height:1.25}
.frac>span:first-child{border-bottom:1px solid currentColor;padding:0 3px}
.frac>span:last-child{padding:0 3px}
.ov{display:inline-block;border-top:1px solid currentColor;line-height:1.2}
table.data{border-collapse:collapse;margin:0 auto}
table.data td,table.data th{border:1px solid #333;padding:4px 12px;text-align:center;font-weight:normal}
table.review{border-collapse:collapse;margin:10px auto;width:100%;max-width:620px;font-family:Arial,sans-serif;font-size:15px}
table.review th,table.review td{border:1px solid #bbb;padding:7px 10px;text-align:left}
table.review tr[data-i]{cursor:pointer}
table.review tr[data-i]:hover{background:#f4eef7}
table.review tr.cur{background:#ecdfe6}
.na{color:var(--bad)}
.calc{position:fixed;top:110px;right:24px;width:270px;background:#e6e6e6;border:1px solid #666;box-shadow:0 6px 20px rgba(0,0,0,.3);z-index:50;user-select:none}
.calc-head{background:var(--bar);color:#fff;padding:6px 10px;cursor:move;display:flex;justify-content:space-between;align-items:center;font-size:14px;touch-action:none}
.calc-head button{background:none;border:0;color:#fff;cursor:pointer;font-size:16px}
.calc-screen{background:#fff;margin:8px;border:1px solid #999;padding:4px 8px;text-align:right;font-family:Consolas,monospace}
#calcExpr{font-size:12px;color:#777;min-height:16px;white-space:nowrap;overflow:hidden}
#calcDisp{font-size:24px;min-height:30px}
#calcMem{float:left;font-size:12px;color:var(--accent);font-weight:bold;margin-top:8px}
.calc-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;padding:0 8px 9px}
.calc-grid button{padding:9px 0;border:1px solid #888;background:#fafafa;border-radius:3px;cursor:pointer;font-size:15px}
.calc-grid button:active{background:#ddd}
.calc-grid button:disabled{opacity:.4;cursor:default}
.calc-grid .wide{grid-column:span 5;font-size:13px}
.score{font-size:40px;font-weight:bold;color:var(--bar)}
.ok{color:var(--ok);font-weight:bold}.bad{color:var(--bad);font-weight:bold}
tr.detail td{background:#fafafa}
.filters .btn{padding:6px 12px;font-size:14px}
@media (max-width:700px){.sheet{padding:22px 16px}.qc{gap:12px}.calc{right:6px;top:auto;bottom:6px}}
</style>
</head>
<body>

<div id="home" class="screen">
  <div class="panel">
    <h1>GRE Quant Simulator</h1>
    <p class="muted">Timer, Mark/Review, Back/Next and the on-screen calculator work like the real exam.</p>
    <label><input type="checkbox" id="timedOpt" checked> Timed (section timer counts down)</label>
    <div id="resumeBox" class="card hidden">
      <b>You have a test in progress.</b><br>
      <button class="btn" onclick="resume()">Resume</button>
      <button class="btn ghost" onclick="discard()">Discard</button>
    </div>
    <div id="testList"></div>
    <h3>Past attempts</h3>
    <div id="history"></div>
  </div>
</div>

<div id="test" class="screen hidden">
  <div class="topbar">
    <span class="name" id="testName"></span>
    <div class="tools">
      <button class="tb" id="quitBtn">Quit Test</button>
      <button class="tb" id="calcBtn">Calculator</button>
      <button class="tb" id="markBtn">Mark</button>
      <button class="tb" id="reviewBtn">Review</button>
      <button class="tb" id="backBtn">Back</button>
      <button class="tb" id="nextBtn">Next</button>
    </div>
  </div>
  <div class="subbar">
    <span id="secInfo"></span>
    <span><span id="timer"></span><button class="link" id="timeToggle">Hide Time</button></span>
  </div>
  <div class="sheet" id="qArea"></div>
</div>

<div id="results" class="screen hidden"><div class="panel" style="max-width:1000px" id="resArea"></div></div>

<div class="calc hidden" id="calc">
  <div class="calc-head" id="calcHead"><span>Calculator</span><button onclick="toggleCalc(false)">✕</button></div>
  <div class="calc-screen"><div id="calcExpr"></div><span id="calcMem"></span><div id="calcDisp">0</div></div>
  <div class="calc-grid">
    <button class="wide" data-k="transfer">Transfer Display</button>
    <button data-k="MR">MR</button><button data-k="MC">MC</button><button data-k="M+">M+</button><button data-k="(">(</button><button data-k=")">)</button>
    <button data-k="7">7</button><button data-k="8">8</button><button data-k="9">9</button><button data-k="/">÷</button><button data-k="C">C</button>
    <button data-k="4">4</button><button data-k="5">5</button><button data-k="6">6</button><button data-k="*">×</button><button data-k="CE">CE</button>
    <button data-k="1">1</button><button data-k="2">2</button><button data-k="3">3</button><button data-k="-">−</button><button data-k="sqrt">√</button>
    <button data-k="neg">±</button><button data-k="0">0</button><button data-k=".">.</button><button data-k="+">+</button><button data-k="=">=</button>
  </div>
</div>

<script src="questions.js"></script>
<script>
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const QC_CHOICES = ["Quantity A is greater.","Quantity B is greater.","The two quantities are equal.","The relationship cannot be determined from the information given."];
const L = "ABCDEFGHIJ";
const SAVE_KEY = "greSim.state", HIST_KEY = "greSim.history";
let S = null, view = 'q', tick = null, timeHidden = false;

const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} }
};
const save = () => { if(S && !S.finished) store.set(SAVE_KEY, S); };
const test = () => TESTS[S.ti];
const sec  = () => test().sections[S.secIdx[S.cur]];
const st   = () => S.sections[S.cur];
const curQ = () => sec().questions[S.q];

function show(id){ $$('.screen').forEach(e => e.classList.add('hidden')); $('#'+id).classList.remove('hidden'); window.scrollTo(0,0); }
const clock = s => [Math.floor(s/3600), Math.floor(s%3600/60), s%60].map(v => String(v).padStart(2,'0')).join(':');
function fmtTime(s){ s = Math.max(0, Math.round(s)); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); }

function home(){
  clearInterval(tick); toggleCalc(false); show('home');
  if(typeof TESTS === 'undefined'){
    $('#testList').innerHTML = '<p class="bad">questions.js was not found. Make sure a file named exactly questions.js is in the same folder as this page.</p>';
    return;
  }
  $('#testList').innerHTML = TESTS.map((t,ti) => `
    <div class="card"><h3>${t.title}</h3>
      <div class="muted">${t.sections.map((s,i) => `Section ${i+1}: ${s.questions.length} questions, ${s.minutes} min`).join(' · ')}</div>
      <button class="btn" onclick="start(${ti},'all')">Start full test</button>
      ${t.sections.map((s,si) => `<button class="btn ghost" onclick="start(${ti},${si})">Section ${si+1} only</button>`).join('')}
    </div>`).join('');
  const saved = store.get(SAVE_KEY);
  $('#resumeBox').classList.toggle('hidden', !(saved && !saved.finished && TESTS[saved.ti]));
  const h = store.get(HIST_KEY) || [];
  $('#history').innerHTML = h.length
    ? `<table class="list"><tr><th>Date</th><th>Test</th><th>Score</th><th>Time on questions</th></tr>
       ${h.map(r => `<tr><td>${new Date(r.date).toLocaleString()}</td><td>${r.title}</td><td>${r.score} / ${r.total} (${Math.round(100*r.score/r.total)}%)</td><td>${fmtTime(r.time)}</td></tr>`).join('')}
       </table><button class="btn ghost" onclick="clearHist()">Clear history</button>`
    : '<p class="muted">No attempts yet.</p>';
}
function clearHist(){ if(confirm('Delete all past attempts?')){ store.del(HIST_KEY); home(); } }
function discard(){ store.del(SAVE_KEY); home(); }
function resume(){ S = store.get(SAVE_KEY); if(!S) return home(); enterSection(false); }

function start(ti, which){
  const saved = store.get(SAVE_KEY);
  if(saved && !saved.finished && !confirm('Start a new test? Your in-progress test will be discarded.')) return;
  const t = TESTS[ti];
  const idx = which === 'all' ? t.sections.map((_,i) => i) : [which];
  S = { ti, secIdx: idx, cur: 0, q: 0, timed: $('#timedOpt').checked, finished: false,
        sections: idx.map(i => { const n = t.sections[i].questions.length;
          return { remaining: t.sections[i].minutes*60, answers: Array(n).fill(null), marked: Array(n).fill(false), time: Array(n).fill(0) }; }) };
  enterSection(true);
}

function enterSection(fresh){
  if(fresh) S.q = 0;
  show('test');
  $('#testName').textContent = test().title;
  renderQ();
  startTimer();
}

function startTimer(){
  clearInterval(tick); drawTimer();
  tick = setInterval(() => {
    const ss = st();
    if(view === 'q') ss.time[S.q]++;
    if(S.timed){
      ss.remaining--;
      if(ss.remaining <= 0){ ss.remaining = 0; drawTimer(); clearInterval(tick); alert('Time is up for this section.'); endSection(); return; }
    }
    drawTimer(); save();
  }, 1000);
}
function drawTimer(){
  const ss = st(), t = $('#timer'), tg = $('#timeToggle');
  if(!S.timed){ t.textContent = 'Untimed'; t.className = ''; tg.classList.add('hidden'); return; }
  tg.classList.remove('hidden');
  const low = ss.remaining <= 300;
  t.textContent = (timeHidden && !low) ? '' : clock(ss.remaining);
  t.className = low ? 'low' : '';
  tg.textContent = timeHidden ? 'Show Time' : 'Hide Time';
}

function questionHTML(q, a, reveal){
  let h = '';
  if(q.figure) h += `<div class="figure">${q.figure}</div>`;
  if(q.stem)   h += `<div class="stem${q.type==='qc' ? ' center' : ''}">${q.stem}</div>`;
  if(q.type === 'qc') h += `<div class="qc"><div><h4>Quantity A</h4>${q.qa}</div><div><h4>Quantity B</h4>${q.qb}</div></div>`;
  if(q.type === 'multi') h += `<p class="stem">Indicate <u>all</u> such ${q.allWord || 'values'}.</p>`;
  if(q.type === 'numeric'){
    h += reveal
      ? `<div class="numeric">Your answer: <b>${a ?? '—'}</b> &nbsp;&nbsp; Correct answer: <b>${q.answer}</b></div>`
      : `<div class="numeric">${q.prefix || ''} <input id="numIn" type="text" inputmode="decimal" autocomplete="off" value="${a ?? ''}"> ${q.suffix || ''}</div>`;
  } else {
    const ch = q.type === 'qc' ? QC_CHOICES : q.choices;
    const isSel = i => q.type === 'multi' ? (a || []).includes(i) : a === i;
    const isAns = i => q.type === 'multi' ? q.answer.includes(i) : q.answer === i;
    h += `<div class="choices">` + ch.map((c,i) => {
      let cls = isSel(i) ? ' sel' : '';
      if(reveal){ if(isAns(i)) cls += ' correct'; else if(isSel(i)) cls += ' wrong'; }
      return `<div class="choice${cls}" data-i="${i}"><span class="${q.type==='multi' ? 'box' : 'bubble'}"></span><span>${c}</span></div>`;
    }).join('') + `</div>`;
  }
  if(!reveal){
    const hints = { qc:'Select one answer choice.', mcq:'Select one answer choice.', multi:'Select one or more answer choices.', numeric:'Enter your answer as an integer or a decimal in the answer box.' };
    h += `<div class="hint"><span>${hints[q.type]}</span></div>`;
  }
  if(reveal && q.explain) h += `<div class="explain"><b>Explanation:</b> ${q.explain}</div>`;
  return h;
}

function setTools(mode){
  ['markBtn','backBtn','nextBtn'].forEach(id => $('#'+id).classList.toggle('hidden', mode !== 'q'));
  $('#reviewBtn').classList.toggle('hidden', mode === 'break');
  $('#calcBtn').classList.toggle('hidden', mode === 'break');
  $('#reviewBtn').textContent = mode === 'review' ? 'Return' : 'Review';
}

function renderQ(){
  view = 'q'; setTools('q');
  const q = curQ(), ss = st(), n = sec().questions.length;
  $('#secInfo').innerHTML = `<b>Section ${S.cur+1} of ${S.secIdx.length}</b> | Question ${S.q+1} of ${n}`;
  $('#markBtn').classList.toggle('on', ss.marked[S.q]);
  $('#markBtn').textContent = ss.marked[S.q] ? 'Unmark' : 'Mark';
  $('#backBtn').disabled = S.q === 0;
  $('#qArea').innerHTML = questionHTML(q, ss.answers[S.q], false);
  $$('#qArea .choice').forEach(el => el.onclick = () => choose(+el.dataset.i));
  const ni = $('#numIn');
  if(ni) ni.oninput = () => {
    ni.value = ni.value.replace(/[^0-9.\-]/g, '');
    st().answers[S.q] = ni.value.trim() === '' ? null : ni.value.trim(); save();
  };
  $('[data-k=transfer]').disabled = q.type !== 'numeric';
  drawTimer(); save();
}

function choose(i){
  const q = curQ(), ss = st();
  if(q.type === 'multi'){
    const a = new Set(ss.answers[S.q] || []);
    a.has(i) ? a.delete(i) : a.add(i);
    ss.answers[S.q] = a.size ? [...a].sort((x,y) => x-y) : null;
  } else ss.answers[S.q] = i;
  renderQ();
}

$('#nextBtn').onclick   = () => { if(S.q < sec().questions.length-1){ S.q++; renderQ(); } else showReview(); };
$('#backBtn').onclick   = () => { if(S.q > 0){ S.q--; renderQ(); } };
$('#markBtn').onclick   = () => { st().marked[S.q] = !st().marked[S.q]; renderQ(); };
$('#reviewBtn').onclick = () => view === 'review' ? renderQ() : showReview();
$('#calcBtn').onclick   = () => toggleCalc();
$('#quitBtn').onclick   = () => { if(confirm('Quit now and see results? Unanswered questions count as incorrect.')) finish(); };
$('#timeToggle').onclick = () => { timeHidden = !timeHidden; drawTimer(); };

function showReview(){
  view = 'review'; setTools('review');
  const ss = st(), qs = sec().questions;
  const answered = ss.answers.filter(a => a != null).length, marked = ss.marked.filter(Boolean).length;
  $('#qArea').innerHTML = `
    <h2 style="font-family:Arial;margin-top:0">Review — Section ${S.cur+1}</h2>
    <p style="font-family:Arial;font-size:15px">Answered <b>${answered}</b> of ${qs.length} · Marked <b>${marked}</b>. Click a question to go to it.</p>
    <table class="review"><tr><th>Question</th><th>Status</th><th>Marked</th></tr>
    ${qs.map((q,i) => `<tr data-i="${i}" class="${i===S.q ? 'cur' : ''}"><td>${i+1}</td>
      <td class="${ss.answers[i]==null ? 'na' : ''}">${ss.answers[i]==null ? 'Not Answered' : 'Answered'}</td>
      <td>${ss.marked[i] ? '⚑ Marked' : ''}</td></tr>`).join('')}
    </table>
    <div class="center" style="margin-top:20px">
      <button class="btn ghost" onclick="renderQ()">Return to Question ${S.q+1}</button>
      <button class="btn danger" onclick="confirmEnd()">End Section</button>
    </div>`;
  $$('table.review tr[data-i]').forEach(tr => tr.onclick = () => { S.q = +tr.dataset.i; renderQ(); });
}
function confirmEnd(){
  const left = st().answers.filter(a => a == null).length;
  if(confirm(left ? `You have ${left} unanswered question(s). End this section anyway?` : 'End this section? You cannot return to it.')) endSection();
}
function endSection(){
  clearInterval(tick);
  if(S.cur < S.secIdx.length - 1){
    S.cur++; S.q = 0; save();
    view = 'break'; setTools('break'); toggleCalc(false);
    $('#secInfo').innerHTML = '<b>Section complete</b>'; $('#timer').textContent = ''; $('#timeToggle').classList.add('hidden');
    $('#qArea').innerHTML = `<div class="center" style="padding-top:80px;font-family:Arial">
      <h2>Section ${S.cur} complete</h2>
      <p>Next: Section ${S.cur+1} — ${sec().questions.length} questions, ${sec().minutes} minutes.</p>
      <button class="btn" onclick="enterSection(true)">Begin Section ${S.cur+1}</button></div>`;
  } else finish();
}

function isCorrect(q, a){
  if(a == null) return false;
  if(q.type === 'multi') return a.length === q.answer.length && q.answer.every(x => a.includes(x));
  if(q.type === 'numeric'){ const v = parseFloat(a); return !isNaN(v) && Math.abs(v - q.answer) < 1e-9; }
  return a === q.answer;
}
function fmtAns(q, a){
  if(a == null) return '—';
  if(q.type === 'numeric') return String(a);
  if(q.type === 'multi') return a.map(i => L[i]).join(', ');
  return L[a];
}

function finish(){
  clearInterval(tick); toggleCalc(false);
  S.finished = true; store.del(SAVE_KEY);
  let score = 0, total = 0, time = 0;
  const per = S.sections.map((ss,k) => {
    const qs = test().sections[S.secIdx[k]].questions;
    const c = qs.filter((q,i) => isCorrect(q, ss.answers[i])).length;
    score += c; total += qs.length; time += ss.time.reduce((x,y) => x+y, 0);
    return { c, n: qs.length };
  });
  const h = store.get(HIST_KEY) || [];
  const partial = S.secIdx.length < test().sections.length ? ` (Section ${S.secIdx[0]+1})` : '';
  h.unshift({ date: Date.now(), title: test().title + partial, score, total, time });
  store.set(HIST_KEY, h.slice(0, 30));
  showResults(per, score, total, time);
}

let RESULT_ROWS = [];
function showResults(per, score, total, time){
  show('results');
  RESULT_ROWS = [];
  S.sections.forEach((ss,k) => test().sections[S.secIdx[k]].questions.forEach((q,i) =>
    RESULT_ROWS.push({ k, i, q, a: ss.answers[i], ok: isCorrect(q, ss.answers[i]), t: ss.time[i], m: ss.marked[i] })));
  $('#resArea').innerHTML = `
    <h1 style="margin-top:0;color:var(--bar)">Results — ${test().title}</h1>
    <div class="score">${score} / ${total} <span style="font-size:20px;color:#555">(${Math.round(100*score/total)}%)</span></div>
    <p>${per.map((p,k) => `Section ${S.secIdx[k]+1}: <b>${p.c}/${p.n}</b>`).join(' · ')}
       · Time on questions: ${fmtTime(time)} · Avg ${fmtTime(time/total)} per question</p>
    <div class="filters"><button class="btn" data-f="all">All</button><button class="btn ghost" data-f="wrong">Incorrect / blank</button><button class="btn ghost" data-f="marked">Marked</button></div>
    <table class="list" id="resTable"></table>
    <p><button class="btn" onclick="start(S.ti, S.secIdx.length > 1 ? 'all' : S.secIdx[0])">Retake</button>
       <button class="btn ghost" onclick="home()">Home</button></p>`;
  $$('.filters .btn').forEach(b => b.onclick = () => { $$('.filters .btn').forEach(x => x.classList.toggle('ghost', x !== b)); drawRows(b.dataset.f); });
  drawRows('all');
}
function drawRows(f){
  const rows = RESULT_ROWS.filter(r => f === 'all' || (f === 'wrong' && !r.ok) || (f === 'marked' && r.m));
  $('#resTable').innerHTML = `<tr><th>Sec</th><th>Q</th><th>Your answer</th><th>Correct</th><th>Result</th><th>Time</th><th></th></tr>` +
    (rows.length ? rows.map((r,j) => `
      <tr><td>${S.secIdx[r.k]+1}</td><td>${r.i+1}${r.m ? ' ⚑' : ''}</td><td>${fmtAns(r.q, r.a)}</td><td>${fmtAns(r.q, r.q.answer)}</td>
        <td class="${r.ok ? 'ok' : 'bad'}">${r.ok ? '✔ Correct' : (r.a == null ? '— Blank' : '✘ Wrong')}</td><td>${fmtTime(r.t)}</td>
        <td><button class="btn ghost" style="padding:4px 10px;margin:0" data-j="${j}">View</button></td></tr>
      <tr class="detail hidden" id="d${j}"><td colspan="7"><div class="sheet reveal" style="margin:6px 0;min-height:0;padding:20px 26px">${questionHTML(r.q, r.a, true)}</div></td></tr>`).join('')
    : '<tr><td colspan="7" class="muted">Nothing here.</td></tr>');
  $$('#resTable [data-j]').forEach(b => b.onclick = () => {
    const d = $('#d' + b.dataset.j); d.classList.toggle('hidden');
    b.textContent = d.classList.contains('hidden') ? 'View' : 'Hide';
  });
}

const C = { expr:'', mem:0, lock:false, err:false, shown:'0' };
const NUMRE = /n?(\d+\.?\d*|\.\d+)$/;
const depth = e => (e.match(/\(/g) || []).length - (e.match(/\)/g) || []).length;

function numStr(v){
  if(!isFinite(v) || Math.abs(v) >= 1e13) return null;
  let s = Math.abs(v).toFixed(10);
  s = s.replace(/0+$/, '').replace(/\.$/, '');
  return (v < 0 && s !== '0' ? 'n' : '') + s;
}
function evalExpr(s){
  let i = 0; const peek = () => s[i];
  function expr(){ let v = term(); while(peek() === '+' || peek() === '-'){ const o = s[i++], t = term(); v = o === '+' ? v + t : v - t; } return v; }
  function term(){ let v = factor(); while(peek() === '*' || peek() === '/'){ const o = s[i++], f = factor(); v = o === '*' ? v * f : v / f; } return v; }
  function factor(){
    if(peek() === 'n'){ i++; return -factor(); }
    if(peek() === '('){ i++; const v = expr(); if(peek() === ')') i++; return v; }
    const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/); if(!m) throw 0;
    i += m[0].length; return parseFloat(m[0]);
  }
  const v = expr(); if(i < s.length) throw 0; return v;
}
function lastOperand(e){
  if(e.endsWith(')')){
    let d = 0;
    for(let i = e.length-1; i >= 0; i--){
      if(e[i] === ')') d++;
      else if(e[i] === '(' && --d === 0) return (i > 0 && e[i-1] === 'n') ? i-1 : i;
    }
    return -1;
  }
  const m = e.match(NUMRE); return m ? e.length - m[0].length : -1;
}
function calcKey(k){
  if(k === 'C'){ Object.assign(C, { expr:'', lock:false, err:false, shown:'0' }); return calcShow(); }
  if(k === 'transfer'){ const ni = $('#numIn'); if(ni && view === 'q' && !C.err){ ni.value = C.shown; ni.oninput(); } return; }
  if(C.err) return;
  let e = C.expr;
  if(k === 'MC'){ C.mem = 0; return calcShow(); }
  if(k === 'M+'){ const v = parseFloat(C.shown); if(!isNaN(v)) C.mem += v; return calcShow(); }
  if(/^[0-9.]$/.test(k)){
    if(C.lock){ const s = lastOperand(e); if(s >= 0) e = e.slice(0, s); C.lock = false; }
    if(/\)$/.test(e)) e += '*';
    const m = e.match(NUMRE);
    if(k === '.'){ if(m && m[1].includes('.')) return; e += m ? '.' : '0.'; }
    else if(m && m[1] === '0') e = e.slice(0, -1) + k;
    else if(m && m[1].replace('.', '').length >= 12) return;
    else e += k;
  } else if('+-*/'.includes(k)){
    C.lock = false;
    if(e === '') e = '0';
    if(/[(n]$/.test(e)) return;
    e = e.replace(/[+\-*/]$/, '') + k;
  } else if(k === '('){
    C.lock = false;
    if(/[\d.)]$/.test(e)) e += '*';
    e += '(';
  } else if(k === ')'){
    if(depth(e) <= 0 || !/[\d.)]$/.test(e)) return;
    e += ')'; C.lock = false;
  } else if(k === '='){
    e = e.replace(/[+\-*/n(]+$/, ''); if(!e) return;
    e += ')'.repeat(Math.max(0, depth(e)));
    let r = null; try{ r = numStr(evalExpr(e)); }catch(_){}
    if(r === null){ C.err = true; return calcShow(); }
    e = r; C.lock = true;
  } else if(k === 'sqrt'){
    const s = lastOperand(e); if(s < 0) return;
    let v; try{ v = evalExpr(e.slice(s)); }catch(_){ return; }
    const r = v < 0 ? null : numStr(Math.sqrt(v));
    if(r === null){ C.err = true; return calcShow(); }
    e = e.slice(0, s) + r; C.lock = true;
  } else if(k === 'neg'){
    const s = lastOperand(e); if(s < 0) return;
    e = e[s] === 'n' ? e.slice(0, s) + e.slice(s+1) : e.slice(0, s) + 'n' + e.slice(s);
  } else if(k === 'CE'){
    const s = lastOperand(e); if(s >= 0) e = e.slice(0, s); C.lock = false;
  } else if(k === 'MR'){
    const r = numStr(C.mem), s = lastOperand(e);
    if(s >= 0 && (C.lock || NUMRE.test(e))) e = e.slice(0, s);
    else if(/\)$/.test(e)) e += '*';
    e += r; C.lock = true;
  }
  C.expr = e; calcShow();
}
function calcShow(){
  let d = C.shown;
  if(C.err) d = 'Error';
  else if(C.expr === '') d = '0';
  else {
    const s = lastOperand(C.expr);
    if(s >= 0){
      try{ d = C.expr.endsWith(')') ? (numStr(evalExpr(C.expr.slice(s))) || 'Error').replace('n','-') : C.expr.slice(s).replace('n','-'); }catch(_){}
    }
  }
  C.shown = d;
  $('#calcDisp').textContent = d;
  const pe = C.expr.replace(/n/g,'−').replace(/\*/g,'×').replace(/\//g,'÷').replace(/-/g,'−');
  $('#calcExpr').textContent = pe.length > 30 ? '…' + pe.slice(-29) : pe;
  $('#calcMem').textContent = C.mem ? 'M' : '';
}
function toggleCalc(force){
  const c = $('#calc'), on = force === undefined ? c.classList.contains('hidden') : force;
  c.classList.toggle('hidden', !on); $('#calcBtn').classList.toggle('on', on);
}
$$('.calc-grid button').forEach(b => b.onclick = () => calcKey(b.dataset.k));
(() => {
  const c = $('#calc'), h = $('#calcHead'); let dx, dy, drag = false;
  h.addEventListener('pointerdown', e => { if(e.target.tagName === 'BUTTON') return; drag = true; const r = c.getBoundingClientRect(); dx = e.clientX - r.left; dy = e.clientY - r.top; h.setPointerCapture(e.pointerId); });
  h.addEventListener('pointermove', e => { if(!drag) return; c.style.left = Math.max(0, e.clientX - dx) + 'px'; c.style.top = Math.max(0, e.clientY - dy) + 'px'; c.style.right = 'auto'; c.style.bottom = 'auto'; });
  h.addEventListener('pointerup', () => drag = false);
})();
document.addEventListener('keydown', e => {
  if($('#calc').classList.contains('hidden') || e.target.tagName === 'INPUT') return;
  const map = { Enter:'=', '=':'=', Backspace:'CE', Escape:'C' };
  const k = map[e.key] || (/^[0-9.+\-*/()]$/.test(e.key) ? e.key : null);
  if(k){ e.preventDefault(); calcKey(k); }
});

home();
</script>
</body>
</html>
