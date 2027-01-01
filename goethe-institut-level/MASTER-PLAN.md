# বিশ্বমানের মাস্টার প্ল্যান: Goethe-Institut A1–B1 পূর্ণাঙ্গতা ও Ausbildung ৪-স্কিল প্ল্যাটফর্ম

**মূল লক্ষ্য:** আমাদের সেল্ফ-লার্নিং প্ল্যাটফর্মের **A1, A2 ও B1** লেভেলকে এমনভাবে গড়ে তোলা যাতে কোনো বাংলাদেশি শিক্ষার্থী (বিশেষ করে **Ausbildung** প্রত্যাশী) অন্য কোনো কোচিং বা বইয়ের ওপর নির্ভর না করেই **Goethe-Institut A1–B1-এর ১০০% ব্যাকরণ** এবং **Lesen, Hören, Schreiben ও Sprechen—এই চারটি দক্ষতাতেই** আত্মবিশ্বাসের সাথে পরীক্ষায় পাস (≥ ৬০%/মডিউল) ও বাস্তব জীবনে জার্মান বলতে পারে।

*(নোট: `B2` কোর্সটি অতিরিক্ত উচ্চতর স্তর হিসেবে সুরক্ষিত থাকবে, কিন্তু আমাদের সমস্ত অগ্রাধিকার ও মানদণ্ড হলো **A1 → A2 → B1**।)*

---

## স্থায়ী নীতিমালা (Non-Negotiable Engineering & Pedagogical Rules)

1. **Goethe A1–B1 ১০০% কভারেজ নীতি:** `catalog/goethe-a1-b1-master-matrix.json` (v2.0.0)-এ লিপিবদ্ধ **১১৫টি ক্যানোনিকাল Goethe A1–B1 ব্যাকরণ ইউনিটের প্রতিটি** (`112 core_active` + `3 rezeptiv_b1_plus`) আমাদের A1–B1-এর ভেতরেই স্পষ্ট ব্যাখ্যা, টেবিল, বাস্তব উদাহরণ ও কুইজসহ থাকতে হবে। (A2/B1-এর মধ্যে ক্রস-প্লেসমেন্ট গ্রহণযোগ্য, কিন্তু কোনো টপিক বাদ পড়া বা শুধু B2-তে পড়ে থাকা গ্রহণযোগ্য নয়।)
2. **জিরো-লিক স্বয়ংসম্পূর্ণতা নীতি (`grammar-self-containment-rule`):** কোনো সংলাপ, টিপস, কুইজ বা স্পিকিং বাক্যে এমন কোনো ব্যাকরণ ব্যবহার করা যাবে না যা ওই মডিউল বা তার আগের কোনো মডিউলে শেখানো ও অনুশীলন করানো হয়নি।
3. **বিশুদ্ধ `Deutsch + বাংলা` ও অডিও নীতি (`deutsch-bangla-only-and-audio-speed`):** সমস্ত ব্যাখ্যা, টেবিল হেডার, কুইজ ও UI হবে জার্মান + বাংলা (ইংরেজি ব্যাখ্যা নয়)। অডিও স্পিড হবে কেবল `0.7x / 1x / 1.3x` (`0.7x`-এর নিচে কখনো নয়)।
4. **অফলাইন-ফার্স্ট + সিঙ্গেল-ফাইল বান্ডেল + ক্লাউড সিঙ্ক:** প্রতিটি আপডেট `publish_github.py` দিয়ে `index.html`-এ বান্ডেল, পাইথন অডিট পাস, ও GitHub Pages-এ পাবলিশ হতে হবে।

---

## রোডম্যাপের ৪টি ধাপ (Phased Execution Plan)

