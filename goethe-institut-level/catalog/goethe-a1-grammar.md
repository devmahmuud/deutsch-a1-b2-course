# Goethe-Zertifikat A1 (*Start Deutsch 1*) — সম্পূর্ণ ব্যাকরণ ক্যাটালগ (34টি ইউনিট)

> **স্তরের সারসংক্ষেপ:** প্রথম স্তর — মৌলিক দৈনন্দিন যোগাযোগ  
> **বর্তমান প্রজেক্ট কভারেজ:** ✅ পূর্ণ কভার `11/34` · ⚠️ আংশিক `18` · 🟠 শুধু B2-তে `0` · ❌ অনুপস্থিত `5`  
> **উৎস:** `catalog/goethe-a1-b1-master-matrix.json` থেকে স্বয়ংক্রিয়ভাবে জেনারেটেড (`check_goethe_coverage.py`)

---

## দ্রুত সূচিপত্র (Quick Index)

| ID | ডোমেইন | জার্মান ব্যাকরণ বিষয় | বাংলা নাম | বর্তমান মডিউল | অবস্থা | টার্গেট মডিউল |
|---|---|---|---|---|---|---|
| `GA1-01` | Verben & Tempora | **Verbkonjugation im Präsens (regelmäßige Verben & Stammbesonderheiten)** | বর্তমান কালে নিয়মিত ক্রিয়ার রূপান্তর (Präsens) | `A1 M02`, `A1 M08` | ⚠️ আংশিক (A1–B1) | `A1 M02` |
| `GA1-02` | Verben & Tempora | **Unregelmäßige Verben mit Vokalwechsel im Präsens** | বর্তমান কালে স্বরবর্ণ পরিবর্তনশীল অনিয়মিত ক্রিয়া | `A1 M04`, `A1 M05`, `A1 M11` | ⚠️ আংশিক (A1–B1) | `A1 M04` |
| `GA1-03` | Verben & Tempora | **Hilfsverben sein & haben im Präsens; Anrede du vs. Sie** | sein ও haben ক্রিয়া এবং du বনাম Sie সম্বোধন | `A1 M01`, `A1 M03` | ✅ কভার আছে (A1–B1) | `A1 M01` |
| `GA1-04` | Verben & Tempora | **Trennbare und untrennbare Verben im Präsens (Satzklammer)** | বিচ্ছিন্ন (trennbar) ও অবিচ্ছিন্ন (untrennbar) ক্রিয়া | `A1 M07`, `A1 M12` | ⚠️ আংশিক (A1–B1) | `A1 M07` |
| `GA1-05` | Verben & Tempora | **Modalverben im Präsens (können, müssen, wollen, dürfen, sollen, mögen + möchten), Verneinung & Ellipse** | ৬টি Modalverb (können, müssen, wollen, dürfen, sollen, mögen + möchten), নিষেধ বনাম অপ্রয়োজনীয়তা ও Ellipse | `A1 M04`, `A1 M10`, `A1 M14`, `A1 M15`, `A2 M04` | ⚠️ আংশিক (A1–B1) | `A1 M10` |
| `GA1-06` | Verben & Tempora | **Perfekt mit haben und sein (gesprochene Vergangenheit)** | Perfekt — কথ্য অতীত কাল (haben ও sein সহ) | `A1 M12`, `A2 M01` | ⚠️ আংশিক (A1–B1) | `A1 M12` |
| `GA1-07` | Verben & Tempora | **Präteritum von sein (war) und haben (hatte)** | sein ও haben-এর সরল অতীত (war, hatte) | `A1 M14` | ✅ কভার আছে (A1–B1) | `A1 M14` |
| `GA1-08` | Modus | **Imperativ (du, ihr, Sie)** | অনুজ্ঞা বা নির্দেশসূচক রূপ (Imperativ) | `A1 M08`, `A1 M09`, `A1 M15` | ⚠️ আংশিক (A1–B1) | `A1 M15` |
| `GA1-09` | Nomen & Artikel | **Nomen: Genus (der/die/das), Großschreibung, Pluralbildung & weibliche Berufsform -in** | বিশেষ্যের লিঙ্গ, বড় হাতের অক্ষর, বহুবচন ও স্ত্রীলিঙ্গ -in | `A1 M03`, `A1 M05`, `A1 M08` | ⚠️ আংশিক (A1–B1) | `A1 M05` |
| `GA1-10` | Nomen & Artikel | **Bestimmter, unbestimmter, Negativ- & Nullartikel (Nominativ)** | নির্দিষ্ট, অনির্দিষ্ট, নেতিবাচক ও শূন্য আর্টিকেল | `A1 M03`, `A1 M04`, `A1 M06`, `A1 M08` | ⚠️ আংশিক (A1–B1) | `A1 M03` |
| `GA1-11` | Kasus | **Nominativ und Akkusativ + es gibt + Akkusativ** | কর্তৃকারক (Nominativ), কর্মকারক (Akkusativ) ও es gibt | `A1 M03`, `A1 M04`, `A1 M06` | ✅ কভার আছে (A1–B1) | `A1 M04` |
| `GA1-12` | Kasus | **Dativ (Grundlagen: Artikel & häufigste Dativverben)** | সম্প্রদান কারক (Dativ) — আর্টিকেল ও প্রাথমিক Dativ ক্রিয়া | `A1 M09`, `A1 M10`, `A1 M13`, `A2 M09` | ⚠️ আংশিক (A1–B1) | `A1 M09` |
| `GA1-13` | Pronomen | **Personalpronomen im Nominativ, Akkusativ und Dativ** | ব্যক্তিবাচক সর্বনাম — Nominativ, Akkusativ ও Dativ রূপ | `A1 M01`, `A1 M13`, `A2 M09` | ✅ কভার আছে (A1–B1) | `A1 M13` |
| `GA1-14` | Pronomen | **Possessivartikel (mein, dein, sein, ihr, unser, euer, ihr/Ihr) in Nom./Akk./Dat.** | অধিকারসূচক আর্টিকেল (Possessivartikel) | `A1 M03`, `A1 M04`, `A1 M09` | ✅ কভার আছে (A1–B1) | `A1 M03` |
| `GA1-15` | Pronomen | **Demonstrativ- & Frageartikel: dieser / diese / dieses & welcher / welche / welches** | নির্দেশক ও প্রশ্নবাচক আর্টিকেল (dies- এবং welch-) | `A1 M13` | ✅ কভার আছে (A1–B1) | `A1 M13` |
| `GA1-16` | Pronomen | **Indefinitpronomen (Basis A1): man, etwas, nichts, alle, jeder & unpersönliches es** | অনির্দিষ্ট সর্বনাম (man, etwas, nichts, alle, jeder) ও অকর্তৃবাচক es | `A1 M06`, `A1 M11`, `A1 M15` | ⚠️ আংশিক (A1–B1) | `A1 M15` |
| `GA1-17` | Präpositionen | **Präpositionen mit Akkusativ (für, ohne, gegen, um, durch, bis)** | Akkusativ প্রিপজিশন (für, ohne, gegen, um, durch, bis) | `A1 M04` | ✅ কভার আছে (A1–B1) | `A1 M04` |
| `GA1-18` | Präpositionen | **Präpositionen mit Dativ (aus, bei, mit, nach, seit, von, zu) & Verschmelzungen** | Dativ প্রিপজিশন (aus, bei, mit, nach, seit, von, zu) ও সংযুক্ত রূপ | `A1 M08`, `A1 M09` | ⚠️ আংশিক (A1–B1) | `A1 M09` |
| `GA1-19` | Präpositionen | **Lokale Präpositionen (Grundstufe Wo? / Wohin? / Woher?) & Länder mit Artikel** | স্থানবাচক প্রিপজিশন (মৌলিক স্তর) ও আর্টিকেলযুক্ত দেশ | `A1 M09`, `A1 M14` | ⚠️ আংশিক (A1–B1) | `A1 M14` |
| `GA1-20` | Präpositionen | **Temporale Präpositionen (Basis A1): um, am, im, von … bis, ab, vor, nach, seit** | সময়বাচক প্রিপজিশন (মৌলিক A1) | `A1 M07`, `A1 M09`, `A1 M12`, `A1 M16` | ⚠️ আংশিক (A1–B1) | `A1 M07` |
| `GA1-21` | Syntax & Topologie | **Aussagesatz (Verb Position 2) und Inversion (Vorfeld)** | বিবৃতিমূলক বাক্যে ২য় স্থানে ক্রিয়া ও Vorfeld ইনভার্শন | `A1 M07` | ✅ কভার আছে (A1–B1) | `A1 M07` |
| `GA1-22` | Syntax & Topologie | **W-Fragen (Position 2) und Ja/Nein-Fragen (Position 1)** | W-প্রশ্ন ও হ্যাঁ/না প্রশ্ন গঠন | `A1 M01`, `A1 M02` | ⚠️ আংশিক (A1–B1) | `A1 M01` |
| `GA1-23` | Syntax & Topologie | **Antwort auf negative Fragen: ja / nein / doch** | নেতিবাচক প্রশ্নের উত্তর (ja / nein / doch) | — | ❌ অনুপস্থিত (MISSING) | `A1 M06` |
| `GA1-24` | Syntax & Topologie | **Negation: kein vs. nicht und Stellung von nicht im Satz** | না-বোধক বাক্য (kein বনাম nicht) ও বাক্যে nicht-এর অবস্থান | `A1 M06` | ⚠️ আংশিক (A1–B1) | `A1 M06` |
| `GA1-25` | Konnektoren | **Hauptsatz-Konjunktionen Position 0 (ADUSO: aber, denn, und, sondern, oder)** | মূল বাক্যের সংযোজক (und, oder, aber, denn, sondern — Position 0) | `A1 M16` | ⚠️ আংশিক (A1–B1) | `A1 M16` |
| `GA1-26` | Adjektive & Adverbien | **Prädikative Adjektive, gern/lieber/am liebsten & Gradpartikeln (sehr, zu, ganz)** | বিধেয় বিশেষণ, পছন্দ প্রকাশ (gern/lieber/am liebsten) ও মাত্রা-অব্যয় | `A1 M11`, `A1 M16` | ✅ কভার আছে (A1–B1) | `A1 M11` |
| `GA1-27` | Adjektive & Adverbien | **Temporal- und Häufigkeitsadverbien (immer, oft, manchmal, selten, nie, zuerst, dann)** | সময় ও পৌনঃপুনিকতা নির্দেশক ক্রিয়াবিশেষণ | `A1 M07`, `A1 M11` | ⚠️ আংশিক (A1–B1) | `A1 M11` |
| `GA1-28` | Verben & Tempora | **Reflexive Verben (A1-Grundlagen: sich anmelden, sich vorstellen)** | আত্মবাচক ক্রিয়া (মৌলিক A1 পরিচিতি) | `A1 M15`, `A2 M04` | ✅ কভার আছে (A1–B1) | `A1 M15` |
| `GA1-29` | Zahlen & Alltag | **Kardinal- & Ordinalzahlen, Preise, Uhrzeit, Datum & Maßangaben ohne Plural** | সংখ্যা, ক্রমবাচক সংখ্যা, দাম, ঘড়ির সময়, তারিখ ও পরিমাপক শব্দ | `A1 M02`, `A1 M05`, `A1 M07`, `A1 M16` | ⚠️ আংশিক (A1–B1) | `A1 M05` |
| `GA1-30` | Wortbildung & Rechtschreibung | **Wortbildung (Basis A1): Nomen-Komposita (Grundwort bestimmt den Artikel)** | যৌগিক বিশেষ্য গঠন (Komposita — শেষ শব্দটি আর্টিকেল নির্ধারণ করে) | — | ❌ অনুপস্থিত (MISSING) | `A1 M05` |
| `GA1-31` | Kasus | **Besitz bei Eigennamen (-s) und von + Dativ (A1-Grundform)** | ব্যক্তিনামের সাথে মালিকানা (-s) এবং von + Dativ | — | ❌ অনুপস্থিত (MISSING) | `A1 M03` |
| `GA1-32` | Wortbildung & Rechtschreibung | **Aussprache, Umlaute (ä/ö/ü), ß, Auslautverhärtung & Groß-/Kleinschreibung** | জার্মান উচ্চারণ, Umlaut (ä, ö, ü), ß ও বড় হাতের অক্ষরের নিয়ম | `A1 Guide/Sounds`, `A1 M02` | ✅ কভার আছে (A1–B1) | `A1 M02` |
| `GA1-33` | Kasus | **Kopulaverben / Verben mit doppeltem Nominativ (sein, werden, bleiben, heißen)** | সংযোজক ক্রিয়া ও দ্বৈত Nominativ (sein, werden, bleiben, heißen — কখনোই Akkusativ নয়) | — | ❌ অনুপস্থিত (MISSING) | `A1 M04` |
| `GA1-34` | Verben & Tempora | **Präsens mit Zukunftsbedeutung (Gegenwart + Zeitangabe vs. Futur I)** | ভবিষ্যৎ অর্থে বর্তমান কাল (Präsens + ভবিষ্যৎ সময়বাচক শব্দ বনাম Futur I) | — | ❌ অনুপস্থিত (MISSING) | `A1 M07` |

