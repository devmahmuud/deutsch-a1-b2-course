# Goethe-Zertifikat A2 — সম্পূর্ণ ব্যাকরণ ক্যাটালগ (33টি ইউনিট)

> **স্তরের সারসংক্ষেপ:** দ্বিতীয় স্তর — দৈনন্দিন জীবন, কাজ ও প্রাথমিক অধীন বাক্য  
> **বর্তমান প্রজেক্ট কভারেজ:** ✅ পূর্ণ কভার `33/33` · ⚠️ আংশিক `0` · 🟠 শুধু B2-তে `0` · ❌ অনুপস্থিত `0`  
> **উৎস:** `catalog/goethe-a1-b1-master-matrix.json` থেকে স্বয়ংক্রিয়ভাবে জেনারেটেড (`check_goethe_coverage.py`)

---

## দ্রুত সূচিপত্র (Quick Index)

| ID | ডোমেইন | জার্মান ব্যাকরণ বিষয় | বাংলা নাম | বর্তমান মডিউল | অবস্থা | টার্গেট মডিউল |
|---|---|---|---|---|---|---|
| `GA2-01` | Verben & Tempora | **Modalverben im Präteritum** | Modalverb-এর অতীত কাল (Präteritum) | `A2 M03` | ✅ কভার আছে (A1–B1) | `A2 M03` |
| `GA2-02` | Verben & Tempora | **Perfekt (Vertiefung: trennbare, untrennbare, unregelmäßige & reflexive Verben)** | Perfekt-এর গভীর অনুশীলন (বিচ্ছিন্ন, অবিচ্ছিন্ন, অনিয়মিত ও আত্মবাচক) | `A2 M01` | ✅ কভার আছে (A1–B1) | `A2 M01` |
| `GA2-03` | Verben & Tempora | **Reflexive Verben im Akkusativ und Dativ** | আত্মবাচক ক্রিয়া (Akkusativ ও Dativ রূপ) | `A2 M04` | ✅ কভার আছে (A1–B1) | `A2 M04` |
| `GA2-04` | Präpositionen | **Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen)** | দ্বৈত প্রিপজিশন (Wechselpräpositionen — Wo? Dativ বনাম Wohin? Akkusativ) | `A2 M02` | ✅ কভার আছে (A1–B1) | `A2 M02` |
| `GA2-05` | Verben & Tempora | **Positions- vs. Richtungsverben (stehen/stellen, liegen/legen, sitzen/setzen, hängen, stecken)** | অবস্থান ও দিকনির্দেশক ক্রিয়ার জোড়া (stehen/stellen, liegen/legen, sitzen/setzen, hängen) | `A2 M02` | ✅ কভার আছে (A1–B1) | `A2 M02` |
| `GA2-06` | Kasus | **Verben mit Dativobjekt (erweitert) & Verben mit Dativ + Akkusativ** | Dativ ক্রিয়া ও দ্বিকর্মক ক্রিয়া (Dativ + Akkusativ) | `A2 M09`, `A2 M11` | ✅ কভার আছে (A1–B1) | `A2 M09` |
| `GA2-07` | Syntax & Topologie | **Objektreihenfolge im Mittelfeld: Dativ vor Akkusativ & Pronomenregel** | বাক্যে দুটি কর্মের ক্রম: Dativ আগে Akkusativ পরে, ও সর্বনামের ব্যতিক্রম | `A2 M09` | ✅ কভার আছে (A1–B1) | `A2 M09` |
| `GA2-08` | Konnektoren | **Kausale Nebensätze mit weil (Verbletztstellung & Verb-Komma-Verb)** | weil দিয়ে কারণবাচক অধীন বাক্য (ক্রিয়া শেষে) | `A2 M01` | ✅ কভার আছে (A1–B1) | `A2 M01` |
| `GA2-09` | Konnektoren | **Objekt-/Inhaltssätze mit dass** | dass দিয়ে অধীন বাক্য | `A2 M03` | ✅ কভার আছে (A1–B1) | `A2 M03` |
| `GA2-10` | Konnektoren | **Konditionale & temporale Nebensätze mit wenn** | wenn দিয়ে শর্তবাচক ও সময়বাচক অধীন বাক্য | `A2 M06` | ✅ কভার আছে (A1–B1) | `A2 M06` |
| `GA2-11` | Konnektoren | **Temporale Nebensätze: als (einmalig Vergangenheit) vs. wenn** | অতীতে একবার ঘটা (als) বনাম বারবার বা বর্তমান/ভবিষ্যৎ (wenn) | `A2 M11` | ✅ কভার আছে (A1–B1) | `A2 M11` |
| `GA2-12` | Konnektoren | **Indirekte Fragen mit ob (Ja/Nein) und W-Wörtern** | পরোক্ষ প্রশ্ন (ob এবং W-প্রশ্নশব্দ দিয়ে) | `A2 M09`, `A2 M11` | ✅ কভার আছে (A1–B1) | `A2 M09` |
| `GA2-13` | Konnektoren | **Konjunktionaladverb deshalb / deswegen (Position 1) vs. denn vs. weil** | কারণ ও ফলাফলের সংযোজক: deshalb/deswegen (Position 1) বনাম denn বনাম weil | `B1 M07` | ✅ কভার আছে (A1–B1) | `B1 M07` |
| `GA2-14` | Adjektive & Adverbien | **Komparativ und Superlativ (prädikativ & adverbial + unregelmäßige Formen)** | বিশেষণের তুলনামূলক (Komparativ) ও সর্বোচ্চ মাত্রা (Superlativ) | `A2 M05` | ✅ কভার আছে (A1–B1) | `A2 M05` |
| `GA2-15` | Adjektive & Adverbien | **Adjektivdeklination nach bestimmtem Artikel (der/die/das)** | নির্দিষ্ট আর্টিকেলের (der/die/das) পরে বিশেষণের বিভক্তি | `A2 M07` | ✅ কভার আছে (A1–B1) | `A2 M07` |
| `GA2-16` | Adjektive & Adverbien | **Adjektivdeklination nach unbestimmtem Artikel (ein/kein/mein)** | অনির্দিষ্ট আর্টিকেলের (ein/kein/mein) পরে বিশেষণের বিভক্তি | `A2 M07` | ✅ কভার আছে (A1–B1) | `A2 M07` |
| `GA2-17` | Adjektive & Adverbien | **Adjektivdeklination ohne Artikel (Nullartikel / starke Deklination)** | আর্টিকেল ছাড়া বিশেষণের বিভক্তি (Nullartikel / starke Deklination) | `A2 M07` | ✅ কভার আছে (A1–B1) | `A2 M07` |
| `GA2-18` | Adjektive & Adverbien | **Besonderheiten der Adjektivdeklination (hoch, teuer, dunkel, Farben & Städtenamen)** | বিশেষণ বিভক্তির ব্যতিক্রম (hoch → hoher, teuer → teurer, dunkel → dunkler, rosa/lila/Berliner) | `A2 M07` | ✅ কভার আছে (A1–B1) | `A2 M07` |
| `GA2-19` | Verben & Tempora | **Finalsätze mit um … zu + Infinitiv & einfacher Infinitiv mit zu** | উদ্দেশ্যবাচক um … zu এবং সরল zu + Infinitiv | `A2 M08`, `B1 M02`, `B1 M08` | ✅ কভার আছে (A1–B1) | `A2 M08` |
| `GA2-20` | Modus | **Konjunktiv II (Basis A2): höfliche Bitten, Wünsche & Ratschläge** | ভদ্র অনুরোধ, ইচ্ছা ও পরামর্শে Konjunktiv II (könnte, sollte, hätte, wäre, würde) | `A2 M12`, `B1 M02` | ✅ কভার আছে (A1–B1) | `A2 M12` |
| `GA2-21` | Verben & Tempora | **Futur I (werden + Infinitiv) & Vollverb werden** | ভবিষ্যৎ কাল (Futur I: werden + Infinitiv) ও মূল ক্রিয়া werden | `A2 M12`, `B1 M08` | ✅ কভার আছে (A1–B1) | `A2 M12` |
| `GA2-22` | Passiv | **Passiv Präsens (Grundform: werden + Partizip II)** | বর্তমান কর্মবাচ্য (Passiv Präsens — প্রাথমিক রূপ) | `A2 M10`, `B1 M03` | ✅ কভার আছে (A1–B1) | `A2 M10` |
| `GA2-23` | Konnektoren | **Relativsätze im Nominativ und Akkusativ (Basis)** | সম্বন্ধবাচক বাক্য — Nominativ ও Akkusativ (মৌলিক স্তর) | `A2 M10`, `B1 M04` | ✅ কভার আছে (A1–B1) | `A2 M10` |
| `GA2-24` | Verben & Tempora | **Verben mit festen Präpositionen (A2-Kernliste) & erste da-/wo-Formen** | নির্দিষ্ট প্রিপজিশনযুক্ত ক্রিয়া (প্রাথমিক A2 তালিকা) | `A2 M12`, `B2 M01` | ✅ কভার আছে (A1–B1) | `A2 M12` |
| `GA2-25` | Pronomen | **Indefinitpronomen als Stellvertreter (einer/keiner/welche, jemand, niemand)** | বিশেষ্যের পরিবর্তে অনির্দিষ্ট সর্বনাম (einer, keiner, welche, jemand, niemand) | `A2 M05` | ✅ কভার আছে (A1–B1) | `A2 M05` |
| `GA2-26` | Pronomen | **Demonstrativpronomen & Frageartikel erweitert (was für ein, jener, betontes der/die/das)** | প্রশ্নবাচক was für ein ও জোরালো নির্দেশক সর্বনাম | `A1 M13`, `A2 M05` | ✅ কভার আছে (A1–B1) | `A2 M05` |
| `GA2-27` | Präpositionen | **Erweiterte lokale & temporale Präpositionen (gegenüber, entlang, bis zu, in + Zukunft)** | বিস্তৃত স্থান ও সময়বাচক প্রিপজিশন | `A2 M02`, `A2 M06` | ✅ কভার আছে (A1–B1) | `A2 M06` |
| `GA2-28` | Syntax & Topologie | **Mittelfeld-Grundregel TEKAMOLO & erweiterte Negation (nicht mehr, noch nicht, nie, nirgends)** | বাক্যের মধ্যভাগে TEKAMOLO ক্রম এবং বিস্তৃত না-বোধক শব্দ | `A2 M06` | ✅ কভার আছে (A1–B1) | `A2 M06` |
| `GA2-29` | Adjektive & Adverbien | **Lokale Richtungs- und Ortsadverbien (hin/her, hinein/heraus, oben/unten, drinnen/draußen)** | স্থান ও দিকনির্দেশক ক্রিয়াবিশেষণ (hin/her, oben/unten, drinnen/draußen) | `A2 M02` | ✅ কভার আছে (A1–B1) | `A2 M02` |
| `GA2-30` | Wortbildung & Rechtschreibung | **Wortbildung A2: Verbpräfixe (trennbar, untrennbar & dual: durch-, über-, um-, unter-) & -ung/-heit/-keit** | শব্দগঠন A2: ক্রিয়ার উপসর্গ (বিচ্ছিন্ন, অবিচ্ছিন্ন ও দ্বৈত) এবং বিশেষ্য প্রত্যয় | `A2 M08` | ✅ কভার আছে (A1–B1) | `A2 M08` |
| `GA2-31` | Pronomen | **Possessivpronomen ohne Nomen (als Stellvertreter: meiner, meine, mein(e)s)** | বিশেষ্য ছাড়া অধিকারসূচক সর্বনাম (meiner, meine, mein(e)s) | `A2 M05` | ✅ কভার আছে (A1–B1) | `A2 M05` |
| `GA2-32` | Kasus | **Temporaler Akkusativ (adverbiale Zeitangaben ohne Präposition)** | প্রিপজিশন ছাড়া সময় ও সময়কালে Akkusativ (jeden Tag, nächsten Montag, den ganzen Tag) | `A2 M07` | ✅ কভার আছে (A1–B1) | `A2 M06` |
| `GA2-33` | Adjektive & Adverbien | **Temporal- und Fokuspartikeln (schon, erst, noch, nur)** | সময় ও প্রত্যাশা-ভিত্তিক পার্টিকল (schon, erst, noch, nur) | `A2 M06` | ✅ কভার আছে (A1–B1) | `A2 M06` |