### Phase 0: ভিত্তি স্থাপন ও তাৎক্ষণিক ফিক্স ✅ *(সম্পন্ন)*
- [x] `courses/b1.js` M12-এর **Hören** প্লেব্যাক ভুল সংশোধন (`Teil 1 ও 4 = দুইবার`, `Teil 2 ও 3 = একবার`)।
- [x] `courses/a2.js` M07-এর **Adjektivendung মূল নিয়ম ১** সংশোধন (আর্টিকেল থাকলে `-en`, আর্টিকেল ছাড়া `-em/-er/-en`)।
- [x] `courses/a1.js` (`intro`, `sounds[0]`) ও `courses/a2.js` (M11 tip) থেকে অবশিষ্ট ইংরেজি উল্লেখ দূর করা।
- [x] `goethe-institut-level/` ফোল্ডার তৈরি, অফিসিয়াল Goethe A1–B1 **১১৫-ইউনিট মাস্টার ক্যাটালগ (v2.0.0 — স্বাধীন Goethe Chief Examiner অডিটে যাচাই ও হালনাগাদকৃত)**, নির্ভুল `goethe.de` *Durchführungsbestimmungen* রেফারেন্স ও স্বয়ংক্রিয় পাইথন কভারেজ অডিটর (`check_goethe_coverage.py`) চূড়ান্ত করা।

---

### Phase 1: Goethe A1–B1 ব্যাকরণ ১০০% পূর্ণাঙ্গতা ও জিরো-লিক অডিট ✅ *(সম্পন্ন — Wave 1A + 1B + 1C)*

**ফলাফল (গাণিতিকভাবে ভেরিফায়েড):** `check_goethe_coverage.py`-তে **A1–B1 কভারেজ = ১০০.০% (`115/115 COVERED_A1_B1`, `0 PARTIAL`, `0 IN_B2_ONLY`, `0 MISSING`)** এবং `audit_grammar.py`-তে **A1, A2, B1 ও B2 চারটিরই `0 NEVER_EXPLAINED / 0 EARLY_LEAKS / 0 NO_QUIZ / 0 HYGIENE`**!
- [x] **ইঞ্জিন ও অডিটর আপগ্রেড:** `assets/course.js` ও `assets/course.css`-এ স্ট্রাকচার্ড `m.grammar.extra[]` Goethe কার্ড ইঞ্জিন (`.card.g-extra`, `.goethe-pill`, `.goethe-pill.rez` B1+ রিসেপ্টিভ ব্যাজ, মোবাইল টেবিল র‍্যাপিং) এবং `audit_grammar.py`-এ `grammar.extra[]` স্ক্যানিং যুক্ত।
- [x] **Wave 1A (`courses/a1.js`):** ১৮টি Goethe A1 ব্যাকরণ কার্ড + ২৪টি নতুন কুইজ (`126 → 150`) যুক্ত; `GA1-01..GA1-34` = **৩৪/৩৪ (১০০%)**, `A1: 0` ভায়োলেশন, এবং `16/16` A1 স্পিকিং ফাইল (`527` বাক্য) `0` ত্রুটিতে পাস।
- [x] **Wave 1B (`courses/a2.js`):** A2-এর পূর্বের সব ১০টি ভায়োলেশন (`1 NEVER_EXPLAINED` + `9 EARLY_LEAKS`) সমাধান + ১৭টি Goethe A2 ব্যাকরণ কার্ড + ১৯টি নতুন কুইজ (`111 → 130`) যুক্ত; `GA2-01..GA2-33` = **৩৩/৩৩ (১০০%)**, `A2: 0` ভায়োলেশন।
- [x] **Wave 1C (`courses/b1.js` + রেজিস্ট্রি):** B1-এর পূর্বের সব `EARLY_LEAKS` সমাধান + ২৮টি Goethe B1 ব্যাকরণ কার্ড (যার মধ্যে ৩টি `rezeptiv_b1_plus` রিসেপ্টিভ ব্যাজসহ) + ৩৮টি নতুন কুইজ (`108 → 146`) যুক্ত; `GB1-01..GB1-48` = **৪৮/৪৮ (১০০%)**, `B1: 0` ও `B2: 0` ভায়োলেশন, এবং `grammar-registry.json` ৬৫টি নিয়মে হালনাগাদ।

#### ১.১ — একীভূত Goethe A1–B1 মডিউল ম্যাপ (মোট ৬৩টি নতুন Goethe কার্ড ও +৮১টি নতুন কুইজ):
- **A1 হালকা পরিমার্জন (ভিত্তি আরও পোক্ত করা):**
  - `ja / nein / doch` (নেতিবাচক প্রশ্নের উত্তর), `Genitiv bei Eigennamen` (`Annas Buch` / `von + Dativ`), `Nomen-Komposita` (মূল শব্দে আর্টিকেল নির্ধারণ), `Maßangaben` (`zwei Glas Wasser`), ও `nicht`-এর অবস্থানের স্পষ্ট নিয়ম উপযুক্ত A1 মডিউলে যুক্ত করা (A1-এর ০ লিক ও ১৬টি স্পিকিং ফাইল অক্ষুণ্ণ রেখে)।
