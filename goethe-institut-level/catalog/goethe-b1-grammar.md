# Goethe-Zertifikat B1 (*Ausbildung প্রধান মানদণ্ড*) — সম্পূর্ণ ব্যাকরণ ক্যাটালগ (48টি ইউনিট)

> **স্তরের সারসংক্ষেপ:** তৃতীয় স্তর — স্বাধীন ভাষা ব্যবহার, জটিল ব্যাকরণ ও পেশাগত প্রস্তুতি  
> **বর্তমান প্রজেক্ট কভারেজ:** ✅ পূর্ণ কভার `48/48` · ⚠️ আংশিক `0` · 🟠 শুধু B2-তে `0` · ❌ অনুপস্থিত `0`  
> **উৎস:** `catalog/goethe-a1-b1-master-matrix.json` থেকে স্বয়ংক্রিয়ভাবে জেনারেটেড (`check_goethe_coverage.py`)

---

## দ্রুত সূচিপত্র (Quick Index)

| ID | ডোমেইন | জার্মান ব্যাকরণ বিষয় | বাংলা নাম | বর্তমান মডিউল | অবস্থা | টার্গেট মডিউল |
|---|---|---|---|---|---|---|
| `GB1-01` | Verben & Tempora | **Präteritum regelmäßiger, unregelmäßiger und gemischter Verben (Erzählvergangenheit)** | বর্ণনামূলক অতীত কাল (Präteritum — নিয়মিত, অনিয়মিত ও মিশ্র ক্রিয়া) | `B1 M01` | ✅ কভার আছে (A1–B1) | `B1 M01` |
| `GB1-02` | Verben & Tempora | **Plusquamperfekt (hatte / war + Partizip II) & Vorzeitigkeit mit nachdem** | পুরাঘটিত অতীত (Plusquamperfekt) এবং nachdem দিয়ে পূর্ববর্তিতা | `B1 M01`, `B1 M11` | ✅ কভার আছে (A1–B1) | `B1 M11` |
| `GB1-03` | Konnektoren | **Temporale Nebensätze vollständig: bevor/ehe, nachdem, während (Gleichzeitigkeit), bis, seit/seitdem, sobald, solange** | সময়বাচক অধীন বাক্য (সম্পূর্ণ B1 তালিকা: bevor, nachdem, während, bis, seit/seitdem, sobald, solange) | `B1 M01`, `B1 M11` | ✅ কভার আছে (A1–B1) | `B1 M01` |
| `GB1-04` | Konnektoren | **Kausale Nebensätze & Konnektoren: weil, da, denn, deshalb/deswegen/daher, wegen** | কারণবাচক বাক্য: weil, da (Vorfeld), denn, deshalb ও wegen | `A2 M01`, `B1 M05`, `B1 M07` | ✅ কভার আছে (A1–B1) | `B1 M05` |
| `GB1-05` | Konnektoren | **Konzessive Strukturen: obwohl (Nebensatz), trotzdem (Position 1), trotz + Genitiv** | বিপরীত কারণ বা ছাড় প্রকাশ (obwohl, trotzdem, trotz + Genitiv) | `B1 M05`, `B1 M07` | ✅ কভার আছে (A1–B1) | `B1 M05` |
| `GB1-06` | Konnektoren | **Finale Sätze: damit (verschiedene Subjekte) vs. um … zu (gleiches Subjekt)** | উদ্দেশ্যবাচক বাক্য: damit বনাম um … zu | `A2 M08`, `B1 M08` | ✅ কভার আছে (A1–B1) | `B1 M08` |
| `GB1-07` | Konnektoren | **Konsekutive Nebensätze: sodass / so …, dass (Folge)** | ফলাফলবাচক অধীন বাক্য (sodass / so …, dass) | `B1 M07` | ✅ কভার আছে (A1–B1) | `B1 M07` |
| `GB1-08` | Konnektoren | **Modale Infinitiv- & Nebensätze: ohne … zu / ohne dass & (an)statt … zu / (an)statt dass** | বিকল্প ও ব্যতিরেকমূলক বাক্য: ohne … zu / ohne dass এবং (an)statt … zu / (an)statt dass | `B1 M08` | ✅ কভার আছে (A1–B1) | `B1 M08` |
| `GB1-09` | Konnektoren | **Modale Instrumentalsätze: indem / dadurch, dass (Mittel / Methode)** | পদ্ধতি বা উপায় প্রকাশক বাক্য (indem / dadurch, dass) | `B1 M07`, `B2 M08` | ✅ কভার আছে (A1–B1) | `B1 M07` |
| `GB1-10` | Konnektoren | **Konditionale Konnektoren erweitert: wenn, falls & sonst (andernfalls)** | শর্তবাচক সংযোজক: wenn, falls এবং sonst (“নতুবা”) | `A2 M06`, `B1 M10`, `B2 M08` | ✅ কভার আছে (A1–B1) | `B1 M10` |
| `GB1-11` | Konnektoren | **Adversative Konnektoren (Gegensatz): während, aber, sondern, dagegen, jedoch, allerdings** | বৈপরীত্যমূলক সংযোজক (während, dagegen, jedoch, allerdings) | `B1 M07`, `B2 M06`, `B2 M09` | ✅ কভার আছে (A1–B1) | `B1 M07` |
| `GB1-12` | Konnektoren | **Zweiteilige Konnektoren (Doppelkonjunktionen)** | জোড়া সংযোজক (sowohl…als auch, nicht nur…sondern auch, weder…noch, entweder…oder, zwar…aber, einerseits…andererseits) | `B1 M07`, `B1 M09` | ✅ কভার আছে (A1–B1) | `B1 M09` |
| `GB1-13` | Konnektoren | **Proportionalsätze: je + Komparativ …, desto / umso + Komparativ …** | আনুপাতিক বাক্য (je … desto / umso … — যত …, তত …) | `B1 M06` | ✅ কভার আছে (A1–B1) | `B1 M06` |
| `GB1-14` | Modus | **Konjunktiv II (Gegenwart vollständig): Irreale Bedingungssätze (Wenn ich Zeit hätte, würde ich …) & irreale Wünsche** | অবাস্তব বর্তমান শর্তবাক্য (Wenn ich Zeit hätte, würde ich …) ও অবাস্তব ইচ্ছা | `A2 M12`, `B1 M02` | ✅ কভার আছে (A1–B1) | `B1 M02` |
| `GB1-15` | Modus | **Konjunktiv II: Irreale Vergleichssätze mit als ob / als** | অবাস্তব তুলনামূলক বাক্য (als ob / als + Konjunktiv II) | `B1 M07` | ✅ কভার আছে (A1–B1) | `B1 M07` |
| `GB1-16` | Modus | **Konjunktiv II der Vergangenheit (hätte / wäre + Partizip II — Einführung B1+)** | অতীতের অবাস্তব পরিস্থিতি বা আক্ষেপ (Konjunktiv II Vergangenheit — B1+ পরিচিতি) | `B1 M11`, `B2 M02` | ✅ কভার আছে (A1–B1) | `B1 M11` |
| `GB1-17` | Verben & Tempora | **Infinitiv mit zu (systematisch B1) vs. Verben ohne zu** | zu + Infinitiv-এর পূর্ণ নিয়ম বনাম zu-ছাড়া ক্রিয়া | `A2 M08`, `B1 M02` | ✅ কভার আছে (A1–B1) | `B1 M02` |
| `GB1-18` | Verben & Tempora | **Modalverb-Ersatz: nicht / kein / nur brauchen + zu + Infinitiv** | বাধ্যবাধকতা না থাকা: nicht / kein / nur brauchen + zu (= nicht müssen) | `B1 M02` | ✅ কভার আছে (A1–B1) | `B1 M02` |
| `GB1-19` | Verben & Tempora | **Das Verb lassen (4 B1-Bedeutungen: zurücklassen, Lass uns…, Veranlassung, lässt sich…)** | lassen ক্রিয়ার ৪টি B1 ব্যবহার (ফেলে আসা, প্রস্তাব, অন্যকে দিয়ে করানো, Passiv বিকল্প) | `B1 M03`, `B2 M03` | ✅ কভার আছে (A1–B1) | `B1 M03` |
| `GB1-20` | Passiv | **Vorgangspassiv vollständig (Präsens, Präteritum, Perfekt, unpersönliches Passiv, von/durch)** | ক্রিয়া-কর্মবাচ্য (Vorgangspassiv — বর্তমান, অতীত, Perfekt, অকর্তৃবাচক ও von/durch) | `A2 M10`, `B1 M03` | ✅ কভার আছে (A1–B1) | `B1 M03` |
| `GB1-21` | Passiv | **Passiv mit Modalverben (Präsens & Präteritum)** | Modalverb-সহ কর্মবাচ্য (বর্তমান ও অতীত) | `B1 M03`, `B1 M10` | ✅ কভার আছে (A1–B1) | `B1 M10` |
| `GB1-22` | Passiv | **Zustandspassiv (sein + Partizip II) vs. Vorgangspassiv** | অবস্থা-কর্মবাচ্য (Zustandspassiv: sein + Partizip II) বনাম ক্রিয়া-কর্মবাচ্য | `B1 M03`, `B2 M04` | ✅ কভার আছে (A1–B1) | `B1 M03` |
| `GB1-23` | Konnektoren | **Relativsätze in allen 4 Kasus (Nominativ, Akkusativ, Dativ & Genitiv dessen/deren)** | চারটি কারকে সম্বন্ধবাচক বাক্য (Nom., Akk., Dat. denen, Gen. dessen/deren) | `A2 M10`, `B1 M04` | ✅ কভার আছে (A1–B1) | `B1 M04` |
| `GB1-24` | Konnektoren | **Relativsätze mit Präpositionen** | প্রিপজিশনসহ সম্বন্ধবাচক বাক্য (in der, mit dem, auf den, für die) | `B1 M04` | ✅ কভার আছে (A1–B1) | `B1 M04` |
| `GB1-25` | Konnektoren | **Relativsätze mit wo (Orte) und was (nach alles, etwas, nichts, Superlativ, ganzem Satz)** | wo (স্থান) এবং was (alles/etwas/nichts/Superlativ/পুরো বাক্যের পর) দিয়ে সম্বন্ধবাচক বাক্য | `B1 M04` | ✅ কভার আছে (A1–B1) | `B1 M04` |
| `GB1-26` | Verben & Tempora | **Verben mit festen Präpositionen (B1-Vollprogramm) & Pronominaladverbien (da(r)- / wo(r)-)** | নির্দিষ্ট প্রিপজিশনসহ ক্রিয়া এবং da(r)- / wo(r)- যৌগ (বস্তু বনাম ব্যক্তি) | `A2 M12`, `B1 M06`, `B2 M01` | ✅ কভার আছে (A1–B1) | `B1 M06` |
| `GB1-27` | Syntax & Topologie | **Korrelate im Satzgefüge (es / da(r)- + Präposition vor dass-Satz & zu-Infinitiv)** | বাক্যের ধারক-শব্দ বা Korrelat (es, darauf, damit, daran — অধীন বাক্যের আগে) | `B1 M06`, `B2 M01` | ✅ কভার আছে (A1–B1) | `B1 M06` |
| `GB1-28` | Kasus | **Genitiv (Kasus des Besitzes & Genitiv-Attribute)** | সম্বন্ধ কারক (Genitiv — des/der এবং -s/-es প্রত্যয়) | `B1 M05` | ✅ কভার আছে (A1–B1) | `B1 M05` |
| `GB1-29` | Präpositionen | **Präpositionen mit Genitiv (wegen, trotz, während, (an)statt, innerhalb, außerhalb)** | Genitiv প্রিপজিশন (wegen, trotz, während, (an)statt, innerhalb, außerhalb) | `B1 M05` | ✅ কভার আছে (A1–B1) | `B1 M05` |
| `GB1-30` | Kasus | **n-Deklination (schwache Maskulina)** | n-Deklination (বিশেষ পুংলিঙ্গ বিশেষ্যে -(e)n যুক্ত হওয়া) | `B1 M05`, `B1 M06`, `B1 M12` | ✅ কভার আছে (A1–B1) | `B1 M06` |
| `GB1-31` | Adjektive & Adverbien | **Adjektivdeklination vollständig (alle 3 Typen inkl. Nullartikel & Genitiv)** | বিশেষণ বিভক্তির সম্পূর্ণ ৩টি ধারা (নির্দিষ্ট, অনির্দিষ্ট, শূন্য আর্টিকেল ও Genitiv) | `A2 M07`, `B1 M05` | ✅ কভার আছে (A1–B1) | `B1 M05` |
| `GB1-32` | Adjektive & Adverbien | **Attributiver Komparativ und Superlativ vor Nomen (dekliniert)** | বিশেষ্যের আগে বিভক্তিসহ তুলনামূলক ও সর্বোচ্চ মাত্রা | `A2 M07` | ✅ কভার আছে (A1–B1) | `A2 M05` |
| `GB1-33` | Adjektive & Adverbien | **Partizip I (-end) und Partizip II als Adjektiv vor Nomen** | Partizip I (-end) ও Partizip II বিশেষণ হিসেবে (বিশেষ্যের আগে) | `B1 M09`, `B2 M04` | ✅ কভার আছে (A1–B1) | `B1 M09` |
| `GB1-34` | Nomen & Artikel | **Substantivierte Adjektive und Partizipien** | বিশেষ্যে রূপান্তরিত বিশেষণ ও পার্টিসিপল (etwas Neues, der/ein Bekannter, der Angestellte) | `B1 M09` | ✅ কভার আছে (A1–B1) | `B1 M09` |
| `GB1-35` | Pronomen | **Indefinitpronomen & Deklination (jemand/jemanden/jemandem, niemand, irgend-, man → einen/einem)** | অনির্দিষ্ট সর্বনামের কারক রূপ (jemand, niemand, irgend- এবং man-এর Akk./Dat. রূপ) | `B1 M10` | ✅ কভার আছে (A1–B1) | `B1 M10` |
| `GB1-36` | Pronomen | **Reziproke Pronomen (sich / einander / miteinander)** | পারস্পরিক সর্বনাম (sich / einander / miteinander) | `B1 M09` | ✅ কভার আছে (A1–B1) | `B1 M09` |
| `GB1-37` | Verben & Tempora | **Futur I für Vermutung, Prognose und Versprechen** | অনুমান, পূর্বাভাস ও প্রতিশ্রুতিতে Futur I | `A2 M12`, `B1 M08` | ✅ কভার আছে (A1–B1) | `B1 M08` |
| `GB1-38` | Modus | **Indirekte Rede (Basis B1: dass/indirekte Frage + rezeptives Konjunktiv I sei/habe)** | পরোক্ষ উক্তি (B1 ভিত্তি ও সংবাদে Konjunktiv I চেনা) | `B1 M07`, `B2 M05` | ✅ কভার আছে (A1–B1) | `B1 M07` |
| `GB1-39` | Adjektive & Adverbien | **Modalpartikeln / Abtönungspartikeln (doch, mal, ja, denn, eigentlich, schon, wohl, eben/halt)** | কথ্য ভাবপ্রকাশক অব্যয় (Modalpartikeln: doch, mal, ja, denn, eigentlich, schon) | `B1 M10`, `B2 M02` | ✅ কভার আছে (A1–B1) | `B1 M10` |
| `GB1-40` | Text & Pragmatik | **Textkohäsion & Strukturierungsmittel für B1 Schreiben und Sprechen** | রচনা ও প্রেজেন্টেশন সাজানোর সংযোজক ও কাঠামো (Redemittel) | `B1 M07`, `B1 M10`, `B1 M11` | ✅ কভার আছে (A1–B1) | `B1 M11` |
| `GB1-41` | Verben & Tempora | **Doppelter Infinitiv (Modalverb im Perfekt — rezeptiv B1) vs. Präteritum** | Perfekt-এ Modalverb-এর দ্বৈত Infinitiv (চেনা) বনাম Präteritum | `B1 M10` | ✅ কভার আছে (A1–B1) | `B1 M10` |
| `GB1-42` | Wortbildung & Rechtschreibung | **Wortbildung B1: Adjektiv- & Nomen-Suffixe, Verb-Substantivierung & Fugenlaute** | শব্দগঠন B1: বিশেষণ ও বিশেষ্যের প্রত্যয়, ক্রিয়ার বিশেষ্য রূপ ও সংযোগ-বর্ণ (Fugen-s) | `B1 M10`, `B2 M03`, `B2 M11` | ✅ কভার আছে (A1–B1) | `B1 M10` |
| `GB1-43` | Syntax & Topologie | **Topologie & Satzfeldermodell: Vorfeld, Mittelfeld (TEKAMOLO + Pronomen) & Nachfeld** | জার্মান বাক্যের ৩ ক্ষেত্র: Vorfeld, Mittelfeld ও Nachfeld | `B1 M11` | ✅ কভার আছে (A1–B1) | `B1 M11` |
| `GB1-44` | Wortbildung & Rechtschreibung | **Zeichensetzung & Rechtschreibung für B1 Schreiben (Kommaregeln, dass vs. das, ß vs. ss, Anrede)** | B1 লেখার বিরামচিহ্ন ও বানানবিধি (কমা, dass বনাম das, ß বনাম ss, আনুষ্ঠানিক সম্ভাষণ) | `B1 M04`, `B1 M10`, `B1 M12` | ✅ কভার আছে (A1–B1) | `B1 M12` |
| `GB1-45` | Adjektive & Adverbien | **Adjektive mit festen Präpositionen** | নির্দিষ্ট প্রিপজিশনযুক্ত বিশেষণ (zufrieden mit, interessiert an, stolz auf, allergisch gegen…) | `B1 M06` | ✅ কভার আছে (A1–B1) | `B1 M06` |
| `GB1-46` | Nomen & Artikel | **Nomen mit festen Präpositionen (B1-Kernverbindungen)** | নির্দিষ্ট প্রিপজিশনযুক্ত বিশেষ্য — B1 মূল তালিকা (Interesse an, Angst vor, Lust auf, Antwort auf…) | `B1 M06` | ✅ কভার আছে (A1–B1) | `B1 M06` |
| `GB1-47` | Pronomen | **Quantoren / unbestimmte Artikelwörter (viele, wenige, einige, manche, mehrere, beide / die beiden) + Adjektivdeklination** | অনির্দিষ্ট পরিমাণবাচক শব্দ (viele, einige, manche, mehrere, beide) ও তাদের পর বিশেষণ বিভক্তি | `B1 M09` | ✅ কভার আছে (A1–B1) | `B1 M09` |
| `GB1-48` | Konnektoren | **Konsekutive Infinitivkonstruktion: zu + Adjektiv + um … zu & nicht + Adjektiv + genug, um … zu** | ফলাফলবাচক Infinitiv গঠন (zu + বিশেষণ + um … zu এবং nicht … genug, um … zu) | `B1 M08` | ✅ কভার আছে (A1–B1) | `B1 M08` |