---

## বিস্তারিত ব্যাকরণ বিবরণী (উৎস, কাঠামো ও ব্যবহারিক পরিস্থিতি)

### ডোমেইন: Verben & Tempora

#### `GA1-01` — Verbkonjugation im Präsens (regelmäßige Verben & Stammbesonderheiten)
- **বাংলা নাম:** বর্তমান কালে নিয়মিত ক্রিয়ার রূপান্তর (Präsens)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M02` (Zahlen und Alphabet), `A1 M08` (Arbeit und Beruf)
- **টার্গেট মডিউল (A1–B1):** `A1 M02`
- **মূল কাঠামো ও উদাহরণ:**
  - `ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en (lernen, wohnen, kommen)`
  - `Stamm auf -t/-d: arbeiten → du arbeitest, er arbeitet, ihr arbeitet`
  - `Stamm auf -s/-ß/-z: heißen → du heißt, reisen → du reist`
  - `Stamm auf -x: faxen → du faxt · Konsonant + -m/-n: öffnen → du öffnest, er öffnet (atmen, rechnen, zeichnen)`
  - `-eln/-ern: wir/sie sammeln (-n!), ich sammle / ich klingle`
  - `Wichtiges unregelmäßiges Verb wissen: ich weiß, du weißt, er/sie/es weiß, wir wissen, ihr wisst, sie wissen`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** নিজের পরিচয়, ঠিকানা, পেশা, দৈনন্দিন কাজকর্ম ও ফর্ম পূরণে প্রতিটি বাক্যে ব্যবহৃত হয়।
- **অডিট / অ্যাকশন নোট:** মূল কনজুগেশন A1 M02-এ আছে; `wissen` (ich/er weiß), `-m/-n` (`öffnest`) ও `-eln` (`sammeln`) A1 M02-এ যোগ করতে হবে।

#### `GA1-02` — Unregelmäßige Verben mit Vokalwechsel im Präsens
- **বাংলা নাম:** বর্তমান কালে স্বরবর্ণ পরিবর্তনশীল অনিয়মিত ক্রিয়া
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M04` (Essen und Trinken), `A1 M05` (Einkaufen), `A1 M11` (Freizeit und Wetter)
- **টার্গেট মডিউল (A1–B1):** `A1 M04`
- **মূল কাঠামো ও উদাহরণ:**
  - `e → i: sprechen (sprichst/spricht), essen (isst), nehmen (nimmst/nimmt), helfen (hilfst)`
  - `e → ie: lesen (liest), sehen (sieht)`
  - `a → ä: fahren (fährst/fährt), schlafen (schläft), waschen (wäscht) — niemals bei ihr!`
  - `au → äu: laufen → du läufst, er läuft (A1-Wortliste!) · o → ö: stoßen → stößt`
  - `Vokalwechsel + -t (kein extra -et!): halten → du hältst, er hält · raten → er rät · laden → er lädt`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** রেস্তোরাঁয় খাবার অর্ডার, কেনাকাটা, যাতায়াত, অবসর ও কর্মক্ষেত্রে কথোপকথনে।