- **A2 ব্যাকরণ সম্প্রসারণ + বর্তমান `1 NEVER_EXPLAINED` ও `9 EARLY_LEAKS` শূন্য করা:**
  - `A2 M02`: Positionsverben vs Richtungsverben (`stehen/stellen, liegen/legen, sitzen/setzen, hängen`) + লোকাল Richtungsadverbien (`hin/her`)।
  - `A2 M05`: Attributiver Komparativ/Superlativ (`eine größere Wohnung`, `das beste Angebot`) + `immer + Komparativ`।
  - `A2 M07`: **আর্টিকেল ছাড়া বিশেষণের বিভক্তি (`Nullartikel / starke Deklination`: `frisches Brot, mit kaltem Wasser, gute Freunde`)** + বিশেষণ ব্যতিক্রম (`hoch → hoher, teuer → teurer, dunkel → dunkler, rosa/lila`)।
  - `A2 M09`: **Dativ vor Akkusativ ও সর্বনাম ক্রম (`Ich gebe dem Mann das Buch` → `Ich gebe es ihm`)** + **TEKAMOLO** মূল সূত্র।
  - `A2 M12`: Indefinitpronomen (`einer/keiner/welche`, `jemand/niemand`) + `Verb + Präposition` পরিচিতি (`warten auf, sich freuen auf/über`)।
  - পাশাপাশি A2-এর সব `EARLY_LEAKS` ও `NEVER_EXPLAINED` রিঅর্ডার/ব্যাখ্যা করে `0` ভায়োলেশনে নামানো।
- **B1 ব্যাকরণ পূর্ণাঙ্গতা + বর্তমান `8 EARLY_LEAKS` শূন্য করা:**
  - `B1 M01`: সময়বাচক Nebensatz সম্পূর্ণ করা (`nachdem, bevor/ehe, während (একই সময়ে), bis, seit/seitdem, sobald, solange`)।
  - `B1 M02`: **অবাস্তব বর্তমান শর্তবাক্য (`Wenn ich Zeit hätte, würde ich … / könnte ich …`)**, অবাস্তব ইচ্ছা (`Wenn ich doch nur … hätte!`), এবং **`nicht / kein / nur brauchen + zu + Infinitiv`**।
  - `B1 M03`: **Zustandspassiv (`sein + Partizip II`) বনাম Vorgangspassiv (`werden + Partizip II`)**, `Perfekt Passiv (ist … worden)`, unpersönliches Passiv, এবং **দৈনন্দিন `lassen`-এর ৪টি রূপ** (`zurücklassen, Lass uns…, Haare schneiden lassen, lässt sich…`)।
  - `B1 M04`: Relativsatz সম্পূর্ণ — `wo` (স্থান/দেশ) এবং **`alles / etwas / nichts / Superlativ, was …`** + পূর্বের বাক্য নির্দেশে `was`।
  - `B1 M05`: কারণবাচক **`da`** (`Da ich krank bin, …`) + `Genitiv` প্রিপজিশন সম্পূর্ণ (`wegen, trotz, während, (an)statt, innerhalb, außerhalb`)।
  - `B1 M06`: **Verben mit festen Präpositionen + `da(r)- / wo(r)-` (Pronominaladverbien) ও Korrelate (`es / darauf / damit` + `dass`/`zu`)** — B2 M01 থেকে B1-এ মূল স্তরে নিয়ে আসা!
  - `B1 M07`: **`sodass / so …, dass`** (ফলাফল), **`als ob`** (অবাস্তব তুলনা), ও **`indem`** (পদ্ধতি)।
  - `B1 M08`: **`ohne … zu` / `ohne dass`** এবং **`(an)statt … zu` / `(an)statt dass`** (`um … zu` ও `damit`-এর পাশাপাশি পূর্ণ ইনফিনিটিভ গ্রুপ!)।
  - `B1 M09`: **Partizip I (`-end`) ও Partizip II বিশেষণ হিসেবে** (`das wartende Kind`, `das geöffnete Fenster`), **Substantivierte Adjektive** (`etwas Neues`, `der/ein Bekannter`, `der/ein Angestellter`), ও **reziproke Pronomen (`einander`)**।
  - `B1 M10`: **Indefinitpronomen ডিক্লেনশন** (`jemanden/jemandem`, `man → einen/einem`), `Doppelter Infinitiv` (পরিচিতি), `Modalpartikeln` (`doch, mal, ja, denn, eigentlich, schon`), এবং **Wortbildung B1** (`-ung, -heit, -keit, -bar, -los, Fugen-s`)।
  - `B1 M11`: **Textkohäsion**, **Vorfeld/Mittelfeld/Nachfeld (TEKAMOLO)**, এবং **B1 Schreiben Zeichensetzung (কমার নিয়ম, `dass` vs `das`, `Sie/Ihr`)**।
  - প্রতিটি নতুন ব্যাকরণের জন্য বাংলা ব্যাখ্যা, টেবিল, বাস্তব Ausbildung উদাহরণ এবং বাধ্যতামূলক কুইজ প্রশ্ন যোগ করা।