---

## বিস্তারিত ব্যাকরণ বিবরণী (উৎস, কাঠামো ও ব্যবহারিক পরিস্থিতি)

### ডোমেইন: Verben & Tempora

#### `GA2-01` — Modalverben im Präteritum
- **বাংলা নাম:** Modalverb-এর অতীত কাল (Präteritum)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M03` (Arbeitswelt)
- **টার্গেট মডিউল (A1–B1):** `A2 M03`
- **মূল কাঠামো ও উদাহরণ:**
  - `konnte, musste, wollte, durfte, sollte, mochte (kein Umlaut im Präteritum!)`
  - `Gestern musste ich Überstunden machen.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অতীতের কাজের অভিজ্ঞতা, অনুপস্থিতির কারণ ও দৈনন্দিন ঘটনা বর্ণনায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-02` — Perfekt (Vertiefung: trennbare, untrennbare, unregelmäßige & reflexive Verben)
- **বাংলা নাম:** Perfekt-এর গভীর অনুশীলন (বিচ্ছিন্ন, অবিচ্ছিন্ন, অনিয়মিত ও আত্মবাচক)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M01` (Kennenlernen)
- **টার্গেট মডিউল (A1–B1):** `A2 M01`
- **মূল কাঠামো ও উদাহরণ:**
  - `aufgewachsen, umgezogen, angefangen, entschieden, verstanden, sich gefreut`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** জীবনবৃত্তান্ত বলা (Lebenslauf), ভ্রমণ ও কর্মক্ষেত্রের ঘটনা বর্ণনায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-03` — Reflexive Verben im Akkusativ und Dativ
- **বাংলা নাম:** আত্মবাচক ক্রিয়া (Akkusativ ও Dativ রূপ)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M04` (Gesundheit und Körper)
- **টার্গেট মডিউল (A1–B1):** `A2 M04`
- **মূল কাঠামো ও উদাহরণ:**
  - `Akkusativ: Ich fühle mich gut. / Du beeilst dich. / Er ärgert sich.`
  - `Dativ (mit Akk.-Objekt): Ich wasche mir die Hände. / Ich putze mir die Zähne. / Ich kaufe mir ein Buch.`
  - `Stellung von sich bei Inversion & im Nebensatz: Pronomen-Subjekt VOR sich (Morgen treffe ich mich…), Nomen-Subjekt NACH sich (Morgen trifft sich Anna… / …, weil sich der Chef freut)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** স্বাস্থ্য, দৈনন্দিন পরিচর্যা, অনুভূতি ও কর্মক্ষেত্রের প্রস্তুতিতে।
- **অডিট / অ্যাকশন নোট:** A2 M04-এ Akkusativ টেবিল ও Dativ টিপসহ কভার আছে।

#### `GA2-05` — Positions- vs. Richtungsverben (stehen/stellen, liegen/legen, sitzen/setzen, hängen, stecken)
- **বাংলা নাম:** অবস্থান ও দিকনির্দেশক ক্রিয়ার জোড়া (stehen/stellen, liegen/legen, sitzen/setzen, hängen)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2–B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M02` (Wohnen und Umziehen)
- **টার্গেট মডিউল (A1–B1):** `A2 M02`
- **মূল কাঠামো ও উদাহরণ:**
  - `Position (Dativ, unregelmäßig): stehen (gestanden), liegen (gelegen), sitzen (gesessen), hängen (gehangen)`
  - `Richtung (Akkusativ, regelmäßig): stellen (gestellt), legen (gelegt), setzen (gesetzt), hängen (gehängt)`
  - `stecken (Position & Richtung, meist regelmäßig: steckte / gesteckt: Der Schlüssel steckt im Schloss)`
  - `D-A-CH-Hinweis (Zertifikat B1 = Goethe/ÖSD/Schweiz): stehen/liegen/sitzen im Perfekt in D meist mit haben (hat gestanden), in A/CH/Süd-D auch mit sein (ist gestanden)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বাসা বদলানো, গুদাম/ওয়ার্কশপ/হাসপাতালে জিনিসপত্র কোথায় আছে ও কোথায় রাখতে হবে তা বলতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (৫ জোড়া `stehen/stellen, liegen/legen, sitzen/setzen, hängen, stecken` + D-A-CH Perfekt নোট A2 M02-এ কুইজসহ)।

#### `GA2-19` — Finalsätze mit um … zu + Infinitiv & einfacher Infinitiv mit zu
- **বাংলা নাম:** উদ্দেশ্যবাচক um … zu এবং সরল zu + Infinitiv
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M08` (Lernen und Ausbildung), `B1 M02` (Arbeit und Bewerbung), `B1 M08` (Umwelt und Mobilität)
- **টার্গেট মডিউল (A1–B1):** `A2 M08`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich lerne Deutsch, um eine Ausbildung zu machen. (gleiches Subjekt)`
  - `Es ist wichtig, pünktlich anzufangen. (trennbar: an-zu-fangen) · Kein zu bei Modalverben, gehen, fahren, bleiben, lernen`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** লক্ষ্য-উদ্দেশ্য বলা, আবেদনপত্র, ইন্টারভিউ ও পরামর্শ দেওয়া।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-21` — Futur I (werden + Infinitiv) & Vollverb werden
