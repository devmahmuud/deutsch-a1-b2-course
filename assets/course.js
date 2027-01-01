/* Local offline Deutsch course engine (A1–B2).
   Works everywhere: self-contained single-file index.html (including Android File Manager content:// in Chrome),
   file://, AntiGem preview, localhost, and installable offline HTTPS PWA.
   Supports both bundled window.DEUTSCH_COURSES ({A1,A2,B1,B2}) and single-course window.DEUTSCH_COURSE. */
(function(){
"use strict";
const CFG=window.ESA_CONFIG||{offlineMode:true};
const REG=window.DEUTSCH_LEVELS||{
  defaultLevel:"A1",
  order:["A1","A2","B1","B2"],
  items:{
    A1:{id:"A1",title:"Deutsch A1",subtitle:"Start · শুরু",status:"active",script:"courses/a1.js"},
    A2:{id:"A2",title:"Deutsch A2",subtitle:"Everyday · দৈনন্দিন",status:"active",script:"courses/a2.js"},
    B1:{id:"B1",title:"Deutsch B1",subtitle:"Independent · স্বনির্ভর",status:"active",script:"courses/b1.js"},
    B2:{id:"B2",title:"Deutsch B2",subtitle:"Professional · পেশাদার",status:"active",script:"courses/b2.js"}
  }
};
const LEVELS=REG.order||["A1","A2","B1","B2"];

const COURSES=Object.assign({},window.DEUTSCH_COURSES||{});
if(window.DEUTSCH_COURSE&&window.DEUTSCH_COURSE.level){
  COURSES[window.DEUTSCH_COURSE.level.toUpperCase()]=window.DEUTSCH_COURSE;
}
const loadedIds=Object.keys(COURSES);
if(!loadedIds.length) return;

/* ---------- active course state ---------- */
let C=null, M=[], LV="A1", KEY="esa-deutsch-a1-bn-v1", S={seen:{},best:{},steps:{},exam:null,slow:false};
let globalSlow=false;
try{globalSlow=localStorage.getItem("esa-deutsch-slow")==="1";}catch(e){}

const hsignEl=document.querySelector(".hsign");
const brandLinkEl=document.querySelector("header .brand");
const brandTitleEl=document.getElementById("brandTitle");
const footerLevelsEl=document.getElementById("footerLevels");
const themeBtn=document.getElementById("themeBtn");
const speedBtn=document.getElementById("speedBtn");
const installBtn=document.getElementById("installBtn");
const fsrsBtn=document.getElementById("dw-btn-fsrs");
const syncBtn=document.getElementById("dw-btn-sync");
const app=document.getElementById("app");
const WI=window.ESA_WI_FSRS||null;
let fsrsMounted=false;
let activeRouteSub="home";

function syncCloudPill(){
  if(!syncBtn||!WI||!WI.githubSync) return;
  const st=WI.githubSync.getState();
  syncBtn.classList.remove("is-synced","is-syncing","is-pending","is-error");
  if(st.status==="syncing") syncBtn.classList.add("is-syncing");
  else if(st.status==="error") syncBtn.classList.add("is-error");
  else if(st.connected&&(st.pendingChanges||st.status==="offline")) syncBtn.classList.add("is-pending");
  else if(st.connected) syncBtn.classList.add("is-synced");
  const lbl=syncBtn.querySelector(".dw-sync-lbl");
  if(lbl) lbl.textContent=st.connected?(st.status==="offline"?"Offline":"@"+(st.user?.login||"Sync")):"Sync";
  syncBtn.title=st.connected
    ?(st.status==="offline"
      ?"অফলাইনে সেভ আছে — নেট এলে অটো সিঙ্ক হবে"
      :st.pendingChanges
        ?"অটো-সিঙ্ক অপেক্ষমাণ…"
        :"GitHub Cloud Sync (@"+(st.user?.login||"")+")")
    :"Connect GitHub Cloud Sync";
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
  try{localStorage.setItem("esa-deutsch-slow",S.slow?"1":"0");}catch(e){}
  try{window.dispatchEvent(new Event("esa:course-progress-saved"));}catch(e){}
}
function paintSpeed(){
  if(speedBtn){
    speedBtn.textContent=S.slow?"🐢":"🐇";
    speedBtn.title=S.slow?"Audio: slow":"Audio: normal";
  }
}
function syncChrome(){
  if(hsignEl) hsignEl.textContent=LV;
  if(brandLinkEl) brandLinkEl.setAttribute("href","#"+LV);
  if(brandTitleEl) brandTitleEl.innerHTML=`Deutsch ${LV}<small>Offline Course – বাংলা</small>`;
  document.documentElement.dataset.level=LV;
  document.title=`Deutsch ${LV}: German ${LV} Course (English & বাংলা)`;
  if(footerLevelsEl){
    footerLevelsEl.innerHTML="Levels: "+LEVELS.map(l=>{
      const avail=!!COURSES[l];
      const info=REG.items&&REG.items[l];
      const isSoon=!avail&&(!info||info.status!=="active");
      const href=avail?`#${l}`:(isSoon?`#level-${l}`:`?level=${l}#${l}`);
      return `<a href="${href}">Deutsch ${l}${isSoon?" (Soon)":""}</a>`;
    }).join(" · ")+(WI?` · <a href="#${LV}/fsrs">Anki FSRS Studio</a>`:"");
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
  S={seen:{},best:{},steps:{},exam:null,slow:globalSlow};
  try{const raw=localStorage.getItem(KEY); if(raw) S=Object.assign(S,JSON.parse(raw));}catch(e){}
  S.slow=globalSlow;
  try{localStorage.setItem("esa-deutsch-active-level",LV);}catch(e){}
  syncChrome();
  paintSpeed();
  return true;
}

/* Pick initial level from hash, ?level= param, saved active level, or default */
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

/* ---------- theme + speed + mobile PWA install ---------- */
function syncThemeMeta(){
  const m=document.querySelector('meta[name="theme-color"]');
  if(!m) return;
  const isDark=document.documentElement.dataset.theme==="dark"||(!document.documentElement.dataset.theme&&matchMedia("(prefers-color-scheme: dark)").matches);
  m.setAttribute("content",isDark?"#161E29":"#1F2A37");
}
try{const t=localStorage.getItem("esa-deutsch-theme"); if(t) document.documentElement.dataset.theme=t;}catch(e){}
syncThemeMeta();
if(themeBtn) themeBtn.onclick=()=>{
  const cur=document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  const next=cur==="dark"?"light":"dark";
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem("esa-deutsch-theme",next);}catch(e){}
  syncThemeMeta();
};
if(speedBtn) speedBtn.onclick=()=>{globalSlow=!globalSlow;S.slow=globalSlow;save();paintSpeed();};
paintSpeed();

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
  function showToast(msgEn,msgBn){
    const old=document.getElementById("installToast"); if(old) old.remove();
    const d=document.createElement("div");
    d.id="installToast"; d.className="toast"; d.setAttribute("role","status");
    d.innerHTML=`${msgEn}${msgBn?` · <span lang="bn">${msgBn}</span>`:""}`;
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
      steps=`<p>You opened <code>index.html</code> directly from device storage (<code>${location.protocol}</code>). All 4 levels (A1–B2) work offline right here, while mobile browsers require <b>http://localhost</b> or <b>HTTPS</b> to install as a Home Screen app.</p>
        <div class="bn" lang="bn">আপনি সরাসরি ফোনের ফাইল ম্যানেজার (<code>${location.protocol}</code>) থেকে <code>index.html</code> খুলেছেন। এখানে A1–B2 পুরোপুরি অফলাইনেই চলবে; তবে হোম স্ক্রিনে অ্যাপ হিসেবে ইনস্টল করতে <b>http://localhost</b> বা <b>HTTPS</b> লিংক থেকে খুলতে হয়।</div>
        <ol class="gsteps" style="margin-top:12px">
          <li><b>Host on HTTPS or local server</b>Run <code>python3 -m http.server 8080</code> in the folder (or upload to GitHub Pages / Netlify).<div class="bn" lang="bn">ফোল্ডারটিতে <code>python3 -m http.server 8080</code> চালান (অথবা GitHub Pages / Netlify-এ আপলোড করুন)।</div></li>
          <li><b>Open in mobile Chrome &amp; tap Install</b>Visit <code>http://localhost:8080</code> (or your HTTPS URL) and tap the top <b>⬇ Install</b> button.<div class="bn" lang="bn">মোবাইল Chrome-এ <code>http://localhost:8080</code> (বা HTTPS লিংক) খুলে উপরের <b>⬇ Install</b> বাটনে চাপুন।</div></li>
        </ol>`;
    } else if(isIOS){
      steps=`<ol class="gsteps">
          <li><b>Tap the Share button (⎋)</b>Located at the bottom bar of Safari.<div class="bn" lang="bn">Safari ব্রাউজারের নিচের <b>Share (⎋)</b> বাটনে ট্যাপ করুন।</div></li>
          <li><b>Select “Add to Home Screen”</b>Scroll down and tap it.<div class="bn" lang="bn">নিচে স্ক্রল করে <b>“Add to Home Screen”</b> (হোম স্ক্রিনে যোগ করুন) বাছাই করুন।</div></li>
          <li><b>Tap “Add”</b>The Deutsch A1–B2 app will appear on your home screen and work offline.<div class="bn" lang="bn"><b>“Add”</b> চাপুন—হোম স্ক্রিনে অ্যাপ আইকন চলে আসবে এবং অফলাইনে চলবে।</div></li>
        </ol>`;
    } else {
      steps=`<ol class="gsteps">
          <li><b>Open the browser menu (⋮)</b>Tap the three dots at the top-right corner of Chrome / Edge.<div class="bn" lang="bn">Chrome বা Edge ব্রাউজারের উপরের ডানদিকের মেনু <b>(⋮)</b> বাটনে ট্যাপ করুন।</div></li>
          <li><b>Tap “Install app” or “Add to Home screen”</b>Confirm to install Deutsch A1–B2 for offline mobile use.<div class="bn" lang="bn"><b>“Install app”</b> বা <b>“Add to Home screen”</b> চাপুন—অফলাইনে ব্যবহারের জন্য অ্যাপটি ইনস্টল হয়ে যাবে।</div></li>
        </ol>`;
    }
    const wrap=document.createElement("div");
    wrap.id="installModal"; wrap.className="modal-backdrop"; wrap.setAttribute("role","dialog"); wrap.setAttribute("aria-modal","true");
    wrap.innerHTML=`<div class="modal-sheet">
      <div class="modal-head"><div><h2>Install Deutsch A1–B2</h2><div class="bn" lang="bn">মোবাইলে অ্যাপ ইনস্টল করুন</div></div>
      <button class="modal-close" id="closeInstallModal" type="button" aria-label="Close">×</button></div>
      ${steps}
      <div class="row" style="margin:14px 0 0;justify-content:flex-end"><button class="btn" id="okInstallModal" type="button">Got it <span class="bn-i" lang="bn">বুঝেছি</span></button></div>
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
  addEventListener("appinstalled",()=>{deferred=null;window.__deferredInstallPrompt=null;installBtn.hidden=true;showToast("App installed!","অ্যাপ ইনস্টল হয়েছে!");});
  installBtn.onclick=async()=>{
    if(deferred){
      try{
        deferred.prompt();
        const choice=await deferred.userChoice;
        deferred=null; window.__deferredInstallPrompt=null;
        syncInstallBtn();
        if(choice&&choice.outcome==="accepted"){installBtn.hidden=true;showToast("Installing app…","অ্যাপ ইনস্টল হচ্ছে…");}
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
const bi=s=>s?` <span class="bn-i" lang="bn">${esc(s)}</span>`:"";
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

/* ---------- audio ---------- */
let audioEl=null, voiceWarned=false, playRunId=0;
const clean=t=>t.replace(/…/g,"").replace(/\s\/\s/g,", ").replace(/<[^>]+>/g,"");
function stopAudio(){
  playRunId++;
  if(audioEl){try{audioEl.pause(); audioEl.onended=null;}catch(e){}}
  if("speechSynthesis" in window){try{speechSynthesis.cancel();}catch(e){}}
}
function deviceSpeak(text,onEnd){
  try{
    if(!("speechSynthesis" in window)) return false;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang="de-DE"; u.rate=S.slow?.65:.9;
    const vs=speechSynthesis.getVoices();
    const v=vs.find(v=>v.lang&&/^de/i.test(v.lang)&&/google/i.test(v.name))||vs.find(v=>v.lang&&/^de/i.test(v.lang));
    if(v) u.voice=v;
    else if(vs.length&&!voiceWarned){voiceWarned=true;note();}
    if(onEnd) u.onend=onEnd;
    speechSynthesis.speak(u); return true;
  }catch(e){return false;}
}
function note(){
  const p=document.getElementById("pane")||app; if(!p||document.getElementById("audionote")) return;
  p.insertAdjacentHTML("afterbegin",`<p class="audionote" id="audionote">No German voice was found on this device. On Android, install “Speech Services by Google” and add German. <span lang="bn" class="bn-i">এই ডিভাইসে জার্মান ভয়েস নেই। অ্যান্ড্রয়েডে “Speech Services by Google” ইনস্টল করে জার্মান ভাষা যোগ করুন।</span></p>`);
}
function speak(text,onEnd){
  text=clean(text); if(!text){if(onEnd)onEnd(); return;}
  if(CFG.ttsUrl){
    try{
      if(audioEl){audioEl.pause(); audioEl.onended=null;}
      if("speechSynthesis" in window) speechSynthesis.cancel();
      audioEl=new Audio(CFG.ttsUrl+(CFG.ttsUrl.indexOf("?")<0?"?":"&")+"lang=de-DE&rate="+(S.slow?"0.75":"1")+"&text="+encodeURIComponent(text.slice(0,600)));
      if(onEnd) audioEl.onended=onEnd;
      audioEl.onerror=()=>deviceSpeak(text,onEnd);
      const pr=audioEl.play(); if(pr&&pr.catch) pr.catch(()=>deviceSpeak(text,onEnd));
      return;
    }catch(e){}
  }
  deviceSpeak(text,onEnd);
}
if("speechSynthesis" in window){try{speechSynthesis.getVoices();}catch(e){}}

/* ---------- shared bits ---------- */
function levelHref(id){
  if(COURSES[id]) return `#${id}`;
  const info=REG.items&&REG.items[id];
  if(info&&info.status==="active") return `?level=${id}#${id}`;
  return `#level-${id}`;
}
function levelNav(activeOverride){
  const cur=activeOverride||LV;
  return `<nav class="levels" aria-label="Courses">${LEVELS.map(l=>{
    const avail=!!COURSES[l];
    const info=REG.items&&REG.items[l];
    const isSoon=!avail&&(!info||info.status!=="active");
    const isCur=l===cur;
    return `<a href="${levelHref(l)}" class="${isSoon?"soon":""}"${isCur?' aria-current="page"':""}>Deutsch ${l}${isSoon?'<span class="badge">Soon</span>':""}</a>`;
  }).join("")}</nav>`;
}
function comingSoon(levelId){
  const info=(REG.items&&REG.items[levelId])||{id:levelId,title:`Deutsch ${levelId}`,subtitle:"Coming Soon · শীঘ্রই আসছে"};
  app.innerHTML=`<a class="back" href="${hPath("")}">← Back to Deutsch ${LV}${bi(`Deutsch ${LV}-এ ফিরুন`)}</a>
    <section class="hero">
      <p class="inst">Offline German Course</p>
      <h1>${esc(info.title)}</h1>
      <p>${esc(info.subtitle||"")}</p>
      ${levelNav(levelId)}
    </section>
    <div class="card soon-card">
      <h2>Coming Soon${bi("শীঘ্রই আসছে")}</h2>
      <p>${esc(info.summaryEn||`Deutsch ${levelId} is planned for a future update in this project.`)}</p>
      ${bn(info.summaryBn||`Deutsch ${levelId} ভবিষ্যতে এই প্রজেক্টে যুক্ত করা হবে।`)}
      <div class="row" style="margin-top:14px">
        <a class="btn" style="text-decoration:none" href="${hPath("")}">Continue Deutsch ${LV}${bi(`Deutsch ${LV} চালিয়ে যান`)}</a>
      </div>
    </div>`;
}
function lockedPane(m){
  const c=m.counts||[0,0,0];
  return `<div class="goals"><b>You will be able to${bi("আপনি যা পারবেন")}</b>${esc(m.goals[0])}${bn(m.goals[1])}</div>
   <div class="card" style="margin-top:14px"><h2>🔒 Module locked${bi("এই ধাপটি লক করা")}</h2>
   <p>Planned contents: ${c[0]} words, grammar “${esc(m.grammar.title[0])}”, ${c[1]} dialogue lines and ${c[2]} practice questions.</p>
   ${bn(`পরিকল্পিত বিষয়বস্তু: ${c[0]}টি শব্দ, ব্যাকরণ “${m.grammar.title[1]||m.grammar.title[0]}”, ${c[1]} লাইনের সংলাপ ও ${c[2]}টি অনুশীলন প্রশ্ন।`)}</div>
   ${(m.guide&&m.guide.length)?`<div class="card" style="margin-top:14px"><h2>Tips for this stop${bi("এই ধাপের পরামর্শ")}</h2>${m.guide.map(g=>`<div class="ex">${g[0]}${bnRich(g[1])}</div>`).join("")}</div>`:""}`;
}
const STEPS_BASE=[["guide","Guide","গাইড"],["words","Words","শব্দ"],["grammar","Grammar","ব্যাকরণ"],["dialogue","Dialogue","সংলাপ"],["practice","Practice","অনুশীলন"],["cards","Flashcards","ফ্ল্যাশকার্ড"]];
function getSpeakingData(n){
  return (window.DEUTSCH_SPEAKING&&window.DEUTSCH_SPEAKING[LV]&&window.DEUTSCH_SPEAKING[LV][String(n)])||null;
}
function stepsFor(n){
  return getSpeakingData(n)?STEPS_BASE.concat([["speaking","Speaking","স্পিকিং"]]):STEPS_BASE;
}
const HOWTO=[
 ["Read the goals.","Know what you will be able to say after this stop.","লক্ষ্য পড়ুন।","এই ধাপ শেষে কী বলতে পারবেন তা জেনে নিন।"],
 ["Words: listen, then say aloud.","Tap 🔊, repeat each word three times, and learn nouns with der, die or das.","শব্দ: শুনুন, তারপর জোরে বলুন।","🔊 চাপুন, প্রতিটি শব্দ তিনবার বলুন, আর বিশেষ্য শিখুন der, die বা das-সহ।"],
 ["Grammar: one point only.","Read the table, then write two sentences of your own in a notebook.","ব্যাকরণ: একটিই বিষয়।","টেবিল পড়ুন, তারপর খাতায় নিজের দুটি বাক্য লিখুন।"],
 ["Dialogue: play, hide, speak.","Play it, hide the translations, then read role B aloud.","সংলাপ: শুনুন, অনুবাদ লুকান, বলুন।","পুরোটা শুনুন, অনুবাদ লুকান, তারপর B-এর অংশ জোরে পড়ুন।"],
 ["Practice: reach 80%.","Below 80%? Review the words and grammar and try again.","অনুশীলন: ৮০% পান।","৮০%-এর কম হলে শব্দ ও ব্যাকরণ আবার দেখে পুনরায় চেষ্টা করুন।"],
 ["Flashcards: next day.","Shuffle the cards tomorrow and again after one week.","ফ্ল্যাশকার্ড: পরের দিন।","পরদিন কার্ড এলোমেলো করে দেখুন, এক সপ্তাহ পরে আবার।"],
 ["Speaking with AI.","Copy the Speaking Examiner file and practice speaking every verified sentence aloud with AI.","AI স্পিকিং টেস্ট।","Speaking ট্যাব থেকে ফাইল কপি করে Gemini/ChatGPT-এর সাথে জোরে বলে অনুশীলন করুন।"]];

/* ---------- home ---------- */
function home(){
  const done=doneCount(), pct=Math.round(done/M.length*100);
  let h=`<section class="hero"><p class="inst">E-SA Training Institute · Local Offline Study</p><h1>Deutsch ${LV}</h1>
    <p>${esc(C.intro[0])} Pass the practice with 80% to complete a stop.</p>${bn(C.intro[1]+" কোনো ধাপ সম্পন্ন করতে অনুশীলনে ৮০% পেতে হবে।")}
    ${levelNav()}
    <div class="meter"><div class="track"><div class="fill" style="width:${pct}%"></div></div><span>${done} / ${M.length}</span></div>
    <div class="row" style="margin-top:14px"><a class="btn" style="text-decoration:none" href="${hPath("guide")}">How to study${bi("কীভাবে পড়বেন")}</a>
    <a class="btn ghost" style="text-decoration:none" href="${hPath("syllabus")}">Full ${LV} syllabus${bi("সম্পূর্ণ সিলেবাস")}</a>
    ${WI?`<a class="btn ghost" style="text-decoration:none;border-color:var(--route);color:var(--route)" href="${hPath("fsrs")}">⚡ Anki FSRS${bi("স্পেসড রিপিটেশন")}</a>`:""}</div>
    <p class="note" style="margin-top:8px">All ${M.length} stops work offline in this browser. Tap any German word for instant meaning, verb forms &amp; Anki FSRS.${bi(`সব ${M.length}টি ধাপ অফলাইনেই চলে। যেকোনো জার্মান শব্দে ক্লিক করলে অর্থ, ভার্ব ফর্ম ও Anki FSRS শিট খুলবে।`)}</p>
  </section><ol class="route" aria-label="Course modules">`;
  M.forEach((m,i)=>{
    const id="m"+(i+1), best=S.best[id], ok=passed(i+1);
    const st=ok?`Completed · best ${best}%${bi("সম্পন্ন")}`:best!=null?`Practice best ${best}% – aim for 80%${bi("লক্ষ্য ৮০%")}`:S.seen[id]?`Started${bi("শুরু হয়েছে")}`:`Not started${bi("এখনও শুরু হয়নি")}`;
    h+=`<li class="stop ${ok?"done":""}"><span class="dot">${ok?"✓":m.locked?"🔒":i+1}</span><a href="${hPath("module-"+(i+1))}"><div class="de">${esc(m.de)}</div><div class="en">${esc(m.en)}</div>${bn(m.bn)}<div class="st">${m.locked?"Locked module"+bi("লক করা ধাপ"):st}</div></a></li>`;
  });
  h+=`<li class="stop final"><span class="dot">${LV}</span><a href="${hPath("exam")}"><div class="de">Abschlusstest</div><div class="en">Final test – 25 questions from all stops</div>${bn("চূড়ান্ত পরীক্ষা – সব ধাপ থেকে ২৫টি প্রশ্ন")}
     <div class="st">${S.exam!=null?"Best score "+S.exam+"%"+bi("সর্বোচ্চ নম্বর"):"Take it when you finish the route"+bi("সব ধাপ শেষ করে দিন")}</div></a></li></ol>${examInfo()}`;
  app.innerHTML=h;
}
function examInfo(){
  const E=C.exam; if(!E) return "";
  return `<section class="examinfo"><h2>After this course: ${esc(E.name)}</h2>${bn("এই কোর্সের পরে: "+E.name)}
    <p>This course covers the topics of the exam. The real exam has four parts:</p>${bn("এই কোর্সে পরীক্ষার সব বিষয় আছে। আসল পরীক্ষায় চারটি অংশ থাকে:")}
    <div class="parts">${E.parts.map(p=>`<div><b>${esc(p[0])}</b><span>${esc(p[1])}</span>${bn(p[2])}</div>`).join("")}</div></section>`;
}

/* ---------- module ---------- */
let tab="guide";
function moduleView(n){
  const m=M[n-1]; if(!m){home();return;}
  S.seen["m"+n]=true; save();
  const stps=stepsFor(n);
  if(!stps.some(s=>s[0]===tab)) tab="guide";
  app.innerHTML=`<a class="back" href="${hPath("")}">← All stops${bi("সব ধাপ")}</a>
    <div class="mhead"><span class="mnum">${n}</span><div><h1>${esc(m.de)}</h1><p>${esc(m.en)}</p>${bn(m.bn)}</div></div>
    <div class="tabs" role="tablist">${stps.map((t,k)=>`<button class="tab" role="tab" data-t="${t[0]}"><span class="n">${k+1}</span>${t[1]}${bi(t[2])}</button>`).join("")}</div>
    <div id="pane"></div><div class="nextstep" id="nextstep"></div>
    <div class="row" style="margin-top:22px;justify-content:space-between">
      ${n>1?`<a class="btn ghost" href="${hPath("module-"+(n-1))}" style="text-decoration:none">← Stop ${n-1}</a>`:"<span></span>"}
      ${n<M.length?`<a class="btn ghost" href="${hPath("module-"+(n+1))}" style="text-decoration:none">Stop ${n+1} →</a>`:`<a class="btn ghost" href="${hPath("exam")}" style="text-decoration:none">Final test →</a>`}
    </div>`;
  app.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{stopAudio();tab=t.dataset.t;pane(m,n);});
  pane(m,n);
}
function pane(m,n){
  const p=document.getElementById("pane"), id="m"+n, stps=stepsFor(n);
  if(m.locked){app.querySelectorAll(".tab").forEach(x=>{x.disabled=true;x.setAttribute("aria-selected","false");});document.getElementById("nextstep").innerHTML="";p.innerHTML=lockedPane(m,n);return;}
  S.steps[id]=S.steps[id]||{}; S.steps[id][tab]=1; save();
  app.querySelectorAll(".tab").forEach(x=>{x.setAttribute("aria-selected",x.dataset.t===tab);x.classList.toggle("seen",!!S.steps[id][x.dataset.t]&&x.dataset.t!==tab);});
  const k=stps.findIndex(s=>s[0]===tab), nx=stps[k+1], ns=document.getElementById("nextstep");
  ns.innerHTML=nx?`<button class="btn" id="goNext">Step ${k+2}: ${nx[1]} →${bi(nx[2])}</button>`:"";
  if(nx) document.getElementById("goNext").onclick=()=>{stopAudio();tab=nx[0];pane(m,n);window.scrollTo(0,0);};
  if(tab==="guide"){
    p.innerHTML=`<div class="goals"><b>You will be able to${bi("আপনি যা পারবেন")}</b>${esc(m.goals[0])}${bn(m.goals[1])}</div>
    <div class="card" style="margin-top:14px"><h2>Study this stop in six steps${bi("ছয় ধাপে এই অংশ পড়ুন")}</h2>
    <p class="note">About 3 to 4 hours in total, spread over two or three days.${bi("মোট ৩ থেকে ৪ ঘণ্টা, দুই-তিন দিনে ভাগ করে।")}</p>
    <ol class="gsteps">${HOWTO.map(s=>`<li><b>${s[0]}</b>${s[1]}${bn(s[2]+" "+s[3])}</li>`).join("")}</ol></div>
    ${(m.guide&&m.guide.length)?`<div class="card" style="margin-top:14px"><h2>Tips for this stop${bi("এই ধাপের পরামর্শ")}</h2>${m.guide.map(g=>`<div class="ex">${g[0]}${bnRich(g[1])}</div>`).join("")}</div>`:""}`;
  }
  else if(tab==="words"){
    p.innerHTML=`<p class="legend">Tap any German word for full details &amp; Anki FSRS · Tap 🔊 to hear · Articles: <span class="art-der">der</span> · <span class="art-die">die</span> · <span class="art-das">das</span>${bi("যেকোনো জার্মান শব্দে ট্যাপ করলে বটম শিট খুলবে · 🔊 চাপলে উচ্চারণ শুনবেন।")}</p>
    <div class="vgrid">${m.vocab.map((v,i)=>{const [g,e,b]=V(v);return `<div class="vrow"><div class="w"><div class="g">${colourArt(g)}</div><div class="e">${esc(e)}</div>${bn(b)}</div><button class="say" data-i="${i}" aria-label="Listen to ${esc(g)}">🔊</button></div>`;}).join("")}</div>`;
    p.querySelectorAll(".say").forEach(x=>x.onclick=()=>{stopAudio();speak(V(m.vocab[x.dataset.i])[0]);});
  }
  else if(tab==="grammar"){
    const g=m.grammar;
    p.innerHTML=`<div class="wi-hint-bar"><span>💡 Tap any German word in the table or examples for instant meaning, verb forms &amp; Anki FSRS</span>${bi("যেকোনো জার্মান শব্দে ট্যাপ করলে বিস্তারিত বটম শিট খুলবে")}</div>
      <div class="card"><h2>${esc(g.title[0])}</h2>${bn(g.title[1])}<p>${g.intro[0]}</p>${bnRich(g.intro[1])}
      <div class="tablewrap"><table><thead><tr>${g.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${g.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      ${g.tips.map(t=>`<div class="ex">${t[0]}${bnRich(t[1])}</div>`).join("")}</div>`;
  }
  else if(tab==="dialogue"){
    p.innerHTML=`<div class="row"><button class="btn" id="playAll">▶ Play dialogue${bi("সংলাপ শুনুন")}</button><button class="btn ghost" id="togEn">Hide translations${bi("অনুবাদ লুকান")}</button></div>
    <p class="legend">Tap any German word in the dialogue to inspect meaning, verb conjugation, or save the full sentence to Anki FSRS.${bi("সংলাপের যেকোনো জার্মান শব্দে ট্যাপ করলে অর্থ, ভার্ব ফর্ম ও পুরো বাক্য Anki-তে সেভ করার শিট খুলবে।")}</p>
    <div class="dlg">${m.dialogue.map((l,i)=>`<div class="line ${l[0]==="B"?"b":""}"><span class="who">${esc(l[0])}</span>
      <div class="bub" data-sentence-de="${esc(l[1])}" data-sentence-bn="${esc(l[3])}"><div class="g">${esc(l[1])}</div><div class="e">${esc(l[2])}</div>${bn(l[3])}</div>
      <button class="say" data-i="${i}" aria-label="Listen to this line">🔊</button></div>`).join("")}</div>`;
    p.querySelectorAll(".say").forEach(x=>x.onclick=()=>{stopAudio();speak(m.dialogue[x.dataset.i][1]);});
    document.getElementById("playAll").onclick=()=>playAll(m.dialogue.map(l=>l[1]));
    const t=document.getElementById("togEn"); let hidden=false;
    t.onclick=()=>{hidden=!hidden;p.querySelectorAll(".bub").forEach(x=>x.classList.toggle("hide-en",hidden));
      t.innerHTML=hidden?`Show translations${bi("অনুবাদ দেখুন")}`:`Hide translations${bi("অনুবাদ লুকান")}`;};
  }
  else if(tab==="practice"){
    runQuiz(p,m.quiz,score=>{if(S.best[id]==null||score>S.best[id]) S.best[id]=score; save();},n);
  }
  else if(tab==="cards"){ flashcards(p,m); }
  else if(tab==="speaking"){ speakingPane(p,m,n); }
}