- **অডিট রেজিস্ট্রি আপগ্রেড:** `grammar-audit/registry/grammar-registry.json`-কে ৬১ নিয়ম থেকে সম্প্রসারিত করে ১১৫টি Goethe A1–B1 ইউনিটের সাথে যুক্ত করা।

---

### Phase 2: Ausbildung-এর জন্য ৪-স্কিল পরীক্ষার প্রস্তুতি (শব্দ ও ব্যাকরণের বাইরে) ✅ *(সম্পন্ন — Wave 2A + 2B + 2C + 2D)*

**ফলাফল (গাণিতিকভাবে ও ব্রাউজারে ভেরিফায়েড):**
- [x] **Wave 2A — Goethe A1/A2/B1 ৪-স্কিল স্টুডিও + টাইমড মক + Ausbildung ইন্টারভিউ (`exam-studio.js` + `exam-studio.css` + `exam-data-{a1,a2,b1}.js` + `ausbildung-interview.js`):**
  - **Lesen (অফিশিয়াল বাস্তব পাঠ্য):** A1 (`3 Teil, 15 প্রশ্ন`), A2 (`4 Teil, 20 প্রশ্ন`), B1 (`5 Teil, 30 প্রশ্ন: 6+6+7+7+4`) — `0` লিক।
  - **Hören (টেক্সট-লুকানো পরীক্ষা মোড):** A1 (`15 প্রশ্ন, প্লেব্যাক 2×/1×/2×`), A2 (`20 প্রশ্ন, 2×/1×/1×/2×`), B1 (`30 প্রশ্ন, 2×/1×/1×/2×`) — প্লেব্যাক লক ও জমা দেওয়ার পর পূর্ণ ট্রান্সক্রিপ্ট + Word Inspector আনলক।
  - **Schreiben ওয়ার্কশপ + AI গ্রেডার:** A1 (`Formular` + ২টি ৩০-শব্দের নোট), A2 (৪টি টাস্ক), B1 (৬টি টাস্ক — `Teil 3`-এ `Anrede ও Gruß` বাদে শব্দ গণনাসহ!), লাইভ শব্দ গণক, `Leitpunkte` চেকলিস্ট, ক্লিকেবল `Redemittel`, অফলাইন অটো-সেভ + GitHub Gist সিঙ্ক, এবং Goethe ৪-মানদণ্ডের ১-ক্লিক AI গ্রেডার প্রম্পট।
  - **Timed Mock Exam:** আসল কাউন্টডাউন টাইমার (A1 `65m`, A2 `90m`, B1 মডুলার `65m / 40m / 60m`), ≥ ৬০% পাস/ফেল রিপোর্ট এবং দুর্বল ব্যাকরণ ধাপের সরাসরি লিংক।
  - **Ausbildung `Vorstellungsgespräch` প্যাক:** ৩০টি শীর্ষ ইন্টারভিউ প্রশ্নোত্তর (`Allgemein 10`, `Pflege 5`, `IT 5`, `Mechatronik 5`, `Hotelfach 5`) + ১-ক্লিক AI মক ইন্টারভিউয়ার (`0` B2 লিক)।