- **বাংলা নাম:** ভবিষ্যৎ কাল (Futur I: werden + Infinitiv) ও মূল ক্রিয়া werden
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M12` (Zukunftspläne), `B1 M08` (Umwelt und Mobilität)
- **টার্গেট মডিউল (A1–B1):** `A2 M12`
- **মূল কাঠামো ও উদাহরণ:**
  - `Nächstes Jahr werde ich die B1-Prüfung machen.`
  - `Vollverb werden: Ich werde Elektriker / Pflegefachkraft. / Es wird kalt.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ভবিষ্যৎ পরিকল্পনা, লক্ষ্য, প্রতিশ্রুতি ও পেশা হওয়ার কথা বলায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-24` — Verben mit festen Präpositionen (A2-Kernliste) & erste da-/wo-Formen
- **বাংলা নাম:** নির্দিষ্ট প্রিপজিশনযুক্ত ক্রিয়া (প্রাথমিক A2 তালিকা)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M12` (Zukunftspläne), `B2 M01` (Arbeitswelt im Wandel)
- **টার্গেট মডিউল (A1–B1):** `A2 M12`
- **মূল কাঠামো ও উদাহরণ:**
  - `warten auf + Akk., sich freuen auf/über + Akk., denken an + Akk., sprechen mit + Dat. über + Akk., sich interessieren für + Akk., träumen von + Dat.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ইমেইল লেখা (Ich freue mich auf Ihre Antwort!), ইন্টারভিউ (Ich interessiere mich für diese Ausbildung) ও কথোপকথনে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`warten auf, sich freuen auf/über, denken an, sich interessieren für, träumen von` + `da(r)-/wo(r)-` A2 M12-এ কুইজসহ)।

### ডোমেইন: Präpositionen

#### `GA2-04` — Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen)
- **বাংলা নাম:** দ্বৈত প্রিপজিশন (Wechselpräpositionen — Wo? Dativ বনাম Wohin? Akkusativ)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M02` (Wohnen und Umziehen)
- **টার্গেট মডিউল (A1–B1):** `A2 M02`
- **মূল কাঠামো ও উদাহরণ:**
  - `Wo? (Position/Zustand) → Dativ: Das Buch liegt auf dem Tisch.`
  - `Wohin? (Richtung/Bewegung) → Akkusativ: Ich lege das Buch auf den Tisch.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বাসা সাজানো, কর্মস্থলে যন্ত্রপাতি রাখা, দিকনির্দেশনা ও অফিস/হাসপাতালের অবস্থান বোঝাতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-27` — Erweiterte lokale & temporale Präpositionen (gegenüber, entlang, bis zu, in + Zukunft)
