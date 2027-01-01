/* Local offline Deutsch course engine (A1–B2) — Strictly Deutsch + বাংলা.
   Works everywhere: self-contained single-file index.html (including Android File Manager content:// in Chrome),
   file://, AntiGem preview, localhost, and installable offline HTTPS PWA.
   Features:
   - 100% Deutsch + বাংলা UI across A1, A2, B1, B2 (zero English explanations)
   - Expandable Settings Sidebar Drawer (Universal Audio Speed: 0.7x / 1x / 1.3x, Theme, Cloud Sync, Anki Controls)
   - Per-Dialogue, Per-Words & Per-Speaking local speed toggle (1x → 1.3x → 0.7x → 1x)
   - Words Tab Auto-Play with live highlight & smooth scroll
   - Word Inspector v2 + Controllable Anki FSRS-5 Studio + Private GitHub Gist Sync */
(function(){
"use strict";
const CFG=window.ESA_CONFIG||{offlineMode:true};
const REG=window.DEUTSCH_LEVELS||{
  defaultLevel:"A1",
  order:["A1","A2","B1","B2"],
  items:{
    A1:{id:"A1",title:"Deutsch A1",subtitle:"শুরু",status:"active",script:"courses/a1.js"},
    A2:{id:"A2",title:"Deutsch A2",subtitle:"দৈনন্দিন",status:"active",script:"courses/a2.js"},
    B1:{id:"B1",title:"Deutsch B1",subtitle:"স্বনির্ভর",status:"active",script:"courses/b1.js"},
    B2:{id:"B2",title:"Deutsch B2",subtitle:"পেশাদার",status:"active",script:"courses/b2.js"}
  }
};
const LEVELS=REG.order||["A1","A2","B1","B2"];

const COURSES=Object.assign({},window.DEUTSCH_COURSES||{});
if(window.DEUTSCH_COURSE&&window.DEUTSCH_COURSE.level){
  COURSES[window.DEUTSCH_COURSE.level.toUpperCase()]=window.DEUTSCH_COURSE;
}
const loadedIds=Object.keys(COURSES);
if(!loadedIds.length) return;

/* ---------- universal audio speed (0.7x / 1x / 1.3x — never below 0.7x) ---------- */
const VALID_RATES=[0.7,1,1.3];
function clampRate(v){
  const n=Number(v);
  if(n===0.7||n===1||n===1.3) return n;
  if(n<0.85) return 0.7;
  if(n>1.15) return 1.3;
  return 1;
}
function loadUniversalRate(){
  try{
    const saved=localStorage.getItem("esa-deutsch-rate");
    if(saved!==null) return clampRate(saved);
    if(localStorage.getItem("esa-deutsch-slow")==="1") return 0.7;
  }catch(e){}
  return 1;
}
let universalRate=loadUniversalRate();
/* Local speed toggle cycle: 1x -> 1.3x -> 0.7x -> 1x */
function nextToggleRate(r){
  const cur=clampRate(r);
  if(cur===1) return 1.3;
  if(cur===1.3) return 0.7;
  return 1;
}
function rateLabel(r){
  const c=clampRate(r);
  return c===1?"1x":(c+"x");
}
function rateMetaBn(r){
  const c=clampRate(r);
  return c===0.7?"ধীর":(c===1.3?"দ্রুত":"স্বাভাবিক");
}

/* ---------- active course state ---------- */
let C=null, M=[], LV="A1", KEY="esa-deutsch-a1-bn-v1", S={seen:{},best:{},steps:{},exam:null};

const hsignEl=document.querySelector(".hsign");
const brandLinkEl=document.querySelector("header .brand");
const brandTitleEl=document.getElementById("brandTitle");
const footerLevelsEl=document.getElementById("footerLevels");
const themeBtn=document.getElementById("themeBtn");
const settingsBtn=document.getElementById("settingsBtn");
const installBtn=document.getElementById("installBtn");
const fsrsBtn=document.getElementById("dw-btn-fsrs");
const syncBtn=document.getElementById("dw-btn-sync");
const app=document.getElementById("app");
const WI=window.ESA_WI_FSRS||null;
let fsrsMounted=false;
let activeRouteSub="home";
let localRateSyncers=[];

function setUniversalRate(nextRate){
  universalRate=clampRate(nextRate);
  try{localStorage.setItem("esa-deutsch-rate",String(universalRate));}catch(e){}
  try{localStorage.setItem("esa-deutsch-slow",universalRate===0.7?"1":"0");}catch(e){}
  if(WI&&WI.store){try{WI.store.updateProfile({ttsRate:universalRate});}catch(e){}}
  localRateSyncers.forEach(fn=>{try{fn(universalRate);}catch(e){}});
  renderSettingsDrawer();
}

function syncCloudPill(){
  if(!syncBtn||!WI||!WI.githubSync) return;
  const st=WI.githubSync.getState();
  syncBtn.classList.remove("is-synced","is-syncing","is-pending","is-error");
  if(st.status==="syncing") syncBtn.classList.add("is-syncing");
  else if(st.status==="error") syncBtn.classList.add("is-error");
  else if(st.connected&&(st.pendingChanges||st.status==="offline")) syncBtn.classList.add("is-pending");
  else if(st.connected) syncBtn.classList.add("is-synced");
  const lbl=syncBtn.querySelector(".dw-sync-lbl");
  if(lbl) lbl.textContent=st.connected?(st.status==="offline"?"অফলাইন":"@"+(st.user?.login||"সিঙ্ক")):"সিঙ্ক";
  syncBtn.title=st.connected
    ?(st.status==="offline"
      ?"অফলাইনে সেভ আছে — নেট এলে অটো সিঙ্ক হবে"
      :st.pendingChanges
        ?"অটো-সিঙ্ক অপেক্ষমাণ…"
        :"GitHub ক্লাউড সিঙ্ক (@"+(st.user?.login||"")+")")
    :"GitHub ক্লাউড সিঙ্ক চালু করুন";
}

function syncAnkiPill(){
  if(!fsrsBtn||!WI) return;
  const due=WI.fsrs.getDueCount();
  const countEl=fsrsBtn.querySelector(".dw-fsrs-count");
  if(countEl){
    countEl.textContent=WI.toBnNum(due);
    countEl.classList.toggle("is-zero",due===0);
  }
  fsrsBtn.classList.toggle("is-active",activeRouteSub==="fsrs");
  fsrsBtn.setAttribute("aria-pressed",activeRouteSub==="fsrs"?"true":"false");
}

function save(){
  try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}
  try{window.dispatchEvent(new Event("esa:course-progress-saved"));}catch(e){}
}

function syncChrome(){
  if(hsignEl) hsignEl.textContent=LV;
  if(brandLinkEl) brandLinkEl.setAttribute("href","#"+LV);
  if(brandTitleEl) brandTitleEl.innerHTML=`Deutsch ${LV}<small>অফলাইন কোর্স · বাংলা</small>`;
  document.documentElement.dataset.level=LV;
  document.title=`Deutsch ${LV}: জার্মান ${LV} কোর্স (বাংলা)`;
  if(footerLevelsEl){
    footerLevelsEl.innerHTML="লেভেল: "+LEVELS.map(l=>{
      const avail=!!COURSES[l];
      const info=REG.items&&REG.items[l];
      const isSoon=!avail&&(!info||info.status!=="active");
      const href=avail?`#${l}`:(isSoon?`#level-${l}`:`?level=${l}#${l}`);
      return `<a href="${href}">Deutsch ${l}${isSoon?" (শীঘ্রই)":""}</a>`;
    }).join(" · ")+(window.ESA_EXAM_STUDIO&&window.ESA_EXAM_DATA&&window.ESA_EXAM_DATA[LV]?` · <a href="#${LV}/trainer">Goethe ${LV} ৪-স্কিল</a>`:"")+(WI?` · <a href="#${LV}/fsrs">Anki FSRS স্টুডিও</a>`:"");
  }
}

function activateLevel(levelId){
  const id=String(levelId||"").toUpperCase();
  const next=COURSES[id]||COURSES[REG.defaultLevel]||COURSES[loadedIds[0]];
  if(!next) return false;
  if(C===next) return true;
  C=next;
  M=C.M;
  LV=C.level;
  KEY=C.key||("esa-deutsch-"+LV.toLowerCase()+"-v1");
  S={seen:{},best:{},steps:{},exam:null,trainer:{}};
  try{const raw=localStorage.getItem(KEY); if(raw) S=Object.assign(S,JSON.parse(raw));}catch(e){}
  if(!S.trainer||typeof S.trainer!=="object") S.trainer={};
  try{localStorage.setItem("esa-deutsch-active-level",LV);}catch(e){}
  syncChrome();
  return true;
}

function initialLevel(){
  const hm=location.hash.replace(/^#/,"").match(/^(A1|A2|B1|B2)(?:\/|$)/i);
  if(hm&&COURSES[hm[1].toUpperCase()]) return hm[1].toUpperCase();
  try{
    const q=new URLSearchParams(location.search).get("level");
    if(q&&COURSES[q.toUpperCase()]) return q.toUpperCase();
  }catch(e){}
  try{
    const saved=localStorage.getItem("esa-deutsch-active-level");
    if(saved&&COURSES[saved.toUpperCase()]) return saved.toUpperCase();
  }catch(e){}
  return COURSES[REG.defaultLevel]?REG.defaultLevel:loadedIds[0];
}
activateLevel(initialLevel());

/* ---------- theme ---------- */
function currentTheme(){
  return document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
}
function syncThemeMeta(){
  const m=document.querySelector('meta[name="theme-color"]');
  if(!m) return;
  m.setAttribute("content",currentTheme()==="dark"?"#161E29":"#1F2A37");
}
function applyTheme(next){
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem("esa-deutsch-theme",next);}catch(e){}
  syncThemeMeta();
  renderSettingsDrawer();
}
try{const t=localStorage.getItem("esa-deutsch-theme"); if(t) document.documentElement.dataset.theme=t;}catch(e){}
syncThemeMeta();
if(themeBtn) themeBtn.onclick=()=>applyTheme(currentTheme()==="dark"?"light":"dark");

/* ---------- expandable settings sidebar drawer ---------- */
let drawerOpen=false;
function ensureDrawerEls(){
  let bd=document.getElementById("settingsBackdrop");
  let dr=document.getElementById("settingsDrawer");
  if(!bd){
    bd=document.createElement("div");
    bd.id="settingsBackdrop"; bd.className="drawer-backdrop"; bd.hidden=true;
    document.body.appendChild(bd);
  }
  if(!dr){
    dr=document.createElement("aside");
    dr.id="settingsDrawer"; dr.className="drawer-panel"; dr.hidden=true;
    dr.setAttribute("role","dialog"); dr.setAttribute("aria-modal","true"); dr.setAttribute("aria-label","সেটিংস");
    document.body.appendChild(dr);
  }
  return {bd,dr};
}
function closeSettingsDrawer(){
  if(!drawerOpen) return;
  drawerOpen=false;
  const {bd,dr}=ensureDrawerEls();
  bd.hidden=true; dr.hidden=true;
  try{window.dispatchEvent(new Event("dw:overlay-close"));}catch(e){}
}
function renderSettingsDrawer(){
  const {bd,dr}=ensureDrawerEls();
  if(!drawerOpen) return;
  const th=currentTheme();
  const ghSt=(WI&&WI.githubSync)?WI.githubSync.getState():null;
  dr.innerHTML=`
    <div class="drawer-head">
      <h2>⚙ সেটিংস</h2>
      <button type="button" class="modal-close" id="closeSettingsDrawer" aria-label="বন্ধ করুন">×</button>
    </div>

    <section class="drawer-sec">
      <h3>🔊 ইউনিভার্সাল অডিও স্পিড</h3>
      <p class="note bn" lang="bn">এখানে যে গতি বেছে নেবেন তা A1–B2 সব মডিউল, শব্দ, সংলাপ, স্পিকিং ও Anki-তে স্বয়ংক্রিয়ভাবে প্রয়োগ হবে।</p>
      <div class="seg-row" role="radiogroup" aria-label="ইউনিভার্সাল অডিও স্পিড">
        ${VALID_RATES.map(r=>`<button type="button" class="seg-btn ${universalRate===r?"active":""}" data-u-rate="${r}" aria-pressed="${universalRate===r}">
          <span>${rateLabel(r)}</span><small>${rateMetaBn(r)}</small>
        </button>`).join("")}
      </div>
    </section>

    <section class="drawer-sec">
      <h3>◐ ডিসপ্লে থিম</h3>
      <p class="note bn" lang="bn">চোখের আরামের জন্য ডার্ক বা লাইট মোড বেছে নিন।</p>
      <div class="seg-row two">
        <button type="button" class="seg-btn ${th==="dark"?"active":""}" data-u-theme="dark"><span>🌙 ডার্ক</span><small>ডার্ক মোড</small></button>
        <button type="button" class="seg-btn ${th==="light"?"active":""}" data-u-theme="light"><span>☀️ লাইট</span><small>লাইট মোড</small></button>
      </div>
    </section>

    <section class="drawer-sec">
      <h3>⚡ দ্রুত নিয়ন্ত্রণ</h3>
      ${window.ESA_EXAM_STUDIO&&window.ESA_EXAM_DATA&&window.ESA_EXAM_DATA[LV]?`<button type="button" class="drawer-link-btn bn" id="drOpenTrainer"><span>🎯 Goethe ${LV} ৪-স্কিল ও মক স্টুডিও</span><span>→</span></button>`:""}
      ${window.ESA_EXAM_STUDIO&&window.ESA_AUSBILDUNG_INTERVIEW?`<button type="button" class="drawer-link-btn bn" id="drOpenInterview"><span>💼 Ausbildung ইন্টারভিউ প্যাক (৩০)</span><span>→</span></button>`:""}
      ${WI?`<button type="button" class="drawer-link-btn bn" id="drOpenAnkiIntervals"><span>⏱ Anki FSRS ৪-বাটন সময় কন্ট্রোল</span><span>→</span></button>`:""}
      ${ghSt?`<button type="button" class="drawer-link-btn bn" id="drOpenGhSync"><span>☁ GitHub ক্লাউড সিঙ্ক (${ghSt.connected?"@"+esc(ghSt.user?.login||"যুক্ত"):"সংযুক্ত নয়"})</span><span>→</span></button>`:""}
      ${installBtn&&!installBtn.hidden?`<button type="button" class="drawer-link-btn bn" id="drOpenInstall"><span>⬇ মোবাইলে অ্যাপ ইনস্টল</span><span>→</span></button>`:""}
    </section>
  `;
  dr.querySelector("#closeSettingsDrawer").onclick=closeSettingsDrawer;
  bd.onclick=closeSettingsDrawer;
  dr.querySelectorAll("[data-u-rate]").forEach(b=>b.onclick=()=>{
    setUniversalRate(Number(b.dataset.uRate));
    if(WI&&WI.ui) WI.ui.toast(`ইউনিভার্সাল অডিও স্পিড ${rateLabel(universalRate)} (${rateMetaBn(universalRate)}) সেট হয়েছে`,"success",1800);
  });
  dr.querySelectorAll("[data-u-theme]").forEach(b=>b.onclick=()=>applyTheme(b.dataset.uTheme));
  const trBtn=dr.querySelector("#drOpenTrainer");
  if(trBtn) trBtn.onclick=()=>{closeSettingsDrawer(); location.hash=hPath("trainer");};
  const ivBtn=dr.querySelector("#drOpenInterview");
  if(ivBtn) ivBtn.onclick=()=>{closeSettingsDrawer(); location.hash="#B1/interview";};
  const aiBtn=dr.querySelector("#drOpenAnkiIntervals");
  if(aiBtn) aiBtn.onclick=()=>{
    closeSettingsDrawer();
    try{sessionStorage.setItem("dw_fsrs_jump","intervals");}catch(e){}
    location.hash=hPath("fsrs");
  };
  const gsBtn=dr.querySelector("#drOpenGhSync");
  if(gsBtn) gsBtn.onclick=()=>{
    closeSettingsDrawer();
    if(WI&&WI.githubSync) WI.githubSync.openSyncModal();
  };
  const inBtn=dr.querySelector("#drOpenInstall");
  if(inBtn) inBtn.onclick=()=>{
    closeSettingsDrawer();
    if(installBtn) installBtn.click();
  };
}
function openSettingsDrawer(){
  const {bd,dr}=ensureDrawerEls();
  drawerOpen=true;
  bd.hidden=false; dr.hidden=false;
  renderSettingsDrawer();
  try{window.dispatchEvent(new Event("dw:overlay-open"));}catch(e){}
}
if(settingsBtn) settingsBtn.onclick=()=>{
  if(drawerOpen) closeSettingsDrawer();
  else openSettingsDrawer();
};
addEventListener("keydown",e=>{if(e.key==="Escape"&&drawerOpen) closeSettingsDrawer();});

/* ---------- mobile PWA install (strictly বাংলা) ---------- */
(function initInstall(){
  if(!installBtn) return;
  const isStandalone=()=>{
    try{
      return (window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true;
    }catch(e){return false;}
  };
  let deferred=window.__deferredInstallPrompt||null;
  function syncInstallBtn(){
    if(isStandalone()){installBtn.hidden=true;return;}
    installBtn.hidden=false;
    installBtn.classList.toggle("ready",!!deferred);
  }
  function showToast(msgBn){
    const old=document.getElementById("installToast"); if(old) old.remove();
    const d=document.createElement("div");
    d.id="installToast"; d.className="toast bn"; d.setAttribute("role","status"); d.setAttribute("lang","bn");
    d.textContent=msgBn;
    document.body.appendChild(d);
    setTimeout(()=>{if(d.parentNode)d.remove();},3600);
  }
  function closeModal(){
    const m=document.getElementById("installModal"); if(m) m.remove();
  }
  function openInstallHelp(){
    closeModal();
    const ua=(navigator&&navigator.userAgent)||"";
    const isIOS=/iphone|ipad|ipod/i.test(ua);
    const isLocal=location.protocol==="file:"||location.protocol==="content:";
    let steps="";
    if(isLocal){
      steps=`<div class="bn" lang="bn">আপনি সরাসরি ফোনের ফাইল ম্যানেজার (<code>${location.protocol}</code>) থেকে <code>index.html</code> খুলেছেন। এখানে A1–B2 পুরোপুরি অফলাইনেই চলবে; তবে হোম স্ক্রিনে অ্যাপ হিসেবে ইনস্টল করতে <b>HTTPS</b> বা <b>localhost</b> লিংক থেকে খুলতে হয়।</div>
        <ol class="gsteps" style="margin-top:12px">
          <li><b>অনলাইন লিংকে খুলুন</b><div class="bn" lang="bn">মোবাইল Chrome-এ আপনার GitHub Pages লিংক খুলুন।</div></li>
          <li><b>ইনস্টল বাটনে চাপুন</b><div class="bn" lang="bn">উপরের <b>⬇ ইনস্টল</b> বাটনে ট্যাপ করলেই হোম স্ক্রিনে অ্যাপ হিসেবে যোগ হয়ে যাবে।</div></li>
        </ol>`;
    } else if(isIOS){
      steps=`<ol class="gsteps">
          <li><b>Share বাটনে (⎋) ট্যাপ করুন</b><div class="bn" lang="bn">Safari ব্রাউজারের নিচের <b>Share (⎋)</b> বাটনে ট্যাপ করুন।</div></li>
          <li><b>“Add to Home Screen” বাছাই করুন</b><div class="bn" lang="bn">নিচে স্ক্রল করে <b>“Add to Home Screen”</b> চাপুন।</div></li>
          <li><b>“Add” চাপুন</b><div class="bn" lang="bn">হোম স্ক্রিনে Deutsch A1–B2 আইকন চলে আসবে এবং অফলাইনে চলবে।</div></li>
        </ol>`;
    } else {
      steps=`<ol class="gsteps">
          <li><b>ব্রাউজার মেনু (⋮) খুলুন</b><div class="bn" lang="bn">Chrome বা Edge ব্রাউজারের উপরের ডানদিকের <b>(⋮)</b> মেনুতে ট্যাপ করুন।</div></li>
          <li><b>“Install app” বা “Add to Home screen” চাপুন</b><div class="bn" lang="bn">নিশ্চিত করলেই অফলাইনে ব্যবহারের জন্য অ্যাপটি হোম স্ক্রিনে ইনস্টল হয়ে যাবে।</div></li>
        </ol>`;
    }
    const wrap=document.createElement("div");
    wrap.id="installModal"; wrap.className="modal-backdrop"; wrap.setAttribute("role","dialog"); wrap.setAttribute("aria-modal","true");
    wrap.innerHTML=`<div class="modal-sheet">
      <div class="modal-head"><div><h2>মোবাইলে অ্যাপ ইনস্টল করুন</h2><div class="bn" lang="bn">Deutsch A1–B2 অফলাইন অ্যাপ</div></div>
      <button class="modal-close" id="closeInstallModal" type="button" aria-label="বন্ধ করুন">×</button></div>
      ${steps}
      <div class="row" style="margin:14px 0 0;justify-content:flex-end"><button class="btn bn" id="okInstallModal" type="button">বুঝেছি</button></div>
    </div>`;
    document.body.appendChild(wrap);
    wrap.onclick=e=>{if(e.target===wrap)closeModal();};
    const cb=document.getElementById("closeInstallModal"), okb=document.getElementById("okInstallModal");
    if(cb) cb.onclick=closeModal;
    if(okb) okb.onclick=closeModal;
    const onKey=e=>{if(e.key==="Escape"){closeModal();removeEventListener("keydown",onKey);}};
    addEventListener("keydown",onKey);
  }
  addEventListener("deutsch:installready",()=>{deferred=window.__deferredInstallPrompt;syncInstallBtn();});
  addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;window.__deferredInstallPrompt=e;syncInstallBtn();});
  addEventListener("appinstalled",()=>{deferred=null;window.__deferredInstallPrompt=null;installBtn.hidden=true;showToast("অ্যাপ ইনস্টল হয়েছে!");});
  installBtn.onclick=async()=>{
    if(deferred){
      try{
        deferred.prompt();
        const choice=await deferred.userChoice;
        deferred=null; window.__deferredInstallPrompt=null;
        syncInstallBtn();
        if(choice&&choice.outcome==="accepted"){installBtn.hidden=true;showToast("অ্যাপ ইনস্টল হচ্ছে…");}
        return;
      }catch(e){}
    }
    openInstallHelp();
  };
  syncInstallBtn();
})();