- [x] **Wave 2B — A2 স্পিকিং মাইলস্টোন (`12/12` মডিউল, `372` ভেরিফায়েড আইটেম):** প্রতিটি মডিউলে `100.0%` ভোকাব কভারেজ, `0` ব্যাকরণ লিক, ১২টি `.md` AI Examiner ফাইল + `assets/speaking-a2.js` (A2-এর ৭ম `স্পিকিং` ট্যাব)।
- [x] **Wave 2C — B1 স্পিকিং মাইলস্টোন (`12/12` মডিউল — অফিশিয়াল Goethe B1 Sprechen Teil 1/2/3):** `372` ভেরিফায়েড আইটেম (`100.0%` ভোকাব কভারেজ, `0` ব্যাকরণ লিক), ১২টি `.md` AI Examiner ফাইল + `assets/speaking-b1.js` (B1-এর ৭ম `স্পিকিং` ট্যাব)।
- [x] **Wave 2D — ক্লাউড সিঙ্ক, স্বয়ংক্রিয় অডিট গেট (`verify_phase2.py`, `verify_and_render_level.py`), বান্ডেল ও লাইভ GitHub Pages পাবলিশ।**

#### ২.১ — Sprechen (কথা বলা — A2, B1 ও Ausbildung ইন্টারভিউ)
- **A2 Speaking (১২ মডিউল):** A1-এর মতোই ক্রমবর্ধমান শব্দ-ও-ব্যাকরণ লক করে পাইথন-ভেরিফায়েড ১২টি AI Examiner `.md` ফাইল + ইন-অ্যাপ `স্পিকিং` ট্যাব।
- **B1 Speaking (১২ মডিউল):** Goethe B1 Sprechen-এর আসল ৩টি ফরম্যাট কভার করে:
  - *Teil 1:* সঙ্গীর সাথে যৌথ পরিকল্পনা (`Gemeinsam etwas planen` — প্রস্তাব, আপত্তি, বিকল্প, চূড়ান্ত সমঝোতা `Einigung`)।
  - *Teil 2:* ৩–৪ মিনিটের কাঠামোবদ্ধ প্রেজেন্টেশন (৫-ধাপ কাঠামো: সূচনা → নিজের অভিজ্ঞতা → নিজ দেশের পরিস্থিতি → সুবিধা-অসুবিধা → নিজের মত ও উপসংহার)।
  - *Teil 3:* সঙ্গীর প্রেজেন্টেশনে ফিডব্যাক ও ফলো-আপ প্রশ্নোত্তর।
- **Ausbildung ইন্টারভিউ প্যাক (`Vorstellungsgespräch`):** Pflege, IT, Mechatronik, Hotelfach ও সাধারণ Ausbildung-এর শীর্ষ ৩০টি ইন্টারভিউ প্রশ্নোত্তর (B1 ব্যাকরণে সীমাবদ্ধ)।

#### ২.২ — Lesen (পড়ার বোধগম্যতা — Authentic Exam Texts)
- প্রতিটি A1, A2 ও B1 মডিউলে (অথবা নির্দিষ্ট Exam Practice ট্যাবে) সংলাপের পাশাপাশি বাস্তব পাঠ্য যুক্ত করা:
  - A1: নোটিশ, সাইনবোর্ড, ছোট ইমেইল, সময়সূচি।
  - A2: ইনফো-বোর্ড, কাস্টমার ইমেইল, বিজ্ঞাপন, ছোট সংবাদ।
  - B1: ব্লগ পোস্ট, সংবাদ প্রতিবেদন, চাকরির/বাসার বিজ্ঞাপন ম্যাচিং, ফোরাম মতামত, অফিসিয়াল নিয়মাবলি (`Hausordnung`, `Ausbildungsvertrag` অংশ) + `Richtig/Falsch` ও `a/b/c` ইন্টারঅ্যাক্টিভ প্রশ্ন।