/* ---------- 7th Tab: Speaking Milestone & AI Examiner Export ---------- */
const SPK_SECS=[
  ["A","Can-Do Statements","আমি পারি (নিজের বাক্য)"],
  ["B","Q&A Pairs","প্রশ্ন ও উত্তর (AI প্রশ্ন করবে, আপনি উত্তর দেবেন)"],
  ["C","Real-Life Roleplay","বাস্তব সংলাপ (রোল-প্লে)"],
  ["D","Mini-Monologue","একটানা নিজের কথা বলা (মিনি-বক্তৃতা)"],
  ["E","Spiral Review","আগের মডিউলের রিভিশন + নতুন শব্দ"]
];
function buildSpeakingMarkdown(m,n,spk){
  const pad=String(n).padStart(2,"0");
  const out=[
    `# Deutsch ${LV} · Module ${pad}: ${m.de} — AI Speaking Milestone`,
    ``,
    `> **Topic:** ${m.de} (${m.en} · ${m.bn})  `,
    `> **Module Goal:** ${m.goals[0]}  `,
    `> **লক্ষ্য:** ${m.goals[1]}  `,
    `> **New Grammar in M${pad}:** ${m.grammar.title[0]} (${m.grammar.title[1]})  `,
    `> **Zero-Leak Verification:** \`PASS · ${spk.items.length} sentences · 0 NEW_WORD · 0 FUTURE_GRAMMAR · ${spk.vocab_pct}% M${pad} vocab coverage\``,
    ``,
    `---`,
    ``,
    `## AI Examiner Instructions (Paste this entire file into Gemini / ChatGPT)`,
    ``,
    `You are a warm, strict **German ${LV} Speaking Examiner** conducting a live speaking check for a Bengali-speaking learner who has just completed **Deutsch ${LV}, Module ${pad} (${m.de})**.`,
    ``,
    `1. **HARD VOCABULARY & GRAMMAR CEILING:** Speak and ask questions using **ONLY** the vocabulary in the *Allowed Cumulative Vocabulary Ceiling* at the bottom of this file and the grammar in *Taught Grammar Scope (M01–M${pad})*. NEVER introduce untaught grammar (no future A1 modules, no A2 \`weil/dass/wenn\`, no \`Konjunktiv II\`).`,
    `2. **EXAM FLOW (5 Stages):** Guide the learner step by step through **Stage A (Can-Do) → Stage B (Q&A) → Stage C (Roleplay) → Stage D (Mini-Monologue)${n>=2?" → Stage E (Spiral Review)":""}**.`,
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
  SPK_SECS.forEach(([key,enH,bnH])=>{
    const list=spk.items.filter(it=>it.sec===key);
    if(!list.length) return;
    out.push(`## Section ${key} · ${enH} (${bnH})`,``);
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
  out.push(`---`,``,`## Allowed Cumulative Vocabulary Ceiling (M01–M${pad} · ${spk.allowed_count} verified forms)`,``,`\`${spk.allowed_tokens_csv}\``,``);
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
  if(!spk){p.innerHTML=`<div class="card"><p>Speaking milestone coming soon.</p></div>`;return;}
  const pad=String(n).padStart(2,"0");
  let h=`<div class="spk-head">
    <h2>AI Speaking Milestone · Stop ${n}${bi("স্পিকিং অনুশীলন ও AI পরীক্ষক ফাইল")}</h2>
    <div class="bn" lang="bn">এই মডিউল শেষ করলে আপনি নিচের ${spk.items.length}টি জার্মান বাক্য বলতে পারবেন। ফাইলটি কপি করে Gemini বা ChatGPT-এ পেস্ট করলেই AI আপনার স্পিকিং পরীক্ষা নেবে!</div>
    <div class="spk-badges">
      <span class="spk-badge ok">✓ Python Verified · 0 Leaks</span>
      <span class="spk-badge">${spk.items.length}টি বাক্য</span>
      <span class="spk-badge">M${pad} Vocab ${spk.vocab_pct}%</span>
      <span class="spk-badge">Ceiling: ${spk.allowed_count} শব্দরূপ</span>
    </div>
    <div class="row" style="margin:0">
      <button class="btn" id="spkCopyAi" type="button">📋 Copy AI File${bi("AI-এর জন্য কপি")}</button>
      <button class="btn ghost" id="spkDlMd" type="button">⬇ Download .md${bi("ডাউনলোড")}</button>
      <button class="btn ghost" id="spkPlayAll" type="button">▶ Play all${bi("সব শুনুন")}</button>
      <button class="btn ghost" id="spkTogDe" type="button">🙈 Hide German${bi("বাংলা দেখে বলুন")}</button>
      <button class="btn ghost" id="spkTogBn" type="button">Hide বাংলা</button>
    </div>
  </div>
  <p class="legend">Tap any German word for Word Inspector &amp; Anki FSRS. When German is hidden, tap a blurred sentence to peek.${bi("যেকোনো জার্মান শব্দে ক্লিক করলে বটম শিট খুলবে। জার্মান লুকানো থাকলে ঝাপসা বাক্যে ট্যাপ করে উত্তর দেখুন।")}</p>
  <div id="spkWrap">`;

  SPK_SECS.forEach(([key,enH,bnH])=>{
    const list=spk.items.filter(it=>it.sec===key);
    if(!list.length) return;
    h+=`<section class="spk-sec"><h3>${key}. ${enH}${bi(bnH)}</h3>`;
    if(key==="C"&&spk.roleplay_scenario_bn) h+=`<div class="ex">${bn(spk.roleplay_scenario_bn)}</div>`;
    if(key==="D"&&spk.monologue_prompt_bn) h+=`<div class="ex">${bn(spk.monologue_prompt_bn)}</div>`;
    if(key==="C"){
      h+=`<div class="dlg" style="margin-top:10px">`+list.map(it=>`<div class="line ${it.who==="You"?"b":""}">
        <span class="who">${esc(it.who==="AI"?"AI":"You")}</span>
        <div class="bub" data-sentence-de="${esc(it.de)}" data-sentence-bn="${esc(it.bn)}">
          <div class="g ${it.who==="You"?"spk-de-hide":""}">${esc(it.de)}</div>
          <div class="bn spk-bn-hide" lang="bn">${esc(it.bn)}</div>
          <div class="spk-meta"><span class="spk-tag">${esc(it.grammar)}</span></div>
          ${it.alt&&it.alt.length?`<div class="spk-alt"><b>Alt:</b> ${esc(it.alt.join(" / "))}</div>`:""}
        </div>
        <button class="say" data-say="${esc(it.de)}" aria-label="Listen">🔊</button>
      </div>`).join("")+`</div>`;
    } else {
      h+=`<div class="spk-list">`+list.map(it=>`<div class="spk-item">
        <div class="spk-body" data-sentence-de="${esc(it.de)}" data-sentence-bn="${esc(it.bn)}">
          ${key==="B"?`<div class="spk-q"><div class="g"><b>AI:</b> ${esc(it.q_de||"")}</div><div class="bn spk-bn-hide" lang="bn">${esc(it.q_bn||"")}</div></div>`:""}
          <div class="spk-a"><div class="g">${key==="B"?"<b>You:</b> ":""}${esc(it.de)}</div><div class="bn spk-bn-hide" lang="bn">${esc(it.bn)}</div></div>
          <div class="spk-meta">
            <span class="spk-tag">${esc(it.grammar)}</span>
            ${it.from_m?`<span class="spk-tag spiral">Spiral M${esc(it.from_m)}</span>`:""}
          </div>
          ${it.alt&&it.alt.length?`<div class="spk-alt"><b>Alt:</b> ${esc(it.alt.join(" / "))}</div>`:""}
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;flex:none">
          ${key==="B"&&it.q_de?`<button class="say" data-say="${esc(it.q_de)}" title="Listen to AI question" aria-label="Listen to question">❓</button>`:""}
          <button class="say" data-say="${esc(it.de)}" aria-label="Listen">🔊</button>
        </div>
      </div>`).join("")+`</div>`;
    }
    h+=`</section>`;
  });
  h+=`</div>`;
  p.innerHTML=h;

  const wrap=document.getElementById("spkWrap");
  p.querySelectorAll(".say[data-say]").forEach(b=>b.onclick=()=>{stopAudio();speak(b.dataset.say.replace(/\[[^\]]+\]/g,"Rahim"));});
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
    if(WI&&WI.ui) WI.ui.toast(ok?"AI স্পিকিং ফাইল কপি হয়েছে! Gemini/ChatGPT-এ পেস্ট করুন":"কপি করা যায়নি — Download .md ব্যবহার করুন",ok?"success":"warn",2600);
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
  document.getElementById("spkPlayAll").onclick=()=>{
    playAll(spk.items.map(it=>it.de.replace(/\[[^\]]+\]/g,"Rahim")));
  };
  const bDe=document.getElementById("spkTogDe"), bBn=document.getElementById("spkTogBn");
  let hideDe=false, hideBn=false;
  bDe.onclick=()=>{
    hideDe=!hideDe; wrap.classList.toggle("spk-hide-de",hideDe);
    wrap.querySelectorAll(".peek").forEach(x=>x.classList.remove("peek"));
    bDe.innerHTML=hideDe?`👁 Show German${bi("জার্মান দেখুন")}`:`🙈 Hide German${bi("বাংলা দেখে বলুন")}`;
  };
  bBn.onclick=()=>{
    hideBn=!hideBn; wrap.classList.toggle("spk-hide-bn",hideBn);
    bBn.textContent=hideBn?"Show বাংলা":"Hide বাংলা";
  };
}
function playAll(lines){
  stopAudio();
  const runId=playRunId;
  let i=0;
  const next=()=>{
    if(runId!==playRunId||i>=lines.length) return;
    speak(lines[i++],()=>{ if(runId===playRunId) setTimeout(next,280); });
  };
  next();
}

/* ---------- quiz ---------- */
function runQuiz(el,qs,onDone,n){
  let i=0,right=0; qs=shuffle(qs);
  function q(){
    const Q=qs[i];
    let h=`<div class="card"><div class="qcount">Question ${i+1} of ${qs.length}${Q.src?" · Stop "+Q.src:""}</div><p class="qtext">${esc(Q.q[0])}</p>${Q.q[1]?`<p class="bn qbn" lang="bn">${esc(Q.q[1])}</p>`:""}`;
    if(Q.t==="type"){
      h+=`<input class="inp" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer – উত্তর লিখুন">
      <div class="keys">${["ä","ö","ü","ß"].map(k=>`<button data-k="${k}" aria-label="Insert ${k}">${k}</button>`).join("")}</div>
      <button class="btn" id="chk">Check${bi("যাচাই করুন")}</button>`;
    } else {
      const order=shuffle(Q.o.map((o,k)=>k));
      h+=`<div class="opts">${order.map(k=>`<button class="opt" data-k="${k}">${esc(Q.o[k])}${Q.ob?bn(Q.ob[k]):""}</button>`).join("")}</div>`;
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
        feedback(ok,Q.a[0]);
      };
      document.getElementById("chk").onclick=check;
      inp.onkeydown=e=>{if(e.key==="Enter")check();};
    } else {
      el.querySelectorAll(".opt").forEach(x=>x.onclick=()=>{
        const ok=+x.dataset.k===Q.a;
        el.querySelectorAll(".opt").forEach(y=>{y.disabled=true;if(+y.dataset.k===Q.a)y.classList.add("right");});
        if(!ok) x.classList.add("wrong");
        feedback(ok,Q.o[Q.a]);
      });
    }
  }
  function feedback(ok,ans){
    if(ok) right++;
    else if(WI&&WI.fsrs){try{WI.fsrs.enrollMistake(ans,{tag:LV});}catch(e){}}
    const msg=ok?`Richtig! Correct.${bi("সঠিক!")}`:`Not quite. Correct answer: <b>${esc(ans)}</b>${bi("সঠিক উত্তর: "+ans)}`;
    document.getElementById("fb").innerHTML=`<div class="fb ${ok?"ok":"no"}">${msg}</div>
      <div class="row" style="margin-top:12px"><button class="btn ghost" id="hear" aria-label="Listen to the answer">🔊</button><button class="btn" id="nx">${i+1<qs.length?"Next question"+bi("পরের প্রশ্ন"):"See my score"+bi("ফলাফল দেখুন")}</button></div>`;
    document.getElementById("hear").onclick=()=>{stopAudio();speak(ans);};
    const nx=document.getElementById("nx"); nx.focus({preventScroll:true});
    nx.onclick=()=>{stopAudio();i++; i<qs.length?q():end();};
  }
  function end(){
    const score=Math.round(right/qs.length*100), pass=score>=80;
    onDone(score);
    el.innerHTML=`<div class="card score"><div class="big ${pass?"pass":"fail"}">${score}%</div>
      <p>${right} of ${qs.length} correct. ${pass?"Sehr gut! Well done.":"You need 80% to pass. Review the words and grammar, then try again."}</p>
      ${bn(`${qs.length}টির মধ্যে ${right}টি সঠিক। `+(pass?"খুব ভালো!":"পাস করতে ৮০% লাগবে। শব্দ ও ব্যাকরণ আবার দেখে পুনরায় চেষ্টা করুন।"))}
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="again">Try again${bi("আবার চেষ্টা করুন")}</button>
      ${pass&&n&&n<M.length?`<a class="btn ghost" style="text-decoration:none" href="${hPath("module-"+(n+1))}">Next stop →${bi("পরের ধাপ")}</a>`:""}
      <a class="btn ghost" style="text-decoration:none" href="${hPath("")}">Route map${bi("সব ধাপ")}</a></div></div>`;
    document.getElementById("again").onclick=()=>runQuiz(el,qs,onDone,n);
  }
  q();
}

