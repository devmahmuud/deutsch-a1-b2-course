# Phase 1 Repair Blueprint — `Deutsch A1` (`courses/a1.js`)

> **ভিত্তি:** `grammar-audit/levels/A1/audit-findings.md` + স্টুডেন্ট-আই ডিপ লিঙ্গুইস্টিক রিভিউ  
> **মূল নীতি:** Zero Unexplained Grammar (প্রতিটি ব্যবহৃত ব্যাকরণ, প্রিপজিশন ও সর্বনামের স্পষ্ট ব্যাখ্যা + উদাহরণ + কুইজ + প্রয়োজনীয় ফ্ল্যাশকার্ড)  
> **স্ট্যাটাস:** ✅ **Phase 1 সম্পন্ন ও ভেরিফাইড (2027-01-01)** — `A1`: `PASS=29`, `NEVER_EXPLAINED=0`, `EARLY_LEAKS=0`, `NO_QUIZ=0`, `HYGIENE=0` (মূল `A1/raw/` সম্পূর্ণ অক্ষত)।

---

## ১. ❌ ৬টি `NEVER_EXPLAINED` ব্যাকরণ (সর্বোচ্চ অগ্রাধিকার — এগুলো A1-এ ঠিক হলে A2, B1, B2-এর ফাউন্ডেশনও পরিষ্কার হবে!)

| Rule ID | অপরিচিত ব্যাকরণ | প্রথম উপস্থিতি | টিয়ার ও সুনির্দিষ্ট সমাধান |
|:---:|:---|:---|:---|
| `G-M-03` | **Possessive Akkusativ/Dativ (`meinen/Ihren/meinem`)** | `M08.dlg[7]` (`Ihren Lebenslauf`) | **Tier 2 (`M04` ও `M09`):** `M04` (Akkusativ)-এ `ein → einen`-এর সাথেই `mein → meinen, Ihr → Ihren` টেবিল সারি + টিপ + ১টি কুইজ; `M09` (Dativ)-এ `meinem/meiner/Ihrem` নোট। |
| `G-M-02` | **Dativ প্রিপজিশন (`seit, bei, von, aus, nach`) ও Plural Dativ `-n`** | `M08.dlg[4]` (`Seit sechs Jahren`) | **Tier 3 (`M09` + `M08` টিপ):** `M08`-এ `seit/bei` মাইক্রো-নোট, আর `M09` (`Dative` মডিউল)-এ `mit, zu, aus, bei, nach, seit, von` + `einem/einer` + বহুবচন `-n` (`seit zwei Tagen / sechs Jahren`) পূর্ণ টেবিল + `vocab[]` + কুইজ! |
| `G-M-01` | **Akkusativ প্রিপজিশন (`für, ohne, gegen, durch`)** | `M10.dlg[7]` (`für Ihren Arbeitgeber`) | **Tier 3 (`M04` বা `M10`):** `M04` (Akkusativ)-এ মূল ব্রিজ হিসেবে বা `M10`-এ স্পষ্ট মিনি-টেবিল (`für, ohne, gegen, durch + Akkusativ`) + `vocab[]` (ফ্ল্যাশকার্ড) + ২টি কুইজ। |
| `G-M-05` | **প্রশ্নবোধক `welch-` (`welcher/welche/welches`)** | `M13.dlg[3]` (`Welche Größe…?`) | **Tier 3 (`M13`):** `M13` (পোশাক/রং)-এ `welcher/welche/welches` মিনি-টেবিল + `vocab[]` + ১–২টি কুইজ। |
| `G-M-06` | **Demonstrative `dies-` (`dieser/diese/dieses`)** | `M15.dlg[4]` (`dieses Formular`) | **Tier 3 (`M13` বা `M15`):** `welch-`-এর সাথেই `dieser/diese/dieses` (একই প্রত্যয় `-er/-e/-es/-en`!) শেখানো + `vocab[]` + কুইজ। |
| `G-M-04` | **সর্বনাম `man`** | `M15.tip[1]` (`Hier darf man nicht rauchen`) | **Tier 3 (`M15`):** `M15` (`dürfen` ও সাইনবোর্ড)-এ `man + 3rd person singular` স্পষ্ট ব্যাখ্যা + `vocab[]` + ১–২টি কুইজ। |

---

## ২. ⚠️ ৯টি `EARLY_LEAK` (সময়ের আগে ব্যবহৃত ব্যাকরণ) সমাধান