#### ২.৩ — Hören (টেক্সট-লুকানো শোনার পরীক্ষা মোড)
- বিদ্যমান TTS অডিও ও `0.7x / 1x / 1.3x` ইঞ্জিন ব্যবহার করে **"পরীক্ষা মোড (Hören Test)"**:
  - অডিও চলার সময় জার্মান টেক্সট সম্পূর্ণ লুকানো থাকবে।
  - অফিসিয়াল Goethe নিয়ম মেনে কাউন্টার থাকবে (**A1:** Teil 1/3 ২ বার, Teil 2 ১ বার · **A2 & B1:** Teil 1/4 ২ বার, Teil 2/3 ১ বার)।
  - উত্তর দেওয়ার পর ট্রান্সক্রিপ্ট + বাংলা অনুবাদ + Word Inspector খুলে যাবে।

#### ২.৪ — Schreiben (লেখার ওয়ার্কশপ + AI-Examiner গ্রেডিং প্রম্পট)
- প্রতিটি লেভেলের আসল পরীক্ষার টাস্ক:
  - **A1:** ফর্ম পূরণ + ৩০ শব্দের বার্তা।
  - **A2:** SMS + আধা-আনুষ্ঠানিক ইমেইল।
  - **B1:** Teil 1 (ব্যক্তিগত ইমেইল, ~৮০ শব্দ) · Teil 2 (ফোরাম মতামত, ~৮০ শব্দ) · Teil 3 (আনুষ্ঠানিক ইমেইল, ~৪০ শব্দ)।
- ইন-অ্যাপ রাইটিং বক্সে থাকবে: **লাইভ শব্দ গণক**, **আবশ্যিক পয়েন্ট চেকলিস্ট (Leitpunkte)**, **Redemittel সাজেস্টার**, এবং **"AI দিয়ে খাতা দেখান" কপি বাটন** (যা Goethe B1-এর ৪টি আসল মূল্যায়ন মানদণ্ড—*Aufgabe, Kohärenz, Wortschatz, Strukturen*—অনুযায়ী স্কোর ও সংশোধন দেবে)।

#### ২.৫ — Timed Mock Exam (ঘড়ি ধরে পূর্ণ মক পরীক্ষা)
- A1 (১টি), A2 (১টি) ও B1 (২টি) পূর্ণাঙ্গ টাইমড মক টেস্ট:
  - আসল কাউন্টডাউন টাইমার (B1: Lesen 65m, Hören 40m, Schreiben 60m, Sprechen 15m+15m)।
  - প্রতি মডিউলে আলাদা **≥ ৬০% পাস/ফেল রিপোর্ট** এবং দুর্বল ব্যাকরণ ধরে সরাসরি ওই মডিউলে ফিরে যাওয়ার লিংক।

---

## ৩. সাফল্যের গাণিতিক মানদণ্ড (Definition of Done)

| মেট্রিক | বর্তমান অবস্থা | চূড়ান্ত লক্ষ্য (Target) |
|---|---|---|
| Goethe A1–B1 গ্রামার ক্যাটালগ (১১৫ ইউনিট, v2.0.0) | ✅ **১০০.০%** (`115/115 COVERED_A1_B1` · `0` আংশিক · `0` B2-only · `0` অনুপস্থিত) | ১০০% (`115/115` `COVERED_A1_B1`) |
| `audit_grammar.py` (A1 / A2 / B1 / B2) | ✅ **A1: `0` · A2: `0` · B1: `0` · B2: `0`** | A1: `0` · A2: `0` · B1: `0` |
| অফিসিয়াল পরীক্ষার তথ্যগত ভুল | ✅ `0` (সংশোধিত ও যাচাইকৃত) | `0` |
| AI Speaking ফাইল (`verify_speaking` + `verify_and_render_level`) | ✅ **A1 (`16/16`, `527`) + A2 (`12/12`, `372`) + B1 (`12/12`, `372`) + Ausbildung Interview (`30`) = `1,301` আইটেম (`0` লিক)** | A1 (`16`) + A2 (`12`) + B1 (`12`) + Ausbildung Interview |
| Lesen / Hören / Schreiben / Timed Mock (`verify_phase2`) | ✅ **A1 (`15+15+3`) + A2 (`20+20+4`) + B1 (`30+30+6`) + টাইমড মক (`0` লিক) + Gist সিঙ্ক** | পূর্ণ ৪-স্কিল ইন্টারঅ্যাক্টিভ ট্রেনার + টাইমড মক টেস্ট |