---

## বিস্তারিত ব্যাকরণ বিবরণী (উৎস, কাঠামো ও ব্যবহারিক পরিস্থিতি)

### ডোমেইন: Verben & Tempora

#### `GB1-01` — Präteritum regelmäßiger, unregelmäßiger und gemischter Verben (Erzählvergangenheit)
- **বাংলা নাম:** বর্ণনামূলক অতীত কাল (Präteritum — নিয়মিত, অনিয়মিত ও মিশ্র ক্রিয়া)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M01` (Lebenswege)
- **টার্গেট মডিউল (A1–B1):** `B1 M01`
- **মূল কাঠামো ও উদাহরণ:**
  - `Regelmäßig (-te): machte, arbeitete · Unregelmäßig (Vokalwechsel): ging, kam, sah, sprach, blieb`
  - `Gemischt: brachte, dachte, wusste, kannte, nannte`
  - `Starke Verben: 1. und 3. Person Singular immer gleich und OHNE -t (ich ging / er ging — NIE *er gingt!); nach -t/-d/-m/-n → -ete (antwortete, öffnete); es gab, wurde`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সংবাদপত্র, ব্লগ, গল্প (Lesen) এবং জীবনবৃত্তান্ত/রিপোর্ট লেখায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-02` — Plusquamperfekt (hatte / war + Partizip II) & Vorzeitigkeit mit nachdem