- **অডিট / অ্যাকশন নোট:** মূল e→i/ie ও a→ä আছে; `au → äu` (`laufen`) ও `halten/raten/laden` (-et ছাড়া) A1 M11-এ যোগ করতে হবে।

#### `GA1-03` — Hilfsverben sein & haben im Präsens; Anrede du vs. Sie
- **বাংলা নাম:** sein ও haben ক্রিয়া এবং du বনাম Sie সম্বোধন
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M01` (Hallo!), `A1 M03` (Meine Familie)
- **টার্গেট মডিউল (A1–B1):** `A1 M01`
- **মূল কাঠামো ও উদাহরণ:**
  - `sein: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind`
  - `haben: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben`
  - `Sie (formell: Amt, Arbeit, Fremde) vs. du (informell: Freunde, Familie)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** প্রথম পরিচয়, ইন্টারভিউ, অফিস-আদালত, পরিবার ও মালিকানা প্রকাশে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-04` — Trennbare und untrennbare Verben im Präsens (Satzklammer)
- **বাংলা নাম:** বিচ্ছিন্ন (trennbar) ও অবিচ্ছিন্ন (untrennbar) ক্রিয়া
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M07` (Mein Tag), `A1 M12` (Termine und Vergangenheit)
- **টার্গেট মডিউল (A1–B1):** `A1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Trennbar: aufstehen → Ich stehe um 7 Uhr auf. (ab-, an-, auf-, aus-, ein-, mit-, fern-, zurück-)`
  - `Untrennbar: verstehen → Ich verstehe das. (be-, er-, ver-, ge-, ent-, zer-)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** দৈনন্দিন রুটিন, ফোন কল, কেনাকাটা, ট্রেন বদলানো (umsteigen) ও অফিসের শিফট বর্ণনায়।
- **অডিট / অ্যাকশন নোট:** বিচ্ছিন্ন ক্রিয়া A1 M07-এ ভালোভাবে আছে; অবিচ্ছিন্ন উপসর্গ (be-, ver-, er-) শুধু M12 Perfekt-এ উল্লেখ আছে—M07-এ দুই লাইনের তুলনা যোগ করলে পূর্ণাঙ্গ হবে।

#### `GA1-05` — Modalverben im Präsens (können, müssen, wollen, dürfen, sollen, mögen + möchten), Verneinung & Ellipse
- **বাংলা নাম:** ৬টি Modalverb (können, müssen, wollen, dürfen, sollen, mögen + möchten), নিষেধ বনাম অপ্রয়োজনীয়তা ও Ellipse
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M04` (Essen und Trinken), `A1 M10` (Gesundheit), `A1 M14` (Reisen und Länder), `A1 M15` (Ämter und Formulare), `A2 M04` (Gesundheit und Körper)
- **টার্গেট মডিউল (A1–B1):** `A1 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `Position 2 (Modalverb) + … + Satzende (Infinitiv): Ich muss heute zum Arzt gehen.`
  - `Die 6 echten Modalverben: können, müssen, wollen, dürfen, sollen, mögen (ich mag, du magst, er mag) — Achtung: möchten ist Konjunktiv II von mögen, kein eigener Infinitiv!`
  - `Prüfungsfalle Verneinung: nicht müssen (keine Pflicht = করতে হবে না) vs. nicht dürfen (Verbot = করা নিষেধ)!`
  - `Modalverb-Ellipse (ohne Vollverb): Ich muss nach Hause [gehen]. / Ich kann gut Deutsch [sprechen].`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ডাক্তার, অফিস নিয়মকানুন, খাবার অর্ডার, অনুমতি চাওয়া ও কর্মক্ষেত্রে নির্দেশনায়।
- **অডিট / অ্যাকশন নোট:** können/müssen/wollen/dürfen/sollen/möchten আছে, কিন্তু মূল `mögen` (`ich mag`), `nicht müssen` বনাম `nicht dürfen` পার্থক্য এবং Modalverb-Ellipse A1 M10/M15-এ যোগ করতে হবে।

#### `GA1-06` — Perfekt mit haben und sein (gesprochene Vergangenheit)
- **বাংলা নাম:** Perfekt — কথ্য অতীত কাল (haben ও sein সহ)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M12` (Termine und Vergangenheit), `A2 M01` (Kennenlernen)
- **টার্গেট মডিউল (A1–B1):** `A1 M12`
- **মূল কাঠামো ও উদাহরণ:**
  - `haben/sein (Pos. 2) + … + Partizip II (Ende): Ich habe gearbeitet. / Ich bin nach Berlin gefahren.`
  - `Regelmäßig ge-…-t, unregelmäßig ge-…-en, trennbar eingekauft, untrennbar bezahlt, -ieren studiert`
  - `sein-Perfekt vollständig: Bewegung + Zustandsänderung (aufwachen, einschlafen, sterben, wachsen, werden) + Ausnahmen (sein → bin gewesen, bleiben → bin geblieben, passieren/geschehen/gelingen)`
  - `Mischverben im Partizip II: gebracht, gedacht, gewusst, gekannt, genannt, gerannt`
  - `Reflexivverben immer mit haben (Ich habe mich beeilt); transitives fahren/fliegen mit haben (Ich habe das Auto in die Garage gefahren)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** গতকাল/সপ্তাহান্তের ঘটনা বলা, কাজের অভিজ্ঞতা ও ভ্রমণের গল্প বলায়।
- **অডিট / অ্যাকশন নোট:** মূল Perfekt A1 M12 ও A2 M01-এ আছে; `Mischverben` Partizip II (`gebracht/gedacht/gewusst`), `passieren/bleiben` ও reflexiv=`haben` নিয়ম A2 M01-এ যুক্ত করতে হবে।

#### `GA1-07` — Präteritum von sein (war) und haben (hatte)
- **বাংলা নাম:** sein ও haben-এর সরল অতীত (war, hatte)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M14` (Reisen und Länder)
- **টার্গেট মডিউল (A1–B1):** `A1 M14`
- **মূল কাঠামো ও উদাহরণ:**
  - `ich war, du warst, er/sie/es war, wir waren, ihr wart, sie/Sie waren`
  - `ich hatte, du hattest, er/sie/es hatte, wir hatten, ihr hattet, sie/Sie hatten`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অতীতের অবস্থান, অসুস্থতা, আবহাওয়া ও অভিজ্ঞতা বলতে কথ্য জার্মানেই সর্বদা ব্যবহৃত হয়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-28` — Reflexive Verben (A1-Grundlagen: sich anmelden, sich vorstellen)
- **বাংলা নাম:** আত্মবাচক ক্রিয়া (মৌলিক A1 পরিচিতি)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M15` (Ämter und Formulare), `A2 M04` (Gesundheit und Körper)
- **টার্গেট মডিউল (A1–B1):** `A1 M15`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich möchte mich anmelden. · Stellen Sie sich bitte vor!`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অফিসে নিবন্ধন (Anmeldung), কোর্সে ভর্তি ও নিজের পরিচয় দেওয়া।
- **অডিট / অ্যাকশন নোট:** A1 M15-এ পরিচিতি ও A2 M04-এ পূর্ণাঙ্গভাবে কভার আছে।

#### `GA1-34` — Präsens mit Zukunftsbedeutung (Gegenwart + Zeitangabe vs. Futur I)
- **বাংলা নাম:** ভবিষ্যৎ অর্থে বর্তমান কাল (Präsens + ভবিষ্যৎ সময়বাচক শব্দ বনাম Futur I)
- **অফিসিয়াল উৎস:** Profile Deutsch A1–B1 / Netzwerk neu A1–A2 / Grammatik aktiv A1–B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ❌ অনুপস্থিত (MISSING) — কোনো মডিউলে নেই
- **টার্গেট মডিউল (A1–B1):** `A1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Im Deutschen nutzt man für Pläne & Termine meist Präsens + Zeitangabe statt Futur I: Morgen fahre ich nach München.`
  - `Nächsten Monat beginne ich meine Ausbildung. · Am Freitag schreiben wir die Prüfung.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অ্যাপয়েন্টমেন্ট, ভ্রমণ, A2/B1 Sprechen পরিকল্পনা ও দৈনন্দিন কথায় (যাতে শিক্ষার্থীরা সর্বত্র অস্বাভাবিক `werden` না বসায়)।
