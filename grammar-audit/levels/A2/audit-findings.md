# A2 — Automated Zero-Unexplained-Grammar Audit Findings

> **Generated:** `2027-01-01 11:42:17` · **Engine:** `grammar-audit/engine/audit_grammar.py`  
> **Summary:** ✅ `30` PASS · ❌ `1` NEVER EXPLAINED · ⚠️ `9` EARLY LEAKS · 🟡 `0` NO QUIZ · 🧹 `0` Structural Notes · 📌 `0` Open Student Discoveries

---

## 1. ❌ কখনোই ব্যাখ্যা করা হয়নি (`NEVER_EXPLAINED`)

| Rule ID | ব্যাকরণ পয়েন্ট | মোট হিট | প্রথম উপস্থিতি | প্রস্তাবিত টিয়ার | উদাহরণ |
|:---:|:---|:---:|:---|:---:|:---|
| `G-M-07` | Causative 'lassen + Infinitiv' (lasse übersetzen / reparieren) | 1 | `M08.dialogue[4]` | Tier 4 | `Ich habe das Abitur-Äquivalent mit guten Noten. Jetzt lasse ich meine Zeugnisse übersetzen, um die Anerkennung` |

## 2. ⚠️ শেখানোর আগেই ব্যবহৃত হয়েছে (`EARLY_LEAK`)

| Rule ID | ব্যাকরণ পয়েন্ট | শেখানো হয় | প্রথম লিক | মোট লিক হিট | প্রস্তাবিত টিয়ার | উদাহরণ |
|:---:|:---|:---:|:---|:---:|:---:|:---|
| `G-A2-05` | Comparative & superlative (als / so...wie / am -sten) | `A2 M05` | `M02.dialogue[6]` | 3 | Tier 2 | `Ja, sie steht am besten neben dem Kühlschrank.` |
| `G-A2-06` | wenn clauses (condition / repeated time) | `A2 M06` | `M04.dialogue[10]` | 1 | Tier 2 | `Vielen Dank, Herr Doktor! Wenn es nicht besser wird, melde ich mich wieder in der Sprechstunde an.` |
| `G-A2-07` | Adjective endings after ein & der | `A2 M07` | `M04.dialogue[2]` | 7 | Tier 2 | `Guten Tag, Herr Doktor! Ich fühle mich seit zwei Tagen sehr schwach und habe starken Husten und Schnupfen.` |
| `G-A2-11` | als (past 1x), wenn (past repeated), ob | `A2 M11` | `M03.quiz[3].q` | 1 | Tier 2 | `Als Kind ___ er gut schwimmen.` |
| `G-A2-12` | Future (werden + Inf.) & Konjunktiv II (würde/hätte/wäre/könnte) | `A2 M12` | `M05.dialogue[6]` | 1 | Tier 2 | `Ich würde lieber ein anderes Modell nehmen. Welcher Kopfhörer hat die beste Qualität?` |
| `G-B1-01` | Präteritum of regular & strong non-modal verbs & nachdem/bevor | `B1 M01` | `M11.grammar.row[1]` | 6 | Tier 4 | `als (অতীতে ১ বার) \| অতীতে একবার বা একটি নির্দিষ্ট সময়ে \| Als ich Kind war, wohnten wir in Rajshahi.` |
| `G-B1-05` | obwohl, trotzdem & Genitive case (des/eines + -(e)s, trotz/wegen/während) | `B1 M05` | `M07.quiz[6].q` | 1 | Tier 4 | `Am Ende des Essens sagt der Gast zum Kellner:` |
| `G-B2-01` | Pronominaladverbien da(r)- / wo(r)- (dafür, darauf, daran, davon, wozu, worauf) | `B2 M01` | `M03.dialogue[5]` | 4 | Tier 3 | `Ich weiß. Dafür können Sie am Freitag früher Feierabend machen.` |
| `G-B2-08` | Conditionals with falls/sofern/es sei denn, verb-first conditionals & indem | `B2 M08` | `M09.dialogue[9]` | 1 | Tier 4 | `Ja, natürlich. Falls Sie später noch Fragen haben, rufen Sie mich unter der Durchwahl 14 an oder schreiben Sie` |

## 3. 🟡 ব্যাখ্যা আছে কিন্তু কুইজ নেই (`NO_QUIZ`)

- কোনো `NO_QUIZ` ভায়োলেশন নেই।

## 4. ✅ নিয়ম মেনে পাস করেছে (`PASS`)