| Rule ID | ব্যাকরণ | প্রথম লিক | সমাধান কৌশল |
|:---:|:---|:---|:---|
| `G-A1-02` | `kommen` (নিয়মিত ক্রিয়া) | `M01.vocab[10]` (`Ich komme aus…`) | **Tier 1 (`M01`):** `M01` টিপসে ১ লাইনের মাইক্রো-নোট (*“আমি = `-e` (komme), আপনি = `-en` (kommen); পূর্ণ নিয়ম ধাপ ২-এ”*)। |
| `G-A1-03` | `mein` (Possessive) | `M01.quiz[3]` (`Du ___ mein Freund.`) | **Tier 1 (`M01`):** `M01` টিপে মাইক্রো-নোট অথবা `M01` কুইজ ৩-কে `Du ___ aus Dhaka.`-এ রাখা। |
| `G-A1-04` | Akkusativ (`einen Bruder/Sohn`) | `M03.dlg[2]` ও `quiz[5]` | **Tier 1 (`M03`):** `haben`-এর পর `ein → einen` মাইক্রো-প্রিভিউ নোট (পূর্ণ Akkusativ ধাপ ৪-এ)। |
| `G-A1-05` | Plural (`Schwestern`, `Kinder`) | `M03.dlg[2]` ও `tip[3]` | **Tier 1 (`M03`):** ২-লাইনের Plural মাইক্রো-নোট (পূর্ণ বহুবচন ধাপ ৫-এ)। |
| `G-A1-11` | Vowel-change `fährt` | `M09.quiz[5]` (`Sie fährt mit…`) | **Tier 1/4 (`M09`):** `M09` টিপে `fahren → er/sie fährt` মাইক্রো-নোট অথবা `Wir fahren mit ___ U-Bahn.` করা। |
| `G-A1-13` | `uns / Ihnen` (Dativ pronouns) | `M08.dlg[7]`, `M10.vocab[17]` | **Tier 1 (`M08`/`M10`):** স্পষ্ট মাইক্রো-নোট (`Ihnen` = আপনাকে, `uns` = আমাদের; পূর্ণ টেবিল ধাপ ১৩-এ)। |
| `G-A1-15` | `Sie`-Imperative (`Schicken Sie`, `Gehen Sie`) | `M08.dlg[7]`, `M09.dlg[2]` | **Tier 1 (`M08`/`M09`):** `M08` টিপে ১-লাইনের `Sie`-অনুরোধ সূত্র (*Verb + Sie + bitte!* — পূর্ণ অনুজ্ঞা ধাপ ১৫-এ)। |
| `G-A1-16` | Ordinals (`zweite`, `am ersten Mai`) | `M09.dlg[2]`, `M12.tip[2]` | **Tier 1 (`M09`/`M12`):** ছোট মাইক্রো-নোট (`erste/zweite` = প্রথম/দ্বিতীয়; পূর্ণ নিয়ম ধাপ ১৬-এ)। |
| `G-A2-04` | Reflexive `mich anmelden` | `M15.dlg[1]` (`Ich möchte mich anmelden`) | **Tier 1 (`M15`):** `M15` টিপসে `sich anmelden` (নিবন্ধন করা — `ich → mich`) স্পষ্ট ব্যাখ্যা + ১টি কুইজ। |

---

## ৩. 🧹 A1-এর স্ট্রাকচারাল ও ডিপ লিঙ্গুইস্টিক রিপেয়ার (স্টুডেন্ট-আই রিভিউ থেকে প্রাপ্ত)

1. **১৬/১৬ মডিউলের ফাঁকা বাংলা ব্যাকরণ শিরোনাম (`grammar.title[1]`) পূরণ করা** এবং প্রতি মডিউলে ২টি করে বাংলা+ইংরেজি `guide[]` টিপস যুক্ত করা।
2. **অসম্পূর্ণ গ্রামার টেবিল পূর্ণ করা:** `M03` (পূর্ণ Possessive + `euer → eure`), `M08` (`sie/Sie arbeiten`), `M11` (`ihr` ও `sie/Sie`), `M13` (`ihr → euch` ও বহুবচন `sie → ihnen`), `M15` (`ihr dürft` ও `ihr`-imperative)।
3. **ভাষাগত ত্রুটি সংশোধন:** `M04` অগণনীয় `eine Milch` → সঠিক `ein Glas Milch` / `einen Kaffee`, `M01/M09` *"You're welcome"* বাংলা `স্বাগতম` → `কোনো ব্যাপার না / ধন্যবাদের কিছু নেই`, `M05` `€3,20` → `3,20 €`, `M02` A–Z বর্ণমালা সংযোজন, এবং `sounds[0]` `ä` উদাহরণ (`Käse` → হ্রস্ব `ä` `Äpfel` বা দীর্ঘ ব্যাখ্যা স্পষ্ট করা)।

---

## ৪. ভেরিফিকেশন গেট (Phase 1 শেষ হলে)
- `python3 grammar-audit/engine/audit_grammar.py` → `A1`: **`NEVER_EXPLAINED = 0`**, **`EARLY_LEAKS = 0`**, **`NO_QUIZ = 0`**, **`HYGIENE = 0`**।
- `python3 grammar-audit/engine/build_bundle.py` → `index.html` রিবিল্ড ও স্মোক টেস্ট পাস।