/* ---------- flashcards ---------- */
function flashcards(el,m){
  let deck=m.vocab.map(V), i=0, enFirst=false;
  function draw(){
    const [g,e,b]=deck[i];
    const meaning=`<div class="big">${esc(e)}</div><div class="bnbig" lang="bn">${esc(b)}</div>`;
    const front=enFirst?meaning:`<div class="big">${esc(g)}</div>`, back=enFirst?`<div class="big">${esc(g)}</div>`:meaning;
    el.innerHTML=`<div class="row"><button class="btn ghost" id="mix">Shuffle${bi("এলোমেলো")}</button><button class="btn ghost" id="dir">${enFirst?"Show German first"+bi("আগে জার্মান"):"Show meaning first"+bi("আগে অর্থ")}</button></div>
      <div class="flash"><div class="fcard" id="fc" tabindex="0" role="button" aria-label="Flip card">
        <div class="face"><div>${front}<small>Tap to flip – উল্টাতে ট্যাপ করুন</small></div></div>
        <div class="face back"><div>${back}<small>${enFirst?"German – জার্মান":"English / বাংলা"}</small></div></div></div></div>
      <div class="fnav"><button class="btn ghost" id="pv" ${i===0?"disabled":""}>← Back</button><span class="note">${i+1} / ${deck.length}</span>
      <button class="say" id="sp" aria-label="Listen">🔊</button><button class="btn" id="nx" ${i===deck.length-1?"disabled":""}>Next →</button></div>`;
    const fc=document.getElementById("fc"), flip=()=>fc.classList.toggle("flip");
    fc.onclick=flip; fc.onkeydown=ev=>{if(ev.key===" "||ev.key==="Enter"){ev.preventDefault();flip();}};
    document.getElementById("pv").onclick=()=>{stopAudio();i--;draw();};
    document.getElementById("nx").onclick=()=>{stopAudio();i++;draw();};
    document.getElementById("sp").onclick=()=>{stopAudio();speak(g);};
    document.getElementById("mix").onclick=()=>{deck=shuffle(deck);i=0;draw();};
    document.getElementById("dir").onclick=()=>{enFirst=!enFirst;draw();};
  }
  draw();
}