- **অডিট / অ্যাকশন নোট:** স্বাধীন অডিটে ধরা ফাঁক! A1 M07 (সময় ও রুটিন) এবং A2 M12 (Futur I-এর সাথে তুলনা)-এ স্পষ্ট করে যোগ করতে হবে।

### ডোমেইন: Modus

#### `GA1-08` — Imperativ (du, ihr, Sie)
- **বাংলা নাম:** অনুজ্ঞা বা নির্দেশসূচক রূপ (Imperativ)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M08` (Arbeit und Beruf), `A1 M09` (In der Stadt), `A1 M15` (Ämter und Formulare)
- **টার্গেট মডিউল (A1–B1):** `A1 M15`
- **মূল কাঠামো ও উদাহরণ:**
  - `Sie: Kommen Sie bitte! / Gehen Sie geradeaus!`
  - `du: Komm! / Lies! / Iss! / Sei ruhig! (ohne Pronomen, Vokalwechsel e→i/ie bleibt, kein Umlaut a→ä)`
  - `ihr: Kommt! / Wartet bitte!`
  - `wir-Imperativ (gemeinsamer Vorschlag): Gehen wir! / Fangen wir an! / Machen wir eine Pause! / Seien wir pünktlich!`
  - `du-Imperativ mit -e bei -t/-d/-ig/-m/-n: Warte!, Arbeite!, Antworte!, Öffne!, Entschuldige! · -eln: Sammle!`
  - `Sonderformen & Satzklammer: Seien Sie ruhig! / Hab keine Angst! / Steh auf! / Rufen Sie an! / Setz dich! / Setzen Sie sich!`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** পথনির্দেশ দেওয়া, ডাক্তারের পরামর্শ, অফিস ও প্রশিক্ষণস্থলের নির্দেশাবলিতে।
- **অডিট / অ্যাকশন নোট:** du/ihr/Sie আছে; **`wir`-Imperativ**, `-e`-বাধ্যবাধকতা (`Warte!/Öffne!`), `Seien Sie!` ও trennbar/reflexiv Imperativ A1 M15-এ যোগ করতে হবে।

### ডোমেইন: Nomen & Artikel

#### `GA1-09` — Nomen: Genus (der/die/das), Großschreibung, Pluralbildung & weibliche Berufsform -in
- **বাংলা নাম:** বিশেষ্যের লিঙ্গ, বড় হাতের অক্ষর, বহুবচন ও স্ত্রীলিঙ্গ -in
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M03` (Meine Familie), `A1 M05` (Einkaufen), `A1 M08` (Arbeit und Beruf)
- **টার্গেট মডিউল (A1–B1):** `A1 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `Alle Nomen groß; Pluralartikel immer die`
  - `5 Pluralmuster: -e, -er, -(e)n, -s, Nullendung (mit/ohne Umlaut)`
  - `Berufe weiblich: der Arzt → die Ärztin, der Lehrer → die Lehrerin`
  - `Diminutiv -chen / -lein (immer das!, meist Umlaut, Nullplural): das Brötchen → die Brötchen, das Mädchen, das Häuschen`
  - `Genus-Signale: Maskulin (-er, -ist, -ling, -ismus, -or; Tage/Monate/Jahreszeiten/Wetter) · Neutrum (-chen, -lein, -ment, -um, -nis; Farben/Sprachen)`
  - `Plural der -in-Berufe: die Ärztin → die Ärztinnen, die Kollegin → die Kolleginnen`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বাজার করা, পরিবার, পেশা, ফর্ম ও যেকোনো লিখিত-মৌখিক যোগাযোগে।
- **অডিট / অ্যাকশন নোট:** মূল Plural ও `-in` আছে; Diminutiv `-chen/-lein`, Maskulin/Neutrum Genus-সংকেত ও `-innen` বহুবচন A1 M05/M08-এ যোগ করতে হবে।

#### `GA1-10` — Bestimmter, unbestimmter, Negativ- & Nullartikel (Nominativ)
- **বাংলা নাম:** নির্দিষ্ট, অনির্দিষ্ট, নেতিবাচক ও শূন্য আর্টিকেল
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M03` (Meine Familie), `A1 M04` (Essen und Trinken), `A1 M06` (Wohnen), `A1 M08` (Arbeit und Beruf)
- **টার্গেট মডিউল (A1–B1):** `A1 M03`
- **মূল কাঠামো ও উদাহরণ:**
  - `der/die/das/die · ein/eine/ein/– · kein/keine/kein/keine`
  - `Nullartikel: Berufe (Ich bin Pfleger), Nationalitäten (Ich bin Bangladescher), unzählbare Stoffe (Ich trinke Wasser), Plural unbestimmt (Ich habe Kinder)`
  - `als + Beruf/Funktion ohne Artikel: Ich arbeite als Pfleger / als Azubi.`
  - `Weitere Nullartikel-Fälle: Sprachen (Ich spreche Deutsch), Gefühle/Zustände (Hunger, Durst, Angst, Zeit, Glück), ohne + Nomen (ohne Ausweis), Feste (zu Weihnachten)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বস্তু চিহ্নিত করা, পেশা ও জাতীয়তা বলা এবং খাবার-পানীয় অর্ডারে।
- **অডিট / অ্যাকশন নোট:** মূল আর্টিকেল কভার আছে; `als + Beruf` (A1 M08) ও `ohne Ausweis / Hunger / Sprachen` Nullartikel তালিকা A1 M08-এ সম্পূর্ণ করতে হবে।

### ডোমেইন: Kasus

#### `GA1-11` — Nominativ und Akkusativ + es gibt + Akkusativ
- **বাংলা নাম:** কর্তৃকারক (Nominativ), কর্মকারক (Akkusativ) ও es gibt
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M03` (Meine Familie), `A1 M04` (Essen und Trinken), `A1 M06` (Wohnen)
- **টার্গেট মডিউল (A1–B1):** `A1 M04`
- **মূল কাঠামো ও উদাহরণ:**
  - `Nur Maskulin ändert sich: der → den, ein → einen, kein → keinen, mein → meinen`
  - `Akkusativverben: haben, kaufen, suchen, brauchen, sehen, essen, trinken, nehmen, möchten`
  - `Es gibt einen Balkon / keine Küche.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** খাবার অর্ডার, কেনাকাটা, ফ্ল্যাট বর্ণনা ও দৈনন্দিন চাহিদা প্রকাশে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-12` — Dativ (Grundlagen: Artikel & häufigste Dativverben)