- **বাংলা নাম:** পুরাঘটিত অতীত (Plusquamperfekt) এবং nachdem দিয়ে পূর্ববর্তিতা
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M01` (Lebenswege), `B1 M11` (Präsentieren)
- **টার্গেট মডিউল (A1–B1):** `B1 M11`
- **মূল কাঠামো ও উদাহরণ:**
  - `Nachdem ich die Schule beendet hatte (1. Aktion), begann ich eine Ausbildung (2. Aktion).`
  - `Nachdem er angekommen war, rief er an.`
  - `WICHTIG Zeitenfolge Gegenwart/Zukunft mit nachdem (Perfekt → Präsens/Futur I): Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** জীবনের ধারাবাহিক ঘটনা বর্ণনা, রিপোর্ট লেখা ও B1 Lesen-এ ঘটনার সময়ক্রম বুঝতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Plusquamperfekt` ও বর্তমান/ভবিষ্যতের `nachdem + Perfekt → Präsens` B1 M01 ও M11-এ কুইজসহ)।

#### `GB1-17` — Infinitiv mit zu (systematisch B1) vs. Verben ohne zu
- **বাংলা নাম:** zu + Infinitiv-এর পূর্ণ নিয়ম বনাম zu-ছাড়া ক্রিয়া
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M08` (Lernen und Ausbildung), `B1 M02` (Arbeit und Bewerbung)
- **টার্গেট মডিউল (A1–B1):** `B1 M02`
- **মূল কাঠামো ও উদাহরণ:**
  - `Mit zu: vorhaben, versuchen, vergessen, hoffen, empfehlen, raten, versprechen, sich freuen, Lust/Zeit haben, es ist wichtig/schwer`
  - `Ohne zu: Modalverben, gehen, fahren, bleiben, lernen, sehen, hören, lassen, helfen`
  - `helfen & lernen: kurz ohne zu (Ich helfe dir kochen), länger oft mit zu (Sie hilft mir, den Brief zu schreiben)`
  - `Infinitiv mit zu + Modalverb / Passiv: Ich hoffe, bald arbeiten zu können / eingeladen zu werden.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ইমেইল, পরিকল্পনা, ইন্টারভিউ ও পরামর্শ দেওয়া—B1 Schreiben-এ অপরিহার্য।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`zu`-সহ ও `zu`-ছাড়া পূর্ণ তালিকা, `helfen/lernen` এবং Modalverb-সহ `arbeiten zu können` B1 M02-এ কুইজসহ)।

#### `GB1-18` — Modalverb-Ersatz: nicht / kein / nur brauchen + zu + Infinitiv
- **বাংলা নাম:** বাধ্যবাধকতা না থাকা: nicht / kein / nur brauchen + zu (= nicht müssen)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M02` (Arbeit und Bewerbung)
- **টার্গেট মডিউল (A1–B1):** `B1 M02`
- **মূল কাঠামো ও উদাহরণ:**
  - `Du brauchst heute nicht zu kommen. (= Du musst heute nicht kommen.)`
  - `Sie brauchen kein Geld mitzubringen. · Ich brauche nur noch zu unterschreiben.`
  - `ACHTUNG: brauchen + zu NUR mit Negation oder Einschränkung (nicht, kein, nur, bloß) — NIE positiv (*Ich brauche zu arbeiten ist FALSCH → Ich muss arbeiten!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কর্মক্ষেত্র, অফিস ও দৈনন্দিন কথায় ভদ্রভাবে 'দরকার নেই' বোঝাতে জার্মানরা nicht müssen-এর বদলে এটাই বেশি বলে!
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`nicht / kein / nur brauchen + zu` ও হ্যাঁ-বোধক সতর্কতা B1 M02-এ টেবিল ও কুইজসহ)।

#### `GB1-19` — Das Verb lassen (4 B1-Bedeutungen: zurücklassen, Lass uns…, Veranlassung, lässt sich…)
- **বাংলা নাম:** lassen ক্রিয়ার ৪টি B1 ব্যবহার (ফেলে আসা, প্রস্তাব, অন্যকে দিয়ে করানো, Passiv বিকল্প)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M03` (Ausbildung und Beruf), `B2 M03` (Studium und Wissenschaft)
- **টার্গেট মডিউল (A1–B1):** `B1 M03`
- **মূল কাঠামো ও উদাহরণ:**
  - `1. Zurücklassen: Ich habe den Schlüssel zu Hause gelassen.`
  - `2. Aufforderung: Lass uns eine Pause machen!`
  - `3. Veranlassung: Ich lasse mir die Haare schneiden. / Ich lasse mein Auto reparieren.`
  - `4. Passivalternative: Das Problem lässt sich leicht lösen. (= kann gelöst werden)`
  - `Perfekt-Falle bei Veranlassung (Ersatzinfinitiv!): Ich habe mein Auto reparieren lassen (NIE *reparieren gelassen!) vs. Vollverb: Ich habe den Schlüssel zu Hause gelassen.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** গাড়ি/ফোন মেরামত, চুল কাটা, সহকর্মীকে প্রস্তাব দেওয়া ও অফিসের সমস্যা সমাধানে প্রচুর ব্যবহৃত হয়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`lassen`-এর ৪টি B1 অর্থ + Perfekt Ersatzinfinitiv `habe reparieren lassen` B1 M03-এ কুইজসহ)।

#### `GB1-26` — Verben mit festen Präpositionen (B1-Vollprogramm) & Pronominaladverbien (da(r)- / wo(r)-)
- **বাংলা নাম:** নির্দিষ্ট প্রিপজিশনসহ ক্রিয়া এবং da(r)- / wo(r)- যৌগ (বস্তু বনাম ব্যক্তি)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M12` (Zukunftspläne), `B1 M06` (Konsum und Geld), `B2 M01` (Arbeitswelt im Wandel)
- **টার্গেট মডিউল (A1–B1):** `B1 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Sachen: warten auf → Worauf wartest du? — Ich warte darauf. (r vor Vokal: daran, darüber, worauf, womit, davon)`
  - `Personen: Auf wen wartest du? — Ich warte auf ihn.`
  - `Kernverben: achten auf, antworten auf, sich bedanken für, beginnen mit, sich beschweren über, bitten um, denken an, sich entschuldigen für, fragen nach, sich freuen auf/über, sich gewöhnen an, glauben an, hoffen auf, sich interessieren für, sich kümmern um, sich informieren über, teilnehmen an, träumen von, sich vorbereiten auf, warten auf`
  - `Verben mit 2 Ergänzungen / 2 Präpositionen (Ausbildung-Kern!): sich bedanken bei + Dat. für + Akk., sich entschuldigen bei + Dat. für + Akk., sich beschweren bei + Dat. über + Akk., sprechen/streiten mit + Dat. über + Akk., bitten + Akk. um + Akk., danken + Dat. für + Akk., gratulieren + Dat. zu + Dat., einladen + Akk. zu + Dat.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Goethe B1 Schreiben (আবেদন, অভিযোগ, ইমেইল) ও Sprechen-এ প্রতিদিন লাগে—সবচেয়ে বেশি নম্বর ওঠা/কাটার জায়গা!
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (সম্পূর্ণ B1 ও Ausbildung প্রিপজিশনযুক্ত ক্রিয়া, ২-প্রিপজিশন ক্রিয়া ও `da(r)-/wo(r)-` B1 M06-এ কুইজসহ)।

#### `GB1-37` — Futur I für Vermutung, Prognose und Versprechen
- **বাংলা নাম:** অনুমান, পূর্বাভাস ও প্রতিশ্রুতিতে Futur I
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M12` (Zukunftspläne), `B1 M08` (Umwelt und Mobilität)
- **টার্গেট মডিউল (A1–B1):** `B1 M08`
- **মূল কাঠামো ও উদাহরণ:**
  - `Vermutung: Er wird wohl noch im Stau stehen. · Versprechen: Ich werde mich bald melden.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ভবিষ্যৎ পূর্বাভাস, পরিবেশ/সমাজ আলোচনা ও প্রতিশ্রুতি দেওয়ায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-41` — Doppelter Infinitiv (Modalverb im Perfekt — rezeptiv B1) vs. Präteritum
