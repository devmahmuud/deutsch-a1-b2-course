# Goethe-Institut Level Standard (A1–B1) — Ausbildung Master Hub

এই ফোল্ডারটি আমাদের **Deutsch A1–B1 (Ausbildung টার্গেট)** প্ল্যাটফর্মের জন্য **আন্তর্জাতিক মানদণ্ডের (Goethe-Institut / ÖSD / Universität Freiburg / Profile Deutsch)** একমাত্র প্রামাণ্য রেফারেন্স ও অডিট কেন্দ্র।

---

## ১. মূল কৌশলগত সিদ্ধান্ত (Strategic Scope)

1. **মূল লক্ষ্য = Goethe-Institut A1 থেকে B1 (Ausbildung প্রস্তুতি):**
   - জার্মানিতে **Ausbildung ভিসা ও পেশাগত প্রশিক্ষণের** ন্যূনতম ও প্রধান ভাষাগত মানদণ্ড হলো **Goethe-Zertifikat B1** (প্রতিটি মডিউলে আলাদাভাবে ≥ ৬০%)।
   - আমাদের প্রজেক্টে থাকা `B2` কোর্সটি অতিরিক্ত বোনাস হিসেবে অক্ষুণ্ণ থাকবে, কিন্তু আমাদের প্রধান গুণগত লক্ষ্য ও শতভাগ সমতা যাচাইয়ের মানদণ্ড হলো **Goethe A1 + A2 + B1**।
2. **লেভেল-প্লেসমেন্টের নমনীয়তা (Cross-Level Placement Rule):**
   - Goethe-Institut-এ যে ব্যাকরণটি `B1`-এ আছে, তা আমাদের প্রজেক্টে `A2`-এ থাকতে পারে (অথবা `A2`-এর কোনো বিষয় `A1`/`B1`-এ থাকতে পারে)—এতে কোনো সমস্যা নেই।
   - **চূড়ান্ত শর্ত:** Goethe-Institut-এর **A1–B1 স্তরের ১১৫টি ক্যানোনিকাল ব্যাকরণ ইউনিটের (v2.0.0, স্বাধীন অডিটে যাচাইকৃত) একটিও যেন আমাদের A1–B1 কোর্স থেকে বাদ না পড়ে**, এবং কোনো ব্যাকরণ যেন আগে না শিখিয়ে পরবর্তী সংলাপ/কুইজে ঢুকে না পড়ে (`grammar-self-containment-rule`)।
3. **ভাষা নীতি (`Deutsch + বাংলা`):**
   - কোর্সের সকল ব্যাখ্যা, টেবিল, উদাহরণ ও UI সম্পূর্ণ **জার্মান + বাংলা** থাকবে (ইংরেজি ব্যাখ্যা নয়)।

---

## ২. ফোল্ডার কাঠামো (Folder Architecture)

| পথ | ভূমিকা |
|---|---|
| [`MASTER-PLAN.md`](./MASTER-PLAN.md) | বিশ্বমানের ধাপে ধাপে রোডম্যাপ: Phase 0 (ছোট ফিক্স + ক্যাটালগ) → Phase 1 (১০০% Goethe A1–B1 ব্যাকরণ পূরণ ও জিরো-লিক অডিট) → Phase 2 (Ausbildung ৪-স্কিল: Lesen, Hören, Schreiben, A2/B1 Sprechen, Timed Mock Exam) |
| [`sources/goethe-official-references.md`](./sources/goethe-official-references.md) | Goethe-Institut অফিসিয়াল হ্যান্ডবুক, Profile Deutsch, এবং **A1 / A2 / B1-এর সঠিক পরীক্ষার সময়, অংশ ও অডিও প্লেব্যাক নিয়ম** |
| [`catalog/goethe-a1-b1-master-matrix.json`](./catalog/goethe-a1-b1-master-matrix.json) | মেশিন-রিডেবল মাস্টার ডেটাবেস (v2.0.0) — **মোট ১১৫টি Goethe A1–B1 ব্যাকরণ ইউনিট** (`GA1-01..34`, `GA2-01..33`, `GB1-01..48`; `112 core_active` + `3 rezeptiv_b1_plus`) |
| [`catalog/goethe-a1-grammar.md`](./catalog/goethe-a1-grammar.md) | Goethe-Zertifikat A1 (*Start Deutsch 1*) — ৩৪টি ব্যাকরণ ইউনিটের বিস্তারিত তালিকা, উৎস, ব্যবহারিক পরিস্থিতি ও বর্তমান অবস্থা |
| [`catalog/goethe-a2-grammar.md`](./catalog/goethe-a2-grammar.md) | Goethe-Zertifikat A2 — ৩৩টি ব্যাকরণ ইউনিটের বিস্তারিত তালিকা, উৎস, ব্যবহারিক পরিস্থিতি ও বর্তমান অবস্থা |
| [`catalog/goethe-b1-grammar.md`](./catalog/goethe-b1-grammar.md) | Goethe-Zertifikat B1 — ৪৮টি ব্যাকরণ ইউনিটের বিস্তারিত তালিকা, উৎস, ব্যবহারিক পরিস্থিতি ও বর্তমান অবস্থা |
| [`audit/check_goethe_coverage.py`](./audit/check_goethe_coverage.py) | স্বয়ংক্রিয় পাইথন অডিটর — মাস্টার ম্যাট্রিক্সকে `courses/a1.js`, `a2.js`, `b1.js`, `b2.js` ও `grammar-registry.json`-এর সাথে মিলিয়ে লাইভ গ্যাপ রিপোর্ট ও Markdown ক্যাটালগ তৈরি করে |
| [`audit/coverage-gap-report.md`](./audit/coverage-gap-report.md) | সর্বশেষ অটো-জেনারেটেড গাণিতিক গ্যাপ রিপোর্ট (কত % কভার, কোনগুলো `MISSING`, কোনগুলো `IN_B2_ONLY`, কোনগুলো `PARTIAL`) |

---

## ৩. রিচেক ও ভেরিফিকেশন প্রোটোকল (How to Audit & Re-check)

যেকোনো সময় (অথবা অন্য কোনো AI / শিক্ষকের মাধ্যমে) যাচাই করতে:

1. **ক্যাটালগ যাচাই (Completeness Check):**
   - `catalog/goethe-a1-grammar.md`, `goethe-a2-grammar.md`, `goethe-b1-grammar.md` দেখে যাচাই করুন Goethe-Institut A1–B1-এর কোনো ব্যাকরণ বাদ পড়েছে কি না।
   - কোনো নতুন মাইক্রো-টপিক পাওয়া গেলে সেটিকে `catalog/goethe-a1-b1-master-matrix.json`-এ যোগ করে নিচের কমান্ড চালান:
2. **অটোমেটেড কভারেজ ও রিপোর্ট জেনারেশন:**
   ```bash
   python3 goethe-institut-level/audit/check_goethe_coverage.py
   ```
3. **কোর্সের ইন্টারনাল জিরো-লিক অডিট (আগে শেখানো হয়েছে কি না):**
   ```bash
   python3 grammar-audit/engine/audit_grammar.py
   ```