- **বাংলা নাম:** সম্প্রদান কারক (Dativ) — আর্টিকেল ও প্রাথমিক Dativ ক্রিয়া
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M09` (In der Stadt), `A1 M10` (Gesundheit), `A1 M13` (Kleidung und Farben), `A2 M09` (Medien und Alltag)
- **টার্গেট মডিউল (A1–B1):** `A1 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `dem (m/n), der (f), den + -n (Pl.) · einem, einer, einem`
  - `Dativverben: helfen, danken, schmecken, gefallen, gehören, passen, fehlen, gehen (Wie geht es Ihnen?)`
  - `Ausnahme Dativ Plural -n: kein zusätzliches -n, wenn der Plural schon auf -n (die Frauen → den Frauen) oder -s (die Autos → den Autos) endet!`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কুশল বিনিময়, ডাক্তারের কাছে অসুবিধা বলা, পোশাক মানানসই হওয়া ও সাহায্য চাওয়ায়।
- **অডিট / অ্যাকশন নোট:** Dativ ও Dativverben কভার আছে; Plural-Dativ `-n`-এর ব্যতিক্রম (`den Frauen`, `den Autos`) A1 M09-এ এক লাইন টিপ হিসেবে যোগ করতে হবে।

#### `GA1-31` — Besitz bei Eigennamen (-s) und von + Dativ (A1-Grundform)
- **বাংলা নাম:** ব্যক্তিনামের সাথে মালিকানা (-s) এবং von + Dativ
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ❌ অনুপস্থিত (MISSING) — কোনো মডিউলে নেই
- **টার্গেট মডিউল (A1–B1):** `A1 M03`
- **মূল কাঠামো ও উদাহরণ:**
  - `Annas Buch · Rahims Schwester (ohne Apostroph im Deutschen!; nach -s/-z/-x mit Apostroph: Lukas’ Auto)`
  - `das Auto von meinem Vater (Alltagsersatz für Genitiv)`
  - `Auch nach -ß mit Apostroph: Weiß’ Büro (nach -s/-ß/-z/-x)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** পরিবার, বন্ধু ও সহকর্মীর জিনিসপত্র নির্দেশ করতে দৈনন্দিন কথায়।
- **অডিট / অ্যাকশন নোট:** A1 M03 (পরিবার)-এ ছোট টিপ হিসেবে যোগ করা সহজ ও প্রাসঙ্গিক।

#### `GA1-33` — Kopulaverben / Verben mit doppeltem Nominativ (sein, werden, bleiben, heißen)
- **বাংলা নাম:** সংযোজক ক্রিয়া ও দ্বৈত Nominativ (sein, werden, bleiben, heißen — কখনোই Akkusativ নয়)
- **অফিসিয়াল উৎস:** Profile Deutsch A1–A2 / Grammatik aktiv A1–B1 / Duden
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ❌ অনুপস্থিত (MISSING) — কোনো মডিউলে নেই
- **টার্গেট মডিউল (A1–B1):** `A1 M04`
- **মূল কাঠামো ও উদাহরণ:**
  - `Nach sein, werden, bleiben, heißen steht IMMER Nominativ (NIE Akkusativ!): Er ist ein guter Pfleger. (NIE *einen guten Pfleger!)`
  - `Sie wird eine gute Ärztin. · Er bleibt mein bester Freund. · Das ist ein großes Problem.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** নিজের বা অন্যের পরিচয়, পেশার লক্ষ্য ও বৈশিষ্ট্য বর্ণনায়—ইংরেজি/বাংলা ভাষাভাষীদের সবচেয়ে সাধারণ `einen`-ভুল ঠেকাতে অপরিহার্য।