- **বাংলা নাম:** বিস্তৃত স্থান ও সময়বাচক প্রিপজিশন
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M02` (Wohnen und Umziehen), `A2 M06` (Unterwegs)
- **টার্গেট মডিউল (A1–B1):** `A2 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Lokal: gegenüber (+ Dat.), die Straße entlang (+ Akk. nachgestellt), bis zum Bahnhof, durch den Tunnel`
  - `Temporal: in zwei Wochen (Zukunft), vor einem Monat (Vergangenheit), ab nächster Woche, für drei Tage`
  - `gegenüber (vor- oder nachgestellt: dem Bahnhof gegenüber / gegenüber dem Bahnhof; bei Pronomen nachgestellt: mir gegenüber)`
  - `Modale/kausale Grundpräpositionen: aus Holz (Material), aus Angst / vor Freude (Grund), auf Deutsch (Sprache)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** পথনির্দেশ, ট্রেন ভ্রমণ, চুক্তির মেয়াদ ও কাজের সময়সূচিতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`in` ভবিষ্যৎ, `vor` অতীত, `gegenüber`, `entlang`, `aus Holz / vor Freude / auf Deutsch` A2 M06-এ কুইজসহ)।

### ডোমেইন: Kasus

#### `GA2-06` — Verben mit Dativobjekt (erweitert) & Verben mit Dativ + Akkusativ
- **বাংলা নাম:** Dativ ক্রিয়া ও দ্বিকর্মক ক্রিয়া (Dativ + Akkusativ)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M09` (Medien und Alltag), `A2 M11` (Feste und Kultur)
- **টার্গেট মডিউল (A1–B1):** `A2 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `Dativverben: antworten, danken, helfen, gratulieren, gefallen, gehören, passen, fehlen, glauben, raten, zuhören`
  - `Dativ + Akkusativ: geben, schenken, zeigen, schicken, leihen, erklären, empfehlen, wünschen`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ইমেইল পাঠানো, উপহার দেওয়া, সহকর্মীকে ব্যাখ্যা করা ও কাস্টমার সার্ভিসে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-32` — Temporaler Akkusativ (adverbiale Zeitangaben ohne Präposition)
- **বাংলা নাম:** প্রিপজিশন ছাড়া সময় ও সময়কালে Akkusativ (jeden Tag, nächsten Montag, den ganzen Tag)
- **অফিসিয়াল উৎস:** Netzwerk neu A2 (Lektion 6) / Profile Deutsch A1–B1 / Grammatik aktiv A1–B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M07` (Essen und Einladungen)
- **টার্গেট মডিউল (A1–B1):** `A2 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Zeitpunkt / Häufigkeit ohne Präposition → Akkusativ: jeden Tag, nächsten Montag, diesen Freitag, letztes Jahr (NIE *am jeden Tag!)`
  - `Zeitdauer ohne Präposition → Akkusativ: den ganzen Tag, eine ganze Woche, einen Monat lang, zwei Stunden`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কাজের রুটিন, শিফট, পরীক্ষার প্রস্তুতি, ইমেইল ও কথা বলায় প্রতিদিন ব্যবহৃত হয় (`*am jeden Tag` ভুল ঠেকাতে অত্যন্ত জরুরি)।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Temporaler Akkusativ`: `jeden Tag, nächsten Montag, den ganzen Tag` A2 M07-এ টেবিল ও কুইজসহ)।

### ডোমেইন: Syntax & Topologie

#### `GA2-07` — Objektreihenfolge im Mittelfeld: Dativ vor Akkusativ & Pronomenregel
- **বাংলা নাম:** বাক্যে দুটি কর্মের ক্রম: Dativ আগে Akkusativ পরে, ও সর্বনামের ব্যতিক্রম
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2–B1 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M09` (Medien und Alltag)
- **টার্গেট মডিউল (A1–B1):** `A2 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `2 Nomen (Dativ vor Akkusativ): Ich gebe dem Chef den Bericht.`
  - `Pronomen vor Nomen: Ich gebe ihm den Bericht. / Ich gebe ihn dem Chef.`
  - `2 Pronomen (Akkusativ vor Dativ!): Ich gebe ihn ihm. / Ich schicke es dir.`
  - `Bei Inversion kann ein Pronomen-Objekt vor einem Nomen-Subjekt stehen: Heute gibt ihm der Chef den Vertrag.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অফিসে ডকুমেন্ট পাঠানো, কাউকে কিছু দেওয়া বা ব্যাখ্যা করা—Goethe Schreiben ও Sprechen-এর অন্যতম সাধারণ ভুলের জায়গা।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Dativ vor Akkusativ`, `Pronomen vor Nomen`, `Akkusativ vor Dativ` ও ইনভার্শন A2 M09-এ টেবিল ও কুইজসহ)।

#### `GA2-28` — Mittelfeld-Grundregel TEKAMOLO & erweiterte Negation (nicht mehr, noch nicht, nie, nirgends)
- **বাংলা নাম:** বাক্যের মধ্যভাগে TEKAMOLO ক্রম এবং বিস্তৃত না-বোধক শব্দ
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2–B1 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M06` (Unterwegs)
- **টার্গেট মডিউল (A1–B1):** `A2 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `TE-KA-MO-LO: Ich fahre morgen (TE) wegen der Arbeit (KA) mit dem Zug (MO) nach Hamburg (LO).`
  - `nicht mehr (আর না), noch nicht (এখনো না), nie/niemals (কখনো না), nirgends/nirgendwo (কোথাও না)`
  - `Reihenfolge mehrerer Zeitangaben: allgemein vor spezifisch (am Montag um 10 Uhr)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** স্বাভাবিক জার্মান বাক্য সাজানো ও Schreiben-এ বাক্যের শুদ্ধ ক্রম বজায় রাখতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`TEKAMOLO`, একাধিক সময়ের ক্রম ও `nicht mehr/noch nicht/nie/nirgends` A2 M06-এ কুইজসহ)।