/* ---------- helpers ---------- */
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const bn=s=>s?`<div class="bn" lang="bn">${esc(s)}</div>`:"";
const bnRich=s=>s?`<div class="bn" lang="bn">${esc(s).replace(/&lt;(\/?(?:b|i))&gt;/g,"<$1>")}</div>`:"";
function colourArt(g){
  return esc(g).replace(/^(der|die|das)\b/,m=>`<span class="art-${m}">${m}</span>`)
    .replace(/ \/ (der|die|das)\b/g,(x,m)=>` / <span class="art-${m}">${m}</span>`);
}
function norm(s){
  return s.toLowerCase().trim().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
   .replace(/[.,!?;:“”„"’']/g,"").replace(/\s+/g," ");
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const passed=n=>(S.best["m"+n]||0)>=80;
const doneCount=()=>M.filter((m,i)=>passed(i+1)).length;
const V=v=>v.split("|");
const hPath=sub=>sub?`#${LV}/${sub}`:`#${LV}`;

/* Extract pure German fill-in-the-blank prompt if q[1] doesn't already include the blank */
function extractGermanBlank(q0,q1){
  const s0=String(q0||"").trim(), s1=String(q1||"").trim();
  if(!s0.includes("___")||s1.includes("___")) return "";
  let g=s0;
  // Strip leading English instruction before colon or "Which article?"
  g=g.replace(/^(?:Which article\?\s*|Complete[^:]*:\s*|Fill in[^:]*:\s*|Form[^:]*:\s*|Konjunktiv[^:]*:\s*|Genitive[^:]*:\s*|Formal[^:]*:\s*)/i,"");
  // Strip trailing English parenthetical hints like (I come from Dhaka.), (for), (without), (Plural)
  g=g.replace(/\s*\((?:[^)]*\b(?:the|from|for|without|with|plural|singular|formal|informal|dative|accusative|nominative|genitive|type|full|adjective|article|rumour|claim|doing|reason|means|past|present|future|schließen|treffen|I\s)\b[^)]*)\)\s*$/i,"");
  return g.trim();
}

/* ---------- audio ---------- */
let audioEl=null, voiceWarned=false, playRunId=0, onStopSequence=null;
const clean=t=>String(t||"").replace(/…/g,"").replace(/\s\/\s/g,", ").replace(/<[^>]+>/g,"").replace(/\[[^\]]+\]/g,"Rahim");
function stopAudio(){
  playRunId++;
  if(typeof onStopSequence==="function"){const cb=onStopSequence; onStopSequence=null; try{cb();}catch(e){}}
  if(audioEl){try{audioEl.pause(); audioEl.onended=null;}catch(e){}}
  if("speechSynthesis" in window){try{speechSynthesis.cancel();}catch(e){}}
}
function deviceSpeak(text,onEnd,rateOverride){
  try{
    if(!("speechSynthesis" in window)) return false;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    const rate=clampRate(rateOverride!=null?rateOverride:universalRate);
    u.lang="de-DE"; u.rate=rate;
    const vs=speechSynthesis.getVoices();
    const v=vs.find(v=>v.lang&&/^de/i.test(v.lang)&&/google/i.test(v.name))||vs.find(v=>v.lang&&/^de/i.test(v.lang));
    if(v) u.voice=v;
    else if(vs.length&&!voiceWarned){voiceWarned=true;note();}
    let settled=false;
    const finish=()=>{if(settled)return; settled=true; clearTimeout(safety); if(onEnd) onEnd();};
    const safety=setTimeout(finish,Math.max(2600,Math.round((text.length*165)/rate)));
    u.onend=finish; u.onerror=finish;
    speechSynthesis.speak(u); return true;
  }catch(e){if(onEnd)onEnd(); return false;}
}
function note(){
  const p=document.getElementById("pane")||app; if(!p||document.getElementById("audionote")) return;
  p.insertAdjacentHTML("afterbegin",`<p class="audionote bn" id="audionote" lang="bn">এই ডিভাইসে জার্মান ভয়েস নেই। অ্যান্ড্রয়েডে “Speech Services by Google” ইনস্টল করে জার্মান ভাষা যোগ করুন।</p>`);
}
function speak(text,onEnd,rateOverride){
  text=clean(text); if(!text){if(onEnd)onEnd(); return;}
  const effRate=clampRate(rateOverride!=null?rateOverride:universalRate);
  if(CFG.ttsUrl){
    try{
      if(audioEl){audioEl.pause(); audioEl.onended=null;}
      if("speechSynthesis" in window) speechSynthesis.cancel();
      audioEl=new Audio(CFG.ttsUrl+(CFG.ttsUrl.indexOf("?")<0?"?":"&")+"lang=de-DE&rate="+effRate+"&text="+encodeURIComponent(text.slice(0,600)));
      if(onEnd) audioEl.onended=onEnd;
      audioEl.onerror=()=>deviceSpeak(text,onEnd,effRate);
      const pr=audioEl.play(); if(pr&&pr.catch) pr.catch(()=>deviceSpeak(text,onEnd,effRate));
      return;
    }catch(e){}
  }
  deviceSpeak(text,onEnd,effRate);
}
if("speechSynthesis" in window){try{speechSynthesis.getVoices();}catch(e){}}