- **অডিট / অ্যাকশন নোট:** স্বাধীন অডিটে ধরা মূল ফাঁক! A1 M04 (Akkusativ)-এ `haben/brauchen` (+ Akk.) বনাম `sein/werden/bleiben` (+ Nominativ) তুলনা ও কুইজসহ যোগ করতে হবে।

### ডোমেইন: Pronomen

#### `GA1-13` — Personalpronomen im Nominativ, Akkusativ und Dativ
- **বাংলা নাম:** ব্যক্তিবাচক সর্বনাম — Nominativ, Akkusativ ও Dativ রূপ
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M01` (Hallo!), `A1 M13` (Kleidung und Farben), `A2 M09` (Medien und Alltag)
- **টার্গেট মডিউল (A1–B1):** `A1 M13`
- **মূল কাঠামো ও উদাহরণ:**
  - `ich/mich/mir, du/dich/dir, er/ihn/ihm, sie/sie/ihr, es/es/ihm, wir/uns/uns, ihr/euch/euch, sie/Sie → sie/Sie, ihnen/Ihnen`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কেনাকাটা, পোশাক পছন্দ করা, সাহায্য করা, চিঠি/ইমেইলে ব্যক্তিকে নির্দেশ করায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-14` — Possessivartikel (mein, dein, sein, ihr, unser, euer, ihr/Ihr) in Nom./Akk./Dat.
- **বাংলা নাম:** অধিকারসূচক আর্টিকেল (Possessivartikel)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M03` (Meine Familie), `A1 M04` (Essen und Trinken), `A1 M09` (In der Stadt)
- **টার্গেট মডিউল (A1–B1):** `A1 M03`
- **মূল কাঠামো ও উদাহরণ:**
  - `mein Vater, meine Mutter, meinen Bruder, mit meiner Familie, eure Kinder (euer → eure)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** পরিবার পরিচয়, নথিপত্র (mein Pass, Ihre Unterlagen), ইমেইল ও ইন্টারভিউয়ে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-15` — Demonstrativ- & Frageartikel: dieser / diese / dieses & welcher / welche / welches
- **বাংলা নাম:** নির্দেশক ও প্রশ্নবাচক আর্টিকেল (dies- এবং welch-)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M13` (Kleidung und Farben)
- **টার্গেট মডিউল (A1–B1):** `A1 M13`
- **মূল কাঠামো ও উদাহরণ:**
  - `Welche Größe haben Sie? — Ich nehme diese Jacke und diesen Pullover.`
  - `Endungen genau wie der / die / das / den / dem`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** দোকানে নির্দিষ্ট জিনিস বেছে নেওয়া, ফর্মের প্রশ্ন ও অফিসিয়াল বাছাইয়ে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-16` — Indefinitpronomen (Basis A1): man, etwas, nichts, alle, jeder & unpersönliches es
- **বাংলা নাম:** অনির্দিষ্ট সর্বনাম (man, etwas, nichts, alle, jeder) ও অকর্তৃবাচক es
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M06` (Wohnen), `A1 M11` (Freizeit und Wetter), `A1 M15` (Ämter und Formulare)
- **টার্গেট মডিউল (A1–B1):** `A1 M15`
- **মূল কাঠামো ও উদাহরণ:**
  - `man + 3. Person Sg.: Hier darf man nicht rauchen.`
  - `es regnet, es schneit, es gibt, es geht mir gut`
  - `etwas (কিছু), nichts (কিছুই না), alle (সবাই), jeder/jede/jedes (প্রতিটি)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সাধারণ নিয়মকানুন, আবহাওয়া, রেস্তোরাঁ (Möchten Sie noch etwas?) ও দৈনন্দিন কথায়।
- **অডিট / অ্যাকশন নোট:** man ও es শেখানো আছে; etwas, nichts, alle, jeder-এর সংক্ষিপ্ত তালিকা ও উদাহরণ A1 M15 বা A2 M05-এ যোগ করা উচিত।

### ডোমেইন: Präpositionen

#### `GA1-17` — Präpositionen mit Akkusativ (für, ohne, gegen, um, durch, bis)
- **বাংলা নাম:** Akkusativ প্রিপজিশন (für, ohne, gegen, um, durch, bis)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M04` (Essen und Trinken)
- **টার্গেট মডিউল (A1–B1):** `A1 M04`
- **মূল কাঠামো ও উদাহরণ:**
  - `für den Bruder, ohne Zucker, gegen den Schmerz, um 8 Uhr, durch den Park, bis Montag`
  - `bis + Nomen mit Artikel braucht eine 2. Präposition: bis zum Bahnhof, bis zur Ecke, bis ans Ende`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কেনাকাটা, সময়, উপহার, পথনির্দেশ ও কর্মক্ষেত্রে সময়সীমা বোঝাতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-18` — Präpositionen mit Dativ (aus, bei, mit, nach, seit, von, zu) & Verschmelzungen
- **বাংলা নাম:** Dativ প্রিপজিশন (aus, bei, mit, nach, seit, von, zu) ও সংযুক্ত রূপ
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M08` (Arbeit und Beruf), `A1 M09` (In der Stadt)
- **টার্গেট মডিউল (A1–B1):** `A1 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `mit dem Bus, aus der Türkei, bei der Firma, nach dem Kurs, seit einem Jahr, von dem Bahnhof, zu dem Arzt`
  - `Verschmelzungen: zum, zur, beim, vom · zu Hause (Wo?) vs. nach Hause (Wohin?)`
  - `Weitere Dativpräpositionen: außer (Alle kommen außer mir; außer Betrieb / außer Haus) und ab (ab nächster Woche)`
  - `Alle wichtigen Verschmelzungen: zum, zur, beim, vom, im, am, ins, ans, aufs, durchs, fürs, ums`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** যাতায়াত, কর্মক্ষেত্র, ডাক্তার, সময়কাল ও বাড়ি ফেরা বোঝাতে।
- **অডিট / অ্যাকশন নোট:** ৭টি প্রধান Dativ প্রিপজিশন আছে; **`außer + Dativ`** (`außer mir / außer Betrieb`), `ab` ও `aufs/fürs/ums` A1 M09 বা A2 M06-এ যোগ করতে হবে।

#### `GA1-19` — Lokale Präpositionen (Grundstufe Wo? / Wohin? / Woher?) & Länder mit Artikel
- **বাংলা নাম:** স্থানবাচক প্রিপজিশন (মৌলিক স্তর) ও আর্টিকেলযুক্ত দেশ
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M09` (In der Stadt), `A1 M14` (Reisen und Länder)
- **টার্গেট মডিউল (A1–B1):** `A1 M14`
- **মূল কাঠামো ও উদাহরণ:**
  - `Wo? in Deutschland, in der Schweiz, am Bahnhof · Wohin? nach Deutschland, in die Schweiz, zum Arzt · Woher? aus Bangladesch, aus der Türkei`
  - `Woher? von + Dativ (Personen, Arbeit, Aktivitäten, zu Hause): vom Arzt, von der Arbeit, von zu Hause (vs. aus = Länder/Räume)`
  - `Wichtige Lokal-Ausnahmen: an (Gewässer: am/ans Meer), auf (Inseln, Bank, Post, Amt, Land: auf der Bank, aufs Amt, aufs Land)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ভ্রমণ, বসবাস, জন্মস্থান ও দিকনির্দেশনায়।
- **অডিট / অ্যাকশন নোট:** `nach/in/aus` আছে; **`Woher? von + Dativ`** (`vom Arzt / von der Arbeit`) ও `am Meer / auf der Bank / aufs Land` A1 M09/M14-এ যোগ করতে হবে।

#### `GA1-20` — Temporale Präpositionen (Basis A1): um, am, im, von … bis, ab, vor, nach, seit
- **বাংলা নাম:** সময়বাচক প্রিপজিশন (মৌলিক A1)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M07` (Mein Tag), `A1 M09` (In der Stadt), `A1 M12` (Termine und Vergangenheit), `A1 M16` (Feste und Kalender)
- **টার্গেট মডিউল (A1–B1):** `A1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `um 8 Uhr · am Montag / am Morgen / am 1. Mai · im Januar / im Sommer · von 9 bis 17 Uhr · ab Montag · seit einem Jahr`
  - `Wichtige Ausnahme: in der Nacht (NICHT *am Nacht! vs. am Morgen/Abend)`
  - `Jahreszahlen OHNE in: 1998 bin ich geboren / im Jahr 1998 (NICHT *in 1998!)`
  - `Weitere Temporalpräpositionen: bei (Gleichzeitigkeit: beim Essen, bei Regen), gegen (ungefähr: gegen 18 Uhr), zwischen (zwischen 14 und 16 Uhr), zu (Feste: zu Weihnachten)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অ্যাপয়েন্টমেন্ট নেওয়া, কাজের শিফট, খোলার সময় ও তারিখ বলায়।