### ডোমেইন: Konnektoren

#### `GA2-08` — Kausale Nebensätze mit weil (Verbletztstellung & Verb-Komma-Verb)
- **বাংলা নাম:** weil দিয়ে কারণবাচক অধীন বাক্য (ক্রিয়া শেষে)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M01` (Kennenlernen)
- **টার্গেট মডিউল (A1–B1):** `A2 M01`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich lerne Deutsch, weil ich eine Ausbildung machen möchte.`
  - `Weil ich krank bin, bleibe ich zu Hause. (Verb–Komma–Verb)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** যে কোনো কারণ ব্যাখ্যা, ইন্টারভিউ (Warum möchten Sie diese Ausbildung machen?) ও ছুটি নেওয়ায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-09` — Objekt-/Inhaltssätze mit dass
- **বাংলা নাম:** dass দিয়ে অধীন বাক্য
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M03` (Arbeitswelt)
- **টার্গেট মডিউল (A1–B1):** `A2 M03`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich weiß / glaube / hoffe / finde, dass die Ausbildung sehr interessant ist.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** মতামত দেওয়া, অন্যের কথা জানানো ও ইমেইলে তথ্য নিশ্চিত করায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-10` — Konditionale & temporale Nebensätze mit wenn
- **বাংলা নাম:** wenn দিয়ে শর্তবাচক ও সময়বাচক অধীন বাক্য
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M06` (Unterwegs)
- **টার্গেট মডিউল (A1–B1):** `A2 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Wenn der Zug Verspätung hat, verpassen wir den Anschluss.`
  - `Separable Verben bleiben zusammen: wenn der Zug abfährt`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** শর্ত বলা, পরিকল্পনা, ভ্রমণ ও কর্মক্ষেত্রে জরুরি পরিস্থিতিতে করণীয় বলায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-11` — Temporale Nebensätze: als (einmalig Vergangenheit) vs. wenn
