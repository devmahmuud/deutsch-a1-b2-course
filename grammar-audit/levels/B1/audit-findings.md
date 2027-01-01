# B1 — Automated Zero-Unexplained-Grammar Audit Findings

> **Generated:** `2027-01-01 11:49:38` · **Engine:** `grammar-audit/engine/audit_grammar.py`  
> **Summary:** ✅ `43` PASS · ❌ `0` NEVER EXPLAINED · ⚠️ `8` EARLY LEAKS · 🟡 `0` NO QUIZ · 🧹 `0` Structural Notes · 📌 `0` Open Student Discoveries

---

## 1. ❌ কখনোই ব্যাখ্যা করা হয়নি (`NEVER_EXPLAINED`)

- কোনো `NEVER_EXPLAINED` ভায়োলেশন নেই।

## 2. ⚠️ শেখানোর আগেই ব্যবহৃত হয়েছে (`EARLY_LEAK`)

| Rule ID | ব্যাকরণ পয়েন্ট | শেখানো হয় | প্রথম লিক | মোট লিক হিট | প্রস্তাবিত টিয়ার | উদাহরণ |
|:---:|:---|:---:|:---|:---:|:---:|:---|
| `G-B1-05` | obwohl, trotzdem & Genitive case (des/eines + -(e)s, trotz/wegen/während) | `B1 M05` | `M04.grammar.tip[5]` | 1 | Tier 4 | `B1 exam Schreiben Teil 3 model (~42 words): Sehr geehrter Herr Krause, seit gestern Abend funktioniert die Hei` |
| `G-B1-07` | Conjunctive adverbs (deshalb, außerdem, allerdings) | `B1 M07` | `M06.dialogue[2]` | 1 | Tier 4 | `Guten Tag! Ich möchte meinen alten Handyvertrag kündigen und außerdem eine Haftpflichtversicherung abschließen` |
| `G-B1-08` | Purpose clause 'damit' (different subjects) | `B1 M08` | `M04.dialogue[8]` | 2 | Tier 4 | `Er meinte, dass wir einen Fachmann brauchen, damit kein größerer Wasserschaden oder Schimmel entsteht.` |
| `G-B1-10` | Passive with modal verbs (muss/kann/darf + Part. II + werden) | `B1 M10` | `M03.grammar.row[4]` | 2 | Tier 2 | `Modalverb-সহ \| Die Regeln müssen beachtet werden.` |
| `G-B1-11` | Plusquamperfekt (hatte/war + Partizip II) | `B1 M11` | `M01.grammar.tip[1]` | 2 | Tier 2 | `Nachdem ich die Schule beendet hatte, begann ich eine Ausbildung.` |
| `G-B2-01` | Pronominaladverbien da(r)- / wo(r)- (dafür, darauf, daran, davon, wozu, worauf) | `B2 M01` | `M01.dialogue[6]` | 5 | Tier 3 | `Die Sprache und das Heimweh. Aber ich habe mich daran gewöhnt.` |
| `G-B2-05` | Konjunktiv I in reported speech (sei, seien, habe, könne, müsse, solle) | `B2 M05` | `M07.grammar.tip[4]` | 1 | Tier 4 | `In formal German news you will often read Konjunktiv I for neutral reporting (Die Ministerin sagte, das Gesetz` |
| `G-B2-08` | Conditionals with falls/sofern/es sei denn, verb-first conditionals & indem | `B2 M08` | `M04.dialogue[10]` | 1 | Tier 4 | `Vielen Dank! Falls ich um vierzehn Uhr noch bei der Arbeit bin, hat meine Nachbarin, der ich den Schlüssel geg` |

## 3. 🟡 ব্যাখ্যা আছে কিন্তু কুইজ নেই (`NO_QUIZ`)

- কোনো `NO_QUIZ` ভায়োলেশন নেই।

## 4. ✅ নিয়ম মেনে পাস করেছে (`PASS`)

