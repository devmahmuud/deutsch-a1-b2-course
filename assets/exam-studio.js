/* ESATI BD — Goethe-Institut A1–B1 4-Skill Exam Studio, Timed Mock Exam & Ausbildung Interview Engine
 * Strictly Deutsch + বাংলা · Audio speed strictly 0.7x / 1x / 1.3x · Offline-first + Cloud Sync */
(function(){
"use strict";

let activeTimer = null;
let activeCtx = null;

function clearMockTimer(){
  if(activeTimer){ clearInterval(activeTimer); activeTimer = null; }
}

function fmtClock(sec){
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
}

function countGermanWords(text, excludeGreeting){
  const raw = String(text || "").trim();
  if(!raw) return 0;
  let body = raw;
  if(excludeGreeting){
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if(lines.length >= 3){
      const first = lines[0];
      const last = lines[lines.length - 1];
      let start = 0, end = lines.length;
      if(/^(sehr geehrte|liebe|lieber|hallo|guten tag)/i.test(first)) start = 1;
      if(/^(mit freundlichen grüßen|viele grüße|freundliche grüße|beste grüße|herzliche grüße|liebe grüße)/i.test(lines[end - 1])){
        end -= 1;
      } else if(end >= 2 && /^(mit freundlichen grüßen|viele grüße|freundliche grüße|beste grüße|herzliche grüße|liebe grüße)/i.test(lines[end - 2])){
        end -= 2;
      }
      if(end > start) body = lines.slice(start, end).join(" ");
    }
  }
  const toks = body.match(/[A-Za-zÄÖÜäöüß0-9]+(?:-[A-Za-zÄÖÜäöüß0-9]+)*/g);
  return toks ? toks.length : 0;
}

function ensureTrainerState(S){
  if(!S.trainer || typeof S.trainer !== "object") S.trainer = {};
  if(!S.trainer.lesen || typeof S.trainer.lesen !== "object") S.trainer.lesen = {};
  if(!S.trainer.hoeren || typeof S.trainer.hoeren !== "object") S.trainer.hoeren = {};
  if(!S.trainer.schreiben || typeof S.trainer.schreiben !== "object") S.trainer.schreiben = {};
  if(!S.trainer.mock || typeof S.trainer.mock !== "object") S.trainer.mock = {};
  return S.trainer;
}

function calcAvgObj(obj, totalParts){
  const vals = Object.values(obj || {}).filter(v => typeof v === "number");
  if(!vals.length) return null;
  const sum = vals.reduce((a, b) => a + b, 0);
  return Math.round(sum / Math.max(vals.length, totalParts || vals.length));
}

function copyTextSafe(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}
function fallbackCopy(text){
  try{
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;left:-9999px;top:0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    ta.remove(); return ok;
  }catch(e){ return false; }
}

function buildSchreibenAiPrompt(level, task, draftText, wc){
  const lpList = (task.leitpunkte || []).map((p, i) => `${i + 1}. ${p.de} (${p.bn})`).join("\n");
  const targetStr = task.targetWords ? `${task.targetWords[0]}–${task.targetWords[1]} Wörter` : "ca. 40 Wörter";
  const exclNote = task.excludeGreetingNote ? " (Anrede ও Gruß বাদে ~৪০ শব্দ গণনা করতে হবে)" : "";
  return [
    `# Goethe-Zertifikat ${level} · Schreiben AI Examiner Evaluation`,
    ``,
    `You are an official **Goethe-Institut ${level} Schreiben Examiner** evaluating a Bangladeshi Ausbildung candidate's German writing. Reply in **Bengali** (keep German corrections and model sentences in German).`,
    ``,
    `## Official Task (${task.titleDe})`,
    `- **Situation:** ${task.scenarioDe}`,
    `- **Required Points (Leitpunkte):**`,
    lpList,
    `- **Target Length:** ${targetStr}${exclNote}`,
    ``,
    `## Candidate's Submission (${wc} words)`,
    `\`\`\``,
    draftText.trim() || "(খালি ড্রাফট)",
    `\`\`\``,
    ``,
    `## Grading Rubric (Official Goethe ${level} 4 Criteria — 100% scale, PASS >= 60%)`,
    `1. **Aufgabenerfüllung (কাজের পূর্ণতা — ২৫%):** প্রতিটি Leitpunkt সঠিকভাবে কাভার হয়েছে কি না, সঠিক শব্দসংখ্যা ও রীতি (du/Sie)।`,
    `2. **Kohärenz (ধারাবাহিকতা ও যুক্তিবিন্যাস — ২৫%):** বাক্যের সংযোগ, অনুচ্ছেদ, শুভেচ্ছা/সমাপ্তি।`,
    `3. **Wortschatz (শব্দভান্ডার — ২৫%):** ${level} মানের উপযুক্ত ও বৈচিত্র্যময় শব্দ।`,
    `4. **Strukturen (ব্যাকরণ ও বানান — ২৫%):** ক্রিয়ার অবস্থান (V2/Nebensatz), কেস, আর্টিকেল, বড় হাতের অক্ষর ও যতিচিহ্ন।`,
    ``,
    `Please provide:`,
    `1. **স্কোরকার্ড (৪টি মানদণ্ড আলাদা + মোট শতাংশ + PASS/REVIEW রায়)**`,
    `2. **ভুল সংশোধন টেবিল** (ভুল বাক্য → সঠিক জার্মান → বাংলায় সংক্ষিপ্ত নিয়ম)`,
    `3. **উন্নত ${level} সংস্করণ** (প্রার্থীর লেখাকে ভিত্তি করেই প্রাকৃতিক ${level} জার্মান ভার্সন)`
  ].join("\n");
}

function buildInterviewAiPrompt(trackLabel, items){
  const qList = items.map((it, i) => `${i + 1}. [${it.id}] ${it.qDe} (${it.qBn})`).join("\n");
  return [
    `# Ausbildung Vorstellungsgespräch — Live AI German Interviewer (Goethe B1 Level)`,
    ``,
    `You are a friendly, realistic German **Ausbildungsleiter / HR Interviewer** conducting a live mock job interview for a Bangladeshi candidate applying for an **Ausbildung in Germany** (Track: **${trackLabel}**).`,
    ``,
    `## Strict Rules`,
    `1. Ask **one German question at a time** from the list below (using clear, natural **Goethe B1 German** — no C1/C2 jargon).`,
    `2. Wait for the candidate's German answer before giving brief, constructive feedback in **Bengali** (grammar fix + stronger B1 Redemittel + 1–10 score for that answer) and then immediately ask the next question.`,
    `3. After 5–8 questions (or when the candidate says "Ende"), provide a final **Ausbildung Interview Scorecard in Bengali** (Sprachniveau, Motivation, Höflichkeit, Top 3 Improvements, Hiring Verdict).`,
    ``,
    `## Interview Question Pool (${items.length} Questions)`,
    qList,
    ``,
    `**Start now:** Greet the candidate politely in German ("Guten Tag! Schön, dass Sie heute Zeit für unser Gespräch haben…") and ask **Question 1**!`
  ].join("\n");
}

function mount(container, ctx){
  clearMockTimer();
  activeCtx = ctx;
  const LV = ctx.level;
  const DATA = (window.ESA_EXAM_DATA && window.ESA_EXAM_DATA[LV]) || null;
  const IV = window.ESA_AUSBILDUNG_INTERVIEW || null;
  const esc = ctx.esc;
  const bn = ctx.bn;
  const tr = ensureTrainerState(ctx.state);

  if(!DATA){
    container.innerHTML = `<a class="back bn" href="${ctx.hPath("")}">← সব ধাপ</a>
      <div class="ex-card"><h2 class="bn">Goethe ${esc(LV)} ৪-স্কিল পরীক্ষা স্টুডিও</h2>
      ${bn("আমাদের মূল লক্ষ্য Goethe A1, A2 ও B1 Ausbildung পরীক্ষা প্রস্তুতি। ৪-স্কিল স্টুডিও ও মক টেস্ট ব্যবহার করতে উপরের A1, A2 বা B1 লেভেলে যান।")}
      <div class="ex-action-row">
        <a class="btn bn" style="text-decoration:none" href="#B1/trainer">Deutsch B1 ৪-স্কিল স্টুডিও →</a>
        <a class="btn ghost bn" style="text-decoration:none" href="#A2/trainer">Deutsch A2 স্টুডিও</a>
        <a class="btn ghost bn" style="text-decoration:none" href="#A1/trainer">Deutsch A1 স্টুডিও</a>
      </div></div>`;
    return;
  }

  let activeTab = ctx.initialTab || "lesen";
  if(activeTab === "interview" && !IV) activeTab = "lesen";
  let lesenTeilIdx = 0;
  let hoerenTeilIdx = 0;
  let schreibenIdx = 0;
  let ivTrack = "all";

  // In-memory selections per session
  const lesenSel = {};   // teil -> { qId: optIdx }
  const lesenGraded = {}; // teil -> bool
  const hoerenSel = {};  // teil -> { qId: optIdx }
  const hoerenGraded = {}; // teil -> bool
  const hoerenPlays = {}; // trackId -> count played

  // Timed Mock State
  let mockState = {
    active: false,
    mode: DATA.modular ? "lesen" : "written", // B1 modular: 'lesen' | 'hoeren' | 'schreiben'; A1/A2: 'written'
    remainingSec: 0,
    paused: false,
    sel: {},
    plays: {},
    submitted: false,
    result: null
  };

  function renderShell(){
    ctx.stopAudio();
    const lAvg = calcAvgObj(tr.lesen, DATA.lesen.length);
    const hAvg = calcAvgObj(tr.hoeren, DATA.hoeren.length);
    const sDone = Object.keys(tr.schreiben || {}).filter(k => {
      const d = tr.schreiben[k];
      return d && ((d.text && d.text.trim().length >= 25) || (d.formScore != null));
    }).length;
    const mockBest = typeof tr.mock?.bestPct === "number" ? tr.mock.bestPct : null;

    const tabs = [
      ["lesen", "📖 Lesen · পড়া", `${DATA.lesen.reduce((a, t) => a + t.passages.reduce((x, p) => x + p.questions.length, 0), 0)}`],
      ["hoeren", "🎧 Hören · শোনা", `${DATA.hoeren.reduce((a, t) => a + t.tracks.reduce((x, p) => x + p.questions.length, 0), 0)}`],
      ["schreiben", "✍️ Schreiben · লেখা", `${DATA.schreiben.length}`],
      ["mock", "⏱ Mock · মক পরীক্ষা", DATA.modular ? "মডুলার" : `${DATA.writtenBlockMin} মি.`]
    ];
    if(IV){
      tabs.push(["interview", "💼 Ausbildung ইন্টারভিউ", `${IV.items.length}`]);
    }

    container.innerHTML = `<div class="ex-wrap">
      <a class="back bn" href="${ctx.hPath("")}">← Deutsch ${esc(LV)} সব ধাপ</a>
      <section class="ex-banner">
        <div class="ex-banner-top">
          <span class="ex-badge bn">Goethe-Institut অফিশিয়াল কাঠামো · ${esc(LV)}</span>
          <span class="ex-badge gold bn">Ausbildung ৪-স্কিল স্টুডিও</span>
        </div>
        <h1>${esc(DATA.examName)}</h1>
        <p class="ex-pass-rule bn" lang="bn"><b>পাস মানদণ্ড:</b> ${esc(DATA.passRuleBn)}</p>
        <div class="ex-kpi-row">
          <div class="ex-kpi ${lAvg >= 60 ? "pass" : ""}"><span class="k bn">Lesen গড়</span><span class="v">${lAvg != null ? lAvg + "%" : "—"}</span></div>
          <div class="ex-kpi ${hAvg >= 60 ? "pass" : ""}"><span class="k bn">Hören গড়</span><span class="v">${hAvg != null ? hAvg + "%" : "—"}</span></div>
          <div class="ex-kpi ${sDone > 0 ? "pass" : ""}"><span class="k bn">Schreiben অনুশীলন</span><span class="v">${sDone} / ${DATA.schreiben.length}</span></div>
          <div class="ex-kpi ${mockBest != null && mockBest >= 60 ? "pass" : ""}"><span class="k bn">সেরা মক স্কোর</span><span class="v">${mockBest != null ? mockBest + "%" : "—"}</span></div>
        </div>
      </section>
      <nav class="ex-nav" role="tablist" aria-label="পরীক্ষার দক্ষতাসমূহ">
        ${tabs.map(([id, lbl, cnt]) => `<button type="button" class="ex-tab bn ${activeTab === id ? "active" : ""}" data-extab="${id}" role="tab" aria-selected="${activeTab === id}">${lbl} <span class="ex-dot">(${cnt})</span></button>`).join("")}
      </nav>
      <div id="exStage"></div>
    </div>`;

    container.querySelectorAll("[data-extab]").forEach(btn => {
      btn.onclick = () => {
        if(mockState.active && !mockState.submitted){
          clearMockTimer();
          mockState.active = false;
        }
        activeTab = btn.dataset.extab;
        renderShell();
      };
    });

    const stage = document.getElementById("exStage");
    if(activeTab === "lesen") renderLesen(stage);
    else if(activeTab === "hoeren") renderHoeren(stage);
    else if(activeTab === "schreiben") renderSchreiben(stage);
    else if(activeTab === "mock") renderMock(stage);
    else if(activeTab === "interview") renderInterview(stage);
  }

  /* ==================== 1. LESEN (Authentic Exam Texts) ==================== */
  function renderLesen(stage){
    const teil = DATA.lesen[lesenTeilIdx] || DATA.lesen[0];
    const tKey = "t" + teil.teil;
    const sel = lesenSel[tKey] || (lesenSel[tKey] = {});
    const graded = !!lesenGraded[tKey];
    const allQs = teil.passages.flatMap(p => p.questions);
    const rightCount = graded ? allQs.filter(q => sel[q.id] === q.answer).length : 0;
    const pct = graded && allQs.length ? Math.round((rightCount / allQs.length) * 100) : null;

    let h = `<div class="ex-teil-bar">
      ${DATA.lesen.map((t, idx) => `<button type="button" class="ex-teil-btn bn ${idx === lesenTeilIdx ? "active" : ""} ${typeof tr.lesen["t" + t.teil] === "number" && tr.lesen["t" + t.teil] >= 60 ? "done" : ""}" data-lteil="${idx}">Teil ${t.teil}${typeof tr.lesen["t" + t.teil] === "number" ? " (" + tr.lesen["t" + t.teil] + "%)" : ""}</button>`).join("")}
    </div>
    <div class="ex-card">
      <h2>${esc(teil.titleDe)}</h2>
      <div class="bn" lang="bn" style="color:var(--muted);font-size:.9rem">${esc(teil.titleBn)}</div>
      <div class="ex-inst bn" lang="bn">${esc(teil.instructionBn)} <br><small>💡 যেকোনো জার্মান শব্দে ট্যাপ করলে Word Inspector ও Anki FSRS বটম শিট খুলবে।</small></div>`;

    if(Array.isArray(teil.sharedOptions) && teil.sharedOptions.length){
      h += `<div class="ex-shared-grid">${teil.sharedOptions.map(ad => `<div class="ex-ad">
        <div class="ex-ad-head"><span class="ex-ad-code">${esc(ad.code)}</span><span class="ex-ad-title">${esc(ad.titleDe)}</span></div>
        <div class="ex-ad-body">${esc(ad.bodyDe)}</div>
        ${graded && ad.bodyBn ? `<div class="ex-tr-bn bn" lang="bn" style="margin-top:6px">${esc(ad.bodyBn)}</div>` : ""}
      </div>`).join("")}</div>`;
    }

    teil.passages.forEach((p, pi) => {
      h += `<article class="ex-passage kind-${esc(p.kind || "article")}">
        <div class="ex-phead">
          <span class="ex-pbadge">${esc(p.badgeDe || "Text")}</span>
          <button type="button" class="say" data-say-p="${pi}" aria-label="পাঠ্য শুনুন" title="পাঠ্যটি শুনুন">🔊</button>
        </div>
        ${p.titleDe ? `<div class="ex-ptitle">${esc(p.titleDe)}</div>` : ""}
        ${p.metaDe ? `<div class="ex-pmeta">${esc(p.metaDe)}</div>` : ""}
        <div class="ex-pbody">${esc(p.bodyDe)}</div>
        ${p.bodyBn ? `<button type="button" class="ex-bn-toggle bn" data-tog-pbn="${pi}">👁 বাংলা অনুবাদ দেখুন</button>
        <div class="ex-bn-box bn" lang="bn" id="pbn-${pi}" hidden>${esc(p.bodyBn)}</div>` : ""}
        <div class="ex-q-list">${p.questions.map((q, qi) => renderQuestionHtml(q, sel[q.id], graded, qi + 1)).join("")}</div>
      </article>`;
    });

    if(graded){
      const weakMods = [...new Set(allQs.filter(q => sel[q.id] !== q.answer && q.grammarMod).map(q => q.grammarMod))];
      h += `<div class="ex-score-card ${pct >= 60 ? "pass" : "fail"}">
        <div class="ex-score-big">${pct}%</div>
        <div class="bn" lang="bn">${allQs.length}টির মধ্যে ${rightCount}টি সঠিক — ${pct >= 60 ? "Goethe মানদণ্ডে পাস (≥ ৬০%)!" : "পাস করতে কমপক্ষে ৬০% প্রয়োজন। নিচের ব্যাখ্যা পড়ে আবার চেষ্টা করুন।"}</div>
        ${weakMods.length ? `<div class="ex-weak-box bn" lang="bn"><b>দুর্বল ব্যাকরণ রিভিশন করুন:</b><div class="ex-weak-chips">${weakMods.map(m => `<a class="ex-mod-link" href="${ctx.hPath("module-" + m)}">→ ধাপ ${m}-এ যান</a>`).join("")}</div></div>` : ""}
      </div>`;
    }

    h += `<div class="ex-action-row">
      ${!graded ? `<button type="button" class="btn bn" id="gradeLesen">✓ উত্তর যাচাই করুন (${Object.keys(sel).length}/${allQs.length})</button>` : `<button type="button" class="btn bn" id="retryLesen">↻ আবার অনুশীলন করুন</button>`}
      ${lesenTeilIdx < DATA.lesen.length - 1 ? `<button type="button" class="btn ghost bn" id="nextLesenTeil">পরের অংশ (Teil ${DATA.lesen[lesenTeilIdx + 1].teil}) →</button>` : ""}
    </div></div>`;

    stage.innerHTML = h;

    stage.querySelectorAll("[data-lteil]").forEach(b => b.onclick = () => { lesenTeilIdx = +b.dataset.lteil; renderLesen(stage); window.scrollTo(0, 0); });
    stage.querySelectorAll("[data-say-p]").forEach(b => b.onclick = () => {
      const p = teil.passages[+b.dataset.sayP];
      if(p) { ctx.stopAudio(); ctx.speak(p.bodyDe); }
    });
    stage.querySelectorAll("[data-tog-pbn]").forEach(b => b.onclick = () => {
      const box = document.getElementById("pbn-" + b.dataset.togPbn);
      if(!box) return;
      box.hidden = !box.hidden;
      b.textContent = box.hidden ? "👁 বাংলা অনুবাদ দেখুন" : "🙈 বাংলা অনুবাদ লুকান";
    });
    stage.querySelectorAll("[data-qopt]").forEach(b => b.onclick = () => {
      if(graded) return;
      const [qid, oi] = b.dataset.qopt.split("::");
      sel[qid] = +oi;
      renderLesen(stage);
    });
    const gradeBtn = document.getElementById("gradeLesen");
    if(gradeBtn) gradeBtn.onclick = () => {
      lesenGraded[tKey] = true;
      const score = Math.round((allQs.filter(q => sel[q.id] === q.answer).length / allQs.length) * 100);
      if(typeof tr.lesen[tKey] !== "number" || score > tr.lesen[tKey]) tr.lesen[tKey] = score;
      ctx.saveState();
      renderShell();
    };
    const retryBtn = document.getElementById("retryLesen");
    if(retryBtn) retryBtn.onclick = () => {
      lesenSel[tKey] = {};
      lesenGraded[tKey] = false;
      renderLesen(stage);
    };
    const nextBtn = document.getElementById("nextLesenTeil");
    if(nextBtn) nextBtn.onclick = () => { lesenTeilIdx++; renderLesen(stage); window.scrollTo(0, 0); };
  }

  function renderQuestionHtml(q, chosen, graded, num){
    const isRight = graded && chosen === q.answer;
    const isWrong = graded && chosen !== q.answer;
    const cls = graded ? (isRight ? "is-right" : "is-wrong") : "";
    const isMatch = q.type === "match";
    return `<div class="ex-q ${cls}">
      <div class="ex-q-prompt">${num}. ${esc(q.promptDe)}</div>
      ${q.promptBn ? `<div class="ex-q-bn bn" lang="bn">${esc(q.promptBn)}</div>` : ""}
      <div class="ex-opts">${q.options.map((opt, oi) => {
        let oCls = isMatch ? "ex-opt match-opt" : "ex-opt";
        if(graded){
          if(oi === q.answer) oCls += " right";
          else if(oi === chosen) oCls += " wrong";
        } else if(oi === chosen){
          oCls += " selected";
        }
        return `<button type="button" class="${oCls}" data-qopt="${esc(q.id)}::${oi}" ${graded ? "disabled" : ""}>${esc(opt)}</button>`;
      }).join("")}</div>
      ${graded ? `<div class="ex-explain bn" lang="bn">
        <b>${isRight ? "✓ সঠিক!" : "✕ সঠিক উত্তর: " + esc(q.options[q.answer])}</b> — ${esc(q.explainBn || "")}
        ${q.grammarMod ? `<div><a class="ex-mod-link" href="${ctx.hPath("module-" + q.grammarMod)}">→ ব্যাকরণ রিভিশন: ধাপ ${q.grammarMod}</a></div>` : ""}
      </div>` : ""}
    </div>`;
  }

  /* ==================== 2. HÖREN (Blind-Mode Official Playback Lock) ==================== */
  function renderHoeren(stage){
    const teil = DATA.hoeren[hoerenTeilIdx] || DATA.hoeren[0];
    const tKey = "t" + teil.teil;
    const sel = hoerenSel[tKey] || (hoerenSel[tKey] = {});
    const graded = !!hoerenGraded[tKey];
    const allQs = teil.tracks.flatMap(tk => tk.questions);
    const rightCount = graded ? allQs.filter(q => sel[q.id] === q.answer).length : 0;
    const pct = graded && allQs.length ? Math.round((rightCount / allQs.length) * 100) : null;

    let h = `<div class="ex-teil-bar">
      ${DATA.hoeren.map((t, idx) => `<button type="button" class="ex-teil-btn bn ${idx === hoerenTeilIdx ? "active" : ""} ${typeof tr.hoeren["t" + t.teil] === "number" && tr.hoeren["t" + t.teil] >= 60 ? "done" : ""}" data-hteil="${idx}">Teil ${t.teil} (${t.maxPlays === 1 ? "১×" : "২×"})${typeof tr.hoeren["t" + t.teil] === "number" ? " · " + tr.hoeren["t" + t.teil] + "%" : ""}</button>`).join("")}
    </div>
    <div class="ex-card">
      <div class="ex-banner-top">
        <h2>${esc(teil.titleDe)}</h2>
        <span class="ex-badge ${teil.maxPlays === 1 ? "gold" : ""} bn">অফিসিয়াল প্লেব্যাক: ${teil.maxPlays === 1 ? "সর্বোচ্চ ১ বার (einmal)" : "সর্বোচ্চ ২ বার (zweimal)"}</span>
      </div>
      <div class="bn" lang="bn" style="color:var(--muted);font-size:.9rem">${esc(teil.titleBn)}</div>
      <div class="ex-inst bn" lang="bn">${esc(teil.instructionBn)}</div>
      <div class="ex-action-row" style="margin-top:0;margin-bottom:12px">
        <button type="button" class="btn ghost spd-btn bn" id="hoerenSpeedBtn">🔊 স্পিড: ${ctx.rateLabel(ctx.getUniversalRate())}</button>
        <button type="button" class="btn ghost bn" id="hoerenStopBtn">⏹ অডিও থামান</button>
      </div>`;

    teil.tracks.forEach((tk, ti) => {
      const used = hoerenPlays[tk.id] || 0;
      const left = Math.max(0, teil.maxPlays - used);
      const locked = !graded && left <= 0;
      h += `<div class="ex-audio-box" data-track-box="${esc(tk.id)}">
        <div class="ex-audio-head">
          <div>
            <strong>${esc(tk.titleDe)}</strong>
            <div class="bn" lang="bn" style="font-size:.82rem;color:var(--muted)">${esc(tk.titleBn)}</div>
          </div>
          <span class="ex-play-pill bn ${locked ? "exhausted" : ""}" id="play-pill-${esc(tk.id)}">${graded ? "রিভিউ মোড (আনলিমিটেড)" : `বাকি: ${left} / ${teil.maxPlays} বার`}</span>
        </div>
        <div class="ex-audio-ctrl">
          <button type="button" class="btn bn" data-play-track="${ti}" ${locked ? "disabled" : ""}>${locked ? "🔒 প্লেব্যাক শেষ" : "▶ অডিও শুনুন"}</button>
          <span class="ex-audio-status bn" id="status-${esc(tk.id)}">${used > 0 ? `${used} বার শোনা হয়েছে` : "শুনতে বাটনে ট্যাপ করুন"}</span>
        </div>
        <div class="ex-prog-wrap"><div class="ex-prog-fill" id="prog-${esc(tk.id)}"></div></div>
        ${!graded
          ? `<div class="ex-blind-lock bn" lang="bn" data-wi-no-inspect="true">🔒 <b>টেক্সট-লুকানো পরীক্ষা মোড:</b> আসল Goethe পরীক্ষার মতো অডিও শোনার সময় জার্মান টেক্সট লুকানো আছে। সব উত্তর বেছে <b>“উত্তর যাচাই করুন”</b> চাপলেই সম্পূর্ণ ট্রান্সক্রিপ্ট, বাংলা অনুবাদ ও Word Inspector খুলে যাবে।</div>`
          : `<div class="ex-transcript">${tk.lines.map((ln, li) => `<div class="ex-tr-line" data-tr-line="${esc(tk.id)}-${li}">
              <div class="ex-tr-who">${esc(ln.who)}</div>
              <div class="ex-tr-de">${esc(ln.de)}</div>
              <div class="ex-tr-bn bn" lang="bn">${esc(ln.bn)}</div>
            </div>`).join("")}</div>`}
        <div class="ex-q-list">${tk.questions.map((q, qi) => renderQuestionHtml(q, sel[q.id], graded, qi + 1)).join("")}</div>
      </div>`;
    });

    if(graded){
      const weakMods = [...new Set(allQs.filter(q => sel[q.id] !== q.answer && q.grammarMod).map(q => q.grammarMod))];
      h += `<div class="ex-score-card ${pct >= 60 ? "pass" : "fail"}">
        <div class="ex-score-big">${pct}%</div>
        <div class="bn" lang="bn">${allQs.length}টির মধ্যে ${rightCount}টি সঠিক — ${pct >= 60 ? "Hören পাস (≥ ৬০%)! এখন ট্রান্সক্রিপ্টের যেকোনো শব্দে ট্যাপ করে Anki-তে সেভ করতে পারবেন।" : "পাস করতে ৬০% প্রয়োজন। ট্রান্সক্রিপ্ট পড়ে আবার শুনুন ও চেষ্টা করুন।"}</div>
        ${weakMods.length ? `<div class="ex-weak-box bn" lang="bn"><b>দুর্বল ব্যাকরণ রিভিশন করুন:</b><div class="ex-weak-chips">${weakMods.map(m => `<a class="ex-mod-link" href="${ctx.hPath("module-" + m)}">→ ধাপ ${m}-এ যান</a>`).join("")}</div></div>` : ""}
      </div>`;
    }

    h += `<div class="ex-action-row">
      ${!graded ? `<button type="button" class="btn bn" id="gradeHoeren">✓ উত্তর যাচাই ও ট্রান্সক্রিপ্ট দেখুন (${Object.keys(sel).length}/${allQs.length})</button>` : `<button type="button" class="btn bn" id="retryHoeren">↻ নতুন করে ব্লাইন্ড টেস্ট দিন</button>`}
      ${hoerenTeilIdx < DATA.hoeren.length - 1 ? `<button type="button" class="btn ghost bn" id="nextHoerenTeil">পরের অংশ (Teil ${DATA.hoeren[hoerenTeilIdx + 1].teil}) →</button>` : ""}
    </div></div>`;

    stage.innerHTML = h;

    const getRate = ctx.attachLocalSpeedToggle(document.getElementById("hoerenSpeedBtn"));
    document.getElementById("hoerenStopBtn").onclick = () => ctx.stopAudio();

    stage.querySelectorAll("[data-hteil]").forEach(b => b.onclick = () => { ctx.stopAudio(); hoerenTeilIdx = +b.dataset.hteil; renderHoeren(stage); window.scrollTo(0, 0); });
    stage.querySelectorAll("[data-play-track]").forEach(b => b.onclick = () => {
      const tk = teil.tracks[+b.dataset.playTrack];
      if(!tk) return;
      const used = hoerenPlays[tk.id] || 0;
      if(!graded && used >= teil.maxPlays){
        ctx.toast("এই অংশে অফিসিয়াল প্লেব্যাক সীমা শেষ হয়েছে।", "warn", 2200);
        return;
      }
      ctx.stopAudio();
      if(!graded){
        hoerenPlays[tk.id] = used + 1;
        const left = Math.max(0, teil.maxPlays - hoerenPlays[tk.id]);
        const pill = document.getElementById("play-pill-" + tk.id);
        if(pill){
          pill.textContent = `বাকি: ${left} / ${teil.maxPlays} বার`;
          pill.classList.toggle("exhausted", left <= 0);
        }
        if(left <= 0){
          b.disabled = true;
          b.textContent = "🔒 প্লেব্যাক শেষ";
        }
      }
      const stEl = document.getElementById("status-" + tk.id);
      const prEl = document.getElementById("prog-" + tk.id);
      const texts = tk.lines.map(l => l.de);
      ctx.playSequence(texts, {
        getRate,
        gapMs: 420,
        onItem: idx => {
          if(idx >= 0){
            if(stEl) stEl.textContent = `🔊 চলছে: লাইন ${idx + 1} / ${texts.length}`;
            if(prEl) prEl.style.width = Math.round(((idx + 1) / texts.length) * 100) + "%";
            stage.querySelectorAll(`[data-tr-line^="${tk.id}-"]`).forEach((el, li) => el.classList.toggle("speaking", li === idx));
          }
        },
        onDone: () => {
          if(stEl) stEl.textContent = graded ? "শোনা সম্পন্ন" : `${hoerenPlays[tk.id] || 1} বার শোনা হয়েছে`;
          stage.querySelectorAll(`[data-tr-line^="${tk.id}-"]`).forEach(el => el.classList.remove("speaking"));
        }
      });
    });

    stage.querySelectorAll("[data-qopt]").forEach(b => b.onclick = () => {
      if(graded) return;
      const [qid, oi] = b.dataset.qopt.split("::");
      sel[qid] = +oi;
      renderHoeren(stage);
    });
    const gradeBtn = document.getElementById("gradeHoeren");
    if(gradeBtn) gradeBtn.onclick = () => {
      ctx.stopAudio();
      hoerenGraded[tKey] = true;
      const score = Math.round((allQs.filter(q => sel[q.id] === q.answer).length / allQs.length) * 100);
      if(typeof tr.hoeren[tKey] !== "number" || score > tr.hoeren[tKey]) tr.hoeren[tKey] = score;
      ctx.saveState();
      renderShell();
    };
    const retryBtn = document.getElementById("retryHoeren");
    if(retryBtn) retryBtn.onclick = () => {
      ctx.stopAudio();
      hoerenSel[tKey] = {};
      hoerenGraded[tKey] = false;
      teil.tracks.forEach(tk => { hoerenPlays[tk.id] = 0; });
      renderHoeren(stage);
    };
    const nextBtn = document.getElementById("nextHoerenTeil");
    if(nextBtn) nextBtn.onclick = () => { ctx.stopAudio(); hoerenTeilIdx++; renderHoeren(stage); window.scrollTo(0, 0); };
  }

  /* ==================== 3. SCHREIBEN WORKSHOP + AI EXAMINER GRADER ==================== */
  function renderSchreiben(stage){
    const task = DATA.schreiben[schreibenIdx] || DATA.schreiben[0];
    const saved = tr.schreiben[task.id] || { text: "", checks: {}, form: {}, updatedAt: 0 };

    let h = `<div class="ex-teil-bar">
      ${DATA.schreiben.map((t, idx) => {
        const d = tr.schreiben[t.id];
        const done = d && ((d.text && d.text.trim().length >= 25) || d.formScore >= 60);
        return `<button type="button" class="ex-teil-btn bn ${idx === schreibenIdx ? "active" : ""} ${done ? "done" : ""}" data-stask="${idx}">Teil ${t.teil} · সেট ${idx + 1}</button>`;
      }).join("")}
    </div>
    <div class="ex-card">
      <div class="ex-banner-top">
        <h2>${esc(task.titleDe)}</h2>
        <span class="ex-badge bn">প্রস্তাবিত সময়: ${task.recommendedMin || 20} মিনিট</span>
      </div>
      <div class="bn" lang="bn" style="color:var(--muted);font-size:.9rem">${esc(task.titleBn)}</div>
      <div class="ex-passage" style="margin-top:10px">
        <div class="ex-phead"><span class="ex-pbadge">Aufgabe</span><button type="button" class="say" id="sayScenario" aria-label="পরিস্থিতি শুনুন">🔊</button></div>
        <div class="ex-pbody">${esc(task.scenarioDe)}</div>
        <div class="ex-bn-box bn" lang="bn" style="margin-top:8px">${esc(task.scenarioBn)}</div>
      </div>`;

    if(task.mode === "form"){
      const formVals = saved.form || {};
      const checked = !!saved.formChecked;
      h += `<h3 class="bn">ফর্মের খালি ঘরগুলো পূরণ করুন</h3>
      <div class="ex-form-grid">${(task.fields || []).map((f, fi) => {
        const val = formVals[f.key] || "";
        const norm = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
        const isOk = checked && (f.answers || []).some(a => norm(a) === norm(val));
        return `<div class="ex-form-field ${checked ? (isOk ? "ok" : "no") : ""}">
          <label for="sf-${fi}">${esc(f.labelDe)} <span class="bn" lang="bn" style="font-weight:400;color:var(--muted)">(${esc(f.labelBn)})</span></label>
          <input id="sf-${fi}" data-fkey="${esc(f.key)}" value="${esc(val)}" autocomplete="off" placeholder="${esc(f.hintBn || "উত্তর লিখুন…")}">
          ${checked ? `<small class="bn" lang="bn" style="color:${isOk ? "var(--ok)" : "var(--no)"}">${isOk ? "✓ সঠিক!" : "সঠিক উত্তর: " + esc(f.answers[0])}</small>` : ""}
        </div>`;
      }).join("")}</div>
      <div class="ex-action-row">
        <button type="button" class="btn bn" id="checkFormBtn">✓ ফর্ম যাচাই করুন</button>
        <button type="button" class="btn ghost bn" id="resetFormBtn">↻ ফর্ম মুছুন</button>
      </div>`;
    } else {
      const wc = countGermanWords(saved.text || "", !!task.excludeGreetingNote);
      const [minW, maxW] = task.targetWords || [30, 50];
      const wcCls = wc >= minW && wc <= maxW + 15 ? "ok" : (wc > 0 ? "warn" : "");
      h += `<h3 class="bn">আবশ্যিক পয়েন্ট চেকলিস্ট (Leitpunkte)</h3>
      <div class="ex-leit-list">${(task.leitpunkte || []).map((lp, li) => {
        const ck = !!(saved.checks && saved.checks[li]);
        return `<label class="ex-leit-item ${ck ? "checked" : ""}">
          <input type="checkbox" data-lp="${li}" ${ck ? "checked" : ""}>
          <div><div style="font-weight:600">${esc(lp.de)}</div><div class="bn" lang="bn" style="font-size:.84rem;color:var(--muted)">${esc(lp.bn)}</div></div>
        </label>`;
      }).join("")}</div>

      <h3 class="bn">Redemittel (ট্যাপ করলেই লেখার বক্সে যুক্ত হবে)</h3>
      <div class="ex-rede-wrap">${(task.redemittel || []).map((rm, ri) => `<button type="button" class="ex-rede-chip" data-rm="${ri}" title="${esc(rm.bn)}">+ ${esc(rm.de)}</button>`).join("")}</div>

      <div class="keys" style="margin-bottom:8px">${["ä","ö","ü","ß","Ä","Ö","Ü"].map(k => `<button type="button" data-uk="${k}">${k}</button>`).join("")}</div>
      <textarea class="ex-textarea" id="schreibenArea" placeholder="এখানে আপনার জার্মান উত্তর লিখুন… (অফলাইনে অটো-সেভ হবে)">${esc(saved.text || "")}</textarea>
      <div class="ex-wc-bar">
        <span class="ex-wc-pill bn ${wcCls}" id="wcPill">শব্দসংখ্যা: ${wc} (লক্ষ্য: ${minW}–${maxW}${task.excludeGreetingNote ? " · Anrede/Gruß বাদে" : ""})</span>
        <span class="bn" lang="bn" style="color:var(--muted);font-size:.8rem" id="saveHint">💾 অফলাইনে সেভ ও ক্লাউড সিঙ্ক সক্রিয়</span>
      </div>
      <div class="ex-action-row">
        <button type="button" class="btn bn" id="copyAiGrade">📋 AI দিয়ে খাতা দেখান (Goethe গ্রেডার)</button>
        <button type="button" class="btn ghost bn" id="togModelBtn">👁 আদর্শ উত্তর (Musterlösung) দেখুন</button>
      </div>
      <div id="modelBox" class="ex-passage" hidden style="margin-top:12px">
        <div class="ex-phead"><span class="ex-pbadge">Musterlösung (${esc(LV)})</span><button type="button" class="say" id="sayModel" aria-label="আদর্শ উত্তর শুনুন">🔊</button></div>
        <div class="ex-pbody">${esc(task.modelDe || "")}</div>
        <div class="ex-bn-box bn" lang="bn" style="margin-top:8px">${esc(task.modelBn || "")}</div>
      </div>`;
    }

    if(Array.isArray(task.grammarMods) && task.grammarMods.length){
      h += `<div class="ex-weak-box bn" lang="bn"><b>এই টাস্কের গুরুত্বপূর্ণ ব্যাকরণ ধাপ:</b>
        <div class="ex-weak-chips">${task.grammarMods.map(m => `<a class="ex-mod-link" href="${ctx.hPath("module-" + m)}">→ ধাপ ${m}</a>`).join("")}</div></div>`;
    }
    h += `</div>`;
    stage.innerHTML = h;

    stage.querySelectorAll("[data-stask]").forEach(b => b.onclick = () => { schreibenIdx = +b.dataset.stask; renderSchreiben(stage); window.scrollTo(0, 0); });
    const saySc = document.getElementById("sayScenario");
    if(saySc) saySc.onclick = () => { ctx.stopAudio(); ctx.speak(task.scenarioDe); };

    if(task.mode === "form"){
      const saveForm = (checkedFlag) => {
        const vals = {};
        stage.querySelectorAll("[data-fkey]").forEach(inp => { vals[inp.dataset.fkey] = inp.value; });
        const norm = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
        let okCnt = 0;
        (task.fields || []).forEach(f => {
          if((f.answers || []).some(a => norm(a) === norm(vals[f.key]))) okCnt++;
        });
        const score = task.fields && task.fields.length ? Math.round((okCnt / task.fields.length) * 100) : 0;
        tr.schreiben[task.id] = { form: vals, formChecked: checkedFlag, formScore: checkedFlag ? score : saved.formScore, updatedAt: Date.now() };
        ctx.saveState();
      };
      stage.querySelectorAll("[data-fkey]").forEach(inp => inp.oninput = () => saveForm(false));
      document.getElementById("checkFormBtn").onclick = () => { saveForm(true); renderShell(); };
      document.getElementById("resetFormBtn").onclick = () => { tr.schreiben[task.id] = { form: {}, formChecked: false, updatedAt: Date.now() }; ctx.saveState(); renderSchreiben(stage); };
    } else {
      const ta = document.getElementById("schreibenArea");
      const wcPill = document.getElementById("wcPill");
      const [minW, maxW] = task.targetWords || [30, 50];
      const persistDraft = () => {
        const checks = {};
        stage.querySelectorAll("[data-lp]").forEach(cb => { if(cb.checked) checks[cb.dataset.lp] = 1; });
        tr.schreiben[task.id] = { text: ta.value, checks, updatedAt: Date.now() };
        ctx.saveState();
        const wc = countGermanWords(ta.value, !!task.excludeGreetingNote);
        if(wcPill){
          wcPill.textContent = `শব্দসংখ্যা: ${wc} (লক্ষ্য: ${minW}–${maxW}${task.excludeGreetingNote ? " · Anrede/Gruß বাদে" : ""})`;
          wcPill.className = "ex-wc-pill bn " + (wc >= minW && wc <= maxW + 15 ? "ok" : (wc > 0 ? "warn" : ""));
        }
      };
      const insertAtCursor = (snippet) => {
        const s = ta.selectionStart ?? ta.value.length;
        const e = ta.selectionEnd ?? ta.value.length;
        const before = ta.value.slice(0, s);
        const needSpace = before.length > 0 && !/[\s\n]$/.test(before) && snippet.length > 1;
        const ins = (needSpace ? " " : "") + snippet;
        ta.value = before + ins + ta.value.slice(e);
        const pos = before.length + ins.length;
        ta.setSelectionRange(pos, pos);
        ta.focus();
        persistDraft();
      };
      ta.oninput = persistDraft;
      stage.querySelectorAll("[data-lp]").forEach(cb => cb.onchange = () => {
        cb.closest(".ex-leit-item")?.classList.toggle("checked", cb.checked);
        persistDraft();
      });
      stage.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => {
        const rm = task.redemittel[+b.dataset.rm];
        if(rm) insertAtCursor(rm.de);
      });
      stage.querySelectorAll("[data-uk]").forEach(b => b.onclick = () => insertAtCursor(b.dataset.uk));

      document.getElementById("copyAiGrade").onclick = async () => {
        const wc = countGermanWords(ta.value, !!task.excludeGreetingNote);
        const prompt = buildSchreibenAiPrompt(LV, task, ta.value, wc);
        const ok = await copyTextSafe(prompt);
        ctx.toast(ok ? "Goethe AI গ্রেডার প্রম্পট কপি হয়েছে! Gemini/ChatGPT-এ পেস্ট করুন" : "কপি করা যায়নি", ok ? "success" : "warn", 2800);
      };
      const modelBox = document.getElementById("modelBox");
      const togBtn = document.getElementById("togModelBtn");
      togBtn.onclick = () => {
        modelBox.hidden = !modelBox.hidden;
        togBtn.textContent = modelBox.hidden ? "👁 আদর্শ উত্তর (Musterlösung) দেখুন" : "🙈 আদর্শ উত্তর লুকান";
      };
      const sayMod = document.getElementById("sayModel");
      if(sayMod) sayMod.onclick = () => { ctx.stopAudio(); ctx.speak(task.modelDe || ""); };
    }
  }

  /* ==================== 4. TIMED GOETHE MOCK EXAM ==================== */
  function startMock(mode){
    clearMockTimer();
    ctx.stopAudio();
    const mins = mode === "written"
      ? (DATA.writtenBlockMin || 65)
      : (DATA.timers[mode] || 40);
    mockState = {
      active: true,
      mode,
      remainingSec: mins * 60,
      paused: false,
      sel: {},
      plays: {},
      submitted: false,
      result: null
    };
    activeTimer = setInterval(() => {
      if(!mockState.active || mockState.paused || mockState.submitted) return;
      mockState.remainingSec--;
      const el = document.getElementById("mockClock");
      if(el){
        el.textContent = "⏱ " + fmtClock(mockState.remainingSec);
        el.classList.toggle("low", mockState.remainingSec <= 300);
      }
      if(mockState.remainingSec <= 0){
        submitMock();
      }
    }, 1000);
    renderMock(document.getElementById("exStage"));
    window.scrollTo(0, 0);
  }

  function collectMockItems(){
    const lesenQs = [];
    const hoerenQs = [];
    if(mockState.mode === "written" || mockState.mode === "lesen"){
      DATA.lesen.forEach(t => t.passages.forEach(p => p.questions.forEach(q => lesenQs.push(Object.assign({ teil: t.teil }, q)))));
    }
    if(mockState.mode === "written" || mockState.mode === "hoeren"){
      DATA.hoeren.forEach(t => t.tracks.forEach(tk => tk.questions.forEach(q => hoerenQs.push(Object.assign({ teil: t.teil }, q)))));
    }
    return { lesenQs, hoerenQs, all: lesenQs.concat(hoerenQs) };
  }

  function submitMock(){
    clearMockTimer();
    ctx.stopAudio();
    const { lesenQs, hoerenQs, all } = collectMockItems();
    const lRight = lesenQs.filter(q => mockState.sel[q.id] === q.answer).length;
    const hRight = hoerenQs.filter(q => mockState.sel[q.id] === q.answer).length;
    const totalRight = lRight + hRight;
    const pct = all.length ? Math.round((totalRight / all.length) * 100) : 0;
    const passed = pct >= 60;
    const weakMods = [...new Set(all.filter(q => mockState.sel[q.id] !== q.answer && q.grammarMod).map(q => q.grammarMod))].sort((a, b) => a - b);
    mockState.submitted = true;
    mockState.result = {
      pct, passed, totalRight, totalQ: all.length,
      lPct: lesenQs.length ? Math.round((lRight / lesenQs.length) * 100) : null,
      hPct: hoerenQs.length ? Math.round((hRight / hoerenQs.length) * 100) : null,
      weakMods
    };
    if(typeof tr.mock.bestPct !== "number" || pct > tr.mock.bestPct) tr.mock.bestPct = pct;
    tr.mock["last_" + mockState.mode] = pct;
    tr.mock.updatedAt = Date.now();
    ctx.saveState();
    renderMock(document.getElementById("exStage"));
    window.scrollTo(0, 0);
  }

  function renderMock(stage){
    if(!mockState.active){
      const modes = DATA.modular
        ? [
            ["lesen", `📖 B1 Lesen মক (${DATA.timers.lesen} মি. · ৩০ প্রশ্ন)`, "অফিসিয়াল ৫ অংশের পূর্ণাঙ্গ টাইমড রিডিং মক (পাস ≥ ৬০%)"],
            ["hoeren", `🎧 B1 Hören মক (${DATA.timers.hoeren} মি. · ৩০ প্রশ্ন)`, "টেক্সট-লুকানো, প্লেব্যাক-লকড (২×, ১×, ১×, ২×) লিসেনিং মক (পাস ≥ ৬০%)"]
          ]
        : [
            ["written", `⏱ পূর্ণ ${LV} লিখিত+শ্রবণ মক (${DATA.writtenBlockMin} মিনিট)`, `Lesen (${DATA.timers.lesen} মি.) + Hören (${DATA.timers.hoeren} মি.) একটানা পরীক্ষা (পাস ≥ ৬০%)`],
            ["lesen", `📖 শুধু Lesen টাইমড মক (${DATA.timers.lesen} মি.)`, "ঘড়ি ধরে সব Lesen অংশের পূর্ণ অনুশীলন"],
            ["hoeren", `🎧 শুধু Hören ব্লাইন্ড মক (${DATA.timers.hoeren} মি.)`, "ঘড়ি ধরে অফিসিয়াল প্লেব্যাক সীমায় Hören অনুশীলন"]
          ];

      stage.innerHTML = `<div class="ex-card">
        <h2 class="bn">⏱ ঘড়ি ধরে অফিশিয়াল Goethe ${esc(LV)} মক পরীক্ষা</h2>
        ${bn("আসল পরীক্ষার মতো টাইমার চালু রেখে পরীক্ষা দিন। জমা দেওয়ার সাথে সাথে অফিসিয়াল ৬০% পাস/ফেল রিপোর্ট এবং যেসব ব্যাকরণ ধাপে ভুল হয়েছে সেগুলোর সরাসরি লিংক পেয়ে যাবেন।")}
        <div class="ex-inst bn" lang="bn">
          <b>অফিসিয়াল ${esc(LV)} সময়সূচি:</b> Lesen ${DATA.timers.lesen} মি. · Hören ${DATA.timers.hoeren} মি. · Schreiben ${DATA.timers.schreiben} মি. · Sprechen ${DATA.timers.sprechen} মি.${DATA.timers.sprechenPrep ? ` (+${DATA.timers.sprechenPrep} মি. প্রস্তুতি)` : " (কোনো প্রস্তুতির সময় নেই)"}।
        </div>
        <div class="ex-q-list">${modes.map(([mId, title, desc]) => `<div class="ex-q">
          <div class="ex-q-prompt bn">${title}</div>
          <div class="ex-q-bn bn" lang="bn">${desc}${typeof tr.mock["last_" + mId] === "number" ? ` · সর্বশেষ স্কোর: <b>${tr.mock["last_" + mId]}%</b>` : ""}</div>
          <div class="ex-action-row"><button type="button" class="btn bn" data-start-mock="${mId}">▶ পরীক্ষা শুরু করুন</button></div>
        </div>`).join("")}</div>
      </div>`;
      stage.querySelectorAll("[data-start-mock]").forEach(b => b.onclick = () => startMock(b.dataset.startMock));
      return;
    }

    const { lesenQs, hoerenQs, all } = collectMockItems();
    const answered = all.filter(q => mockState.sel[q.id] != null).length;

    let h = `<div class="ex-mock-sticky">
      <div>
        <div class="ex-timer ${mockState.remainingSec <= 300 ? "low" : ""}" id="mockClock">⏱ ${fmtClock(mockState.remainingSec)}</div>
        <div class="bn" style="font-size:.78rem;color:var(--muted)">উত্তর দেওয়া হয়েছে: ${answered} / ${all.length}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${!mockState.submitted ? `<button type="button" class="btn ghost bn" id="mockPause">${mockState.paused ? "▶ চালু" : "⏸ বিরতি"}</button>
        <button type="button" class="btn bn" id="mockSubmit">✓ জমা দিন</button>` : `<button type="button" class="btn bn" id="mockExit">← মক মেনু</button>`}
      </div>
    </div>`;

    if(mockState.submitted && mockState.result){
      const r = mockState.result;
      h += `<div class="ex-score-card ${r.passed ? "pass" : "fail"}">
        <div class="ex-score-big">${r.pct}%</div>
        <h3 class="bn" style="margin:6px 0">${r.passed ? "🎉 অভিনন্দন! Goethe মানদণ্ডে পাস (≥ ৬০%)" : "⚠️ এখনো পাস নম্বর (৬০%) হয়নি — দুর্বল ধাপগুলো রিভিশন করুন"}</h3>
        <div class="bn" lang="bn">মোট সঠিক: ${r.totalRight} / ${r.totalQ}${r.lPct != null ? ` · Lesen: ${r.lPct}%` : ""}${r.hPct != null ? ` · Hören: ${r.hPct}%` : ""}</div>
        ${r.weakMods.length ? `<div class="ex-weak-box bn" lang="bn"><b>যে মডিউলগুলো আবার পড়া দরকার:</b>
          <div class="ex-weak-chips">${r.weakMods.map(m => `<a class="ex-mod-link" href="${ctx.hPath("module-" + m)}">→ ধাপ ${m}-এ ফিরে যান</a>`).join("")}</div></div>` : ""}
      </div>`;
    }

    if(mockState.mode === "written" || mockState.mode === "lesen"){
      h += `<div class="ex-card"><h2 class="bn">📖 অংশ: Lesen (${lesenQs.length}টি প্রশ্ন)</h2>`;
      DATA.lesen.forEach(t => {
        h += `<h3 style="margin-top:12px">${esc(t.titleDe)}</h3>`;
        if(Array.isArray(t.sharedOptions) && t.sharedOptions.length){
          h += `<div class="ex-shared-grid">${t.sharedOptions.map(ad => `<div class="ex-ad"><div class="ex-ad-head"><span class="ex-ad-code">${esc(ad.code)}</span><span class="ex-ad-title">${esc(ad.titleDe)}</span></div><div class="ex-ad-body">${esc(ad.bodyDe)}</div></div>`).join("")}</div>`;
        }
        t.passages.forEach(p => {
          h += `<div class="ex-passage kind-${esc(p.kind || "article")}">
            ${p.titleDe ? `<div class="ex-ptitle">${esc(p.titleDe)}</div>` : ""}
            <div class="ex-pbody">${esc(p.bodyDe)}</div>
            <div class="ex-q-list">${p.questions.map((q, qi) => renderQuestionHtml(q, mockState.sel[q.id], mockState.submitted, qi + 1)).join("")}</div>
          </div>`;
        });
      });
      h += `</div>`;
    }

    if(mockState.mode === "written" || mockState.mode === "hoeren"){
      h += `<div class="ex-card"><h2 class="bn">🎧 অংশ: Hören (${hoerenQs.length}টি প্রশ্ন · ব্লাইন্ড মোড)</h2>
      <div class="ex-action-row" style="margin-top:0;margin-bottom:10px">
        <button type="button" class="btn ghost spd-btn bn" id="mockSpeedBtn">🔊 স্পিড: ${ctx.rateLabel(ctx.getUniversalRate())}</button>
        <button type="button" class="btn ghost bn" id="mockStopBtn">⏹ থামান</button>
      </div>`;
      DATA.hoeren.forEach(t => {
        h += `<h3 style="margin-top:12px">${esc(t.titleDe)} <span class="ex-badge bn" style="margin-left:6px">${t.maxPlays === 1 ? "১ বার" : "২ বার"}</span></h3>`;
        t.tracks.forEach(tk => {
          const used = mockState.plays[tk.id] || 0;
          const left = Math.max(0, t.maxPlays - used);
          const locked = !mockState.submitted && left <= 0;
          h += `<div class="ex-audio-box">
            <div class="ex-audio-head"><strong>${esc(tk.titleDe)}</strong><span class="ex-play-pill bn ${locked ? "exhausted" : ""}">${mockState.submitted ? "রিভিউ" : `বাকি: ${left}/${t.maxPlays}`}</span></div>
            <div class="ex-audio-ctrl"><button type="button" class="btn bn" data-mplay="${esc(tk.id)}::${t.maxPlays}" ${locked ? "disabled" : ""}>${locked ? "🔒 শেষ" : "▶ শুনুন"}</button></div>
            ${mockState.submitted ? `<div class="ex-transcript">${tk.lines.map(ln => `<div class="ex-tr-line"><div class="ex-tr-who">${esc(ln.who)}</div><div class="ex-tr-de">${esc(ln.de)}</div><div class="ex-tr-bn bn" lang="bn">${esc(ln.bn)}</div></div>`).join("")}</div>` : ""}
            <div class="ex-q-list">${tk.questions.map((q, qi) => renderQuestionHtml(q, mockState.sel[q.id], mockState.submitted, qi + 1)).join("")}</div>
          </div>`;
        });
      });
      h += `</div>`;
    }

    stage.innerHTML = h;

    const pauseBtn = document.getElementById("mockPause");
    if(pauseBtn) pauseBtn.onclick = () => { mockState.paused = !mockState.paused; renderMock(stage); };
    const subBtn = document.getElementById("mockSubmit");
    if(subBtn) subBtn.onclick = submitMock;
    const exBtn = document.getElementById("mockExit");
    if(exBtn) exBtn.onclick = () => { mockState.active = false; renderShell(); };

    const spdBtn = document.getElementById("mockSpeedBtn");
    const getRate = spdBtn ? ctx.attachLocalSpeedToggle(spdBtn) : () => ctx.getUniversalRate();
    const stpBtn = document.getElementById("mockStopBtn");
    if(stpBtn) stpBtn.onclick = () => ctx.stopAudio();

    stage.querySelectorAll("[data-qopt]").forEach(b => b.onclick = () => {
      if(mockState.submitted) return;
      const [qid, oi] = b.dataset.qopt.split("::");
      mockState.sel[qid] = +oi;
      renderMock(stage);
    });
    stage.querySelectorAll("[data-mplay]").forEach(b => b.onclick = () => {
      const [tid, maxP] = b.dataset.mplay.split("::");
      const lim = +maxP;
      const used = mockState.plays[tid] || 0;
      if(!mockState.submitted && used >= lim) return;
      let trackObj = null;
      DATA.hoeren.forEach(t => t.tracks.forEach(tk => { if(tk.id === tid) trackObj = tk; }));
      if(!trackObj) return;
      ctx.stopAudio();
      if(!mockState.submitted){
        mockState.plays[tid] = used + 1;
        renderMock(stage);
      }
      ctx.playSequence(trackObj.lines.map(l => l.de), { getRate, gapMs: 380 });
    });
  }

  /* ==================== 5. AUSBILDUNG INTERVIEW PACK (30 Q&A) ==================== */
  function renderInterview(stage){
    const filtered = ivTrack === "all" ? IV.items : IV.items.filter(it => it.track === ivTrack);
    const trackMeta = IV.tracks.find(t => t.id === ivTrack) || IV.tracks[0];

    let h = `<div class="ex-card">
      <h2>${esc(IV.titleDe)}</h2>
      <div class="bn" lang="bn" style="color:var(--muted);font-size:.9rem">${esc(IV.subtitleBn || IV.titleBn)}</div>
      <div class="ex-action-row">
        <button type="button" class="btn bn" id="ivCopyAi">📋 AI মক ইন্টারভিউ শুরু করুন (${filtered.length} প্রশ্ন)</button>
        <button type="button" class="btn ghost spd-btn bn" id="ivSpeedBtn">🔊 স্পিড: ${ctx.rateLabel(ctx.getUniversalRate())}</button>
        <button type="button" class="btn ghost bn" id="ivToggleAll">👁 সব উত্তর দেখুন/লুকান</button>
      </div>
      <div class="ex-teil-bar" style="margin-top:12px">
        ${IV.tracks.map(t => `<button type="button" class="ex-teil-btn bn ${ivTrack === t.id ? "active" : ""}" data-ivtrack="${esc(t.id)}">${esc(t.labelBn)}</button>`).join("")}
      </div>
    </div>
    <div class="ex-q-list">${filtered.map((it, idx) => `<article class="ex-iv-item">
      <div class="ex-iv-head">
        <div>
          <span class="ex-pbadge">${esc(it.id)} · ${esc(it.track.toUpperCase())}</span>
          <div class="ex-iv-q" style="margin-top:6px">${idx + 1}. ${esc(it.qDe)}</div>
          <div class="ex-q-bn bn" lang="bn">${esc(it.qBn)}</div>
        </div>
        <button type="button" class="say" data-ivsay="${esc(it.qDe)}" aria-label="প্রশ্ন শুনুন">🔊</button>
      </div>
      <div>
        <button type="button" class="ex-bn-toggle bn" data-ivans="${esc(it.id)}">👁 আদর্শ B1 উত্তর ও টিপস দেখুন</button>
      </div>
      <div class="ex-iv-ans" id="ivbox-${esc(it.id)}" hidden>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
          <div style="font-size:.96rem;color:var(--ink)">${esc(it.aDe)}</div>
          <button type="button" class="say" data-ivsay="${esc(it.aDe)}" aria-label="উত্তর শুনুন">🔊</button>
        </div>
        <div class="ex-bn-box bn" lang="bn" style="margin-top:8px">${esc(it.aBn)}</div>
        <div class="ex-rede-wrap" style="margin-top:8px">${(it.redemittel || []).map(r => `<span class="ex-rede-chip" style="cursor:default">${esc(r)}</span>`).join("")}</div>
        <div class="ex-iv-tip bn" lang="bn"><b>💡 ইন্টারভিউ টিপস:</b> ${esc(it.tipBn)}</div>
        <div style="margin-top:6px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <span class="spk-tag">${esc(it.grammarTag || "Goethe B1")}</span>
          ${it.grammarMod ? `<a class="ex-mod-link" href="#B1/module-${it.grammarMod}">→ B1 ধাপ ${it.grammarMod}</a>` : ""}
        </div>
      </div>
    </article>`).join("")}</div>`;

    stage.innerHTML = h;
    const getRate = ctx.attachLocalSpeedToggle(document.getElementById("ivSpeedBtn"));
    stage.querySelectorAll("[data-ivtrack]").forEach(b => b.onclick = () => { ivTrack = b.dataset.ivtrack; renderInterview(stage); });
    stage.querySelectorAll("[data-ivsay]").forEach(b => b.onclick = () => { ctx.stopAudio(); ctx.speak(b.dataset.ivsay, null, getRate()); });
    stage.querySelectorAll("[data-ivans]").forEach(b => b.onclick = () => {
      const box = document.getElementById("ivbox-" + b.dataset.ivans);
      if(!box) return;
      box.hidden = !box.hidden;
      b.textContent = box.hidden ? "👁 আদর্শ B1 উত্তর ও টিপস দেখুন" : "🙈 উত্তর লুকান";
    });
    let allOpen = false;
    document.getElementById("ivToggleAll").onclick = () => {
      allOpen = !allOpen;
      stage.querySelectorAll("[id^='ivbox-']").forEach(box => { box.hidden = !allOpen; });
      stage.querySelectorAll("[data-ivans]").forEach(b => { b.textContent = allOpen ? "🙈 উত্তর লুকান" : "👁 আদর্শ B1 উত্তর ও টিপস দেখুন"; });
    };
    document.getElementById("ivCopyAi").onclick = async () => {
      const ok = await copyTextSafe(buildInterviewAiPrompt(trackMeta.labelBn, filtered));
      ctx.toast(ok ? "AI মক ইন্টারভিউ প্রম্পট কপি হয়েছে! Gemini/ChatGPT-এ পেস্ট করুন" : "কপি করা যায়নি", ok ? "success" : "warn", 2800);
    };
  }

  renderShell();
}

function unmount(){
  clearMockTimer();
  activeCtx = null;
}

window.ESA_EXAM_STUDIO = { mount, unmount };
})();