/* ---------- final test ---------- */
function exam(){
  const pool=[]; M.forEach((m,k)=>{if(!m.locked) m.quiz.forEach(q=>pool.push(Object.assign({src:k+1},q)));});
  const qs=shuffle(pool).slice(0,25);
  app.innerHTML=`<a class="back" href="${hPath("")}">← All stops${bi("সব ধাপ")}</a>
    <div class="mhead"><span class="mnum" style="background:var(--signal);color:#1F2A37">${LV}</span><div><h1>Abschlusstest</h1><p>Final test · ${qs.length} questions from all ${M.length} stops · pass mark 80%</p>${bn(`চূড়ান্ত পরীক্ষা – ${M.length}টি ধাপ থেকে ${qs.length}টি প্রশ্ন – পাস নম্বর ৮০%`)}</div></div>
    <div id="pane" style="margin-top:18px"></div>`;
  runQuiz(document.getElementById("pane"),qs,score=>{if(S.exam==null||score>S.exam)S.exam=score;save();},0);
}

/* ---------- course guide ---------- */
function guide(){
  const wk=Math.ceil(M.length/ (LV==="A1"?2:1.2));
  app.innerHTML=`<a class="back" href="${hPath("")}">← All stops${bi("সব ধাপ")}</a>
  <div class="mhead"><span class="mnum">${LV}</span><div><h1>How to study Deutsch ${LV}</h1>${bn("Deutsch "+LV+" কীভাবে পড়বেন")}</div></div>
  <section class="syl"><h2>The plan${bi("পরিকল্পনা")}</h2>
   <p>${M.length} stops in about ${wk} weeks. Study 45 to 60 minutes a day, five days a week. Short daily sessions work better than one long session.</p>
   ${bn(`প্রায় ${wk} সপ্তাহে ${M.length}টি ধাপ। সপ্তাহে পাঁচ দিন, দিনে ৪৫ থেকে ৬০ মিনিট পড়ুন। একবারে লম্বা সময়ের চেয়ে প্রতিদিন অল্প সময় বেশি কাজে দেয়।`)}</section>
  <section class="syl"><h2>Every stop, six steps${bi("প্রতি ধাপে ছয়টি কাজ")}</h2><ol class="gsteps">${HOWTO.map(s=>`<li><b>${s[0]}</b>${s[1]}${bn(s[2]+" "+s[3])}</li>`).join("")}</ol></section>
  <section class="syl"><h2>Audio${bi("অডিও")}</h2>
   <p>Every German word and sentence has a 🔊 button. Use 🐇 / 🐢 at the top to switch between normal and slow speed. Always repeat aloud after the audio.</p>
   ${bn("প্রতিটি জার্মান শব্দ ও বাক্যের পাশে 🔊 বোতাম আছে। উপরের 🐇 / 🐢 দিয়ে স্বাভাবিক ও ধীর গতি বদলান। অডিও শোনার পর সবসময় জোরে বলুন।")}
   <p class="note">The audio uses a German text-to-speech voice. On Android it is the Google voice; if you hear nothing, install “Speech Services by Google” and add German.${bi("অডিও চলে জার্মান টেক্সট-টু-স্পিচ ভয়েসে। কিছু না শুনলে “Speech Services by Google” ইনস্টল করে জার্মান যোগ করুন।")}</p></section>
  <section class="syl"><h2>Weekly routine${bi("সাপ্তাহিক রুটিন")}</h2><div class="slist">
   ${[["Day 1","Guide + Words","দিন ১","গাইড + শব্দ"],["Day 2","Grammar + your own sentences","দিন ২","ব্যাকরণ + নিজের বাক্য"],["Day 3","Dialogue aloud + Practice","দিন ৩","সংলাপ জোরে পড়া + অনুশীলন"],["Day 4","Flashcards of this stop and the last two","দিন ৪","এই ধাপ ও আগের দুই ধাপের ফ্ল্যাশকার্ড"],["Day 5","Speaking: record yourself for one minute","দিন ৫","কথা বলা: এক মিনিট নিজের কথা রেকর্ড করুন"]].map(d=>`<div class="sitem"><span><b>${d[0]}</b> · ${d[1]}${bn(d[2]+" · "+d[3])}</span></div>`).join("")}</div></section>
  ${examInfo()}`;
}

