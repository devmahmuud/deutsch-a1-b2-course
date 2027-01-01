# Phase 2 ব্লুপ্রিন্ট: Ausbildung ৪-স্কিল Goethe পরীক্ষা প্ল্যাটফর্ম (A1–B1)

**লক্ষ্য:** Phase 1-এ অর্জিত ১০০% Goethe A1–B1 ব্যাকরণ ভিত্তির (`115/115`, `0` লিক) ওপর দাঁড়িয়ে একজন **Ausbildung** প্রার্থীকে সরাসরি **Goethe-Zertifikat A1, A2 ও B1**-এর চারটি পরীক্ষাতেই (**Lesen, Hören, Schreiben, Sprechen**) ≥ ৬০% নম্বরে পাস ও জার্মান চাকরির ইন্টারভিউয়ের (`Vorstellungsgespräch`) জন্য প্রস্তুত করা।

---

## স্থায়ী প্রকৌশল ও শিক্ষাদান মানদণ্ড

1. **বিশুদ্ধ `Deutsch + বাংলা`:** সমস্ত UI, নির্দেশনা, উত্তর ব্যাখ্যা, মডেল উত্তর অনুবাদ ও AI গ্রেডার আউটপুট হবে জার্মান + বাংলা (কোনো ইংরেজি ব্যাখ্যা নয়)।
2. **অডিও স্পিড লক:** `0.7x / 1x / 1.3x` (সেটিংস ড্রয়ার ইউনিভার্সাল স্পিড + লোকাল স্পিড টগল; কখনোই `0.7x`-এর নিচে নয়)।
3. **জিরো-লিক ব্যাকরণ নীতি:**
   - A1 পরীক্ষা/মক/স্পিকিং-এ কোনো A2/B1/B2 ব্যাকরণ নয়।
   - A2 পরীক্ষা/মক/স্পিকিং-এ কোনো B1/B2 ব্যাকরণ নয় (এবং A2 মডিউল `Mn`-এ `>Mn` ব্যাকরণ নয়)।
   - B1 পরীক্ষা/মক/স্পিকিং ও Ausbildung ইন্টারভিউয়ে কোনো B2-only ব্যাকরণ নয় (এবং B1 মডিউল `Mn`-এ `>Mn` ব্যাকরণ নয়)।
4. **অফিসিয়াল `goethe.de` কাঠামো হুবহু অনুসরণ:**
   - **A1:** Lesen `3 Teil (15 আইটেম, 25m)` · Hören `3 Teil (15 আইটেম, 20m; প্লেব্যাক 2×, 1×, 2×)` · Schreiben `2 Teil (20m)` · পাস: `≥60/100` ও লিখিত `≥35/75`।
   - **A2:** Lesen `4 Teil (20 আইটেম, 30m)` · Hören `4 Teil (20 আইটেম, 30m; প্লেব্যাক 2×, 1×, 1×, 2×)` · Schreiben `2 Teil (30m)` · পাস: `≥60/100` ও লিখিত `≥45/75`।
   - **B1:** Lesen `5 Teil (30 আইটেম, 65m)` · Hören `4 Teil (30 আইটেম, 40m; প্লেব্যাক 2×, 1×, 1×, 2×)` · Schreiben `3 Teil (60m: ~80 + ~80 + ~40 শব্দ Anrede/Gruß বাদে)` · পাস: **প্রতি মডিউলে আলাদাভাবে `≥60%`**।
5. **অফলাইন-ফার্স্ট + সিঙ্গেল-ফাইল বান্ডেল + GitHub Gist সিঙ্ক:** সব ডেটা `index.html`-এ বান্ডেল, `sw.js`-এ ক্যাশড এবং `Schreiben` ড্রাফট + পরীক্ষার স্কোর `localStorage` ও Private GitHub Gist-এ সিঙ্ক।

---

## ৪টি বাস্তবায়ন ওয়েভ (Wave 2A → 2B → 2C → 2D)