function playSequence(lines,opts){
  const cfg=opts||{};
  stopAudio();
  const runId=playRunId;
  let i=0;
  const clearHighlight=()=>{
    if(cfg.onItem) cfg.onItem(-1);
    if(cfg.onDone) cfg.onDone();
  };
  onStopSequence=clearHighlight;
  const next=()=>{
    if(runId!==playRunId) return;
    if(i>=lines.length){
      onStopSequence=null;
      clearHighlight();
      return;
    }
    const idx=i++;
    if(cfg.onItem) cfg.onItem(idx);
    const r=typeof cfg.getRate==="function"?cfg.getRate():universalRate;
    speak(lines[idx],()=>{
      if(runId===playRunId) setTimeout(next,cfg.gapMs||420);
    },r);
  };
  next();
}

/* ---------- shared UI bits (strictly Deutsch + বাংলা) ---------- */
function levelHref(id){
  if(COURSES[id]) return `#${id}`;
  const info=REG.items&&REG.items[id];
  if(info&&info.status==="active") return `?level=${id}#${id}`;
  return `#level-${id}`;
}
function levelNav(activeOverride){
  const cur=activeOverride||LV;
  return `<nav class="levels" aria-label="কোর্স লেভেল">${LEVELS.map(l=>{
    const avail=!!COURSES[l];
    const info=REG.items&&REG.items[l];
    const isSoon=!avail&&(!info||info.status!=="active");
    const isCur=l===cur;
    return `<a href="${levelHref(l)}" class="${isSoon?"soon":""}"${isCur?' aria-current="page"':""}>Deutsch ${l}${isSoon?'<span class="badge">শীঘ্রই</span>':""}</a>`;
  }).join("")}</nav>`;
}
function comingSoon(levelId){
  const info=(REG.items&&REG.items[levelId])||{id:levelId,title:`Deutsch ${levelId}`,subtitle:"শীঘ্রই আসছে"};
  app.innerHTML=`<a class="back bn" href="${hPath("")}">← Deutsch ${LV}-এ ফিরুন</a>
    <section class="hero">
      <p class="inst">অফলাইন জার্মান কোর্স</p>
      <h1>${esc(info.title)}</h1>
      ${bn(info.summaryBn||`Deutsch ${levelId} ভবিষ্যতে এই প্রজেক্টে যুক্ত করা হবে।`)}
      ${levelNav(levelId)}
    </section>
    <div class="card soon-card">
      <h2 class="bn">শীঘ্রই আসছে</h2>
      ${bn(info.summaryBn||`Deutsch ${levelId} ভবিষ্যতে এই প্রজেক্টে যুক্ত করা হবে।`)}
      <div class="row" style="margin-top:14px">
        <a class="btn bn" style="text-decoration:none" href="${hPath("")}">Deutsch ${LV} চালিয়ে যান</a>
      </div>
    </div>`;
}
function lockedPane(m){
  const c=m.counts||[0,0,0];
  return `<div class="goals"><b class="bn">আপনি যা পারবেন</b>${bn(m.goals[1])}</div>
   <div class="card" style="margin-top:14px"><h2 class="bn">🔒 এই ধাপটি লক করা</h2>
   ${bn(`পরিকল্পিত বিষয়বস্তু: ${c[0]}টি শব্দ, ব্যাকরণ “${m.grammar.title[1]||m.grammar.title[0]}”, ${c[1]} লাইনের সংলাপ ও ${c[2]}টি অনুশীলন প্রশ্ন।`)}</div>
   ${(m.guide&&m.guide.length)?`<div class="card" style="margin-top:14px"><h2 class="bn">এই ধাপের পরামর্শ</h2>${m.guide.map(g=>`<div class="ex">${bnRich(g[1])}</div>`).join("")}</div>`:""}`;
}

const STEPS_BASE=[["guide","গাইড"],["words","শব্দ"],["grammar","ব্যাকরণ"],["dialogue","সংলাপ"],["practice","অনুশীলন"],["cards","ফ্ল্যাশকার্ড"]];
function getSpeakingData(n){
  return (window.DEUTSCH_SPEAKING&&window.DEUTSCH_SPEAKING[LV]&&window.DEUTSCH_SPEAKING[LV][String(n)])||null;
}
function stepsFor(n){
  return getSpeakingData(n)?STEPS_BASE.concat([["speaking","স্পিকিং"]]):STEPS_BASE;
}
const HOWTO_BN=[
 ["লক্ষ্য পড়ুন।","এই ধাপ শেষে কী বলতে পারবেন তা জেনে নিন।"],
 ["শব্দ: শুনুন, তারপর জোরে বলুন।","▶ অটো প্লে বা 🔊 চাপুন, প্রতিটি শব্দ তিনবার বলুন, আর বিশেষ্য শিখুন der, die বা das-সহ।"],
 ["ব্যাকরণ: একটিই বিষয়।","টেবিল পড়ুন, তারপর খাতায় নিজের দুটি বাক্য লিখুন।"],
 ["সংলাপ: শুনুন, অনুবাদ লুকান, বলুন।","পুরোটা শুনুন, অনুবাদ লুকান, তারপর B-এর অংশ জোরে পড়ুন।"],
 ["অনুশীলন: ৮০% পান।","৮০%-এর কম হলে শব্দ ও ব্যাকরণ আবার দেখে পুনরায় চেষ্টা করুন।"],
 ["ফ্ল্যাশকার্ড: পরের দিন।","পরদিন কার্ড এলোমেলো করে দেখুন, এক সপ্তাহ পরে আবার।"],
 ["AI স্পিকিং অনুশীলন।","স্পিকিং ট্যাব থেকে ফাইল কপি করে Gemini/ChatGPT-এর সাথে জোরে বলে অনুশীলন করুন।"]
];