/* ---------- syllabus ---------- */
function syllabus(){
  const chip=n=>`<a class="chip ${passed(n)?"ok":""}" href="${hPath("module-"+n)}">${passed(n)?"✓ ":""}Stop ${n}</a>`;
  let h=`<a class="back" href="${hPath("")}">← All stops${bi("সব ধাপ")}</a>
  <div class="mhead"><span class="mnum">${LV}</span><div><h1>Full ${LV} syllabus</h1><p>Everything the ${LV} level (CEFR and ${esc(C.exam?C.exam.name:"Goethe-Zertifikat")}) expects, and the stop where you learn it.</p>${bn(LV+" লেভেলে যা যা জানতে হয়, আর কোন ধাপে তা শিখবেন।")}</div></div>`;
  if(C.skills) h+=`<section class="syl"><h2>What you can do at ${LV}${bi(LV+"-এ আপনি যা পারবেন")}</h2><div class="parts">${C.skills.map(s=>`<div><b>${esc(s[0])}</b><span>${esc(s[1])}${bi(s[2])}</span><ul class="tips">${s[3].map(x=>`<li>${esc(x[0])}${bn(x[1])}</li>`).join("")}</ul></div>`).join("")}</div></section>`;
  h+=`<section class="syl"><h2>Topics${bi("বিষয়সমূহ")}</h2><div class="slist">${M.map((m,k)=>`<div class="sitem ${passed(k+1)?"ok":""}"><span>${esc(m.en)}${bn(m.bn)}</span><span class="chips">${chip(k+1)}</span></div>`).join("")}</div></section>
  <section class="syl"><h2>Grammar checklist${bi("ব্যাকরণ তালিকা")}</h2><p class="note">A tick appears when you pass the stop that teaches the point.${bi("সংশ্লিষ্ট ধাপে পাস করলে টিক চিহ্ন আসবে।")}</p><div class="slist">${M.map((m,k)=>`<div class="sitem ${passed(k+1)?"ok":""}"><span>${esc(m.grammar.title[0])}${bn(m.grammar.title[1])}</span><span class="chips">${chip(k+1)}</span></div>`).join("")}</div></section>`;
  if(C.sounds) h+=`<section class="syl"><h2>Pronunciation guide${bi("উচ্চারণ নির্দেশিকা")}</h2><p class="note">Tap 🔊 to hear each sound in a word.${bi("প্রতিটি শব্দ শুনতে 🔊 চাপুন।")}</p><div class="vgrid">${C.sounds.map((s,i)=>`<div class="vrow"><div class="w"><div class="g">${esc(s[0])} · ${esc(s[1])}</div><div class="e">${esc(s[2])}</div>${bn(s[3])}</div><button class="say" data-i="${i}" aria-label="Listen">🔊</button></div>`).join("")}</div></section>`;
  app.innerHTML=h+examInfo();
  app.querySelectorAll(".say").forEach(x=>x.onclick=()=>{stopAudio();speak(C.sounds[x.dataset.i][1]);});
}

/* ---------- Anki FSRS-5 Studio view ---------- */
function fsrsStudioView(){
  if(!WI){ home(); return; }
  app.innerHTML=`<a class="back" href="${hPath("")}">← Back to Deutsch ${LV}${bi(`Deutsch ${LV}-এ ফিরুন`)}</a>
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

/* ---------- router ---------- */
function route(){
  stopAudio();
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

  // Android Hardware Back closes Word Inspector / Modal without leaving page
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
    syncBtn.innerHTML=`${WI.icon("cloud",15)}<span class="dw-sync-lbl">Sync</span><span class="dw-sync-dot" aria-hidden="true"></span>`;
    syncBtn.onclick=()=>{
      try{WI.audio.sfx.tap();}catch(e){}
      WI.githubSync.openSyncModal();
    };
    WI.githubSync.subscribe(syncCloudPill);
    syncCloudPill();
  }

  window.addEventListener("esa:course-progress-synced",()=>{
    try{
      const raw=localStorage.getItem(KEY);
      if(raw) S=Object.assign({seen:{},best:{},steps:{},exam:null,slow:globalSlow},JSON.parse(raw),{slow:globalSlow});
    }catch(e){}
    if(activeRouteSub==="home"||activeRouteSub==="syllabus") route();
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