### Wave 2A: Goethe ৪-স্কিল Exam Studio + Timed Mock Exam + Ausbildung `Vorstellungsgespräch` প্যাক
- **ইঞ্জিন:** `assets/exam-studio.js` + `assets/exam-studio.css` (রুট: `#A1/trainer`, `#A2/trainer`, `#B1/trainer`, `#B1/interview`, `#A1/mock`, `#A2/mock`, `#B1/mock`)।
- **ডেটা শার্ট:**
  - `assets/exam-data-a1.js` (Lesen 15 + Hören 15 + Schreiben 3 টাস্ক + A1 65-মি. মক)
  - `assets/exam-data-a2.js` (Lesen 20 + Hören 20 + Schreiben 4 টাস্ক + A2 90-মি. মক)
  - `assets/exam-data-b1.js` (Lesen 30 + Hören 30 + Schreiben 6 টাস্ক + B1 মডুলার 65m/40m/60m মক)
  - `assets/ausbildung-interview.js` (৩০টি শীর্ষ `Vorstellungsgespräch` প্রশ্নোত্তর — Allgemein 10, Pflege 5, IT 5, Mechatronik 5, Hotelfach 5 + AI মক ইন্টারভিউয়ার প্রম্পট)
- **পাইথন অডিটর:** `goethe-institut-level/audit/verify_phase2.py` (আইটেম গণনা, প্লেব্যাক গণনা, ব্যাকরণ সিলিং ও বাংলা-জার্মান শুদ্ধতা যাচাই)।
- **ক্লাউড সিঙ্ক আপডেট:** `github-sync.js` + `sync-merge.js`-এ `trainer` স্কোর ও `Schreiben` ড্রাফট মার্জ সাপোর্ট।

### Wave 2B: A2 স্পিকিং মাইলস্টোন (১২টি পাইথন-ভেরিফায়েড মডিউল + ৭ম `স্পিকিং` ট্যাব)
- `speaking/engine/{build_inventory,verify_speaking,render_speaking}.py`-কে `--level A1|A2|B1` সাপোর্টে উন্নীত করা (A1 ১০০% অক্ষুণ্ণ রেখে)।
- `speaking/A2/source/m01.json..m12.json` (~৩৬০–৪০০ ভেরিফায়েড বাক্য, Goethe A2 Sprechen ফরম্যাটসহ) → ১২টি `.md` AI Examiner ফাইল + `assets/speaking-a2.js`।

### Wave 2C: B1 স্পিকিং মাইলস্টোন (১২টি পাইথন-ভেরিফায়েড মডিউল — অফিসিয়াল Goethe B1 Sprechen Teil 1/2/3)
- `speaking/B1/source/m01.json..m12.json` (~৩৮০–৪২০ ভেরিফায়েড আইটেম):
  - **Teil 1:** `Gemeinsam etwas planen` (যৌথ পরিকল্পনা, প্রস্তাব, আপত্তি, সমঝোতা)
  - **Teil 2:** `3-Minuten-Präsentation` (৫-ধাপ কাঠামোবদ্ধ বক্তৃতা)
  - **Teil 3:** `Rückmeldung & Nachfragen` (ফিডব্যাক ও ফলো-আপ প্রশ্নোত্তর)
- ১২টি `.md` AI Examiner ফাইল + `assets/speaking-b1.js` → B1-এর ১২ মডিউলে ৭ম `স্পিকিং` ট্যাব সক্রিয়।

### Wave 2D: পূর্ণ ইন্টিগ্রেশন, অডিট, Browser MCP ভেরিফিকেশন ও GitHub Pages লাইভ পাবলিশ
- `publish_github.py`-এ A1/A2/B1 স্পিকিং + `verify_phase2.py` + `check_goethe_coverage.py` + `audit_grammar.py` যুক্ত।
- সব স্কিল (Lesen, Hören ব্লাইন্ড-প্লেব্যাক লক ও রিভিল, Schreiben ওয়ার্ড কাউন্টার ও AI কপি, Timed Mock, Ausbildung ইন্টারভিউ, A2/B1 স্পিকিং) Browser MCP-তে যাচাই করে GitHub Pages-এ পাবলিশ।