- **বাংলা নাম:** Perfekt-এ Modalverb-এর দ্বৈত Infinitiv (চেনা) বনাম Präteritum
- **অফিসিয়াল উৎস:** Profile Deutsch B1
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** রিসেপ্টিভ B1+ (Rezeptiv / B1+ সীমারেখা)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M10` (Behörden und Rechte)
- **টার্গেট মডিউল (A1–B1):** `B1 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `Rezeptiv: Ich habe gestern nicht kommen können. (Im Alltag & Schreiben bevorzugt man Präteritum: Ich konnte nicht kommen.)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অতীতের কথা পড়তে ও শুনতে গিয়ে `habe … machen müssen / können` দেখে বিভ্রান্ত না হওয়ার জন্য।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`rezeptiv_b1_plus` রিসেপ্টিভ নোট B1 M10-এ)।

### ডোমেইন: Konnektoren

#### `GB1-03` — Temporale Nebensätze vollständig: bevor/ehe, nachdem, während (Gleichzeitigkeit), bis, seit/seitdem, sobald, solange
- **বাংলা নাম:** সময়বাচক অধীন বাক্য (সম্পূর্ণ B1 তালিকা: bevor, nachdem, während, bis, seit/seitdem, sobald, solange)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M01` (Lebenswege), `B1 M11` (Präsentieren)
- **টার্গেট মডিউল (A1–B1):** `B1 M01`
- **মূল কাঠামো ও উদাহরণ:**
  - `bis (Endpunkt): Warte hier, bis ich zurückkomme.`
  - `seit / seitdem (Beginn in Vergangenheit, dauert an): Seitdem ich in Deutschland wohne, spreche ich täglich Deutsch.`
  - `während (Gleichzeitigkeit): Während ich koche, höre ich Nachrichten.`
  - `sobald (sofort danach): Sobald ich Zeit habe, rufe ich dich an. · solange (Zeitdauer): Solange es regnet, bleiben wir drinnen.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** দৈনন্দিন পরিকল্পনা, কাজের সময়সীমা, প্রবাস জীবনের অভিজ্ঞতা ও B1 Schreiben/Sprechen-এ।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`bevor/ehe, nachdem, während, bis, seit/seitdem, sobald, solange` B1 M01-এ টেবিল ও কুইজসহ)।

#### `GB1-04` — Kausale Nebensätze & Konnektoren: weil, da, denn, deshalb/deswegen/daher, wegen
- **বাংলা নাম:** কারণবাচক বাক্য: weil, da (Vorfeld), denn, deshalb ও wegen
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M01` (Kennenlernen), `B1 M05` (Gesundheit und Pflege), `B1 M07` (Medien und Meinung)
- **টার্গেট মডিউল (A1–B1):** `B1 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `da (oft am Satzanfang, bekannter Grund): Da ich heute krank bin, kann ich leider nicht kommen.`
  - `weil · denn · deshalb/deswegen/daher · wegen + Genitiv`
  - `Kausal-Adverb im Mittelfeld: nämlich (NIE Position 1!: Ich bleibe zu Hause, ich bin nämlich krank.)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** আনুষ্ঠানিক ইমেইল (B1 Schreiben Teil 3: ছুটি/বাতিল), যুক্তি ও ব্যাখ্যায় `da` অত্যন্ত প্রচলিত।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (কারণবাচক `da` B1 M05-এ এবং `nämlich` B1 M07-এ কুইজসহ)।

#### `GB1-05` — Konzessive Strukturen: obwohl (Nebensatz), trotzdem (Position 1), trotz + Genitiv
- **বাংলা নাম:** বিপরীত কারণ বা ছাড় প্রকাশ (obwohl, trotzdem, trotz + Genitiv)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M05` (Gesundheit und Pflege), `B1 M07` (Medien und Meinung)
- **টার্গেট মডিউল (A1–B1):** `B1 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `Obwohl es regnet, geht er spazieren. = Es regnet, trotzdem geht er spazieren. = Trotz des Regens geht er spazieren.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** মতামত লেখা (Schreiben Teil 2), চ্যালেঞ্জ জয় করার গল্প ও বিতর্কে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-06` — Finale Sätze: damit (verschiedene Subjekte) vs. um … zu (gleiches Subjekt)
- **বাংলা নাম:** উদ্দেশ্যবাচক বাক্য: damit বনাম um … zu
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M08` (Lernen und Ausbildung), `B1 M08` (Umwelt und Mobilität)
- **টার্গেট মডিউল (A1–B1):** `B1 M08`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich lerne Deutsch, um die Prüfung zu bestehen. (gleiches Subjekt)`
  - `Der Lehrer erklärt langsam, damit alle Schüler es verstehen. (verschiedene Subjekte)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কাজের উদ্দেশ্য, সহায়তা ও পরিবেশ/ক্যারিয়ার পরিকল্পনা ব্যাখ্যায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-07` — Konsekutive Nebensätze: sodass / so …, dass (Folge)
- **বাংলা নাম:** ফলাফলবাচক অধীন বাক্য (sodass / so …, dass)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M07` (Medien und Meinung)
- **টার্গেট মডিউল (A1–B1):** `B1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Es hat stark geregnet, sodass die Straßen nass waren.`
  - `Der Kurs war so intensiv, dass ich schnell B1 bestanden habe.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ঘটনার ফলাফল ব্যাখ্যা, অভিযোগের ইমেইল, ফোরাম পোস্ট (Schreiben Teil 1 ও 2) ও B1 Lesen-এ।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`sodass` ও `so …, dass` B1 M07-এ টেবিল ও কুইজসহ)।

#### `GB1-08` — Modale Infinitiv- & Nebensätze: ohne … zu / ohne dass & (an)statt … zu / (an)statt dass
- **বাংলা নাম:** বিকল্প ও ব্যতিরেকমূলক বাক্য: ohne … zu / ohne dass এবং (an)statt … zu / (an)statt dass
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M08` (Umwelt und Mobilität)
- **টার্গেট মডিউল (A1–B1):** `B1 M08`
- **মূল কাঠামো ও উদাহরণ:**
  - `Gleiches Subjekt: Er ging weg, ohne ein Wort zu sagen. · Anstatt fernzusehen, lerne ich Deutsch.`
  - `Verschiedene Subjekte: Er ging weg, ohne dass ich es bemerkte. · Statt dass wir Auto fahren, nehmen wir den Zug.`
  - `Passendes Konjunktionaladverb (Pos. 1): stattdessen (Er fährt nicht Auto; stattdessen nimmt er den Zug.)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** B1 Schreiben ও Sprechen-এ উচ্চ মানের বাক্য তৈরি (পরীক্ষায় ভালো স্কোরের অন্যতম চাবিকাঠি)।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`ohne … zu / ohne dass`, `(an)statt … zu / dass` ও `stattdessen` B1 M08-এ টেবিল ও কুইজসহ)।

#### `GB1-09` — Modale Instrumentalsätze: indem / dadurch, dass (Mittel / Methode)
- **বাংলা নাম:** পদ্ধতি বা উপায় প্রকাশক বাক্য (indem / dadurch, dass)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M07` (Medien und Meinung), `B2 M08` (Umwelt und Technik)
- **টার্গেট মডিউল (A1–B1):** `B1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Man lernt eine Sprache schnell, indem man jeden Tag laut spricht.`
  - `Er spart Geld, indem er selbst kocht.`
  - `Subjektregel: indem bei gleichem Subjekt · dadurch, dass bei verschiedenen Subjekten (Die Luft wird sauberer, dadurch, dass mehr Menschen Bahn fahren.)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সমাধান প্রস্তাব করা, পরিবেশ/স্বাস্থ্য/পড়াশোনার পরামর্শ ও B1 Sprechen Teil 2 প্রেজেন্টেশনে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`indem` একই কর্তা বনাম `dadurch, dass` ভিন্ন কর্তা B1 M07-এ কুইজসহ)।