- `G-A1-01` **Verb sein & du vs. Sie** — শেখানো হয়েছে `A1 M01` (52 হিট)
- `G-A1-02a` **Basic verb 'kommen' (ich komme, du kommst, Sie kommen)** — শেখানো হয়েছে `A1 M01` (10 হিট)
- `G-A1-02` **Regular verb conjugation (-e, -st, -t, -en)** — শেখানো হয়েছে `A1 M02` (7 হিট)
- `G-A1-03` **Articles der/die/das, haben & Nominative possessives** — শেখানো হয়েছে `A1 M03` (47 হিট)
- `G-A1-04` **Full Accusative (den/einen) & möchten** — শেখানো হয়েছে `A1 M04` (24 হিট)
- `G-A1-05a` **Plural article 'die' preview (die Eltern, zwei Kinder/Schwestern)** — শেখানো হয়েছে `A1 M03` (7 হিট)
- `G-A1-05` **Plural noun patterns & nehmen** — শেখানো হয়েছে `A1 M05` (3 হিট)
- `G-A1-06` **es gibt + Akk., kein vs. nicht** — শেখানো হয়েছে `A1 M06` (6 হিট)
- `G-A1-07` **Separable verbs & V2 word order** — শেখানো হয়েছে `A1 M07` (2 হিট)
- `G-A1-08` **Jobs (no article, -in) & arbeiten (-t stem)** — শেখানো হয়েছে `A1 M08` (2 হিট)
- `G-A1-09` **Dative after mit & zu (dem/der, zum/zur)** — শেখানো হয়েছে `A1 M09` (27 হিট)
- `G-A1-10` **Modal verbs können & müssen** — শেখানো হয়েছে `A1 M10` (27 হিট)
- `G-A1-11` **gern & vowel-change verbs (lesen/fahren/sprechen)** — শেখানো হয়েছে `A1 M11` (4 হিট)
- `G-A1-12` **Perfekt (haben/sein + Partizip II)** — শেখানো হয়েছে `A1 M12` (10 হিট)
- `G-A1-13a` **Formal Dative pronoun 'Ihnen' (Was fehlt Ihnen?)** — শেখানো হয়েছে `A1 M10` (4 হিট)
- `G-A1-13` **Accusative & Dative personal pronouns (mich/mir/ihn/ihm/euch/ihnen)** — শেখানো হয়েছে `A1 M13` (15 হিট)
- `G-A1-14` **war, hatte & wollen** — শেখানো হয়েছে `A1 M14` (37 হিট)
- `G-A1-15a` **Polite Sie-Imperative (Verb + Sie + bitte)** — শেখানো হয়েছে `A1 M08` (1 হিট)
- `G-A1-15` **Full Imperative (Sie/du/ihr) & dürfen** — শেখানো হয়েছে `A1 M15` (5 হিট)
- `G-A1-16` **Ordinal numbers, dates & und/aber/oder/denn** — শেখানো হয়েছে `A1 M16` (1 হিট)
- `G-M-01` **Accusative prepositions (für, ohne, gegen, durch)** — শেখানো হয়েছে `A1 M04` (28 হিট)
- `G-M-02` **Dative prepositions beyond mit/zu (seit, bei, von, ab) & Dative plural -n** — শেখানো হয়েছে `A1 M08` (15 হিট)
- `G-M-03` **Possessive article declension in Accusative & Dative (meinen/Ihren/meinem/Ihrem)** — শেখানো হয়েছে `A1 M04` (18 হিট)
- `G-M-04` **Indefinite pronoun 'man'** — শেখানো হয়েছে `A1 M15` (14 হিট)
- `G-M-05` **Interrogative article 'welch-' (welcher/welche/welches/welchem/welchen)** — শেখানো হয়েছে `A1 M13` (1 হিট)
- `G-M-06` **Demonstrative article 'dies-' (dieser/diese/dieses/diesen/diesem)** — শেখানো হয়েছে `A1 M13` (2 হিট)
- `G-A2-01` **Perfekt review & weil clauses** — শেখানো হয়েছে `A2 M01` (8 হিট)
- `G-A2-02` **Two-way prepositions (Wechselpräpositionen)** — শেখানো হয়েছে `A2 M02` (6 হিট)
- `G-A2-03` **dass clauses & past modals (konnte/musste/wollte/durfte/sollte)** — শেখানো হয়েছে `A2 M03` (30 হিট)
- `G-A2-04` **sollen & reflexive verbs (sich fühlen/ausruhen/erkälten)** — শেখানো হয়েছে `A2 M04` (16 হিট)
- `G-A2-05` **Comparative & superlative (als / so...wie / am -sten)** — শেখানো হয়েছে `A2 M05` (15 হিট)
- `G-A2-06` **wenn clauses (condition / repeated time)** — শেখানো হয়েছে `A2 M06` (5 হিট)
- `G-A2-07` **Adjective endings after ein & der** — শেখানো হয়েছে `A2 M07` (11 হিট)
- `G-A2-08` **um … zu & infinitive with zu** — শেখানো হয়েছে `A2 M08` (10 হিট)
- `G-A2-09` **Indirect questions & Dative verbs (helfen/danken/antworten/gehören/passen)** — শেখানো হয়েছে `A2 M09` (1 হিট)
- `G-A2-10` **Present Passive (werden + Partizip II) & Relative clauses** — শেখানো হয়েছে `A2 M10` (3 হিট)
- `G-A2-11` **als (past 1x), wenn (past repeated), ob** — শেখানো হয়েছে `A2 M11` (1 হিট)
- `G-A2-12` **Future (werden + Inf.) & Konjunktiv II (würde/hätte/wäre/könnte)** — শেখানো হয়েছে `A2 M12` (8 হিট)
- `G-B1-01` **Präteritum of regular & strong non-modal verbs & nachdem/bevor** — শেখানো হয়েছে `B1 M01` (24 হিট)
- `G-B1-03` **Past Passive (wurde + Partizip II)** — শেখানো হয়েছে `B1 M03` (4 হিট)
- `G-B1-04` **Relative clauses with prepositions & Genitive/Dative plural (denen/dessen/deren)** — শেখানো হয়েছে `B1 M04` (10 হিট)
- `G-B1-06` **je … desto & n-declension (den/dem/des Kunden/Experten)** — শেখানো হয়েছে `B1 M06` (19 হিট)
- `G-B1-09` **Two-part connectors (nicht nur…sondern auch, sowohl…als auch, weder…noch, zwar…aber)** — শেখানো হয়েছে `B1 M09` (20 হিট)

## 5. 🧹 স্ট্রাকচারাল হাইজিন নোট (UI/UX ও বাংলা প্যারিটি)

- কোনো স্ট্রাকচারাল ঘাটতি নেই।

## 6. 📌 শিক্ষার্থীর ওপেন ডিসকভারি (`student-discoveries.jsonl`)

- বর্তমানে কোনো ওপেন ডিসকভারি নেই।