- **বাংলা নাম:** অতীতে একবার ঘটা (als) বনাম বারবার বা বর্তমান/ভবিষ্যৎ (wenn)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M11` (Feste und Kultur)
- **টার্গেট মডিউল (A1–B1):** `A2 M11`
- **মূল কাঠামো ও উদাহরণ:**
  - `Als ich zehn war, bekam ich mein erstes Fahrrad. (einmalig Vergangenheit)`
  - `Immer wenn ich Zeit habe, lerne ich Deutsch. (wiederholt / Gegenwart)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** শৈশব, স্কুলজীবন, প্রথম চাকরি ও ব্যক্তিগত অভিজ্ঞতা বর্ণনায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-12` — Indirekte Fragen mit ob (Ja/Nein) und W-Wörtern
- **বাংলা নাম:** পরোক্ষ প্রশ্ন (ob এবং W-প্রশ্নশব্দ দিয়ে)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2–B1 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M09` (Medien und Alltag), `A2 M11` (Feste und Kultur)
- **টার্গেট মডিউল (A1–B1):** `A2 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `Können Sie mir sagen, wann der Zug abfährt?`
  - `Ich möchte wissen, ob die Stelle noch frei ist. (nie wenn!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ভদ্রভাবে তথ্য জানতে চাওয়া, ফোন কল, অফিস ও ইন্টারভিউয়ের সবচেয়ে গুরুত্বপূর্ণ কাঠামো।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-13` — Konjunktionaladverb deshalb / deswegen (Position 1) vs. denn vs. weil
- **বাংলা নাম:** কারণ ও ফলাফলের সংযোজক: deshalb/deswegen (Position 1) বনাম denn বনাম weil
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M07` (Medien und Meinung)
- **টার্গেট মডিউল (A1–B1):** `B1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich bin krank, deshalb bleibe ich zu Hause. (Verb direkt nach deshalb!)`
  - `Vergleich: weil (Verb Ende) · denn (Pos. 0) · deshalb (Pos. 1 → Verb + Subjekt)`
  - `Weitere kausale/konsekutive Konjunktionaladverbien: also (Pos. 1: Es regnet, also bleiben wir hier), darum, folglich`
  - `ACHTUNG nämlich (kausal): steht NIE auf Position 1, sondern IMMER im Mittelfeld! (Ich bleibe zu Hause, ich bin nämlich krank.)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ইমেইলে যুক্তি দেওয়া, সিদ্ধান্তের কারণ জানানো ও মতামত লেখায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`deshalb`, `denn`, `weil`, `also` ও Mittelfeld-বাধ্যতামূলক `nämlich` B1 M07-এ কুইজসহ)।

#### `GA2-23` — Relativsätze im Nominativ und Akkusativ (Basis)
- **বাংলা নাম:** সম্বন্ধবাচক বাক্য — Nominativ ও Akkusativ (মৌলিক স্তর)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2–B1 / Profile Deutsch A2–B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M10` (Ämter und Bank), `B1 M04` (Wohnen und Nachbarschaft)
- **টার্গেট মডিউল (A1–B1):** `A2 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `Das ist der Brief, den ich heute bekommen habe. · Die Frau, die hier arbeitet, ist nett.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** মানুষ, বস্তু ও নথিপত্র স্পষ্টভাবে চিহ্নিত করায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

### ডোমেইন: Adjektive & Adverbien

#### `GA2-14` — Komparativ und Superlativ (prädikativ & adverbial + unregelmäßige Formen)
- **বাংলা নাম:** বিশেষণের তুলনামূলক (Komparativ) ও সর্বোচ্চ মাত্রা (Superlativ)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M05` (Einkaufen und Konsum)
- **টার্গেট মডিউল (A1–B1):** `A2 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `günstiger als · (genau)so bequem wie · am günstigsten`
  - `Unregelmäßig: gut/besser/am besten, viel/mehr/am meisten, gern/lieber/am liebsten, hoch/höher, nah/näher`
  - `Verstärkung: immer besser (ক্রমশ আরও ভালো)`
  - `Einsilbige Adjektive mit Umlaut: alt/älter, groß/größer, kalt/kälter, warm/wärmer, jung/jünger, kurz/kürzer, lang/länger`
  - `Superlativ -est- nach -t/-d/-s/-ß/-z/-x/-sch (am ältesten, am kürzesten, am heißesten — Ausnahme: am größten!); hoch/höher/am höchsten · nah/näher/am nächsten`
  - `Verstärkung: viel + Komparativ (viel besser — NIE *mehr besser!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কেনাকাটা, বাসা/চাকরির অফার তুলনা ও প্রেজেন্টেশনে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (Umlaut, `am größten/höchsten/nächsten`, `viel besser`, `immer + Komp.` A2 M05-এ কুইজসহ)।

#### `GA2-15` — Adjektivdeklination nach bestimmtem Artikel (der/die/das)
- **বাংলা নাম:** নির্দিষ্ট আর্টিকেলের (der/die/das) পরে বিশেষণের বিভক্তি
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M07` (Essen und Einladungen)
- **টার্গেট মডিউল (A1–B1):** `A2 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Nur 5 Stellen -e (Nom. m/f/n + Akk. f/n), sonst überall -en (inkl. Dativ & Plural)`
  - `Gleiche schwache Endungen auch nach dieser, jeder, welcher, alle, solcher (alle netten Kollegen)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বস্তু, খাবার, পোশাক, ফ্ল্যাট ও কাজের পরিবেশ বর্ণনায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GA2-16` — Adjektivdeklination nach unbestimmtem Artikel (ein/kein/mein)
- **বাংলা নাম:** অনির্দিষ্ট আর্টিকেলের (ein/kein/mein) পরে বিশেষণের বিভক্তি
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M07` (Essen und Einladungen)
- **টার্গেট মডিউল (A1–B1):** `A2 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `ein leckerer Kuchen (m Nom.), eine scharfe Suppe (f), ein frisches Brot (n Nom./Akk.), einen frischen Salat (m Akk.), mit einem netten Gast (Dat.)`
  - `Plural nach meine / keine immer -en: keine neuen Bücher, meine guten Freunde (NICHT *-e!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** রেস্তোরাঁ, কেনাকাটা, বাসা খোঁজা ও আবেদনপত্রে বর্ণনায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (একবচন ও বহুবচন `keine/meine + -en` A2 M07-এ যুক্ত)।

#### `GA2-17` — Adjektivdeklination ohne Artikel (Nullartikel / starke Deklination)
- **বাংলা নাম:** আর্টিকেল ছাড়া বিশেষণের বিভক্তি (Nullartikel / starke Deklination)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2–B1 / Profile Deutsch A2–B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M07` (Essen und Einladungen)
- **টার্গেট মডিউল (A1–B1):** `A2 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Nom.: guter Kaffee, frische Milch, kaltes Wasser, gute Freunde`
  - `Akk.: guten Kaffee, frische Milch, kaltes Wasser, gute Freunde`
  - `Dat.: mit gutem Kaffee, mit frischer Milch, mit kaltem Wasser, mit guten Freunden`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** খাবার-পানীয়, আবহাওয়া (bei schönem Wetter), কাজের অভিজ্ঞতা (mit großer Motivation, nach langer Erfahrung) ও চিঠির সম্ভাষণে (Liebe Freunde, Sehr geehrter Herr…) অত্যন্ত জরুরি!
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Nullartikel / starke Deklination` পূর্ণ Nom./Akk./Dat. টেবিল ও কুইজসহ A2 M07-এ)।

#### `GA2-18` — Besonderheiten der Adjektivdeklination (hoch, teuer, dunkel, Farben & Städtenamen)
- **বাংলা নাম:** বিশেষণ বিভক্তির ব্যতিক্রম (hoch → hoher, teuer → teurer, dunkel → dunkler, rosa/lila/Berliner)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2–B1 / Profile Deutsch A2–B1
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M07` (Essen und Einladungen)
- **টার্গেট মডিউল (A1–B1):** `A2 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `hoch → ein hoher Berg (c fällt weg) · teuer → ein teures Auto · dunkel → ein dunkler Raum`
  - `Indeklinabel: rosa, lila, prima, super, extra, Städtenamen auf -er (die Berliner U-Bahn)`
  - `Auch: sauer → saurer, sensibel → sensibler; Adjektive auf -e kein Doppel-e (müde → ein müder Mann); Städtenamen auf -er immer groß (die Berliner U-Bahn)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বর্ণনা, পোশাক, বাসা ও শহরের জায়গার নাম বলার সময় সঠিক বানান ও উচ্চারণে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`hoch→hoher`, `teuer→teurer`, `dunkel→dunkler`, `müde→müder`, `rosa/lila/Berliner` A2 M07-এ কুইজসহ)।