#### `GB1-10` — Konditionale Konnektoren erweitert: wenn, falls & sonst (andernfalls)
- **বাংলা নাম:** শর্তবাচক সংযোজক: wenn, falls এবং sonst (“নতুবা”)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M06` (Unterwegs), `B1 M10` (Behörden und Rechte), `B2 M08` (Umwelt und Technik)
- **টার্গেট মডিউল (A1–B1):** `B1 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `Falls Sie noch Fragen haben, stehe ich Ihnen gern zur Verfügung.`
  - `Wir müssen uns beeilen, sonst verpassen wir den Zug. (Position 1 → Verb + Subjekt)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** আনুষ্ঠানিক ইমেইল সমাপ্তি (Falls Sie Fragen haben…), কর্মক্ষেত্রের সতর্কতা ও পরিকল্পনায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`falls` ও `sonst` B1 M10-এ টেবিল ও কুইজসহ)।

#### `GB1-11` — Adversative Konnektoren (Gegensatz): während, aber, sondern, dagegen, jedoch, allerdings
- **বাংলা নাম:** বৈপরীত্যমূলক সংযোজক (während, dagegen, jedoch, allerdings)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M07` (Medien und Meinung), `B2 M06` (Wirtschaft und Konsum), `B2 M09` (Gesellschaft und Politik)
- **টার্গেট মডিউল (A1–B1):** `B1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Während es im Norden regnet, scheint im Süden die Sonne.`
  - `Die App ist praktisch; allerdings / jedoch kostet sie viel Geld.`
  - `Position von jedoch: flexibel auf Position 0 (..., jedoch es kostet viel) ODER Position 1 (..., jedoch kostet es viel)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সুবিধা-অসুবিধা (Vor- und Nachteile) আলোচনা — Goethe B1 Schreiben Teil 2 ও Sprechen Teil 2-এর প্রাণ।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (বৈপরীত্যমূলক `während`, `dagegen`, `jedoch` Pos. 0/1 ও `allerdings` B1 M07-এ)।

#### `GB1-12` — Zweiteilige Konnektoren (Doppelkonjunktionen)
- **বাংলা নাম:** জোড়া সংযোজক (sowohl…als auch, nicht nur…sondern auch, weder…noch, entweder…oder, zwar…aber, einerseits…andererseits)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M07` (Medien und Meinung), `B1 M09` (Gesellschaft und Zusammenleben)
- **টার্গেট মডিউল (A1–B1):** `B1 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `sowohl … als auch · nicht nur … sondern auch · weder … noch (ohne nicht!) · entweder … oder · zwar … aber · einerseits … andererseits`
  - `Wortstellung & Komma der Doppelkonjunktionen: entweder…oder (Pos. 0/1, kein Komma), weder…noch & einerseits…andererseits (Pos. 1), zwar…aber (Pos. 1/Mittelfeld + Pos. 0, Komma vor aber)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** B1 মতামত লেখা, প্রেজেন্টেশন ও বিতর্কে যুক্তি সুসংগঠিত করতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-13` — Proportionalsätze: je + Komparativ …, desto / umso + Komparativ …
- **বাংলা নাম:** আনুপাতিক বাক্য (je … desto / umso … — যত …, তত …)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M06` (Konsum und Geld)
- **টার্গেট মডিউল (A1–B1):** `B1 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Je mehr ich übe, desto sicherer spreche ich. (je-Satz: Verb Ende · desto-Satz: Komparativ + Verb!)`
  - `Mit Nomen bleiben Komparativ + Nomen zusammen: Je mehr Bücher ich lese, desto bessere Noten bekomme ich.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** তুলনামূলক যুক্তি, অর্থনীতি/কেনাকাটা ও পরীক্ষার প্রস্তুতিতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-23` — Relativsätze in allen 4 Kasus (Nominativ, Akkusativ, Dativ & Genitiv dessen/deren)
- **বাংলা নাম:** চারটি কারকে সম্বন্ধবাচক বাক্য (Nom., Akk., Dat. denen, Gen. dessen/deren)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M10` (Ämter und Bank), `B1 M04` (Wohnen und Nachbarschaft)
- **টার্গেট মডিউল (A1–B1):** `B1 M04`
- **মূল কাঠামো ও উদাহরণ:**
  - `der/die/das/die · den/die/das/die · dem/der/dem/denen · dessen (m/n) / deren (f/Pl.)`
  - `Nach dessen/deren steht KEIN Artikel und das Adjektiv bekommt starke Endungen (wie Nullartikel): der Mann, dessen alter Hund bellt / mit deren neuem Auto`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ব্যক্তি, কোম্পানি, বাসা ও নথিপত্রের বিস্তারিত বিবরণে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (৪টি কারক + `dessen/deren`-এর পর আর্টিকেলহীন শক্ত বিশেষণ বিভক্তি B1 M04-এ যুক্ত)।

#### `GB1-24` — Relativsätze mit Präpositionen
- **বাংলা নাম:** প্রিপজিশনসহ সম্বন্ধবাচক বাক্য (in der, mit dem, auf den, für die)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M04` (Wohnen und Nachbarschaft)
- **টার্গেট মডিউল (A1–B1):** `B1 M04`
- **মূল কাঠামো ও উদাহরণ:**
  - `Die Firma, bei der ich arbeite, sucht Azubis.`
  - `Das Thema, über das wir diskutieren, ist wichtig.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কর্মক্ষেত্র, বাসস্থান ও B1 Schreiben/Sprechen-এ উন্নত বাক্য গঠনে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-25` — Relativsätze mit wo (Orte) und was (nach alles, etwas, nichts, Superlativ, ganzem Satz)
- **বাংলা নাম:** wo (স্থান) এবং was (alles/etwas/nichts/Superlativ/পুরো বাক্যের পর) দিয়ে সম্বন্ধবাচক বাক্য
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M04` (Wohnen und Nachbarschaft)
- **টার্গেট মডিউল (A1–B1):** `B1 M04`
- **মূল কাঠামো ও উদাহরণ:**
  - `Alles, was ich brauche, ist Zeit. · Das ist das Beste, was mir passiert ist.`
  - `Er hat mir geholfen, was mich sehr gefreut hat. (Satzbezug)`
  - `Die Stadt, wo ich geboren bin, liegt am Fluss.`
  - `Richtung/Herkunft: Die Stadt, wohin wir fahren / woher ich komme`
  - `wo(r)- + Präposition nach alles/etwas/nichts: Das ist etwas, worüber ich mich sehr freue.`
  - `Verallgemeinernd wer …, (der) …: Wer fleißig lernt, (der) besteht die Prüfung.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** মতামত প্রকাশ, অভিজ্ঞতা বলা ও B1 Sprechen/Schreiben-এ অত্যন্ত স্বাভাবিক জার্মান কাঠামো।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`wo / wohin / woher`, `alles/etwas/nichts/Superlativ + was`, পুরো বাক্যে `was`, `worüber`, `wer…der` B1 M04-এ কুইজসহ)।

#### `GB1-48` — Konsekutive Infinitivkonstruktion: zu + Adjektiv + um … zu & nicht + Adjektiv + genug, um … zu
- **বাংলা নাম:** ফলাফলবাচক Infinitiv গঠন (zu + বিশেষণ + um … zu এবং nicht … genug, um … zu)
- **অফিসিয়াল উৎস:** Netzwerk neu B1 / Grammatik aktiv A1–B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M08` (Umwelt und Mobilität)
- **টার্গেট মডিউল (A1–B1):** `B1 M08`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich bin zu müde, um noch zu lernen. (= Ich bin so müde, dass ich nicht mehr lernen kann.)`
  - `Die Wohnung ist zu teuer, um sie allein zu mieten. · Er ist nicht alt genug, um Auto zu fahren.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** B1 Schreiben ও Sprechen-এ কোনো কিছু কেন সম্ভব নয় তা সংক্ষেপে ও উচ্চমানের ব্যাকরণে প্রকাশ করতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`zu + Adjektiv + um … zu` ও `nicht … genug, um … zu` B1 M08-এ টেবিল ও কুইজসহ)।

### ডোমেইন: Modus

#### `GB1-14` — Konjunktiv II (Gegenwart vollständig): Irreale Bedingungssätze (Wenn ich Zeit hätte, würde ich …) & irreale Wünsche
- **বাংলা নাম:** অবাস্তব বর্তমান শর্তবাক্য (Wenn ich Zeit hätte, würde ich …) ও অবাস্তব ইচ্ছা
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M12` (Zukunftspläne), `B1 M02` (Arbeit und Bewerbung)
- **টার্গেট মডিউল (A1–B1):** `B1 M02`
- **মূল কাঠামো ও উদাহরণ:**
  - `Wenn ich mehr Zeit hätte, würde ich jeden Tag Sport machen / könnte ich dich besuchen.`
  - `Wenn das Wetter besser wäre, würden wir einen Ausflug machen.`
  - `Irrealer Wunsch: Wenn ich doch nur mehr Zeit hätte! / Hätte ich doch nur mehr Zeit!`
  - `Uneingeleiteter Konditionalsatz (ohne wenn, Verb Pos. 1): Hätte ich mehr Zeit, würde ich jeden Tag Sport machen. (Hinweis: `jeden Tag` = Temporaler Akkusativ GA2-32)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Goethe B1 Sprechen ও Schreiben-এ কল্পনা, স্বপ্ন, পরামর্শ (An deiner Stelle würde ich…) এবং শর্তসাপেক্ষ প্রস্তাব দিতে সবচেয়ে গুরুত্বপূর্ণ কাঠামো!
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Wenn ich Zeit hätte, würde ich …`, `wenn`-ছাড়া `Hätte ich…`, অবাস্তব ইচ্ছা ও `An deiner Stelle` B1 M02-এ কুইজসহ)।

#### `GB1-15` — Konjunktiv II: Irreale Vergleichssätze mit als ob / als
- **বাংলা নাম:** অবাস্তব তুলনামূলক বাক্য (als ob / als + Konjunktiv II)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M07` (Medien und Meinung)
- **টার্গেট মডিউল (A1–B1):** `B1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Er tut so, als ob er alles wüsste. (Verb Ende im Konjunktiv II)`
  - `Es sieht so aus, als ob es gleich regnen würde. / als würde es gleich regnen.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কারও আচরণ, অনুভূতি বা পরিস্থিতি বর্ণনা করতে কথ্য জার্মান ও B1 Lesen-এ।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`als ob / als` + Konjunktiv II Gegenwart B1 M07-এ টেবিল ও কুইজসহ)।