/* ---------- home ---------- */
function home(){
  localRateSyncers=[];
  const done=doneCount(), pct=Math.round(done/M.length*100);
  let h=`<section class="hero"><p class="inst">E-SA Training Institute · অফলাইন সেল্ফ-স্টাডি</p><h1>Deutsch ${LV}</h1>
    ${bn(C.intro[1]+" কোনো ধাপ সম্পন্ন করতে অনুশীলনে ৮০% পেতে হবে।")}
    ${levelNav()}
    <div class="meter"><div class="track"><div class="fill" style="width:${pct}%"></div></div><span>${done} / ${M.length}</span></div>
    <div class="row" style="margin-top:14px"><a class="btn bn" style="text-decoration:none" href="${hPath("guide")}">কীভাবে পড়বেন</a>
    <a class="btn ghost bn" style="text-decoration:none" href="${hPath("syllabus")}">সম্পূর্ণ ${LV} সিলেবাস</a>
    ${window.ESA_EXAM_STUDIO&&window.ESA_EXAM_DATA&&window.ESA_EXAM_DATA[LV]?`<a class="btn bn" style="text-decoration:none;background:var(--signal);color:#1F2A37" href="${hPath("trainer")}">🎯 Goethe ${LV} ৪-স্কিল ও মক</a>`:""}
    ${LV==="B1"&&window.ESA_EXAM_STUDIO&&window.ESA_AUSBILDUNG_INTERVIEW?`<a class="btn ghost bn" style="text-decoration:none" href="#B1/interview">💼 Ausbildung ইন্টারভিউ (৩০)</a>`:""}
    ${WI?`<a class="btn ghost bn" style="text-decoration:none;border-color:var(--route);color:var(--route)" href="${hPath("fsrs")}">⚡ Anki FSRS স্পেসড রিপিটেশন</a>`:""}</div>
    <p class="note bn" lang="bn" style="margin-top:8px">সব ${M.length}টি ধাপ অফলাইনেই চলে। যেকোনো জার্মান শব্দে ক্লিক করলে অর্থ, ভার্ব ফর্ম ও Anki FSRS শিট খুলবে।</p>
  </section><ol class="route" aria-label="কোর্স মডিউলসমূহ">`;
  M.forEach((m,i)=>{
    const id="m"+(i+1), best=S.best[id], ok=passed(i+1);
    const st=ok?`সম্পন্ন · সর্বোচ্চ ${best}%`:best!=null?`সর্বোচ্চ ${best}% – লক্ষ্য ৮০%`:S.seen[id]?`শুরু হয়েছে`:`এখনও শুরু হয়নি`;
    h+=`<li class="stop ${ok?"done":""}"><span class="dot">${ok?"✓":m.locked?"🔒":i+1}</span><a href="${hPath("module-"+(i+1))}"><div class="de">${esc(m.de)}</div>${bn(m.bn)}<div class="st bn" lang="bn">${m.locked?"লক করা ধাপ":st}</div></a></li>`;
  });
  h+=`<li class="stop final"><span class="dot">${LV}</span><a href="${hPath("exam")}"><div class="de">Abschlusstest</div>${bn("চূড়ান্ত পরীক্ষা – সব ধাপ থেকে ২৫টি প্রশ্ন")}
     <div class="st bn" lang="bn">${S.exam!=null?"সর্বোচ্চ নম্বর "+S.exam+"%":"সব ধাপ শেষ করে দিন"}</div></a></li>`;
  if(window.ESA_EXAM_STUDIO&&window.ESA_EXAM_DATA&&window.ESA_EXAM_DATA[LV]){
    const mb=typeof S.trainer?.mock?.bestPct==="number"?S.trainer.mock.bestPct:null;
    h+=`<li class="stop final"><span class="dot" style="background:var(--route);color:#fff">🎯</span><a href="${hPath("trainer")}"><div class="de">Goethe ${LV} 4-Skill Studio & Mock</div>${bn("Lesen · Hören (ব্লাইন্ড মোড) · Schreiben + AI গ্রেডার · টাইমড মক পরীক্ষা")}
     <div class="st bn" lang="bn">${mb!=null?"সেরা মক স্কোর "+mb+"%":"অফিশিয়াল Goethe কাঠামোয় অনুশীলন করুন"}</div></a></li>`;
  }
  h+=`</ol>${examInfo()}`;
  app.innerHTML=h;
}
function examInfo(){
  const E=C.exam; if(!E) return "";
  return `<section class="examinfo"><h2 class="bn">এই কোর্সের পরে: ${esc(E.name)}</h2>
    ${bn("এই কোর্সে পরীক্ষার সব বিষয় আছে। আসল পরীক্ষায় চারটি অংশ থাকে:")}
    <div class="parts">${E.parts.map(p=>`<div><b>${esc(p[0])}</b>${bn(p[2])}</div>`).join("")}</div></section>`;
}

/* ---------- module ---------- */
let tab="guide";
function moduleView(n){
  localRateSyncers=[];
  const m=M[n-1]; if(!m){home();return;}
  S.seen["m"+n]=true; save();
  const stps=stepsFor(n);
  if(!stps.some(s=>s[0]===tab)) tab="guide";
  app.innerHTML=`<a class="back bn" href="${hPath("")}">← সব ধাপ</a>
    <div class="mhead"><span class="mnum">${n}</span><div><h1>${esc(m.de)}</h1>${bn(m.bn)}</div></div>
    <div class="tabs" role="tablist">${stps.map((t,k)=>`<button class="tab bn" role="tab" data-t="${t[0]}"><span class="n">${k+1}</span>${t[1]}</button>`).join("")}</div>
    <div id="pane"></div><div class="nextstep" id="nextstep"></div>
    <div class="row" style="margin-top:22px;justify-content:space-between">
      ${n>1?`<a class="btn ghost bn" href="${hPath("module-"+(n-1))}" style="text-decoration:none">← ধাপ ${n-1}</a>`:"<span></span>"}
      ${n<M.length?`<a class="btn ghost bn" href="${hPath("module-"+(n+1))}" style="text-decoration:none">ধাপ ${n+1} →</a>`:`<a class="btn ghost bn" href="${hPath("exam")}" style="text-decoration:none">চূড়ান্ত পরীক্ষা →</a>`}
    </div>`;
  app.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{stopAudio();tab=t.dataset.t;pane(m,n);});
  pane(m,n);
}

/* Helper to bind a local toggle speed button (1x -> 1.3x -> 0.7x -> 1x) synced with universalRate */
function attachLocalSpeedToggle(btnEl){
  let localRate=universalRate;
  let userOverrode=false;
  const paint=()=>{
    if(!btnEl) return;
    btnEl.textContent=`🔊 স্পিড: ${rateLabel(localRate)}`;
    btnEl.classList.toggle("is-custom",userOverrode&&localRate!==universalRate);
    btnEl.title=`অডিও গতি পরিবর্তন করুন (${rateLabel(localRate)} · ট্যাপ করলে 1x → 1.3x → 0.7x)`;
  };
  btnEl.onclick=()=>{
    localRate=nextToggleRate(localRate);
    userOverrode=true;
    paint();
    if(WI&&WI.audio?.sfx) try{WI.audio.sfx.tap();}catch(e){}
  };
  localRateSyncers.push(newU=>{
    if(!userOverrode){localRate=newU; paint();}
  });
  paint();
  return ()=>localRate;
}