#### `GA2-29` — Lokale Richtungs- und Ortsadverbien (hin/her, hinein/heraus, oben/unten, drinnen/draußen)
- **বাংলা নাম:** স্থান ও দিকনির্দেশক ক্রিয়াবিশেষণ (hin/her, oben/unten, drinnen/draußen)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M02` (Wohnen und Umziehen)
- **টার্গেট মডিউল (A1–B1):** `A2 M02`
- **মূল কাঠামো ও উদাহরণ:**
  - `hin (vom Sprecher weg) vs. her (zum Sprecher hin): Komm herein! / Geh hinaus!`
  - `oben, unten, vorn, hinten, drinnen, draußen, rechts, links, geradeaus, dorthin, daher`
  - `Umgangssprachliche Kurzformen (wichtig für Hören!): rein, raus, rauf, runter, rüber (Komm rein! / Geh raus!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ভবনের ভেতর ও কর্মক্ষেত্রে নির্দেশনা বোঝা (Hören ও Alltag)।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`hin/her`, কথ্য `rein/raus/rauf/runter/rüber`, `oben/unten/drinnen/draußen` A2 M02-এ কুইজসহ)।

#### `GA2-33` — Temporal- und Fokuspartikeln (schon, erst, noch, nur)
- **বাংলা নাম:** সময় ও প্রত্যাশা-ভিত্তিক পার্টিকল (schon, erst, noch, nur)
- **অফিসিয়াল উৎস:** Profile Deutsch A2–B1 / Netzwerk neu A2–B1 / Grammatik aktiv A1–B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M06` (Unterwegs)
- **টার্গেট মডিউল (A1–B1):** `A2 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `schon (früher/mehr als erwartet) vs. erst (später/weniger als erwartet): Ich wohne schon zwei Jahre hier vs. erst zwei Jahre hier.`
  - `Der Bus kommt erst um 18 Uhr. · Schläfst du noch? (dauert an) · Ich habe nur 5 Euro. (Begrenzung)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Goethe Hören ও Lesen-এর সবচেয়ে পরিচিত ট্র্যাপ প্রশ্ন (সময়, ভাড়া, অভিজ্ঞতা ও বয়স বুঝতে) ও দৈনন্দিন কথায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`schon vs. erst`, `noch vs. nur` A2 M06-এ টেবিল ও কুইজসহ)।

### ডোমেইন: Modus

#### `GA2-20` — Konjunktiv II (Basis A2): höfliche Bitten, Wünsche & Ratschläge
- **বাংলা নাম:** ভদ্র অনুরোধ, ইচ্ছা ও পরামর্শে Konjunktiv II (könnte, sollte, hätte, wäre, würde)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M12` (Zukunftspläne), `B1 M02` (Arbeit und Bewerbung)
- **টার্গেট মডিউল (A1–B1):** `A2 M12`
- **মূল কাঠামো ও উদাহরণ:**
  - `Könnten Sie mir helfen? · Ich hätte gern einen Termin. · Wäre 15 Uhr gut? · Du solltest mehr schlafen. · Ich würde gern in München leben.`
  - `Modalverben im Konjunktiv II: Umlaut bei könnte, müsste, dürfte — KEIN Umlaut bei sollte, wollte!`
  - `Häufige starke Formen: wüsste, bräuchte, gäbe, käme, ginge`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অফিস, রেস্তোরাঁ, ডাক্তার, সহকর্মীকে ভদ্র অনুরোধ ও Goethe Sprechen যৌথ পরিকল্পনায়।
- **অডিট / অ্যাকশন নোট:** ভদ্র অনুরোধ ও ইচ্ছা সম্পূর্ণ কভার আছে (অবাস্তব শর্তবাক্য `Wenn ich Zeit hätte, würde ich…` GB1-14-এ আলাদাভাবে ট্র্যাক করা হয়েছে)।

### ডোমেইন: Passiv