#### `GB1-16` — Konjunktiv II der Vergangenheit (hätte / wäre + Partizip II — Einführung B1+)
- **বাংলা নাম:** অতীতের অবাস্তব পরিস্থিতি বা আক্ষেপ (Konjunktiv II Vergangenheit — B1+ পরিচিতি)
- **অফিসিয়াল উৎস:** Profile Deutsch B1+ / Übergang B2
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** রিসেপ্টিভ B1+ (Rezeptiv / B1+ সীমারেখা)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M11` (Präsentieren), `B2 M02` (Bewerbung auf B2-Niveau)
- **টার্গেট মডিউল (A1–B1):** `B1 M11`
- **মূল কাঠামো ও উদাহরণ:**
  - `Wenn ich früher losgefahren wäre, hätte ich den Zug nicht verpasst.`
  - `Das hätte ich gern gewusst.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অতীতের ভুল বা আক্ষেপ প্রকাশে এবং B1+ পাঠে বোঝার জন্য।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`rezeptiv_b1_plus` পরিচিতি ও কুইজ B1 M11-এ; বিস্তারিত সক্রিয় অনুশীলন B2 M02-এ)।

#### `GB1-38` — Indirekte Rede (Basis B1: dass/indirekte Frage + rezeptives Konjunktiv I sei/habe)
- **বাংলা নাম:** পরোক্ষ উক্তি (B1 ভিত্তি ও সংবাদে Konjunktiv I চেনা)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** রিসেপ্টিভ B1+ (Rezeptiv / B1+ সীমারেখা)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M07` (Medien und Meinung), `B2 M05` (Gesundheit und Ethik)
- **টার্গেট মডিউল (A1–B1):** `B1 M07`
- **মূল কাঠামো ও উদাহরণ:**
  - `Die Zeitung berichtet, dass die Preise steigen. · Rezeptiv: Die Ministerin sagte, das Gesetz sei wichtig.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সংবাদপত্র পড়া (Lesen Teil 2), রেডিও শোনা ও মতামত উদ্ধৃত করায়।
- **অডিট / অ্যাকশন নোট:** B1-এ পরোক্ষ উক্তি `dass`/পরোক্ষ প্রশ্ন + Indikativ দিয়েই হয়; Konjunktiv I (`sei/habe`) শুধু Lesen Teil 2-এর জন্য হালকা রিসেপ্টিভ টিপ (সক্রিয় কুইজ নয়)।

### ডোমেইন: Passiv

#### `GB1-20` — Vorgangspassiv vollständig (Präsens, Präteritum, Perfekt, unpersönliches Passiv, von/durch)
- **বাংলা নাম:** ক্রিয়া-কর্মবাচ্য (Vorgangspassiv — বর্তমান, অতীত, Perfekt, অকর্তৃবাচক ও von/durch)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M10` (Ämter und Bank), `B1 M03` (Ausbildung und Beruf)
- **টার্গেট মডিউল (A1–B1):** `B1 M03`
- **মূল কাঠামো ও উদাহরণ:**
  - `Präsens: Das Haus wird gebaut. · Präteritum: Das Haus wurde gebaut. · Perfekt: Das Haus ist gebaut worden.`
  - `Unpersönliches Passiv: Hier wird nicht geraucht. / Am Sonntag wird nicht gearbeitet.`
  - `Agens: von + Dativ (Person/Institution) vs. durch + Akkusativ (Mittel/Ursache)`
  - `Passiv mit Dativverben (Dativ bleibt Dativ — NIE Nominativ!): Mir wird geholfen. / Dem Chef wurde gratuliert. (NIE *Ich werde geholfen!)`
  - `Unpersönliches Passiv — es fällt weg, wenn Position 1 besetzt ist: Es wird hier gearbeitet. → Hier wird gearbeitet.`
  - `Nicht passivfähig: haben, bekommen, besitzen, kosten, kennen, wissen, Reflexivverben & intransitive sein-Verben`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** কারখানা, হাসপাতাল, অফিসিয়াল বিজ্ঞপ্তি, চুক্তি ও সংবাদ প্রতিবেদনে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Perfekt Passiv worden`, `Dativ-Passiv Mir wird geholfen`, অকর্তৃবাচক `es`-লোপ, `von vs. durch` B1 M03-এ কুইজসহ)।

#### `GB1-21` — Passiv mit Modalverben (Präsens & Präteritum)
- **বাংলা নাম:** Modalverb-সহ কর্মবাচ্য (বর্তমান ও অতীত)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M03` (Ausbildung und Beruf), `B1 M10` (Behörden und Rechte)
- **টার্গেট মডিউল (A1–B1):** `B1 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `Das Formular muss bis Freitag abgegeben werden.`
  - `Der Antrag konnte gestern nicht bearbeitet werden.`
  - `Im Nebensatz: …, weil das Formular heute abgegeben werden muss.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সরকারি অফিস, নিরাপত্তা বিধি, হাসপাতালের নিয়ম ও Ausbildungsvertrag বোঝায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-22` — Zustandspassiv (sein + Partizip II) vs. Vorgangspassiv
- **বাংলা নাম:** অবস্থা-কর্মবাচ্য (Zustandspassiv: sein + Partizip II) বনাম ক্রিয়া-কর্মবাচ্য
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M03` (Ausbildung und Beruf), `B2 M04` (Fachsprache im Beruf)
- **টার্গেট মডিউল (A1–B1):** `B1 M03`
- **মূল কাঠামো ও উদাহরণ:**
  - `Vorgang (Prozess): Das Geschäft wird um 20 Uhr geschlossen.`
  - `Zustand (Ergebnis): Das Geschäft ist geschlossen. / Der Tisch ist reserviert. / Der Termin ist vereinbart.`
  - `Zustandspassiv im Präteritum: Die Tür war geschlossen. · Abgrenzung zum Perfekt mit sein: Er ist gekommen (= aktiv, KEIN Passiv!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** দোকান খোলা/বন্ধ, সিট রিজার্ভ, যন্ত্রপাতি রেডি/নষ্ট, অফিসিয়াল সাইনবোর্ড ও Lesen-এ।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Zustandspassiv Präsens/Präteritum` বনাম `Vorgangspassiv` ও সক্রিয় `sein`-Perfekt B1 M03-এ কুইজসহ)।

### ডোমেইন: Syntax & Topologie

#### `GB1-27` — Korrelate im Satzgefüge (es / da(r)- + Präposition vor dass-Satz & zu-Infinitiv)
- **বাংলা নাম:** বাক্যের ধারক-শব্দ বা Korrelat (es, darauf, damit, daran — অধীন বাক্যের আগে)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M06` (Konsum und Geld), `B2 M01` (Arbeitswelt im Wandel)
- **টার্গেট মডিউল (A1–B1):** `B1 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Ich freue mich darauf, dich bald zu sehen. / Ich freue mich darüber, dass du kommst.`
  - `Ich halte es für wichtig, täglich zu üben. · Es hängt davon ab, ob wir Zeit haben.`
  - `Platzhalter es fällt weg, wenn der Nebensatz im Vorfeld steht: Es ist wichtig, dass du kommst. → Dass du kommst, ist wichtig. (NIE *ist es wichtig!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** ইমেইল, মতামত পোস্ট ও পেশাদার আলোচনায় দুটি বাক্যাংশ নিখুঁতভাবে যুক্ত করতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`es / darauf / damit / daran` Korrelat ও Vorfeld-এ `es`-লোপ B1 M06-এ যুক্ত)।

#### `GB1-43` — Topologie & Satzfeldermodell: Vorfeld, Mittelfeld (TEKAMOLO + Pronomen) & Nachfeld
- **বাংলা নাম:** জার্মান বাক্যের ৩ ক্ষেত্র: Vorfeld, Mittelfeld ও Nachfeld
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M11` (Präsentieren)
- **টার্গেট মডিউল (A1–B1):** `B1 M11`
- **মূল কাঠামো ও উদাহরণ:**
  - `Vorfeld (genau 1 Satzglied vor dem Verb) · Mittelfeld (Subjekt, Dativ/Akkusativ, TEKAMOLO, nicht) · Nachfeld (Nebensätze, Vergleiche mit als/wie)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** দীর্ঘ ও সুন্দর B1 বাক্য গঠন ও Schreiben-এ বাক্যবিন্যাসের ভুল কমাতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Vorfeld / Mittelfeld / Nachfeld` পূর্ণ টেবিল ও কুইজসহ B1 M11-এ)।

### ডোমেইন: Kasus

#### `GB1-28` — Genitiv (Kasus des Besitzes & Genitiv-Attribute)
- **বাংলা নাম:** সম্বন্ধ কারক (Genitiv — des/der এবং -s/-es প্রত্যয়)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M05` (Gesundheit und Pflege)
- **টার্গেট মডিউল (A1–B1):** `B1 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `des Mannes / des Kindes (-es bei Einsilbern & -s/-ß/-z), des Lehrers (-s), der Frau, der Kinder`
  - `Ersatz mit von + Dativ zwingend bei artikellosen Nomen & Pronomen: der Bau von Häusern, ein Freund von mir`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** সংবাদ, আনুষ্ঠানিক ইমেইল, চুক্তিপত্র (die Dauer des Vertrags) ও B1 Lesen-এ।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