- **অডিট / অ্যাকশন নোট:** um/am/im/von…bis/seit আছে; **`in der Nacht`**, **সালের আগে `in` না বসা (`1998`, কখনোই `*in 1998` নয়)** এবং `bei/gegen/zwischen/zu` A1 M16 বা A2 M06-এ যোগ করতে হবে।

### ডোমেইন: Syntax & Topologie

#### `GA1-21` — Aussagesatz (Verb Position 2) und Inversion (Vorfeld)
- **বাংলা নাম:** বিবৃতিমূলক বাক্যে ২য় স্থানে ক্রিয়া ও Vorfeld ইনভার্শন
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M07` (Mein Tag)
- **টার্গেট মডিউল (A1–B1):** `A1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich lerne heute Deutsch. → Heute lerne ich Deutsch. (Verb bleibt streng an Position 2!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সকল জার্মান বাক্য গঠনের মূল ভিত্তি—কথা বলা ও ইমেইল লেখায় অপরিহার্য।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-22` — W-Fragen (Position 2) und Ja/Nein-Fragen (Position 1)
- **বাংলা নাম:** W-প্রশ্ন ও হ্যাঁ/না প্রশ্ন গঠন
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M01` (Hallo!), `A1 M02` (Zahlen und Alphabet)
- **টার্গেট মডিউল (A1–B1):** `A1 M01`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ja/Nein: Kommen Sie aus Bangladesch? (Verb Pos. 1)`
  - `W-Fragen: Wer, Was, Wo, Wohin, Woher, Wann, Wie, Warum, Wie viel, Wie alt, Wie lange?`
  - `Kasus-Fragepronomen für Personen: Wer? (Nom.) · Wen? (Akk.) · Wem? (Dat.) · Wessen? (Gen.)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** দৈনন্দিন তথ্য জানা, Goethe Sprechen প্রশ্নোত্তর ও ইন্টারভিউয়ে।
- **অডিট / অ্যাকশন নোট:** মূল W-প্রশ্ন আছে; কারকভিত্তিক `Wen? / Wem? / Wessen?` A1 M13 / A2 M09-এ যুক্ত করতে হবে।

#### `GA1-23` — Antwort auf negative Fragen: ja / nein / doch
- **বাংলা নাম:** নেতিবাচক প্রশ্নের উত্তর (ja / nein / doch)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1–A2
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ❌ অনুপস্থিত (MISSING) — কোনো মডিউলে নেই
- **টার্গেট মডিউল (A1–B1):** `A1 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Kommst du nicht mit? — Doch! (Widerspruch = Ich komme mit) vs. Nein! (Zustimmung = Ich komme nicht)`
  - `Hast du kein Auto? — Doch, ich habe ein Auto.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কথোপকথনে ভুল ধারণা ভাঙাতে, Hören পরীক্ষায় এবং কর্মক্ষেত্রে স্পষ্ট উত্তরে অত্যন্ত জরুরি।
- **অডিট / অ্যাকশন নোট:** A1 M06 (kein ও nicht)-এর সাথে ছোট নিয়ম ও কুইজ হিসেবে যুক্ত করতে হবে।

#### `GA1-24` — Negation: kein vs. nicht und Stellung von nicht im Satz
- **বাংলা নাম:** না-বোধক বাক্য (kein বনাম nicht) ও বাক্যে nicht-এর অবস্থান
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M06` (Wohnen)
- **টার্গেট মডিউল (A1–B1):** `A1 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `kein vor Nomen mit ein-/Nullartikel: Ich habe kein Auto / keine Zeit.`
  - `nicht vor Adjektiv/Präposition/Satzende: Das ist nicht gut. / Ich komme heute nicht. / Ich wohne nicht in Berlin.`
  - `Genaue Position von nicht: vor rechter Satzklammer (nicht gelesen / nicht aufstehen), vor Präpositionalobjekt (nicht auf den Bus), vor fester Verb-Nomen-Verbindung (nicht Fußball spielen)`
  - `Satzteilnegation: Nicht ich komme, sondern er.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অপছন্দ, অনুপলব্ধতা, না বলা ও ফর্ম/ইমেইলে বাতিল জানানোর সময়।
- **অডিট / অ্যাকশন নোট:** kein বনাম nicht A1 M06-এ আছে, তবে বাক্যে nicht ঠিক কোথায় বসে (ক্রিয়ার শেষে, বিশেষণ/স্থান-প্রিপজিশনের আগে) সেই অবস্থান-নিয়মটি স্পষ্ট করে যোগ করা প্রয়োজন।

### ডোমেইন: Konnektoren

#### `GA1-25` — Hauptsatz-Konjunktionen Position 0 (ADUSO: aber, denn, und, sondern, oder)
- **বাংলা নাম:** মূল বাক্যের সংযোজক (und, oder, aber, denn, sondern — Position 0)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M16` (Feste und Kalender)
- **টার্গেট মডিউল (A1–B1):** `A1 M16`
- **মূল কাঠামো ও উদাহরণ:**
  - `Position 0 (keine Änderung der Wortstellung): Ich komme nicht, denn ich bin krank.`
  - `sondern nach Negation: Ich trinke keinen Kaffee, sondern Tee.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ছোট দুটি বাক্য জোড়া দেওয়া, কারণ বলা, বিকল্প দেওয়া ও ভুল সংশোধনে।
- **অডিট / অ্যাকশন নোট:** und, aber, oder, denn A1 M16-এ আছে; একক sondern (নেতিবাচকের পর বিপরীত সংশোধন) A1 M16-এ যোগ করা দরকার।

### ডোমেইন: Adjektive & Adverbien

#### `GA1-26` — Prädikative Adjektive, gern/lieber/am liebsten & Gradpartikeln (sehr, zu, ganz)
- **বাংলা নাম:** বিধেয় বিশেষণ, পছন্দ প্রকাশ (gern/lieber/am liebsten) ও মাত্রা-অব্যয়
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M11` (Freizeit und Wetter), `A1 M16` (Feste und Kalender)
- **টার্গেট মডিউল (A1–B1):** `A1 M11`
- **মূল কাঠামো ও উদাহরণ:**
  - `Die Wohnung ist hell und groß. · Die Hose ist zu teuer.`
  - `Ich trinke gern Tee, lieber Kaffee, am liebsten Wasser.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ফ্ল্যাট, পোশাক, খাবার, আবহাওয়া ও শখের বর্ণনায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA1-27` — Temporal- und Häufigkeitsadverbien (immer, oft, manchmal, selten, nie, zuerst, dann)
- **বাংলা নাম:** সময় ও পৌনঃপুনিকতা নির্দেশক ক্রিয়াবিশেষণ
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M07` (Mein Tag), `A1 M11` (Freizeit und Wetter)
- **টার্গেট মডিউল (A1–B1):** `A1 M11`
- **মূল কাঠামো ও উদাহরণ:**
  - `Häufigkeit: immer (100%) → meistens → oft → manchmal → selten → nie (0%)`
  - `Reihenfolge: zuerst, dann, danach, später, endlich`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** দৈনন্দিন রুটিন, অবসর সময়, কাজের অভ্যাস ও গল্পের ধারাবাহিকতা বলায়।
- **অডিট / অ্যাকশন নোট:** শব্দ হিসেবে ব্যবহৃত আছে, কিন্তু A1 M11-এ পৌনঃপুনিকতার স্কেল (immer → nie) ও ক্রিয়া-অবস্থানের একটি ছোট নোট যোগ করলে আরও স্পষ্ট হবে।

### ডোমেইন: Zahlen & Alltag

#### `GA1-29` — Kardinal- & Ordinalzahlen, Preise, Uhrzeit, Datum & Maßangaben ohne Plural
- **বাংলা নাম:** সংখ্যা, ক্রমবাচক সংখ্যা, দাম, ঘড়ির সময়, তারিখ ও পরিমাপক শব্দ
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ⚠️ আংশিক (A1–B1) — `A1 M02` (Zahlen und Alphabet), `A1 M05` (Einkaufen), `A1 M07` (Mein Tag), `A1 M16` (Feste und Kalender)
- **টার্গেট মডিউল (A1–B1):** `A1 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `21 einundzwanzig · 3,20 € · halb acht (7:30) · am ersten Mai (1.5.)`
  - `Maßangaben (mask./neut. kein Plural): zwei Glas Wasser, 200 Gramm Käse, drei Kilo Äpfel (aber: zwei Tassen Kaffee)`
  - `Jahreszahlen: 1998 = neunzehnhundertachtundneunzig vs. 2026 = zweitausendsechsundzwanzig`
  - `Dezimalzahlen (3,5 = drei Komma fünf), Brüche & Prozent (ein Viertel, die Hälfte, anderthalb, 50 Prozent)`
  - `Unregelmäßige Ordinalzahlen (erste, dritte, siebte, achte) & formelle vs. inoffizielle Uhrzeit (14:45 vs. Viertel vor drei)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সুপারমার্কেট, ট্রেন/বাসের সময়সূচি, জন্মতারিখ, ফর্ম ও বেতন/দাম বোঝায়।
- **অডিট / অ্যাকশন নোট:** সংখ্যা, দাম, সময় ও তারিখ সবই আছে; শুধু পরিমাপক বিশেষ্যে বহুবচন না হওয়ার নিয়ম (zwei Glas Wasser, 200 Gramm) A1 M05-এ এক লাইন টিপ হিসেবে যোগ করা উচিত।

### ডোমেইন: Wortbildung & Rechtschreibung

#### `GA1-30` — Wortbildung (Basis A1): Nomen-Komposita (Grundwort bestimmt den Artikel)
- **বাংলা নাম:** যৌগিক বিশেষ্য গঠন (Komposita — শেষ শব্দটি আর্টিকেল নির্ধারণ করে)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ❌ অনুপস্থিত (MISSING) — কোনো মডিউলে নেই
- **টার্গেট মডিউল (A1–B1):** `A1 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `das Haus + die Nummer = die Hausnummer · fahren + die Karte = die Fahrkarte · das Wort + das Buch = das Wörterbuch`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** জার্মান দীর্ঘ শব্দ ভেঙে অর্থ ও আর্টিকেল চেনার সবচেয়ে কার্যকর কৌশল (বিশেষত Lesen ও Ausbildung কারিগরি শব্দে)।
- **অডিট / অ্যাকশন নোট:** A1 M05 বা M06-এ ছোট গ্রামার টিপ + কুইজ প্রশ্ন হিসেবে যুক্ত করতে হবে।

#### `GA1-32` — Aussprache, Umlaute (ä/ö/ü), ß, Auslautverhärtung & Groß-/Kleinschreibung
- **বাংলা নাম:** জার্মান উচ্চারণ, Umlaut (ä, ö, ü), ß ও বড় হাতের অক্ষরের নিয়ম
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A1 (Start Deutsch 1) / Profile Deutsch A1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 Guide/Sounds`, `A1 M02` (Zahlen und Alphabet)
- **টার্গেট মডিউল (A1–B1):** `A1 M02`
- **মূল কাঠামো ও উদাহরণ:**
  - `ei/ie/eu/ch/sch/sp/st/z/w/v/j/ß · Auslautverhärtung (Tag → Tak) · Alle Nomen & Satzanfang groß`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** নামের বানান বলা (Sprechen Teil 1), শোনা (Hören) ও নির্ভুল লেখা (Schreiben)-এ।
- **অডিট / অ্যাকশন নোট:** A1 স্টাডি গাইডের উচ্চারণ টেবিল ও M02-এ সম্পূর্ণ কভার আছে।