#### `GA2-22` — Passiv Präsens (Grundform: werden + Partizip II)
- **বাংলা নাম:** বর্তমান কর্মবাচ্য (Passiv Präsens — প্রাথমিক রূপ)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2–B1 / Profile Deutsch A2–B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M10` (Ämter und Bank), `B1 M03` (Ausbildung und Beruf)
- **টার্গেট মডিউল (A1–B1):** `A2 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `Das Formular wird geprüft. · Der Brief wird von der Bank geschickt.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সরকারি অফিস, ব্যাংক, ওয়ার্কশপ ও হাসপাতালের প্রক্রিয়া বোঝায়।
- **অডিট / অ্যাকশন নোট:** A2 M10 ও B1 M03-এ ভালোভাবে কভার আছে।

### ডোমেইন: Pronomen

#### `GA2-25` — Indefinitpronomen als Stellvertreter (einer/keiner/welche, jemand, niemand)
- **বাংলা নাম:** বিশেষ্যের পরিবর্তে অনির্দিষ্ট সর্বনাম (einer, keiner, welche, jemand, niemand)
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M05` (Einkaufen und Konsum)
- **টার্গেট মডিউল (A1–B1):** `A2 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `Hast du einen Kuli? — Ja, ich habe einen. / Nein, ich habe keinen.`
  - `Hast du Äpfel? — Ja, ich habe welche. / Nein, ich habe keine.`
  - `Ist jemand da? — Nein, niemand.`
  - `Neutrum & Dativ als Stellvertreter: Hast du ein Auto? — Ja, ich habe eins/eines. / Ich fahre mit einem.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** স্বাভাবিক দৈনন্দিন কথোপকথন, দোকান, অফিস ও Hören পরীক্ষায় শব্দ পুনরাবৃত্তি এড়াতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`einer/keiner/eins/welche`, `jemand/niemand` A2 M05-এ টেবিল ও কুইজসহ)।

#### `GA2-26` — Demonstrativpronomen & Frageartikel erweitert (was für ein, jener, betontes der/die/das)
- **বাংলা নাম:** প্রশ্নবাচক was für ein ও জোরালো নির্দেশক সর্বনাম
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A1 M13` (Kleidung und Farben), `A2 M05` (Einkaufen und Konsum)
- **টার্গেট মডিউল (A1–B1):** `A2 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `Was für eine Wohnung suchen Sie? — Eine große mit Balkon. (Art/Qualität vs. welcher = Auswahl)`
  - `Kennst du den Mann? — Ja, den kenne ich! · jener / jene / jenes`
  - `was für ohne ein im Plural & bei unzählbaren Nomen: Was für Schuhe? / Was für Musik?`
  - `Betontes Demonstrativpronomen im Dativ Plural = denen (Mit denen spreche ich nicht — NICHT *den!)`
  - `derselbe (identisch) vs. der gleiche (selbe Art) · solch- (solche Probleme)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বাসা খোঁজা, কেনাকাটা ও কোনো কিছুর ধরন/মান জিজ্ঞাসা করায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`was für ein` Sg./Pl., betontes `denen`, `derselbe vs. der gleiche` A2 M05-এ যুক্ত)।

#### `GA2-31` — Possessivpronomen ohne Nomen (als Stellvertreter: meiner, meine, mein(e)s)
- **বাংলা নাম:** বিশেষ্য ছাড়া অধিকারসূচক সর্বনাম (meiner, meine, mein(e)s)
- **অফিসিয়াল উৎস:** Profile Deutsch A2–B1 / Netzwerk neu A2 / Schritte plus Neu A2–B1 / Grammatik aktiv A1–B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M05` (Einkaufen und Konsum)
- **টার্গেট মডিউল (A1–B1):** `A2 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `Maskulin Nom. -er / Neutrum Nom. & Akk. -(e)s (anders als Possessivartikel!): Ist das dein Schlüssel? — Ja, das ist meiner.`
  - `Ist das dein Handy? — Ja, das ist meins (meines). · Ist das deine Tasche? — Ja, das ist meine. · Ich suche meinen (Mantel).`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কথোপকথনে পুনরাবৃত্তি এড়ানো, কর্মক্ষেত্রে জিনিসপত্র শনাক্ত করা এবং Goethe Hören/Sprechen-এ।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Possessivpronomen ohne Nomen`: `meiner/meine/meins` A2 M05-এ টেবিল ও কুইজসহ)।

### ডোমেইন: Wortbildung & Rechtschreibung

#### `GA2-30` — Wortbildung A2: Verbpräfixe (trennbar, untrennbar & dual: durch-, über-, um-, unter-) & -ung/-heit/-keit
- **বাংলা নাম:** শব্দগঠন A2: ক্রিয়ার উপসর্গ (বিচ্ছিন্ন, অবিচ্ছিন্ন ও দ্বৈত) এবং বিশেষ্য প্রত্যয়
- **অফিসিয়াল উৎস:** Goethe-Zertifikat A2 / Profile Deutsch A2
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M08` (Lernen und Ausbildung)
- **টার্গেট মডিউল (A1–B1):** `A2 M08`
- **মূল কাঠামো ও উদাহরণ:**
  - `Untrennbar (kein ge-): be-, emp-, ent-, er-, ge-, miss-, ver-, zer-`
  - `Dual (Betonung entscheidet über Bedeutung!): úmfahren (trennbar: ধাক্কা দিয়ে ফেলে দেওয়া) vs. umfáhren (untrennbar: ঘুরে যাওয়া) · übersetzen (trennbar: পার করা vs. untrennbar: অনুবাদ করা) · wiederholen (trennbar: ফিরিয়ে আনা vs. untrennbar: পুনরাবৃত্তি করা)`
  - `Nomen-Suffixe (immer die!): -ung (Ausbildung), -heit (Gesundheit), -keit (Möglichkeit)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** নতুন শব্দের আর্টিকেল অনুমান (৯৯% নির্ভুলতা!) ও পার্টিসিপল গঠনে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (অবিচ্ছিন্ন ৮ উপসর্গ, দ্বৈত `umfahren/übersetzen/wiederholen`, `-ung/-heit/-keit` A2 M08-এ কুইজসহ)।