#### `GB1-30` — n-Deklination (schwache Maskulina)
- **বাংলা নাম:** n-Deklination (বিশেষ পুংলিঙ্গ বিশেষ্যে -(e)n যুক্ত হওয়া)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M05` (Gesundheit und Pflege), `B1 M06` (Konsum und Geld), `B1 M12` (B1-Prüfungstraining)
- **টার্গেট মডিউল (A1–B1):** `B1 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Schwache Maskulina: der Kunde/Kollege/Junge/Mensch/Student/Patient/Experte → Akk./Dat./Gen. -(e)n (den Kunden, dem Kollegen)`
  - `Sonderformen: der Herr → Sg. den/dem/des Herrn (-n), Pl. die Herren (-en) · der Nachbar → den/dem/des Nachbarn (-n) · der Name → des Namens`
  - `ACHTUNG Ausnahme Neutrum das Herz (KEIN Maskulinum!): Akkusativ bleibt das Herz (NIE *das Herzen!), nur Dativ dem Herzen & Genitiv des Herzens!`
  - `Abgrenzung: n-Deklination (ein Student, den Studenten) vs. substantivierte Adjektive (ein Angestellter, der Angestellte — GB1-34)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** হাসপাতাল (der Patient), কর্মক্ষেত্র (der Kollege, der Kunde), চিঠির সম্ভাষণ (Herrn Müller) ও B1 Schreiben-এ।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (মূল n-Deklination + ক্লীবলিঙ্গ `das Herz` Akk. সতর্কতা, `der Herr` Sg./Pl., `der Nachbar` B1 M06-এ কুইজসহ)।

### ডোমেইন: Präpositionen

#### `GB1-29` — Präpositionen mit Genitiv (wegen, trotz, während, (an)statt, innerhalb, außerhalb)
- **বাংলা নাম:** Genitiv প্রিপজিশন (wegen, trotz, während, (an)statt, innerhalb, außerhalb)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M05` (Gesundheit und Pflege)
- **টার্গেট মডিউল (A1–B1):** `B1 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `wegen des Staus · trotz der Kälte · während der Ausbildung · (an)statt eines Autos · innerhalb einer Woche · außerhalb der Öffnungszeiten`
  - `Ausweichen auf Dativ bei artikellosem Plural & Pronomen: trotz Problemen, wegen mir, trotz allem`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** আনুষ্ঠানিক চিঠি, অফিসের সময়সূচি, চুক্তির সময়সীমা ও সংবাদ পাঠে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`wegen, trotz, während, statt, innerhalb, außerhalb` + Dativ/von বিকল্প B1 M05-এ কুইজসহ)।

### ডোমেইন: Adjektive & Adverbien

#### `GB1-31` — Adjektivdeklination vollständig (alle 3 Typen inkl. Nullartikel & Genitiv)
- **বাংলা নাম:** বিশেষণ বিভক্তির সম্পূর্ণ ৩টি ধারা (নির্দিষ্ট, অনির্দিষ্ট, শূন্য আর্টিকেল ও Genitiv)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M07` (Essen und Einladungen), `B1 M05` (Gesundheit und Pflege)
- **টার্গেট মডিউল (A1–B1):** `B1 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `Mit Artikel im Genitiv immer -en: wegen des schlechten Wetters / einer langen Reise`
  - `Ohne Artikel im Genitiv (m/n -en, f/Pl. -er): trotz schlechten Wetters / guter Ergebnisse`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** B1 Schreiben ও আনুষ্ঠানিক প্রকাশভঙ্গিতে নির্ভুল ব্যাকরণের জন্য।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (নির্দিষ্ট/অনির্দিষ্ট/Nullartikel A2 M07-এ এবং Genitiv বিশেষণ বিভক্তি B1 M05-এ কুইজসহ)।

#### `GB1-32` — Attributiver Komparativ und Superlativ vor Nomen (dekliniert)
- **বাংলা নাম:** বিশেষ্যের আগে বিভক্তিসহ তুলনামূলক ও সর্বোচ্চ মাত্রা
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `A2 M07` (Essen und Einladungen)
- **টার্গেট মডিউল (A1–B1):** `A2 M05`
- **মূল কাঠামো ও উদাহরণ:**
  - `Wir suchen eine größere Wohnung. · Das ist das beste Angebot. · Ich nehme den schnelleren Zug.`
  - `ACHTUNG: vor dem Nomen (attributiv) steht NIE „am“! (das beste Angebot — NIE *das am beste Angebot!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বাসা খোঁজা, কেনাকাটা, চাকরির অফার ও ভ্রমণের সিদ্ধান্তে প্রতিদিন ব্যবহৃত হয়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Attributiver Komparativ & Superlativ`: `eine größere Wohnung`, `das beste Restaurant` — `am` ছাড়া, A2 M07-এ কুইজসহ)।

#### `GB1-33` — Partizip I (-end) und Partizip II als Adjektiv vor Nomen
- **বাংলা নাম:** Partizip I (-end) ও Partizip II বিশেষণ হিসেবে (বিশেষ্যের আগে)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M09` (Gesellschaft und Zusammenleben), `B2 M04` (Fachsprache im Beruf)
- **টার্গেট মডিউল (A1–B1):** `B1 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `Partizip I (aktiv/gleichzeitig): das weinende Kind, der fahrende Zug, das kochende Wasser`
  - `Partizip II (passiv/abgeschlossen): das geöffnete Fenster, der geschlossene Laden, die unterschriebene Bewerbung`
  - `Partizip-I-Ausnahmen: sein → seiend, tun → tuend · Partizip II als Adjektiv nur bei transitiven Verben oder intransitiven sein-Verben (der angekommene Zug — NIE *der geschlafene Mann!)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** বিজ্ঞাপন, সংবাদ, পণ্যের বিবরণ, ফর্ম ও কর্মক্ষেত্রে (der ausgefüllte Antrag) প্রচুর আসে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (Partizip I `-end` ও Partizip II বিশেষ্যের আগে + ব্যতিক্রম B1 M09-এ কুইজসহ)।

#### `GB1-39` — Modalpartikeln / Abtönungspartikeln (doch, mal, ja, denn, eigentlich, schon, wohl, eben/halt)
- **বাংলা নাম:** কথ্য ভাবপ্রকাশক অব্যয় (Modalpartikeln: doch, mal, ja, denn, eigentlich, schon)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M10` (Behörden und Rechte), `B2 M02` (Bewerbung auf B2-Niveau)
- **টার্গেট মডিউল (A1–B1):** `B1 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `Komm doch mal vorbei! (freundlich) · Was machst du denn hier? (Interesse) · Das ist ja super! (Überraschung) · Das stimmt schon, aber…`
  - `Auch bloß / nur in Fragen & Wünschen: Wo ist bloß mein Schlüssel? / Wenn er nur pünktlich kommt!`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Hören Teil 1 ও Teil 3 (স্বাভাবিক কথোপকথন) এবং Sprechen-এ প্রাকৃতিক ও ভদ্র জার্মান বুঝতে ও বলতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`doch, mal, ja, denn, eigentlich, schon, wohl, eben/halt, bloß` B1 M10-এ টেবিলসহ)।

#### `GB1-45` — Adjektive mit festen Präpositionen
- **বাংলা নাম:** নির্দিষ্ট প্রিপজিশনযুক্ত বিশেষণ (zufrieden mit, interessiert an, stolz auf, allergisch gegen…)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1 / Netzwerk neu B1 / Grammatik aktiv A1–B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M06` (Konsum und Geld)
- **টার্গেট মডিউল (A1–B1):** `B1 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `zufrieden / fertig / befreundet mit + Dat. · interessiert an + Dat. · überzeugt von + Dat. · nett/freundlich zu + Dat.`
  - `stolz auf + Akk. · froh / glücklich / traurig / enttäuscht über + Akk. · wichtig / bekannt / zuständig für + Akk. · allergisch gegen + Akk.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Goethe B1 Schreiben (মতামত ও অভিজ্ঞতা), Ausbildung ইন্টারভিউ (`Ich bin an Technik interessiert`) ও Pflege/ডাক্তার (`allergisch gegen`)।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Adjektive mit festen Präpositionen`: `zufrieden mit, interessiert an, stolz auf, allergisch gegen…` B1 M06-এ কুইজসহ)।

### ডোমেইন: Nomen & Artikel

#### `GB1-34` — Substantivierte Adjektive und Partizipien
- **বাংলা নাম:** বিশেষ্যে রূপান্তরিত বিশেষণ ও পার্টিসিপল (etwas Neues, der/ein Bekannter, der Angestellte)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M09` (Gesellschaft und Zusammenleben)
- **টার্গেট মডিউল (A1–B1):** `B1 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `Abstrakta (Neutrum nach etwas/nichts/alles/viel): etwas Neues, nichts Besonderes, alles Gute`
  - `Personen (wie Adjektive dekliniert!): der Bekannte / ein Bekannter · der Angestellte / ein Angestellter · die Auszubildende / der Auszubildende · der/ein Deutscher`
  - `Feine Endung: nach alles → schwach -e (alles Gute), nach etwas/nichts/viel/wenig → stark -es (etwas Neues, nichts Besonderes, viel Gutes)`
  - `Substantivierter Infinitiv mit Präposition: beim Essen, zum Arbeiten, vor dem Schlafen`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Ausbildung-এর সবচেয়ে পরিচিত শব্দই হলো `der/die Auszubildende` ও `der/die Angestellte`! এছাড়া চিঠিতে `Alles Gute!` ও `etwas Wichtiges` নিত্যব্যবহার্য।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`der/ein Auszubildende(r)`, `der/ein Angestellte(r)`, `alles Gute` বনাম `etwas Neues`, `beim Essen` B1 M09-এ কুইজসহ)।

#### `GB1-46` — Nomen mit festen Präpositionen (B1-Kernverbindungen)
- **বাংলা নাম:** নির্দিষ্ট প্রিপজিশনযুক্ত বিশেষ্য — B1 মূল তালিকা (Interesse an, Angst vor, Lust auf, Antwort auf…)
- **অফিসিয়াল উৎস:** Profile Deutsch B1 / Netzwerk neu B1 / Grammatik aktiv A1–B1
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M06` (Konsum und Geld)
- **টার্গেট মডিউল (A1–B1):** `B1 M06`
- **মূল কাঠামো ও উদাহরণ:**
  - `Interesse an + Dat. (ACHTUNG: Verb sich interessieren für, aber Nomen Interesse an!) · Angst vor + Dat. · Spaß an + Dat. · Frage nach + Dat.`
  - `Lust auf + Akk. · Antwort auf + Akk. · Grund für + Akk. · Bitte um + Akk. · Dank für + Akk.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Bewerbung/Anschreiben (`Ich habe großes Interesse an einer Ausbildung`) এবং B1 Schreiben-এর ইমেইল ও ফোরাম পোস্টে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`Nomen mit festen Präpositionen`: `Interesse an` vs `sich interessieren für`, `Angst vor, Lust auf, Antwort auf…` B1 M06-এ কুইজসহ)।

### ডোমেইন: Pronomen

#### `GB1-35` — Indefinitpronomen & Deklination (jemand/jemanden/jemandem, niemand, irgend-, man → einen/einem)
- **বাংলা নাম:** অনির্দিষ্ট সর্বনামের কারক রূপ (jemand, niemand, irgend- এবং man-এর Akk./Dat. রূপ)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M10` (Behörden und Rechte)
- **টার্গেট মডিউল (A1–B1):** `B1 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `jemand → Akk. jemand(en), Dat. jemand(em) · niemand → niemand(en)/niemand(em)`
  - `man → Akk. einen, Dat. einem: Das hilft einem sehr. / Das macht einen müde.`
  - `irgendjemand, irgendetwas, irgendwo, irgendwann, irgendein`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** স্বাভাবিক জার্মান কথোপকথন, রেডিও আলোচনা (Hören Teil 4) ও মতামত প্রকাশে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`man → einen/einem`, `jemand(en/em)`, `irgend-` B1 M10-এ টেবিল ও কুইজসহ)।

#### `GB1-36` — Reziproke Pronomen (sich / einander / miteinander)
- **বাংলা নাম:** পারস্পরিক সর্বনাম (sich / einander / miteinander)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** মধ্যম (Mittel) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M09` (Gesellschaft und Zusammenleben)
- **টার্গেট মডিউল (A1–B1):** `B1 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `Wir helfen uns gegenseitig / einander. · Sie sprechen miteinander. · Wir achten aufeinander.`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** দলগত কাজ (Teamarbeit), প্রতিবেশী ও সামাজিক সম্পর্ক বর্ণনায়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`sich / einander / miteinander` B1 M09-এ কুইজসহ)।

#### `GB1-47` — Quantoren / unbestimmte Artikelwörter (viele, wenige, einige, manche, mehrere, beide / die beiden) + Adjektivdeklination
- **বাংলা নাম:** অনির্দিষ্ট পরিমাণবাচক শব্দ (viele, einige, manche, mehrere, beide) ও তাদের পর বিশেষণ বিভক্তি
- **অফিসিয়াল উৎস:** Profile Deutsch B1 / Netzwerk neu B1 / Grammatik aktiv A1–B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M09` (Gesellschaft und Zusammenleben)
- **টার্গেট মডিউল (A1–B1):** `B1 M09`
- **মূল কাঠামো ও উদাহরণ:**
  - `Nach viele, wenige, einige, manche, mehrere → STARKE Adjektivendung (wie Nullartikel): viele nette Kollegen, einige wichtige Dokumente`
  - `Kontrast: nach alle, diese, meine, keine → SCHWACHE Endung -en: alle netten Kollegen · beide Termine vs. die beiden Kollegen`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** B1 Schreiben Teil 2 (সমাজ ও মতামত), প্রেজেন্টেশন ও Lesen-এ দল/সংখ্যা বোঝাতে প্রচুর ব্যবহৃত হয়।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`viele/einige/manche/mehrere` শক্ত `-e` বনাম `alle/diese` দুর্বল `-en` ও `beide/die beiden` B1 M09-এ কুইজসহ)।