- `G-A1-01` **Verb sein & du vs. Sie** — শেখানো হয়েছে `A1 M01` (52 হিট)
- `G-A1-02a` **Basic verb 'kommen' (ich komme, du kommst, Sie kommen)** — শেখানো হয়েছে `A1 M01` (12 হিট)
- `G-A1-02` **Regular verb conjugation (-e, -st, -t, -en)** — শেখানো হয়েছে `A1 M02` (7 হিট)
- `G-A1-03` **Articles der/die/das, haben & Nominative possessives** — শেখানো হয়েছে `A1 M03` (61 হিট)
- `G-A1-04` **Full Accusative (den/einen) & möchten** — শেখানো হয়েছে `A1 M04` (26 হিট)
- `G-A1-05a` **Plural article 'die' preview (die Eltern, zwei Kinder/Schwestern)** — শেখানো হয়েছে `A1 M03` (1 হিট)
- `G-A1-05` **Plural noun patterns & nehmen** — শেখানো হয়েছে `A1 M05` (8 হিট)
- `G-A1-06` **es gibt + Akk., kein vs. nicht** — শেখানো হয়েছে `A1 M06` (8 হিট)
- `G-A1-09` **Dative after mit & zu (dem/der, zum/zur)** — শেখানো হয়েছে `A1 M09` (20 হিট)
- `G-A1-10` **Modal verbs können & müssen** — শেখানো হয়েছে `A1 M10` (15 হিট)
- `G-A1-11` **gern & vowel-change verbs (lesen/fahren/sprechen)** — শেখানো হয়েছে `A1 M11` (2 হিট)
- `G-A1-12` **Perfekt (haben/sein + Partizip II)** — শেখানো হয়েছে `A1 M12` (7 হিট)
- `G-A1-13a` **Formal Dative pronoun 'Ihnen' (Was fehlt Ihnen?)** — শেখানো হয়েছে `A1 M10` (14 হিট)
- `G-A1-13` **Accusative & Dative personal pronouns (mich/mir/ihn/ihm/euch/ihnen)** — শেখানো হয়েছে `A1 M13` (28 হিট)
- `G-A1-14` **war, hatte & wollen** — শেখানো হয়েছে `A1 M14` (13 হিট)
- `G-A1-15` **Full Imperative (Sie/du/ihr) & dürfen** — শেখানো হয়েছে `A1 M15` (3 হিট)
- `G-A1-15b` **Reflexive 'sich anmelden' (ich möchte mich anmelden)** — শেখানো হয়েছে `A1 M15` (2 হিট)
- `G-A1-16` **Ordinal numbers, dates & und/aber/oder/denn** — শেখানো হয়েছে `A1 M16` (1 হিট)
- `G-M-01` **Accusative prepositions (für, ohne, gegen, durch)** — শেখানো হয়েছে `A1 M04` (14 হিট)
- `G-M-02` **Dative prepositions beyond mit/zu (seit, bei, von, ab) & Dative plural -n** — শেখানো হয়েছে `A1 M08` (9 হিট)
- `G-M-03` **Possessive article declension in Accusative & Dative (meinen/Ihren/meinem/Ihrem)** — শেখানো হয়েছে `A1 M04` (3 হিট)
- `G-M-05` **Interrogative article 'welch-' (welcher/welche/welches/welchem/welchen)** — শেখানো হয়েছে `A1 M13` (5 হিট)
- `G-M-06` **Demonstrative article 'dies-' (dieser/diese/dieses/diesen/diesem)** — শেখানো হয়েছে `A1 M13` (8 হিট)
- `G-A2-01` **Perfekt review & weil clauses** — শেখানো হয়েছে `A2 M01` (18 হিট)
- `G-A2-02` **Two-way prepositions (Wechselpräpositionen)** — শেখানো হয়েছে `A2 M02` (8 হিট)
- `G-A2-03` **dass clauses & past modals (konnte/musste/wollte/durfte/sollte)** — শেখানো হয়েছে `A2 M03` (22 হিট)
- `G-A2-04` **sollen & reflexive verbs (sich fühlen/ausruhen/erkälten)** — শেখানো হয়েছে `A2 M04` (31 হিট)
- `G-A2-08` **um … zu & infinitive with zu** — শেখানো হয়েছে `A2 M08` (12 হিট)
- `G-A2-09` **Indirect questions & Dative verbs (helfen/danken/antworten/gehören/passen)** — শেখানো হয়েছে `A2 M09` (12 হিট)
- `G-A2-10` **Present Passive (werden + Partizip II) & Relative clauses** — শেখানো হয়েছে `A2 M10` (12 হিট)

## 5. 🧹 স্ট্রাকচারাল হাইজিন নোট (UI/UX ও বাংলা প্যারিটি)

- কোনো স্ট্রাকচারাল ঘাটতি নেই।

## 6. 📌 শিক্ষার্থীর ওপেন ডিসকভারি (`student-discoveries.jsonl`)

- বর্তমানে কোনো ওপেন ডিসকভারি নেই।