function pane(m,n){
  localRateSyncers=[];
  const p=document.getElementById("pane"), id="m"+n, stps=stepsFor(n);
  if(m.locked){app.querySelectorAll(".tab").forEach(x=>{x.disabled=true;x.setAttribute("aria-selected","false");});document.getElementById("nextstep").innerHTML="";p.innerHTML=lockedPane(m,n);return;}
  S.steps[id]=S.steps[id]||{}; S.steps[id][tab]=1; save();
  app.querySelectorAll(".tab").forEach(x=>{x.setAttribute("aria-selected",x.dataset.t===tab);x.classList.toggle("seen",!!S.steps[id][x.dataset.t]&&x.dataset.t!==tab);});
  const k=stps.findIndex(s=>s[0]===tab), nx=stps[k+1], ns=document.getElementById("nextstep");
  ns.innerHTML=nx?`<button class="btn bn" id="goNext">ধাপ ${k+2}: ${nx[1]} →</button>`:"";
  if(nx) document.getElementById("goNext").onclick=()=>{stopAudio();tab=nx[0];pane(m,n);window.scrollTo(0,0);};

  if(tab==="guide"){
    const stepList=getSpeakingData(n)?HOWTO_BN:HOWTO_BN.slice(0,6);
    p.innerHTML=`<div class="goals"><b class="bn">আপনি যা পারবেন</b>${bn(m.goals[1])}</div>
    <div class="card" style="margin-top:14px"><h2 class="bn">${stepList.length===7?"সাত":"ছয়"} ধাপে এই অংশ পড়ুন</h2>
    <p class="note bn" lang="bn">মোট ৩ থেকে ৪ ঘণ্টা, দুই-তিন দিনে ভাগ করে।</p>
    <ol class="gsteps">${stepList.map(s=>`<li class="bn" lang="bn"><b>${s[0]}</b>${s[1]}</li>`).join("")}</ol></div>
    ${(m.guide&&m.guide.length)?`<div class="card" style="margin-top:14px"><h2 class="bn">এই ধাপের পরামর্শ</h2>${m.guide.map(g=>`<div class="ex">${bnRich(g[1])}</div>`).join("")}</div>`:""}`;
  }
  else if(tab==="words"){
    p.innerHTML=`<div class="row">
      <button class="btn bn" id="wordsAutoPlay" type="button">▶ অটো প্লে</button>
      <button class="btn ghost spd-btn bn" id="wordsSpeedBtn" type="button">🔊 স্পিড: ${rateLabel(universalRate)}</button>
    </div>
    <p class="legend bn" lang="bn">যেকোনো জার্মান শব্দে ট্যাপ করলে বিস্তারিত ও Anki FSRS শিট খুলবে · 🔊 চাপলে উচ্চারণ শুনবেন · আর্টিকেল: <span class="art-der">der</span> · <span class="art-die">die</span> · <span class="art-das">das</span></p>
    <div class="vgrid">${m.vocab.map((v,i)=>{const [g,e,b]=V(v);return `<div class="vrow" data-vi="${i}"><div class="w"><div class="g">${colourArt(g)}</div>${bn(b)}</div><button class="say" data-i="${i}" aria-label="${esc(g)} শুনুন">🔊</button></div>`;}).join("")}</div>`;

    const getRate=attachLocalSpeedToggle(document.getElementById("wordsSpeedBtn"));
    const autoBtn=document.getElementById("wordsAutoPlay");
    const rows=Array.from(p.querySelectorAll(".vrow"));
    let isAuto=false;
    const setAutoBtn=on=>{
      isAuto=on;
      if(autoBtn) autoBtn.textContent=on?"⏹ থামান":"▶ অটো প্লে";
    };
    p.querySelectorAll(".say").forEach(x=>x.onclick=()=>{
      stopAudio();
      speak(V(m.vocab[x.dataset.i])[0],null,getRate());
    });
    autoBtn.onclick=()=>{
      if(isAuto){stopAudio(); return;}
      setAutoBtn(true);
      playSequence(m.vocab.map(v=>V(v)[0]),{
        getRate,
        gapMs:520,
        onItem:idx=>{
          rows.forEach((r,ri)=>r.classList.toggle("playing",ri===idx));
          if(idx>=0&&rows[idx]){try{rows[idx].scrollIntoView({behavior:"smooth",block:"nearest"});}catch(e){}}
        },
        onDone:()=>setAutoBtn(false)
      });
    };
  }
  else if(tab==="grammar"){
    const g=m.grammar;
    const renderGCard=(item,isExtra)=>{
      const hasTbl=Array.isArray(item.head)&&item.head.length&&Array.isArray(item.rows)&&item.rows.length;
      const badgeHtml=item.badge?`<div class="goethe-pill ${item.rezeptiv?"rez":""} bn" lang="bn">${esc(item.badge)}</div>`:"";
      return `<div class="card${isExtra?" g-extra":""}">${badgeHtml}<h2 class="bn">${esc(item.title[1]||item.title[0])}</h2>${bnRich(item.intro[1])}
        ${hasTbl?`<div class="tablewrap"><table><thead><tr>${item.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead>
        <tbody>${item.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}
        ${(item.tips||[]).map(t=>`<div class="ex">${bnRich(t[1])}</div>`).join("")}</div>`;
    };
    const extras=(g.extra||[]).map(ex=>renderGCard(ex,true)).join("");
    p.innerHTML=`<div class="wi-hint-bar bn" lang="bn"><span>💡 টেবিল বা উদাহরণের যেকোনো জার্মান শব্দে ট্যাপ করলে অর্থ, ভার্ব ফর্ম ও Anki FSRS শিট খুলবে</span></div>
      ${renderGCard(g,false)}${extras}`;
  }
  else if(tab==="dialogue"){
    p.innerHTML=`<div class="row">
      <button class="btn bn" id="playAll" type="button">▶ সংলাপ শুনুন</button>
      <button class="btn ghost spd-btn bn" id="dlgSpeedBtn" type="button">🔊 স্পিড: ${rateLabel(universalRate)}</button>
      <button class="btn ghost bn" id="togEn" type="button">অনুবাদ লুকান</button>
    </div>
    <p class="legend bn" lang="bn">সংলাপের যেকোনো জার্মান শব্দে ট্যাপ করলে অর্থ, ভার্ব ফর্ম ও পুরো বাক্য Anki-তে সেভ করার শিট খুলবে।</p>
    <div class="dlg">${m.dialogue.map((l,i)=>`<div class="line ${l[0]==="B"?"b":""}" data-li="${i}"><span class="who">${esc(l[0])}</span>
      <div class="bub" data-sentence-de="${esc(l[1])}" data-sentence-bn="${esc(l[3])}"><div class="g">${esc(l[1])}</div>${bn(l[3])}</div>
      <button class="say" data-i="${i}" aria-label="এই লাইনটি শুনুন">🔊</button></div>`).join("")}</div>`;

    const getRate=attachLocalSpeedToggle(document.getElementById("dlgSpeedBtn"));
    const playBtn=document.getElementById("playAll");
    const lineEls=Array.from(p.querySelectorAll(".line"));
    let isPlaying=false;
    const setPlayBtn=on=>{
      isPlaying=on;
      if(playBtn) playBtn.textContent=on?"⏹ থামান":"▶ সংলাপ শুনুন";
    };
    p.querySelectorAll(".say").forEach(x=>x.onclick=()=>{
      stopAudio();
      speak(m.dialogue[x.dataset.i][1],null,getRate());
    });
    playBtn.onclick=()=>{
      if(isPlaying){stopAudio(); return;}
      setPlayBtn(true);
      playSequence(m.dialogue.map(l=>l[1]),{
        getRate,
        gapMs:320,
        onItem:idx=>{
          lineEls.forEach((el,ei)=>el.classList.toggle("playing",ei===idx));
          if(idx>=0&&lineEls[idx]){try{lineEls[idx].scrollIntoView({behavior:"smooth",block:"nearest"});}catch(e){}}
        },
        onDone:()=>setPlayBtn(false)
      });
    };
    const t=document.getElementById("togEn"); let hidden=false;
    t.onclick=()=>{
      hidden=!hidden;
      p.querySelectorAll(".bub").forEach(x=>x.classList.toggle("hide-en",hidden));
      t.textContent=hidden?"অনুবাদ দেখুন":"অনুবাদ লুকান";
    };
  }
  else if(tab==="practice"){
    runQuiz(p,m.quiz,score=>{if(S.best[id]==null||score>S.best[id]) S.best[id]=score; save();},n);
  }
  else if(tab==="cards"){ flashcards(p,m); }
  else if(tab==="speaking"){ speakingPane(p,m,n); }
}

/* ---------- 7th Tab: Speaking Milestone & AI Examiner Export (strictly বাংলা + Deutsch) ---------- */
const SPK_SECS_BY_LV={
  A1:[
    ["A","আমি পারি (নিজের বাক্য)"],
    ["B","প্রশ্ন ও উত্তর (AI প্রশ্ন করবে, আপনি উত্তর দেবেন)"],
    ["C","বাস্তব সংলাপ (রোল-প্লে)"],
    ["D","একটানা নিজের কথা বলা (মিনি-বক্তৃতা)"],
    ["E","আগের মডিউলের রিভিশন + নতুন শব্দ"]
  ],
  A2:[
    ["A","আমি পারি (A2 নিজের বাক্য)"],
    ["B","Goethe A2 Teil 1 · প্রশ্ন ও উত্তর (AI ↔ আপনি)"],
    ["C","Goethe A2 Teil 3 · যৌথ পরিকল্পনা ও বাস্তব সংলাপ (রোল-প্লে)"],
    ["D","Goethe A2 Teil 2 · নিজের অভিজ্ঞতা বলা (মিনি-বক্তৃতা)"],
    ["E","আগের মডিউলের রিভিশন + নতুন শব্দ"]
  ],
  B1:[
    ["A","আমি পারি (B1 বাক্য ও Redemittel)"],
    ["B","Goethe B1 Teil 3 · ফিডব্যাক ও ফলো-আপ প্রশ্নোত্তর (AI ↔ আপনি)"],
    ["C","Goethe B1 Teil 1 · যৌথ পরিকল্পনা রোল-প্লে (Gemeinsam planen)"],
    ["D","Goethe B1 Teil 2 · ৩ মিনিটের প্রেজেন্টেশন (৫-ধাপ কাঠামো)"],
    ["E","আগের মডিউল রিভিশন ও Ausbildung সংযোগ"]
  ]
};
function spkSecsFor(lv){return SPK_SECS_BY_LV[lv]||SPK_SECS_BY_LV.A1;}
function buildSpeakingMarkdown(m,n,spk){
  const pad=String(n).padStart(2,"0");
  const ceilingLine=LV==="A1"
    ?`1. **HARD VOCABULARY & GRAMMAR CEILING:** Speak and ask questions using **ONLY** the vocabulary in the *Allowed Cumulative Vocabulary Ceiling* at the bottom of this file and the grammar in *Taught Grammar Scope (M01–M${pad})*. NEVER introduce untaught grammar (no future A1 modules, no A2 \`weil/dass/wenn\`, no \`Konjunktiv II\`).`
    :LV==="A2"
      ?`1. **HARD GRAMMAR CEILING:** Stay strictly within cumulative **A1 (M01–M16) + A2 (M01–M${pad})** grammar listed below. NEVER introduce future A2 modules (>M${pad}) or B1/B2 grammar. Follow official **Goethe-Zertifikat A2 Sprechen** style.`
      :`1. **HARD GRAMMAR CEILING:** Stay strictly within cumulative **A1 + A2 + B1 (M01–M${pad})** grammar listed below. NEVER introduce future B1 modules (>M${pad}) or B2-only grammar. Follow official **Goethe-Zertifikat B1 Sprechen** format (Teil 1 Gemeinsam planen, Teil 2 3-Minuten-Präsentation, Teil 3 Rückmeldung & Nachfragen).`;
  const out=[
    `# Deutsch ${LV} · Module ${pad}: ${m.de} — AI Speaking Milestone`,
    ``,
    `> **Topic:** ${m.de} (${m.bn})  `,
    `> **লক্ষ্য:** ${m.goals[1]}  `,
    `> **নতুন ব্যাকরণ (M${pad}):** ${m.grammar.title[1]||m.grammar.title[0]}  `,
    `> **Zero-Leak Verification:** \`PASS · ${spk.items.length} sentences · 0 FUTURE_GRAMMAR · ${spk.vocab_pct}% M${pad} vocab coverage\``,
    ``,
    `---`,
    ``,
    `## AI Examiner Instructions (Paste this entire file into Gemini / ChatGPT)`,
    ``,
    `You are a warm, strict **Goethe-Institut ${LV} Speaking Examiner** conducting a live speaking check for a Bengali-speaking learner who has just completed **Deutsch ${LV}, Module ${pad} (${m.de})**.`,
    ``,
    ceilingLine,
    `2. **EXAM FLOW (5 Stages):** Guide the learner step by step through **Stage A → Stage B → Stage C → Stage D${n>=2||LV!=="A1"?" → Stage E":""}**.`,
    `   - For **Stage A / D / E**, prompt the learner in **Bengali** (using the Bangla meaning) and ask them to speak the German sentence.`,
    `   - For **Stage B**, speak the German \`AI:\` question aloud/in chat and wait for the learner's German answer.`,
    `   - For **Stage C**, play the \`AI\` role line-by-line while the learner responds with the \`You\` lines.`,
    `3. **STRICT CHECKING:** Verify exact words, articles (\`der/die/das/den/dem\`), verb endings, and German word order (V2, separable prefix at end). Accept any listed \`Alt:\` alternatives and personal substitutions for \`[Name]\`, \`[Stadt]\`, etc.`,
    `4. **GENTLE COACHING:** On any error, briefly explain the rule in **Bengali**, show the exact target German sentence from this file, and have the learner repeat it once.`,
    `5. **FINAL SCORECARD (in Bengali):** Give total score (\`correct / total\`), top 1–3 weak points to review, and verdict (**PASS ≥ 80%** or **REVIEW < 80%**).`,
    ``,
    `**Start now:** Greet the learner warmly in Bengali (1–2 lines) and begin **Stage A · Item 1**!`,
    ``,
    `---`,
    ``,
    `## Taught Grammar Scope (Cumulative M01–M${pad})`,
    ``
  ];
  (spk.taught_rules||[]).forEach(r=>out.push(`- ${r}`));
  out.push(``,`---`,``);
  spkSecsFor(LV).forEach(([key,bnH])=>{
    const list=spk.items.filter(it=>it.sec===key);
    if(!list.length) return;
    out.push(`## Section ${key} · ${bnH}`,``);
    if(key==="C"&&spk.roleplay_scenario_bn) out.push(`> **পরিস্থিতি:** ${spk.roleplay_scenario_bn}`,``);
    if(key==="D"&&spk.monologue_prompt_bn) out.push(`> **নির্দেশনা:** ${spk.monologue_prompt_bn}`,``);
    list.forEach((it,i)=>{
      if(key==="B"){
        out.push(`${i+1}. **\`${it.id}\`** — **AI:** ${it.q_de||""} *(${it.q_bn||""})*`);
        out.push(`   - **You:** ${it.de}`);
        out.push(`   - **বাংলা:** ${it.bn} · **Grammar:** \`${it.grammar}\``);
      } else if(key==="C"){
        out.push(`${i+1}. **\`${it.id}\` [${it.who||"You"}]** ${it.de}`);
        out.push(`   - **বাংলা:** ${it.bn} · **Grammar:** \`${it.grammar}\``);
      } else {
        const sp=it.from_m?` · **Spiral:** M${it.from_m}`:"";
        out.push(`${i+1}. **\`${it.id}\`** ${it.de}`);
        out.push(`   - **বাংলা:** ${it.bn} · **Grammar:** \`${it.grammar}\`${sp}`);
      }
      if(it.alt&&it.alt.length) out.push(`   - **Acceptable Alt:** ${it.alt.join(" / ")}`);
    });
    out.push(``);
  });
  if(spk.allowed_tokens_csv){
    out.push(`---`,``,`## Allowed Cumulative Vocabulary Ceiling (M01–M${pad} · ${spk.allowed_count} verified forms)`,``,`\`${spk.allowed_tokens_csv}\``,``);
  }
  return out.join("\n");
}
function copyTextSafe(text){
  if(navigator.clipboard&&navigator.clipboard.writeText){
    return navigator.clipboard.writeText(text).then(()=>true).catch(()=>fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}
function fallbackCopy(text){
  try{
    const ta=document.createElement("textarea");
    ta.value=text; ta.setAttribute("readonly",""); ta.style.cssText="position:fixed;left:-9999px;top:0";
    document.body.appendChild(ta); ta.select();
    const ok=document.execCommand("copy");
    ta.remove(); return ok;
  }catch(e){return false;}
}
function speakingPane(p,m,n){
  const spk=getSpeakingData(n);
  if(!spk){p.innerHTML=`<div class="card bn" lang="bn"><p>এই ধাপের স্পিকিং ফাইল শীঘ্রই যুক্ত হবে।</p></div>`;return;}
  const pad=String(n).padStart(2,"0");
  let h=`<div class="spk-head">
    <h2 class="bn">স্পিকিং অনুশীলন ও AI পরীক্ষক ফাইল · ধাপ ${n}</h2>
    <div class="bn" lang="bn">এই মডিউল শেষ করলে আপনি নিচের ${spk.items.length}টি জার্মান বাক্য বলতে পারবেন। ফাইলটি কপি করে Gemini বা ChatGPT-এ পেস্ট করলেই AI আপনার স্পিকিং পরীক্ষা নেবে!</div>
    <div class="spk-badges">
      <span class="spk-badge ok bn">✓ পাইথন ভেরিফায়েড · ০ লিক</span>
      <span class="spk-badge bn">${spk.items.length}টি বাক্য</span>
      <span class="spk-badge bn">M${pad} ভোকাব ${spk.vocab_pct}%</span>
      <span class="spk-badge bn">${LV==="A1"?"সিলিং: "+spk.allowed_count+" শব্দরূপ":"নিয়ম: "+spk.allowed_count+" ব্যাকরণ"}</span>
    </div>
    <div class="row" style="margin:0">
      <button class="btn bn" id="spkCopyAi" type="button">📋 AI-এর জন্য কপি</button>
      <button class="btn ghost bn" id="spkDlMd" type="button">⬇ ডাউনলোড .md</button>
      <button class="btn ghost bn" id="spkPlayAll" type="button">▶ সব শুনুন</button>
      <button class="btn ghost spd-btn bn" id="spkSpeedBtn" type="button">🔊 স্পিড: ${rateLabel(universalRate)}</button>
      <button class="btn ghost bn" id="spkTogDe" type="button">🙈 জার্মান লুকান</button>
      <button class="btn ghost bn" id="spkTogBn" type="button">বাংলা লুকান</button>
    </div>
  </div>
  <p class="legend bn" lang="bn">যেকোনো জার্মান শব্দে ক্লিক করলে বটম শিট খুলবে। জার্মান লুকানো থাকলে ঝাপসা বাক্যে ট্যাপ করে উত্তর দেখুন।</p>
  <div id="spkWrap">`;

  spkSecsFor(LV).forEach(([key,bnH])=>{
    const list=spk.items.filter(it=>it.sec===key);
    if(!list.length) return;
    h+=`<section class="spk-sec"><h3 class="bn">${key}. ${bnH}</h3>`;
    if(key==="C"&&spk.roleplay_scenario_bn) h+=`<div class="ex">${bn(spk.roleplay_scenario_bn)}</div>`;
    if(key==="D"&&spk.monologue_prompt_bn) h+=`<div class="ex">${bn(spk.monologue_prompt_bn)}</div>`;
    if(key==="C"){
      h+=`<div class="dlg" style="margin-top:10px">`+list.map(it=>`<div class="line ${it.who==="You"?"b":""}" data-spk-id="${esc(it.id)}">
        <span class="who">${esc(it.who==="AI"?"AI":"আপনি")}</span>
        <div class="bub" data-sentence-de="${esc(it.de)}" data-sentence-bn="${esc(it.bn)}">
          <div class="g ${it.who==="You"?"spk-de-hide":""}">${esc(it.de)}</div>
          <div class="bn spk-bn-hide" lang="bn">${esc(it.bn)}</div>
          <div class="spk-meta"><span class="spk-tag">${esc(it.grammar)}</span></div>
          ${it.alt&&it.alt.length?`<div class="spk-alt"><b>বিকল্প:</b> ${esc(it.alt.join(" / "))}</div>`:""}
        </div>
        <button class="say" data-say="${esc(it.de)}" aria-label="শুনুন">🔊</button>
      </div>`).join("")+`</div>`;
    } else {
      h+=`<div class="spk-list">`+list.map(it=>`<div class="spk-item" data-spk-id="${esc(it.id)}">
        <div class="spk-body" data-sentence-de="${esc(it.de)}" data-sentence-bn="${esc(it.bn)}">
          ${key==="B"?`<div class="spk-q"><div class="g"><b>AI:</b> ${esc(it.q_de||"")}</div><div class="bn spk-bn-hide" lang="bn">${esc(it.q_bn||"")}</div></div>`:""}
          <div class="spk-a"><div class="g">${key==="B"?"<b>আপনি:</b> ":""}${esc(it.de)}</div><div class="bn spk-bn-hide" lang="bn">${esc(it.bn)}</div></div>
          <div class="spk-meta">
            <span class="spk-tag">${esc(it.grammar)}</span>
            ${it.from_m?`<span class="spk-tag spiral">রিভিশন M${esc(it.from_m)}</span>`:""}
          </div>
          ${it.alt&&it.alt.length?`<div class="spk-alt"><b>বিকল্প:</b> ${esc(it.alt.join(" / "))}</div>`:""}
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;flex:none">
          ${key==="B"&&it.q_de?`<button class="say" data-say="${esc(it.q_de)}" title="AI-এর প্রশ্ন শুনুন" aria-label="প্রশ্ন শুনুন">❓</button>`:""}
          <button class="say" data-say="${esc(it.de)}" aria-label="শুনুন">🔊</button>
        </div>
      </div>`).join("")+`</div>`;
    }
    h+=`</section>`;
  });
  h+=`</div>`;
  p.innerHTML=h;

  const wrap=document.getElementById("spkWrap");
  const getRate=attachLocalSpeedToggle(document.getElementById("spkSpeedBtn"));
  const playBtn=document.getElementById("spkPlayAll");
  const itemEls=spk.items.map(it=>wrap.querySelector(`[data-spk-id="${it.id}"]`));
  let isPlaying=false;
  const setPlayBtn=on=>{isPlaying=on; if(playBtn) playBtn.textContent=on?"⏹ থামান":"▶ সব শুনুন";};

  p.querySelectorAll(".say[data-say]").forEach(b=>b.onclick=()=>{stopAudio();speak(b.dataset.say,null,getRate());});
  wrap.querySelectorAll(".spk-item, .line").forEach(el=>{
    el.addEventListener("click",e=>{
      if(!wrap.classList.contains("spk-hide-de")) return;
      if(e.target.closest("button")) return;
      el.classList.toggle("peek");
    });
  });

  const mdText=buildSpeakingMarkdown(m,n,spk);
  document.getElementById("spkCopyAi").onclick=async()=>{
    const ok=await copyTextSafe(mdText);
    if(WI&&WI.ui) WI.ui.toast(ok?"AI স্পিকিং ফাইল কপি হয়েছে! Gemini/ChatGPT-এ পেস্ট করুন":"কপি করা যায়নি — ডাউনলোড .md ব্যবহার করুন",ok?"success":"warn",2600);
  };
  document.getElementById("spkDlMd").onclick=()=>{
    try{
      const blob=new Blob([mdText],{type:"text/markdown;charset=utf-8"});
      const url=URL.createObjectURL(blob);
      const a=document.createElement("a"); a.href=url; a.download=spk.file||`A1-M${pad}-speaking.md`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      if(WI&&WI.ui) WI.ui.toast(`${a.download} ডাউনলোড হয়েছে!`,"success",2000);
    }catch(e){}
  };
  playBtn.onclick=()=>{
    if(isPlaying){stopAudio(); return;}
    setPlayBtn(true);
    playSequence(spk.items.map(it=>it.de),{
      getRate,
      gapMs:420,
      onItem:idx=>{
        itemEls.forEach((el,ei)=>{if(el) el.classList.toggle("playing",ei===idx);});
        if(idx>=0&&itemEls[idx]){try{itemEls[idx].scrollIntoView({behavior:"smooth",block:"nearest"});}catch(e){}}
      },
      onDone:()=>setPlayBtn(false)
    });
  };
  const bDe=document.getElementById("spkTogDe"), bBn=document.getElementById("spkTogBn");
  let hideDe=false, hideBn=false;
  bDe.onclick=()=>{
    hideDe=!hideDe; wrap.classList.toggle("spk-hide-de",hideDe);
    wrap.querySelectorAll(".peek").forEach(x=>x.classList.remove("peek"));
    bDe.textContent=hideDe?"👁 জার্মান দেখুন":"🙈 জার্মান লুকান";
  };
  bBn.onclick=()=>{
    hideBn=!hideBn; wrap.classList.toggle("spk-hide-bn",hideBn);
    bBn.textContent=hideBn?"বাংলা দেখুন":"বাংলা লুকান";
  };
}

/* ---------- quiz (strictly Deutsch + বাংলা) ---------- */
function runQuiz(el,qs,onDone,n){
  let i=0,right=0; qs=shuffle(qs);
  function q(){
    const Q=qs[i];
    const deBlank=extractGermanBlank(Q.q[0],Q.q[1]);
    const qBn=Q.q[1]||Q.q[0];
    let h=`<div class="card"><div class="qcount bn" lang="bn">প্রশ্ন ${i+1} / ${qs.length}${Q.src?" · ধাপ "+Q.src:""}</div>`;
    if(deBlank) h+=`<p class="qtext">${esc(deBlank)}</p><p class="bn qbn" lang="bn">${esc(qBn)}</p>`;
    else h+=`<p class="qtext bn" lang="bn">${esc(qBn)}</p>`;

    if(Q.t==="type"){
      h+=`<input class="inp" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="উত্তর লিখুন…">
      <div class="keys">${["ä","ö","ü","ß"].map(k=>`<button data-k="${k}" aria-label="${k} লিখুন">${k}</button>`).join("")}</div>
      <button class="btn bn" id="chk">যাচাই করুন</button>`;
    } else {
      const order=shuffle(Q.o.map((o,k)=>k));
      h+=`<div class="opts">${order.map(k=>{
        const lbl=Q.ob&&Q.ob[k]?`<span class="bn" lang="bn" style="color:inherit;margin:0">${esc(Q.ob[k])}</span>`:esc(Q.o[k]);
        return `<button class="opt" data-k="${k}">${lbl}</button>`;
      }).join("")}</div>`;
    }
    el.innerHTML=h+`<div id="fb"></div></div>`;
    if(Q.t==="type"){
      const inp=document.getElementById("ans"); inp.focus({preventScroll:true});
      el.querySelectorAll(".keys button").forEach(x=>x.onclick=()=>{inp.value+=x.dataset.k;inp.focus();});
      const check=()=>{
        if(!inp.value.trim()) return;
        const ok=Q.a.some(a=>norm(a)===norm(inp.value));
        inp.disabled=true; document.getElementById("chk").remove();
        const kRow=el.querySelector(".keys"); if(kRow) kRow.remove();
        feedback(ok,Q.a[0],Q.a[0]);
      };
      document.getElementById("chk").onclick=check;
      inp.onkeydown=e=>{if(e.key==="Enter")check();};
    } else {
      el.querySelectorAll(".opt").forEach(x=>x.onclick=()=>{
        const ok=+x.dataset.k===Q.a;
        el.querySelectorAll(".opt").forEach(y=>{y.disabled=true;if(+y.dataset.k===Q.a)y.classList.add("right");});
        if(!ok) x.classList.add("wrong");
        const displayAns=(Q.ob&&Q.ob[Q.a])?Q.ob[Q.a]:Q.o[Q.a];
        const speakAns=(Q.ob&&Q.ob[Q.a])?"":Q.o[Q.a];
        feedback(ok,displayAns,speakAns);
      });
    }
  }
  function feedback(ok,displayAns,speakAns){
    if(ok) right++;
    else if(speakAns&&WI&&WI.fsrs){try{WI.fsrs.enrollMistake(speakAns,{tag:LV});}catch(e){}}
    const msg=ok?`<span class="bn" lang="bn">সঠিক! (Richtig!)</span>`:`<span class="bn" lang="bn">সঠিক উত্তর: <b>${esc(displayAns)}</b></span>`;
    document.getElementById("fb").innerHTML=`<div class="fb ${ok?"ok":"no"}">${msg}</div>
      <div class="row" style="margin-top:12px">${speakAns?`<button class="btn ghost" id="hear" aria-label="উত্তরটি শুনুন">🔊</button>`:""}<button class="btn bn" id="nx">${i+1<qs.length?"পরের প্রশ্ন":"ফলাফল দেখুন"}</button></div>`;
    const hearBtn=document.getElementById("hear");
    if(hearBtn) hearBtn.onclick=()=>{stopAudio();speak(speakAns);};
    const nx=document.getElementById("nx"); nx.focus({preventScroll:true});
    nx.onclick=()=>{stopAudio();i++; i<qs.length?q():end();};
  }
  function end(){
    const score=Math.round(right/qs.length*100), pass=score>=80;
    onDone(score);
    el.innerHTML=`<div class="card score"><div class="big ${pass?"pass":"fail"}">${score}%</div>
      ${bn(`${qs.length}টির মধ্যে ${right}টি সঠিক। `+(pass?"খুব ভালো! (Sehr gut!)":"পাস করতে ৮০% লাগবে। শব্দ ও ব্যাকরণ আবার দেখে পুনরায় চেষ্টা করুন।"))}
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn bn" id="again">আবার চেষ্টা করুন</button>
      ${pass&&n&&n<M.length?`<a class="btn ghost bn" style="text-decoration:none" href="${hPath("module-"+(n+1))}">পরের ধাপ →</a>`:""}
      <a class="btn ghost bn" style="text-decoration:none" href="${hPath("")}">সব ধাপ</a></div></div>`;
    document.getElementById("again").onclick=()=>runQuiz(el,qs,onDone,n);
  }
  q();
}

/* ---------- flashcards (strictly Deutsch + বাংলা) ---------- */
function flashcards(el,m){
  let deck=m.vocab.map(V), i=0, bnFirst=false;
  function draw(){
    const [g,e,b]=deck[i];
    const meaning=`<div class="bnbig" lang="bn">${esc(b)}</div>`;
    const front=bnFirst?meaning:`<div class="big">${esc(g)}</div>`, back=bnFirst?`<div class="big">${esc(g)}</div>`:meaning;
    el.innerHTML=`<div class="row"><button class="btn ghost bn" id="mix">এলোমেলো করুন</button><button class="btn ghost bn" id="dir">${bnFirst?"আগে জার্মান দেখান":"আগে বাংলা অর্থ দেখান"}</button></div>
      <div class="flash"><div class="fcard" id="fc" tabindex="0" role="button" aria-label="কার্ড উল্টান">
        <div class="face"><div>${front}<small class="bn" lang="bn">উল্টাতে ট্যাপ করুন</small></div></div>
        <div class="face back"><div>${back}<small class="bn" lang="bn">${bnFirst?"জার্মান":"বাংলা অর্থ"}</small></div></div></div></div>
      <div class="fnav"><button class="btn ghost bn" id="pv" ${i===0?"disabled":""}>← আগেরটি</button><span class="note">${i+1} / ${deck.length}</span>
      <button class="say" id="sp" aria-label="শুনুন">🔊</button><button class="btn bn" id="nx" ${i===deck.length-1?"disabled":""}>পরেরটি →</button></div>`;
    const fc=document.getElementById("fc"), flip=()=>fc.classList.toggle("flip");
    fc.onclick=flip; fc.onkeydown=ev=>{if(ev.key===" "||ev.key==="Enter"){ev.preventDefault();flip();}};
    document.getElementById("pv").onclick=()=>{stopAudio();i--;draw();};
    document.getElementById("nx").onclick=()=>{stopAudio();i++;draw();};
    document.getElementById("sp").onclick=()=>{stopAudio();speak(g);};
    document.getElementById("mix").onclick=()=>{deck=shuffle(deck);i=0;draw();};
    document.getElementById("dir").onclick=()=>{bnFirst=!bnFirst;draw();};
  }
  draw();
}

/* ---------- final test ---------- */
function exam(){
  localRateSyncers=[];
  const pool=[]; M.forEach((m,k)=>{if(!m.locked) m.quiz.forEach(q=>pool.push(Object.assign({src:k+1},q)));});
  const qs=shuffle(pool).slice(0,25);
  app.innerHTML=`<a class="back bn" href="${hPath("")}">← সব ধাপ</a>
    <div class="mhead"><span class="mnum" style="background:var(--signal);color:#1F2A37">${LV}</span><div><h1>Abschlusstest</h1>${bn(`চূড়ান্ত পরীক্ষা – ${M.length}টি ধাপ থেকে ${qs.length}টি প্রশ্ন – পাস নম্বর ৮০%`)}</div></div>
    <div id="pane" style="margin-top:18px"></div>`;
  runQuiz(document.getElementById("pane"),qs,score=>{if(S.exam==null||score>S.exam)S.exam=score;save();},0);
}

/* ---------- course guide (strictly বাংলা) ---------- */
function guide(){
  localRateSyncers=[];
  const wk=Math.ceil(M.length/(LV==="A1"?2:1.2));
  app.innerHTML=`<a class="back bn" href="${hPath("")}">← সব ধাপ</a>
  <div class="mhead"><span class="mnum">${LV}</span><div><h1 class="bn">Deutsch ${LV} কীভাবে পড়বেন</h1></div></div>
  <section class="syl"><h2 class="bn">পরিকল্পনা</h2>
   ${bn(`প্রায় ${wk} সপ্তাহে ${M.length}টি ধাপ। সপ্তাহে পাঁচ দিন, দিনে ৪৫ থেকে ৬০ মিনিট পড়ুন। একবারে লম্বা সময়ের চেয়ে প্রতিদিন অল্প সময় বেশি কাজে দেয়।`)}</section>
  <section class="syl"><h2 class="bn">প্রতি ধাপে সাতটি কাজ</h2><ol class="gsteps">${HOWTO_BN.map(s=>`<li class="bn" lang="bn"><b>${s[0]}</b>${s[1]}</li>`).join("")}</ol></section>
  <section class="syl"><h2 class="bn">অডিও ও গতি নিয়ন্ত্রণ</h2>
   ${bn("প্রতিটি জার্মান শব্দ ও বাক্যের পাশে 🔊 বোতাম আছে। উপরের ⚙ সেটিংস থেকে ইউনিভার্সাল স্পিড (0.7x / 1x / 1.3x) ঠিক করতে পারবেন, আর প্রতিটি শব্দ-তালিকা ও সংলাপের উপরে আলাদা স্পিড বাটন দিয়েও সাথে সাথে গতি বদলাতে পারবেন। অডিও শোনার পর সবসময় জোরে বলুন।")}
   <p class="note bn" lang="bn">অডিও চলে জার্মান টেক্সট-টু-স্পিচ ভয়েসে। কিছু না শুনলে অ্যান্ড্রয়েডে “Speech Services by Google” ইনস্টল করে জার্মান ভাষা যোগ করুন।</p></section>
  <section class="syl"><h2 class="bn">সাপ্তাহিক রুটিন</h2><div class="slist">
   ${[["দিন ১","গাইড + শব্দ (অটো প্লে)"],["দিন ২","ব্যাকরণ + নিজের বাক্য"],["দিন ৩","সংলাপ জোরে পড়া + অনুশীলন"],["দিন ৪","এই ধাপ ও আগের দুই ধাপের ফ্ল্যাশকার্ড ও Anki FSRS"],["দিন ৫","স্পিকিং ট্যাব: AI-এর সাথে জোরে কথা বলা অনুশীলন"]].map(d=>`<div class="sitem bn" lang="bn"><span><b>${d[0]}</b> · ${d[1]}</span></div>`).join("")}</div></section>
  ${examInfo()}`;
}

/* ---------- syllabus (strictly Deutsch + বাংলা) ---------- */
function syllabus(){
  localRateSyncers=[];
  const chip=n=>`<a class="chip bn ${passed(n)?"ok":""}" href="${hPath("module-"+n)}">${passed(n)?"✓ ":""}ধাপ ${n}</a>`;
  let h=`<a class="back bn" href="${hPath("")}">← সব ধাপ</a>
  <div class="mhead"><span class="mnum">${LV}</span><div><h1 class="bn">সম্পূর্ণ ${LV} সিলেবাস</h1>${bn(`${LV} লেভেলে (${C.exam?C.exam.name:"Goethe-Zertifikat"}) যা যা জানতে হয়, আর কোন ধাপে তা শিখবেন।`)}</div></div>`;
  if(C.skills) h+=`<section class="syl"><h2 class="bn">${LV}-এ আপনি যা পারবেন</h2><div class="parts">${C.skills.map(s=>`<div><b>${esc(s[0])}</b><span class="bn" lang="bn">${esc(s[2]||s[1])}</span><ul class="tips">${s[3].map(x=>`<li class="bn" lang="bn">${esc(x[1]||x[0])}</li>`).join("")}</ul></div>`).join("")}</div></section>`;
  h+=`<section class="syl"><h2 class="bn">বিষয়সমূহ</h2><div class="slist">${M.map((m,k)=>`<div class="sitem ${passed(k+1)?"ok":""}"><span><b>${esc(m.de)}</b>${bn(m.bn)}</span><span class="chips">${chip(k+1)}</span></div>`).join("")}</div></section>
  <section class="syl"><h2 class="bn">ব্যাকরণ তালিকা</h2><p class="note bn" lang="bn">সংশ্লিষ্ট ধাপে পাস করলে টিক চিহ্ন আসবে।</p><div class="slist">${M.map((m,k)=>`<div class="sitem ${passed(k+1)?"ok":""}"><span class="bn" lang="bn">${esc(m.grammar.title[1]||m.grammar.title[0])}</span><span class="chips">${chip(k+1)}</span></div>`).join("")}</div></section>`;
  if(C.sounds) h+=`<section class="syl"><h2 class="bn">উচ্চারণ নির্দেশিকা</h2><p class="note bn" lang="bn">প্রতিটি শব্দ শুনতে 🔊 চাপুন।</p><div class="vgrid">${C.sounds.map((s,i)=>`<div class="vrow"><div class="w"><div class="g">${esc(s[0])} · ${esc(s[1])}</div>${bn(s[3])}</div><button class="say" data-i="${i}" aria-label="শুনুন">🔊</button></div>`).join("")}</div></section>`;
  app.innerHTML=h+examInfo();
  app.querySelectorAll(".say").forEach(x=>x.onclick=()=>{stopAudio();speak(C.sounds[x.dataset.i][1]);});
}

/* ---------- Anki FSRS-5 Studio view ---------- */
function fsrsStudioView(){
  localRateSyncers=[];
  if(!WI){ home(); return; }
  app.innerHTML=`<a class="back bn" href="${hPath("")}">← Deutsch ${LV}-এ ফিরুন</a>
    <div id="dw-fsrs-host" class="dw-fsrs-host"></div>`;
  const host=document.getElementById("dw-fsrs-host");
  WI.fsrsView.mount(host,{
    audio:WI.audio,
    ui:WI.ui,
    icon:WI.icon,
    store:WI.store,
    shell:null
  });
  fsrsMounted=true;
}

/* ---------- Goethe 4-Skill Exam Studio, Timed Mock & Ausbildung Interview ---------- */
function examStudioView(initialTab){
  localRateSyncers=[];
  if(!window.ESA_EXAM_STUDIO){ home(); return; }
  window.ESA_EXAM_STUDIO.mount(app,{
    level:LV,
    initialTab:initialTab||"lesen",
    state:S,
    saveState:save,
    speak,
    playSequence,
    stopAudio,
    attachLocalSpeedToggle,
    getUniversalRate:()=>universalRate,
    rateLabel,
    hPath,
    toast:(msg,kind,ms)=>{if(WI&&WI.ui) WI.ui.toast(msg,kind||"info",ms||2400);},
    esc,
    bn
  });
}

/* ---------- router ---------- */
function route(){
  stopAudio();
  closeSettingsDrawer();
  if(window.ESA_EXAM_STUDIO){try{window.ESA_EXAM_STUDIO.unmount();}catch(e){}}
  if(WI){
    if(fsrsMounted){try{WI.fsrsView.unmount();}catch(e){} fsrsMounted=false;}
    try{WI.hideWordInspector();}catch(e){}
    try{WI.hideGermanKeyboardBar();}catch(e){}
    try{WI.ui.closeModal();}catch(e){}
    try{WI.audio.stopAll();}catch(e){}
  }
  const raw=location.hash.replace(/^#/,"");
  let sub=raw;
  const pref=raw.match(/^(A1|A2|B1|B2)(?:\/(.*))?$/i);
  if(pref){
    const id=pref[1].toUpperCase();
    if(COURSES[id]){ activateLevel(id); sub=pref[2]||"home"; }
    else { comingSoon(id); activeRouteSub="soon"; syncAnkiPill(); window.scrollTo(0,0); return; }
  }
  const mm=sub.match(/^module-(\d+)$/);
  const lv=sub.match(/^level-(A1|A2|B1|B2)$/i);
  activeRouteSub=sub||"home";
  if(sub==="fsrs"){fsrsStudioView();}
  else if(sub==="trainer"){examStudioView("lesen");}
  else if(sub==="mock"){examStudioView("mock");}
  else if(sub==="interview"){examStudioView("interview");}
  else if(mm){tab="guide";moduleView(+mm[1]);}
  else if(lv){
    const id=lv[1].toUpperCase();
    if(COURSES[id]){ activateLevel(id); activeRouteSub="home"; home(); }
    else { activeRouteSub="soon"; comingSoon(id); }
  }
  else if(sub==="exam") exam();
  else if(sub==="syllabus") syllabus();
  else if(sub==="guide") guide();
  else { activeRouteSub="home"; home(); }
  syncAnkiPill();
  window.scrollTo(0,0);
}

/* ---------- boot Word Inspector v2 + Anki FSRS-5 + German Keyboard Bar ---------- */
if(WI){
  try{WI.ui.initScrollSafeInputs();}catch(e){}
  try{WI.initGermanKeyboardBar();}catch(e){}
  try{WI.initGlobalWordInspector();}catch(e){}
  try{WI.store.updateProfile({ttsRate:universalRate});}catch(e){}

  if(fsrsBtn){
    fsrsBtn.hidden=false;
    fsrsBtn.innerHTML=`${WI.icon("layers",15)}<span class="dw-fsrs-lbl">Anki</span><span class="dw-fsrs-count is-zero">০</span>`;
    fsrsBtn.onclick=()=>{
      try{WI.audio.sfx.tap();}catch(e){}
      if(activeRouteSub==="fsrs"){
        location.hash=hPath("");
      } else {
        location.hash=hPath("fsrs");
      }
    };
  }

  WI.fsrs.subscribe(syncAnkiPill);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncAnkiPill();});
  setInterval(syncAnkiPill,30000);

  let overlayTrapActive=false;
  window.addEventListener("dw:overlay-open",()=>{
    try{
      if(!overlayTrapActive&&location.protocol!=="content:"){
        history.pushState({dwOverlayTrap:true},"");
        overlayTrapActive=true;
      }
    }catch(e){}
  });
  window.addEventListener("dw:overlay-close",()=>{overlayTrapActive=false;});
  window.addEventListener("popstate",()=>{
    if(drawerOpen){
      overlayTrapActive=false;
      closeSettingsDrawer();
      return;
    }
    if(WI.isWordInspectorOpen&&WI.isWordInspectorOpen()){
      overlayTrapActive=false;
      WI.hideWordInspector();
      return;
    }
    if(WI.ui.hasOpenModal&&WI.ui.hasOpenModal()){
      overlayTrapActive=false;
      WI.ui.closeModal();
      return;
    }
  });

  if(syncBtn&&WI.githubSync){
    syncBtn.hidden=false;
    syncBtn.innerHTML=`${WI.icon("cloud",15)}<span class="dw-sync-lbl">সিঙ্ক</span><span class="dw-sync-dot" aria-hidden="true"></span>`;
    syncBtn.onclick=()=>{
      try{WI.audio.sfx.tap();}catch(e){}
      WI.githubSync.openSyncModal();
    };
    WI.githubSync.subscribe(()=>{syncCloudPill(); renderSettingsDrawer();});
    syncCloudPill();
  }

  window.addEventListener("esa:course-progress-synced",()=>{
    try{
      const raw=localStorage.getItem(KEY);
      if(raw) S=Object.assign({seen:{},best:{},steps:{},exam:null,trainer:{}},JSON.parse(raw));
    }catch(e){}
    if(activeRouteSub==="home"||activeRouteSub==="syllabus"||activeRouteSub==="trainer"||activeRouteSub==="mock") route();
  });

  WI.lexiconStore.ensureLoaded(["core","a1","esati"])
    .then(()=>WI.fsrs.init())
    .then(()=>{syncAnkiPill(); if(WI.githubSync) WI.githubSync.init();})
    .catch(()=>{});
}

/* ---------- auto-update Service Worker notification & refresh ---------- */
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.protocol==="http:")){
  let swRefreshing=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    if(swRefreshing) return;
    swRefreshing=true;
    if(WI&&WI.ui){
      try{WI.ui.toast("নতুন আপডেট পাওয়া গেছে — রিলোড হচ্ছে…","info",1800);}catch(e){}
    }
    setTimeout(()=>{try{location.reload();}catch(e){}},650);
  });
  document.addEventListener("visibilitychange",()=>{
    if(!document.hidden){
      navigator.serviceWorker.getRegistration().then(reg=>{if(reg) reg.update().catch(()=>{});}).catch(()=>{});
    }
  });
}

addEventListener("hashchange",route);
route();
})();