### ডোমেইন: Text & Pragmatik

#### `GB1-40` — Textkohäsion & Strukturierungsmittel für B1 Schreiben und Sprechen
- **বাংলা নাম:** রচনা ও প্রেজেন্টেশন সাজানোর সংযোজক ও কাঠামো (Redemittel)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M07` (Medien und Meinung), `B1 M10` (Behörden und Rechte), `B1 M11` (Präsentieren)
- **টার্গেট মডিউল (A1–B1):** `B1 M11`
- **মূল কাঠামো ও উদাহরণ:**
  - `zuerst, danach, außerdem, zusätzlich, einerseits … andererseits, allerdings, meiner Meinung nach, zusammenfassend, zum Schluss`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Goethe B1 Schreiben (Teil 1–3) ও Sprechen (Teil 2 প্রেজেন্টেশন)-এ Kohärenz স্কোর বাড়াতে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে।

### ডোমেইন: Wortbildung & Rechtschreibung

#### `GB1-42` — Wortbildung B1: Adjektiv- & Nomen-Suffixe, Verb-Substantivierung & Fugenlaute
- **বাংলা নাম:** শব্দগঠন B1: বিশেষণ ও বিশেষ্যের প্রত্যয়, ক্রিয়ার বিশেষ্য রূপ ও সংযোগ-বর্ণ (Fugen-s)
- **অফিসিয়াল উৎস:** Zertifikat B1 / Profile Deutsch B1
- **Ausbildung গুরুত্ব:** উচ্চ (Hoch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M10` (Behörden und Rechte), `B2 M03` (Studium und Wissenschaft), `B2 M11` (Schreiben auf B2-Niveau)
- **টার্গেট মডিউল (A1–B1):** `B1 M10`
- **মূল কাঠামো ও উদাহরণ:**
  - `Adjektive: -bar (machbar), -los (arbeitslos), -ig (wichtig), -lich (freundlich), -isch (praktisch), un- (unmöglich)`
  - `Nomen: -ung, -heit, -keit, -schaft, -tion, -tät (alle die!) · Verb-Substantivierung: das Lernen, das Rauchen (immer das!)`
  - `Fugen-s: Arbeitsplatz, Ausbildungsstelle, Lebenslauf`
  - `Fugenlaute vollständig: -s- (Ausbildungsstelle), -n- (Straßenbahn), -e- (Tagebuch), -er- (Kindergarten)`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** অচেনা B1 Lesen শব্দ ভেঙে অর্থ অনুমান করতে ও Ausbildung নথিপত্র দ্রুত পড়তে।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (`-bar, -los, -ig, -lich, -isch, un-`, `-ung/-heit/-keit/-schaft/-tion/-tät` ও Fugenlaute `-s/-n/-e/-er` B1 M10-এ কুইজসহ)।

#### `GB1-44` — Zeichensetzung & Rechtschreibung für B1 Schreiben (Kommaregeln, dass vs. das, ß vs. ss, Anrede)
- **বাংলা নাম:** B1 লেখার বিরামচিহ্ন ও বানানবিধি (কমা, dass বনাম das, ß বনাম ss, আনুষ্ঠানিক সম্ভাষণ)
- **অফিসিয়াল উৎস:** Zertifikat B1: Prüfungsziele, Testbeschreibung
- **Ausbildung গুরুত্ব:** অত্যন্ত জরুরি (Kritisch) · **স্কোপ:** সক্রিয় A1–B1 (Core Active)
- **প্রজেক্টে বর্তমান অবস্থা:** ✅ কভার আছে (A1–B1) — `B1 M04` (Wohnen und Nachbarschaft), `B1 M10` (Behörden und Rechte), `B1 M12` (B1-Prüfungstraining)
- **টার্গেট মডিউল (A1–B1):** `B1 M12`
- **মূল কাঠামো ও উদাহরণ:**
  - `Komma Pflicht: vor Nebensätzen (weil, dass, obwohl…), vor/nach Relativsätzen, vor um/ohne/statt … zu, vor aber/sondern`
  - `dass (Konjunktion) vs. das (Artikel/Relativpronomen) · ß nach langem Vokal/Diphthong (Straße, heißen) vs. ss nach kurzem Vokal (müssen, dass)`
  - `Briefanrede: Sehr geehrte Frau X, (danach klein weiter!)`
  - `Komma-Pflicht auch vor denn und bei Infinitivgruppen nach Nomen/Korrelat (Ich habe Lust, … zu… / Es ist wichtig, … zu…)`
  - `Briefanrede: nach dem Komma klein weiter — ABER Nomen & Sie/Ihnen/Ihr immer groß! · Grußformel OHNE Komma (Mit freundlichen Grüßen — KEIN Komma danach!)`
  - `Tageszeiten groß vs. klein: heute Abend, gestern Morgen, am Montagabend vs. abends, morgens, montags`
- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** Goethe B1 Schreiben-এর ৩টি লেখাতেই অপ্রয়োজনীয় নম্বর কাটা এড়াতে অপরিহার্য।
- **অডিট / অ্যাকশন নোট:** সম্পূর্ণ কভার আছে (কমার নিয়ম, `dass/das`, `ß/ss`, `Briefanrede`, কমাছাড়া `Mit freundlichen Grüßen`, `heute Abend vs. abends` B1 M12-এ কুইজসহ)।
