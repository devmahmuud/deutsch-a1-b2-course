# Goethe-Institut A1–B1 ব্যাকরণ কভারেজ ও গ্যাপ অডিট রিপোর্ট

- **তারিখ:** `2027-01-01` · **স্কিমা:** `v2.0.0`
- **মানদণ্ড:** Goethe-Institut A1–B1 (Start Deutsch 1 + Goethe-Zertifikat A2 + Zertifikat B1 / Profile Deutsch)
- **মোট ক্যানোনিকাল Goethe A1–B1 ব্যাকরণ ইউনিট:** **115** (`A1: 34`, `A2: 33`, `B1: 48`; এর মধ্যে সক্রিয় কোর `112` + রিসেপ্টিভ B1+ সীমারেখা `3`)
- **বর্তমান `grammar-registry.json` নিয়ম সংখ্যা:** `61` *(Phase 1-এ এটি 115 ইউনিটের সাথে সিঙ্ক করা হবে)*

---

## ১. সামগ্রিক স্কোরবোর্ড (A1–B1 বনাম Goethe-Institut মানদণ্ড)

| স্তর | মোট ইউনিট | ✅ পূর্ণ কভার (A1–B1) | ⚠️ আংশিক (A1–B1) | 🟠 শুধু B2-তে | ❌ অনুপস্থিত (MISSING) | পূর্ণ কভারেজ % |
|---|---:|---:|---:|---:|---:|---:|
| **Goethe A1** | 34 | 11 | 18 | 0 | 5 | **32.4%** |
| **Goethe A2** | 33 | 16 | 7 | 1 | 9 | **48.5%** |
| **Goethe B1** | 48 | 11 | 13 | 9 | 15 | **22.9%** |
| **মোট (A1–B1)** | **115** | **38** | **38** | **10** | **29** | **33.0%** |

> **ব্যাখ্যা:** বর্তমানে আমাদের A1–B1-এ **38/115 (33.0%)** পূর্ণ কভার আছে এবং আরও **38টি** আংশিক কভার আছে (মোট **66.1%** স্পর্শকৃত)। বাকি **10টি** বর্তমানে কেবল B2-তে পড়ে আছে এবং **29টি** সম্পূর্ণ অনুপস্থিত।

---

## ২. সম্পূর্ণ অনুপস্থিত ব্যাকরণ (MISSING — অগ্রাধিকার ১) (29টি)

এই ব্যাকরণগুলো বর্তমানে A1–B2 কোথাও ব্যাকরণ হিসেবে শেখানো হয়নি। Phase 1-এ এগুলোকে নির্ধারিত A1–B1 টার্গেট মডিউলে ব্যাখ্যা, টেবিল ও কুইজসহ যুক্ত করতে হবে।

| ID | Goethe স্তর | গুরুত্ব | জার্মান ব্যাকরণ বিষয় | বর্তমান | টার্গেট (A1–B1) | করণীয় নোট |
|---|---|---|---|---|---|---|
| `GA1-23` | A1 | hoch | **Antwort auf negative Fragen: ja / nein / doch** (নেতিবাচক প্রশ্নের উত্তর (ja / nein / doch)) | `—` | `A1 M06` | A1 M06 (kein ও nicht)-এর সাথে ছোট নিয়ম ও কুইজ হিসেবে যুক্ত করতে হবে। |
| `GA1-30` | A1 | hoch | **Wortbildung (Basis A1): Nomen-Komposita (Grundwort bestimmt den Artikel)** (যৌগিক বিশেষ্য গঠন (Komposita — শেষ শব্দটি আর্টিকেল নির্ধারণ করে)) | `—` | `A1 M05` | A1 M05 বা M06-এ ছোট গ্রামার টিপ + কুইজ প্রশ্ন হিসেবে যুক্ত করতে হবে। |
| `GA1-31` | A1 | mittel | **Besitz bei Eigennamen (-s) und von + Dativ (A1-Grundform)** (ব্যক্তিনামের সাথে মালিকানা (-s) এবং von + Dativ) | `—` | `A1 M03` | A1 M03 (পরিবার)-এ ছোট টিপ হিসেবে যোগ করা সহজ ও প্রাসঙ্গিক। |
| `GA1-33` | A1 | kritisch | **Kopulaverben / Verben mit doppeltem Nominativ (sein, werden, bleiben, heißen)** (সংযোজক ক্রিয়া ও দ্বৈত Nominativ (sein, werden, bleiben, heißen — কখনোই Akkusativ নয়)) | `—` | `A1 M04` | স্বাধীন অডিটে ধরা মূল ফাঁক! A1 M04 (Akkusativ)-এ `haben/brauchen` (+ Akk.) বনাম `sein/werden/bleiben` (+ Nominativ) তুলনা ও কুইজসহ যোগ করতে হবে। |
| `GA1-34` | A1 | hoch | **Präsens mit Zukunftsbedeutung (Gegenwart + Zeitangabe vs. Futur I)** (ভবিষ্যৎ অর্থে বর্তমান কাল (Präsens + ভবিষ্যৎ সময়বাচক শব্দ বনাম Futur I)) | `—` | `A1 M07` | স্বাধীন অডিটে ধরা ফাঁক! A1 M07 (সময় ও রুটিন) এবং A2 M12 (Futur I-এর সাথে তুলনা)-এ স্পষ্ট করে যোগ করতে হবে। |
| `GA2-07` | A2 | kritisch | **Objektreihenfolge im Mittelfeld: Dativ vor Akkusativ & Pronomenregel** (বাক্যে দুটি কর্মের ক্রম: Dativ আগে Akkusativ পরে, ও সর্বনামের ব্যতিক্রম) | `—` | `A2 M09` | A2 M09 (Dativ ক্রিয়া)-এর সাথে পরিষ্কার ৩-সারির টেবিল ও কুইজসহ যোগ করতে হবে। |
| `GA2-17` | A2 | kritisch | **Adjektivdeklination ohne Artikel (Nullartikel / starke Deklination)** (আর্টিকেল ছাড়া বিশেষণের বিভক্তি (Nullartikel / starke Deklination)) | `—` | `A2 M07` | Claude-এর ধরা বড় ফাঁক! A2 M07-এ পূর্ণ Nullartikel টেবিল ও কুইজ যুক্ত করতে হবে (মূল নিয়ম ১-এ আজ সতর্কতা যোগ করা হয়েছে)। |
| `GA2-18` | A2 | mittel | **Besonderheiten der Adjektivdeklination (hoch, teuer, dunkel, Farben & Städtenamen)** (বিশেষণ বিভক্তির ব্যতিক্রম (hoch → hoher, teuer → teurer, dunkel → dunkler, rosa/lila/Berliner)) | `—` | `A2 M07` | A2 M07-এ ছোট ব্যতিক্রম বক্স ও ১টি কুইজ প্রশ্ন হিসেবে যুক্ত করতে হবে। |
| `GA2-25` | A2 | hoch | **Indefinitpronomen als Stellvertreter (einer/keiner/welche, jemand, niemand)** (বিশেষ্যের পরিবর্তে অনির্দিষ্ট সর্বনাম (einer, keiner, welche, jemand, niemand)) | `—` | `A2 M05` | A2 M05 (কেনাকাটা)-এ টেবিল ও কুইজসহ যোগ করতে হবে। |
| `GA2-28` | A2 | hoch | **Mittelfeld-Grundregel TEKAMOLO & erweiterte Negation (nicht mehr, noch nicht, nie, nirgends)** (বাক্যের মধ্যভাগে TEKAMOLO ক্রম এবং বিস্তৃত না-বোধক শব্দ) | `—` | `A2 M06` | A2 M06 (ভ্রমণ)-এ TEKAMOLO + erweitere Negation যুক্ত করলে উদাহরণগুলো খুব বাস্তব হবে। |
| `GA2-29` | A2 | mittel | **Lokale Richtungs- und Ortsadverbien (hin/her, hinein/heraus, oben/unten, drinnen/draußen)** (স্থান ও দিকনির্দেশক ক্রিয়াবিশেষণ (hin/her, oben/unten, drinnen/draußen)) | `—` | `A2 M02` | A2 M02 (বাসস্থান)-এ সংক্ষিপ্ত নোট হিসেবে যোগ করা যায়। |
| `GA2-31` | A2 | hoch | **Possessivpronomen ohne Nomen (als Stellvertreter: meiner, meine, mein(e)s)** (বিশেষ্য ছাড়া অধিকারসূচক সর্বনাম (meiner, meine, mein(e)s)) | `—` | `A2 M05` | স্বাধীন অডিটে ধরা ফাঁক! A2 M05-এ `einer/keiner/welche` (`GA2-25`)-এর পাশাপাশি টেবিল ও কুইজসহ যোগ করতে হবে। |
| `GA2-32` | A2 | kritisch | **Temporaler Akkusativ (adverbiale Zeitangaben ohne Präposition)** (প্রিপজিশন ছাড়া সময় ও সময়কালে Akkusativ (jeden Tag, nächsten Montag, den ganzen Tag)) | `—` | `A2 M06` | স্বাধীন অডিটে ধরা অত্যন্ত জরুরি ফাঁক! A2 M06-এ টেবিল ও কুইজসহ যুক্ত করতে হবে। |
| `GA2-33` | A2 | kritisch | **Temporal- und Fokuspartikeln (schon, erst, noch, nur)** (সময় ও প্রত্যাশা-ভিত্তিক পার্টিকল (schon, erst, noch, nur)) | `—` | `A2 M06` | স্বাধীন অডিটে ধরা বড় ফাঁক! A2 M06-এ `schon vs erst` ও `noch vs nur` স্পষ্ট তুলনা ও কুইজসহ যোগ করতে হবে। |
| `GB1-07` | B1 | kritisch | **Konsekutive Nebensätze: sodass / so …, dass (Folge)** (ফলাফলবাচক অধীন বাক্য (sodass / so …, dass)) | `—` | `B1 M07` | Claude-এর ধরা বড় ফাঁক! B1 M07-এ sodass এবং so…, dass-এর ব্যাখ্যা, টেবিল ও কুইজ যুক্ত করতে হবে। |
| `GB1-08` | B1 | kritisch | **Modale Infinitiv- & Nebensätze: ohne … zu / ohne dass & (an)statt … zu / (an)statt dass** (বিকল্প ও ব্যতিরেকমূলক বাক্য: ohne … zu / ohne dass এবং (an)statt … zu / (an)statt dass) | `—` | `B1 M08` | Claude-এর ধরা বড় ফাঁক! B1 M08-এ um…zu/damit-এর সাথে vollständige Infinitivgruppen হিসেবে যোগ করতে হবে। |
| `GB1-15` | B1 | mittel | **Konjunktiv II: Irreale Vergleichssätze mit als ob / als** (অবাস্তব তুলনামূলক বাক্য (als ob / als + Konjunktiv II)) | `—` | `B1 M07` | Claude-এর ধরা ফাঁক! B1 M07-এ als ob + Konjunktiv II যুক্ত করতে হবে। |
| `GB1-18` | B1 | kritisch | **Modalverb-Ersatz: nicht / kein / nur brauchen + zu + Infinitiv** (বাধ্যবাধকতা না থাকা: nicht / kein / nur brauchen + zu (= nicht müssen)) | `—` | `B1 M02` | Claude-এর ধরা বড় ফাঁক! B1 M02 (Infinitiv mit zu)-এ টেবিল ও কুইজসহ যোগ করতে হবে। |
| `GB1-25` | B1 | hoch | **Relativsätze mit wo (Orte) und was (nach alles, etwas, nichts, Superlativ, ganzem Satz)** (wo (স্থান) এবং was (alles/etwas/nichts/Superlativ/পুরো বাক্যের পর) দিয়ে সম্বন্ধবাচক বাক্য) | `—` | `B1 M04` | Claude-এর ধরা ফাঁক! B1 M04 (Relativsätze)-এ wo ও was-এর নিয়ম ও কুইজ যোগ করতে হবে। |
| `GB1-32` | B1 | hoch | **Attributiver Komparativ und Superlativ vor Nomen (dekliniert)** (বিশেষ্যের আগে বিভক্তিসহ তুলনামূলক ও সর্বোচ্চ মাত্রা) | `—` | `A2 M05` | আমার অতিরিক্ত অডিটে ধরা ফাঁক! A2 M05 বা B1 M06-এ ছোট টেবিল ও কুইজসহ যোগ করতে হবে। |
| `GB1-34` | B1 | kritisch | **Substantivierte Adjektive und Partizipien** (বিশেষ্যে রূপান্তরিত বিশেষণ ও পার্টিসিপল (etwas Neues, der/ein Bekannter, der Angestellte)) | `—` | `B1 M09` | B1 M09-এ `der/ein Auszubildende(r)` ও `etwas Neues`-এর স্পষ্ট নিয়ম ও কুইজ যোগ করতে হবে। |
| `GB1-35` | B1 | mittel | **Indefinitpronomen & Deklination (jemand/jemanden/jemandem, niemand, irgend-, man → einen/einem)** (অনির্দিষ্ট সর্বনামের কারক রূপ (jemand, niemand, irgend- এবং man-এর Akk./Dat. রূপ)) | `—` | `B1 M10` | আমার অতিরিক্ত অডিটে ধরা ফাঁক! B1 M10-এ সংক্ষিপ্ত টেবিল ও উদাহরণ যোগ করতে হবে। |
| `GB1-36` | B1 | mittel | **Reziproke Pronomen (sich / einander / miteinander)** (পারস্পরিক সর্বনাম (sich / einander / miteinander)) | `—` | `B1 M09` | B1 M09 (সমাজ ও সহাবস্থান)-এ সংক্ষেপে যোগ করা খুব মানানসই হবে। |
| `GB1-41` | B1 | mittel | **Doppelter Infinitiv (Modalverb im Perfekt — rezeptiv B1) vs. Präteritum** (Perfekt-এ Modalverb-এর দ্বৈত Infinitiv (চেনা) বনাম Präteritum) | `—` | `B1 M10` | B1+/B2 সীমারেখা (রিসেপ্টিভ): B1 M10 বা M01-এ কেবল ২-লাইনের চেনা-নোট; Nebensatz-এ `weil ich nicht habe kommen können` শতভাগ B2। |
| `GB1-43` | B1 | hoch | **Topologie & Satzfeldermodell: Vorfeld, Mittelfeld (TEKAMOLO + Pronomen) & Nachfeld** (জার্মান বাক্যের ৩ ক্ষেত্র: Vorfeld, Mittelfeld ও Nachfeld) | `—` | `B1 M11` | B1 M11-এ সংক্ষিপ্ত ভিজ্যুয়াল কাঠামো টেবিল হিসেবে যুক্ত করতে হবে। |
| `GB1-45` | B1 | kritisch | **Adjektive mit festen Präpositionen** (নির্দিষ্ট প্রিপজিশনযুক্ত বিশেষণ (zufrieden mit, interessiert an, stolz auf, allergisch gegen…)) | `—` | `B1 M06` | স্বাধীন অডিটে ধরা বড় ফাঁক! B1 M06-এ Verben mit Präpositionen (`GB1-26`)-এর সাথেই Adjektive mit Präpositionen টেবিল ও কুইজ যুক্ত করতে হবে। |
| `GB1-46` | B1 | kritisch | **Nomen mit festen Präpositionen (B1-Kernverbindungen)** (নির্দিষ্ট প্রিপজিশনযুক্ত বিশেষ্য — B1 মূল তালিকা (Interesse an, Angst vor, Lust auf, Antwort auf…)) | `—` | `B1 M06` | স্বাধীন অডিটে ধরা বড় ফাঁক! B1 M06-এ `Interesse an` বনাম `sich interessieren für` পার্থক্যসহ টেবিল ও কুইজ যুক্ত করতে হবে। |
| `GB1-47` | B1 | hoch | **Quantoren / unbestimmte Artikelwörter (viele, wenige, einige, manche, mehrere, beide / die beiden) + Adjektivdeklination** (অনির্দিষ্ট পরিমাণবাচক শব্দ (viele, einige, manche, mehrere, beide) ও তাদের পর বিশেষণ বিভক্তি) | `—` | `B1 M09` | স্বাধীন অডিটে ধরা ফাঁক! B1 M09-এ `viele nette` বনাম `alle netten` এবং `beide` বনাম `die beiden` কুইজসহ যোগ করতে হবে। |
| `GB1-48` | B1 | hoch | **Konsekutive Infinitivkonstruktion: zu + Adjektiv + um … zu & nicht + Adjektiv + genug, um … zu** (ফলাফলবাচক Infinitiv গঠন (zu + বিশেষণ + um … zu এবং nicht … genug, um … zu)) | `—` | `B1 M08` | স্বাধীন অডিটে ধরা ফাঁক! B1 M08-এ `um…zu / ohne…zu / statt…zu`-এর সাথে চতুর্থ Infinitiv গঠন হিসেবে যুক্ত করতে হবে। |

## ৩. শুধু B2-তে থাকা Goethe A2/B1 ব্যাকরণ (IN_B2_ONLY — অগ্রাধিকার ২) (10টি)

এই ব্যাকরণগুলো Goethe-Institut অনুযায়ী A2 বা B1 স্তরের, কিন্তু আমাদের প্রজেক্টে প্রথম আসে B2-তে। শুধু A1–B1 পড়া Ausbildung শিক্ষার্থীদের জন্য এগুলোকে A2/B1-এ নিয়ে আসতে হবে।

| ID | Goethe স্তর | গুরুত্ব | জার্মান ব্যাকরণ বিষয় | বর্তমান | টার্গেট (A1–B1) | করণীয় নোট |
|---|---|---|---|---|---|---|
| `GA2-24` | A2 | kritisch | **Verben mit festen Präpositionen (A2-Kernliste) & erste da-/wo-Formen** (নির্দিষ্ট প্রিপজিশনযুক্ত ক্রিয়া (প্রাথমিক A2 তালিকা)) | `B2 M01` | `A2 M12` | বর্তমানে প্রথম শেখানো হয় B2 M01-এ! A2 M12-এ প্রাথমিক তালিকা ও B1 M06-এ পূর্ণ da-/wo- সিস্টেম আনতে হবে। |
| `GB1-09` | B1 | hoch | **Modale Instrumentalsätze: indem / dadurch, dass (Mittel / Methode)** (পদ্ধতি বা উপায় প্রকাশক বাক্য (indem / dadurch, dass)) | `B2 M08` | `B1 M07` | বর্তমানে শুধু B2 M08-এ আছে; B1 M07 বা M08-এ নিয়ে আসতে হবে। |
| `GB1-16` | B1 | mittel | **Konjunktiv II der Vergangenheit (hätte / wäre + Partizip II — Einführung B1+)** (অতীতের অবাস্তব পরিস্থিতি বা আক্ষেপ (Konjunktiv II Vergangenheit — B1+ পরিচিতি)) | `B2 M02` | `B1 M11` | B1+/B2 সীমারেখা (রিসেপ্টিভ): B1 M11-এ কেবল ২–৩ লাইনের পরিচিতি নোট; Modalverb-সহ জটিল রূপ (hätte…machen sollen) B2-এর জন্য থাকবে। |
| `GB1-19` | B1 | kritisch | **Das Verb lassen (4 B1-Bedeutungen: zurücklassen, Lass uns…, Veranlassung, lässt sich…)** (lassen ক্রিয়ার ৪টি B1 ব্যবহার (ফেলে আসা, প্রস্তাব, অন্যকে দিয়ে করানো, Passiv বিকল্প)) | `B2 M03` | `B1 M03` | আমার অতিরিক্ত অডিটে ধরা বড় ফাঁক! B2 M03-এ শুধু ৪ নম্বর ব্যবহার (`sich lassen`) আছে; ১–৩ নম্বর মূল B1 ব্যবহার কোথাও নেই! চারটি রূপই B1 M03-এ যোগ করতে হবে। |
| `GB1-22` | B1 | hoch | **Zustandspassiv (sein + Partizip II) vs. Vorgangspassiv** (অবস্থা-কর্মবাচ্য (Zustandspassiv: sein + Partizip II) বনাম ক্রিয়া-কর্মবাচ্য) | `B2 M04` | `B1 M03` | বর্তমানে শুধু B2 M04 টিপে আছে; B1 M03-এ Vorgangspassiv বনাম Zustandspassiv তুলনা টেবিল আনতে হবে। |
| `GB1-26` | B1 | kritisch | **Verben mit festen Präpositionen (B1-Vollprogramm) & Pronominaladverbien (da(r)- / wo(r)-)** (নির্দিষ্ট প্রিপজিশনসহ ক্রিয়া এবং da(r)- / wo(r)- যৌগ (বস্তু বনাম ব্যক্তি)) | `B2 M01` | `B1 M06` | Claude-এর ধরা প্রধান ফাঁক! বর্তমানে প্রথম আসে B2 M01-এ। এটি অবশ্যই B1 M06-এ (বিস্তারিত B1 ক্রিয়া তালিকা ও da-/wo- কুইজসহ) নিয়ে আসতে হবে। |
| `GB1-27` | B1 | hoch | **Korrelate im Satzgefüge (es / da(r)- + Präposition vor dass-Satz & zu-Infinitiv)** (বাক্যের ধারক-শব্দ বা Korrelat (es, darauf, damit, daran — অধীন বাক্যের আগে)) | `B2 M01` | `B1 M06` | B1 M06-এ Pronominaladverbien-এর সাথেই Korrelat (`darauf, dass… / darauf, … zu`) যুক্ত করতে হবে। |
| `GB1-33` | B1 | hoch | **Partizip I (-end) und Partizip II als Adjektiv vor Nomen** (Partizip I (-end) ও Partizip II বিশেষণ হিসেবে (বিশেষ্যের আগে)) | `B2 M04` | `B1 M09` | আমার অতিরিক্ত অডিটে ধরা ফাঁক! বর্তমানে প্রথম আসে B2 M04-এ (জটিল extended phrases সহ); সহজ B1 রূপটি B1 M09-এ আনা প্রয়োজন। |
| `GB1-39` | B1 | hoch | **Modalpartikeln / Abtönungspartikeln (doch, mal, ja, denn, eigentlich, schon, wohl, eben/halt)** (কথ্য ভাবপ্রকাশক অব্যয় (Modalpartikeln: doch, mal, ja, denn, eigentlich, schon)) | `B2 M02` | `B1 M10` | বর্তমানে শুধু B2 M02-এ আছে; B1 M10 বা B1 M02-এ ব্যবহারিক ৬টি Modalpartikel যুক্ত করা দরকার। |
| `GB1-42` | B1 | hoch | **Wortbildung B1: Adjektiv- & Nomen-Suffixe, Verb-Substantivierung & Fugenlaute** (শব্দগঠন B1: বিশেষণ ও বিশেষ্যের প্রত্যয়, ক্রিয়ার বিশেষ্য রূপ ও সংযোগ-বর্ণ (Fugen-s)) | `B2 M03, B2 M11` | `B1 M10` | B2 M03 (`-bar/-lich`) ও B2 M11 (`-ung / das + Infinitiv`)-এ ছড়িয়ে আছে; B1 M10-এ সংক্ষিপ্ত B1 Wortbildung টেবিল আনা দরকার। |

## ৪. আংশিকভাবে কভার করা ব্যাকরণ (PARTIAL_A1_B1 — অগ্রাধিকার ৩) (38টি)

এই টপিকগুলোর মূল অংশ A1–B1-এ আছে, তবে কিছু জরুরি উপ-নিয়ম (যেমন `Wenn ich Zeit hätte, würde ich…`, `bis/seitdem/da`, `sondern`, `nicht`-এর অবস্থান) যুক্ত করলে শতভাগ সম্পূর্ণ হবে।

| ID | Goethe স্তর | গুরুত্ব | জার্মান ব্যাকরণ বিষয় | বর্তমান | টার্গেট (A1–B1) | করণীয় নোট |
|---|---|---|---|---|---|---|
| `GA1-01` | A1 | kritisch | **Verbkonjugation im Präsens (regelmäßige Verben & Stammbesonderheiten)** (বর্তমান কালে নিয়মিত ক্রিয়ার রূপান্তর (Präsens)) | `A1 M02, A1 M08` | `A1 M02` | মূল কনজুগেশন A1 M02-এ আছে; `wissen` (ich/er weiß), `-m/-n` (`öffnest`) ও `-eln` (`sammeln`) A1 M02-এ যোগ করতে হবে। |
| `GA1-02` | A1 | kritisch | **Unregelmäßige Verben mit Vokalwechsel im Präsens** (বর্তমান কালে স্বরবর্ণ পরিবর্তনশীল অনিয়মিত ক্রিয়া) | `A1 M04, A1 M05, A1 M11` | `A1 M04` | মূল e→i/ie ও a→ä আছে; `au → äu` (`laufen`) ও `halten/raten/laden` (-et ছাড়া) A1 M11-এ যোগ করতে হবে। |
| `GA1-04` | A1 | kritisch | **Trennbare und untrennbare Verben im Präsens (Satzklammer)** (বিচ্ছিন্ন (trennbar) ও অবিচ্ছিন্ন (untrennbar) ক্রিয়া) | `A1 M07, A1 M12` | `A1 M07` | বিচ্ছিন্ন ক্রিয়া A1 M07-এ ভালোভাবে আছে; অবিচ্ছিন্ন উপসর্গ (be-, ver-, er-) শুধু M12 Perfekt-এ উল্লেখ আছে—M07-এ দুই লাইনের তুলনা যোগ করলে পূর্ণাঙ্গ হবে। |
| `GA1-05` | A1 | kritisch | **Modalverben im Präsens (können, müssen, wollen, dürfen, sollen, mögen + möchten), Verneinung & Ellipse** (৬টি Modalverb (können, müssen, wollen, dürfen, sollen, mögen + möchten), নিষেধ বনাম অপ্রয়োজনীয়তা ও Ellipse) | `A1 M04, A1 M10, A1 M14, A1 M15, A2 M04` | `A1 M10` | können/müssen/wollen/dürfen/sollen/möchten আছে, কিন্তু মূল `mögen` (`ich mag`), `nicht müssen` বনাম `nicht dürfen` পার্থক্য এবং Modalverb-Ellipse A1 M10/M15-এ যোগ করতে হবে। |
| `GA1-06` | A1 | kritisch | **Perfekt mit haben und sein (gesprochene Vergangenheit)** (Perfekt — কথ্য অতীত কাল (haben ও sein সহ)) | `A1 M12, A2 M01` | `A1 M12` | মূল Perfekt A1 M12 ও A2 M01-এ আছে; `Mischverben` Partizip II (`gebracht/gedacht/gewusst`), `passieren/bleiben` ও reflexiv=`haben` নিয়ম A2 M01-এ যুক্ত করতে হবে। |
| `GA1-08` | A1 | hoch | **Imperativ (du, ihr, Sie)** (অনুজ্ঞা বা নির্দেশসূচক রূপ (Imperativ)) | `A1 M08, A1 M09, A1 M15` | `A1 M15` | du/ihr/Sie আছে; **`wir`-Imperativ**, `-e`-বাধ্যবাধকতা (`Warte!/Öffne!`), `Seien Sie!` ও trennbar/reflexiv Imperativ A1 M15-এ যোগ করতে হবে। |
| `GA1-09` | A1 | kritisch | **Nomen: Genus (der/die/das), Großschreibung, Pluralbildung & weibliche Berufsform -in** (বিশেষ্যের লিঙ্গ, বড় হাতের অক্ষর, বহুবচন ও স্ত্রীলিঙ্গ -in) | `A1 M03, A1 M05, A1 M08` | `A1 M05` | মূল Plural ও `-in` আছে; Diminutiv `-chen/-lein`, Maskulin/Neutrum Genus-সংকেত ও `-innen` বহুবচন A1 M05/M08-এ যোগ করতে হবে। |
| `GA1-10` | A1 | kritisch | **Bestimmter, unbestimmter, Negativ- & Nullartikel (Nominativ)** (নির্দিষ্ট, অনির্দিষ্ট, নেতিবাচক ও শূন্য আর্টিকেল) | `A1 M03, A1 M04, A1 M06, A1 M08` | `A1 M03` | মূল আর্টিকেল কভার আছে; `als + Beruf` (A1 M08) ও `ohne Ausweis / Hunger / Sprachen` Nullartikel তালিকা A1 M08-এ সম্পূর্ণ করতে হবে। |
| `GA1-12` | A1 | kritisch | **Dativ (Grundlagen: Artikel & häufigste Dativverben)** (সম্প্রদান কারক (Dativ) — আর্টিকেল ও প্রাথমিক Dativ ক্রিয়া) | `A1 M09, A1 M10, A1 M13, A2 M09` | `A1 M09` | Dativ ও Dativverben কভার আছে; Plural-Dativ `-n`-এর ব্যতিক্রম (`den Frauen`, `den Autos`) A1 M09-এ এক লাইন টিপ হিসেবে যোগ করতে হবে। |
| `GA1-16` | A1 | hoch | **Indefinitpronomen (Basis A1): man, etwas, nichts, alle, jeder & unpersönliches es** (অনির্দিষ্ট সর্বনাম (man, etwas, nichts, alle, jeder) ও অকর্তৃবাচক es) | `A1 M06, A1 M11, A1 M15` | `A1 M15` | man ও es শেখানো আছে; etwas, nichts, alle, jeder-এর সংক্ষিপ্ত তালিকা ও উদাহরণ A1 M15 বা A2 M05-এ যোগ করা উচিত। |
| `GA1-18` | A1 | kritisch | **Präpositionen mit Dativ (aus, bei, mit, nach, seit, von, zu) & Verschmelzungen** (Dativ প্রিপজিশন (aus, bei, mit, nach, seit, von, zu) ও সংযুক্ত রূপ) | `A1 M08, A1 M09` | `A1 M09` | ৭টি প্রধান Dativ প্রিপজিশন আছে; **`außer + Dativ`** (`außer mir / außer Betrieb`), `ab` ও `aufs/fürs/ums` A1 M09 বা A2 M06-এ যোগ করতে হবে। |
| `GA1-19` | A1 | kritisch | **Lokale Präpositionen (Grundstufe Wo? / Wohin? / Woher?) & Länder mit Artikel** (স্থানবাচক প্রিপজিশন (মৌলিক স্তর) ও আর্টিকেলযুক্ত দেশ) | `A1 M09, A1 M14` | `A1 M14` | `nach/in/aus` আছে; **`Woher? von + Dativ`** (`vom Arzt / von der Arbeit`) ও `am Meer / auf der Bank / aufs Land` A1 M09/M14-এ যোগ করতে হবে। |
| `GA1-20` | A1 | kritisch | **Temporale Präpositionen (Basis A1): um, am, im, von … bis, ab, vor, nach, seit** (সময়বাচক প্রিপজিশন (মৌলিক A1)) | `A1 M07, A1 M09, A1 M12, A1 M16` | `A1 M07` | um/am/im/von…bis/seit আছে; **`in der Nacht`**, **সালের আগে `in` না বসা (`1998`, কখনোই `*in 1998` নয়)** এবং `bei/gegen/zwischen/zu` A1 M16 বা A2 M06-এ যোগ করতে হবে। |
| `GA1-22` | A1 | kritisch | **W-Fragen (Position 2) und Ja/Nein-Fragen (Position 1)** (W-প্রশ্ন ও হ্যাঁ/না প্রশ্ন গঠন) | `A1 M01, A1 M02` | `A1 M01` | মূল W-প্রশ্ন আছে; কারকভিত্তিক `Wen? / Wem? / Wessen?` A1 M13 / A2 M09-এ যুক্ত করতে হবে। |
| `GA1-24` | A1 | kritisch | **Negation: kein vs. nicht und Stellung von nicht im Satz** (না-বোধক বাক্য (kein বনাম nicht) ও বাক্যে nicht-এর অবস্থান) | `A1 M06` | `A1 M06` | kein বনাম nicht A1 M06-এ আছে, তবে বাক্যে nicht ঠিক কোথায় বসে (ক্রিয়ার শেষে, বিশেষণ/স্থান-প্রিপজিশনের আগে) সেই অবস্থান-নিয়মটি স্পষ্ট করে যোগ করা প্রয়োজন। |
| `GA1-25` | A1 | kritisch | **Hauptsatz-Konjunktionen Position 0 (ADUSO: aber, denn, und, sondern, oder)** (মূল বাক্যের সংযোজক (und, oder, aber, denn, sondern — Position 0)) | `A1 M16` | `A1 M16` | und, aber, oder, denn A1 M16-এ আছে; একক sondern (নেতিবাচকের পর বিপরীত সংশোধন) A1 M16-এ যোগ করা দরকার। |
| `GA1-27` | A1 | hoch | **Temporal- und Häufigkeitsadverbien (immer, oft, manchmal, selten, nie, zuerst, dann)** (সময় ও পৌনঃপুনিকতা নির্দেশক ক্রিয়াবিশেষণ) | `A1 M07, A1 M11` | `A1 M11` | শব্দ হিসেবে ব্যবহৃত আছে, কিন্তু A1 M11-এ পৌনঃপুনিকতার স্কেল (immer → nie) ও ক্রিয়া-অবস্থানের একটি ছোট নোট যোগ করলে আরও স্পষ্ট হবে। |
| `GA1-29` | A1 | kritisch | **Kardinal- & Ordinalzahlen, Preise, Uhrzeit, Datum & Maßangaben ohne Plural** (সংখ্যা, ক্রমবাচক সংখ্যা, দাম, ঘড়ির সময়, তারিখ ও পরিমাপক শব্দ) | `A1 M02, A1 M05, A1 M07, A1 M16` | `A1 M05` | সংখ্যা, দাম, সময় ও তারিখ সবই আছে; শুধু পরিমাপক বিশেষ্যে বহুবচন না হওয়ার নিয়ম (zwei Glas Wasser, 200 Gramm) A1 M05-এ এক লাইন টিপ হিসেবে যোগ করা উচিত। |
| `GA2-05` | A2 | hoch | **Positions- vs. Richtungsverben (stehen/stellen, liegen/legen, sitzen/setzen, hängen, stecken)** (অবস্থান ও দিকনির্দেশক ক্রিয়ার জোড়া (stehen/stellen, liegen/legen, sitzen/setzen, hängen)) | `A2 M02` | `A2 M02` | A2 M02 টিপে সংক্ষেপে আছে, কিন্তু sitzen/setzen, stecken এবং নিয়মিত বনাম অনিয়মিত Perfekt পার্থক্য টেবিল যোগ করতে হবে। |
| `GA2-13` | A2 | kritisch | **Konjunktionaladverb deshalb / deswegen (Position 1) vs. denn vs. weil** (কারণ ও ফলাফলের সংযোজক: deshalb/deswegen (Position 1) বনাম denn বনাম weil) | `B1 M07` | `B1 M07` | deshalb/denn/weil B1 M07-এ আছে; **`nämlich` (বাধ্যতামূলক Mittelfeld!)** ও **`also`** (Pos. 1) B1 M07-এ যোগ করতে হবে। |
| `GA2-14` | A2 | kritisch | **Komparativ und Superlativ (prädikativ & adverbial + unregelmäßige Formen)** (বিশেষণের তুলনামূলক (Komparativ) ও সর্বোচ্চ মাত্রা (Superlativ)) | `A2 M05` | `A2 M05` | A2 M05-এ মূল তুলনা আছে; `am größten / am höchsten / am nächsten` ও `viel besser` (কখনোই `*mehr besser` নয়) A2 M05-এ স্পষ্ট করতে হবে। |
| `GA2-16` | A2 | kritisch | **Adjektivdeklination nach unbestimmtem Artikel (ein/kein/mein)** (অনির্দিষ্ট আর্টিকেলের (ein/kein/mein) পরে বিশেষণের বিভক্তি) | `A2 M07` | `A2 M07` | একবচন কভার আছে; বহুবচন `keine/meine + -en` (`keine neuen Bücher`) স্পষ্ট করে উদাহরণ ও কুইজে যোগ করতে হবে। |
| `GA2-26` | A2 | mittel | **Demonstrativpronomen & Frageartikel erweitert (was für ein, jener, betontes der/die/das)** (প্রশ্নবাচক was für ein ও জোরালো নির্দেশক সর্বনাম) | `A1 M13` | `A2 M05` | dieser/welcher A1 M13-এ আছে; was für ein (বনাম welcher) ও betontes der/die/das A2 M05-এ যোগ করতে হবে। |
| `GA2-27` | A2 | hoch | **Erweiterte lokale & temporale Präpositionen (gegenüber, entlang, bis zu, in + Zukunft)** (বিস্তৃত স্থান ও সময়বাচক প্রিপজিশন) | `A2 M02, A2 M06` | `A2 M06` | Wechselpräpositionen আছে, কিন্তু in (ভবিষ্যৎ), vor (অতীত), gegenüber ও entlang A2 M06-এ সংক্ষেপে টেবিল আকারে যোগ করা দরকার। |
| `GA2-30` | A2 | hoch | **Wortbildung A2: Verbpräfixe (trennbar, untrennbar & dual: durch-, über-, um-, unter-) & -ung/-heit/-keit** (শব্দগঠন A2: ক্রিয়ার উপসর্গ (বিচ্ছিন্ন, অবিচ্ছিন্ন ও দ্বৈত) এবং বিশেষ্য প্রত্যয়) | `A1 M12, B2 M11` | `A2 M08` | A2 M08 (পড়াশোনা ও Ausbildung)-এ -ung/-heit/-keit ও উপসর্গ গাইড যোগ করলে শিক্ষার্থীরা হাজারো শব্দের আর্টিকেল নিজেই বুঝতে পারবে। |
| `GB1-02` | B1 | kritisch | **Plusquamperfekt (hatte / war + Partizip II) & Vorzeitigkeit mit nachdem** (পুরাঘটিত অতীত (Plusquamperfekt) এবং nachdem দিয়ে পূর্ববর্তিতা) | `B1 M01, B1 M11` | `B1 M11` | অতীতের `nachdem + Plusquamperfekt → Präteritum` কভার আছে; বর্তমান/ভবিষ্যতের **`nachdem + Perfekt → Präsens/Futur I`** নিয়মটি B1 M11-এ যোগ করতে হবে। |
| `GB1-03` | B1 | kritisch | **Temporale Nebensätze vollständig: bevor/ehe, nachdem, während (Gleichzeitigkeit), bis, seit/seitdem, sobald, solange** (সময়বাচক অধীন বাক্য (সম্পূর্ণ B1 তালিকা: bevor, nachdem, während, bis, seit/seitdem, sobald, solange)) | `B1 M01, B1 M11` | `B1 M01` | Claude ও আমার অডিটে ধরা বড় ফাঁক! বর্তমানে কেবল nachdem ও bevor আছে; bis, seit/seitdem, সময়বাচক während, sobald ও solange B1 M01-এ পূর্ণ টেবিল ও কুইজসহ যোগ করতে হবে। |
| `GB1-04` | B1 | kritisch | **Kausale Nebensätze & Konnektoren: weil, da, denn, deshalb/deswegen/daher, wegen** (কারণবাচক বাক্য: weil, da (Vorfeld), denn, deshalb ও wegen) | `A2 M01, B1 M05, B1 M07` | `B1 M05` | weil, denn, deshalb, wegen আছে—কিন্তু কারণবাচক অধীন বাক্য `da` (Da ich krank bin, …) কোথাও শেখানো হয়নি! B1 M05-এ যোগ করতে হবে। |
| `GB1-10` | B1 | kritisch | **Konditionale Konnektoren erweitert: wenn, falls & sonst (andernfalls)** (শর্তবাচক সংযোজক: wenn, falls এবং sonst (“নতুবা”)) | `A2 M06, B2 M08` | `B1 M10` | wenn আছে A2 M06-এ, falls আছে শুধু B2 M08-এ, আর sonst কোথাও নেই! falls ও sonst B1 M10 (আনুষ্ঠানিক চিঠি ও অধিকার)-এ যুক্ত করা অত্যন্ত প্রাসঙ্গিক। |
| `GB1-11` | B1 | hoch | **Adversative Konnektoren (Gegensatz): während, aber, sondern, dagegen, jedoch, allerdings** (বৈপরীত্যমূলক সংযোজক (während, dagegen, jedoch, allerdings)) | `B1 M07, B2 M06, B2 M09` | `B1 M07` | allerdings আছে B1 M07-এ; বৈপরীত্যমূলক während ও dagegen/jedoch B2 থেকে B1 M07-এ যুক্ত করতে হবে। |
| `GB1-14` | B1 | kritisch | **Konjunktiv II (Gegenwart vollständig): Irreale Bedingungssätze (Wenn ich Zeit hätte, würde ich …) & irreale Wünsche** (অবাস্তব বর্তমান শর্তবাক্য (Wenn ich Zeit hätte, würde ich …) ও অবাস্তব ইচ্ছা) | `A2 M12, B1 M02` | `B1 M02` | Claude-এর ধরা ১ নম্বর ফাঁক! A2 M12 ও B1 M02-এ শুধু একক ভদ্র রূপ আছে; পূর্ণ `Wenn ich … hätte/wäre, würde/könnte ich …` শর্তবাক্য ও অবাস্তব ইচ্ছা B1 M02-এ টেবিল ও কুইজসহ যোগ করতে হবে। |
| `GB1-17` | B1 | kritisch | **Infinitiv mit zu (systematisch B1) vs. Verben ohne zu** (zu + Infinitiv-এর পূর্ণ নিয়ম বনাম zu-ছাড়া ক্রিয়া) | `A2 M08, B1 M02` | `B1 M02` | মূল `zu + Infinitiv` কভার আছে; `sehen/hören/lassen` (`zu`-ছাড়া), `helfen/lernen` ও Modalverb/Passiv-সহ `zu` (`arbeiten zu können`) B1 M02-এ যোগ করতে হবে। |
| `GB1-20` | B1 | kritisch | **Vorgangspassiv vollständig (Präsens, Präteritum, Perfekt, unpersönliches Passiv, von/durch)** (ক্রিয়া-কর্মবাচ্য (Vorgangspassiv — বর্তমান, অতীত, Perfekt, অকর্তৃবাচক ও von/durch)) | `A2 M10, B1 M03` | `B1 M03` | Präsens, Präteritum ও von আছে; কিন্তু Perfekt Passiv (`ist … worden`), অকর্তৃবাচক Passiv (`Hier wird gearbeitet`) ও `durch` B1 M03-এ যোগ করতে হবে। |
| `GB1-23` | B1 | kritisch | **Relativsätze in allen 4 Kasus (Nominativ, Akkusativ, Dativ & Genitiv dessen/deren)** (চারটি কারকে সম্বন্ধবাচক বাক্য (Nom., Akk., Dat. denen, Gen. dessen/deren)) | `A2 M10, B1 M04` | `B1 M04` | সব ৪ কারক কভার আছে; `dessen/deren`-এর পরে আর্টিকেলহীন শক্ত বিশেষণ বিভক্তি (`dessen alter Hund`) B1 M04-এ টিপ হিসেবে যুক্ত করতে হবে। |
| `GB1-29` | B1 | kritisch | **Präpositionen mit Genitiv (wegen, trotz, während, (an)statt, innerhalb, außerhalb)** (Genitiv প্রিপজিশন (wegen, trotz, während, (an)statt, innerhalb, außerhalb)) | `B1 M05` | `B1 M05` | wegen, trotz, während, statt আছে; innerhalb ও außerhalb (যা খোলার সময় ও অফিসে খুব আসে) B1 M05-এ যোগ করতে হবে। |
| `GB1-30` | B1 | kritisch | **n-Deklination (schwache Maskulina)** (n-Deklination (বিশেষ পুংলিঙ্গ বিশেষ্যে -(e)n যুক্ত হওয়া)) | `B1 M05, B1 M06, B1 M12` | `B1 M06` | মূল n-Deklination B1 M06-এ আছে; `das Herz` (ক্লীবলিঙ্গ, Akk. `das Herz`), `Herr` (Sg. `-n`/Pl. `-en`) ও `Angestellte` বনাম `Student` পার্থক্য স্পষ্ট করতে হবে। |
| `GB1-31` | B1 | hoch | **Adjektivdeklination vollständig (alle 3 Typen inkl. Nullartikel & Genitiv)** (বিশেষণ বিভক্তির সম্পূর্ণ ৩টি ধারা (নির্দিষ্ট, অনির্দিষ্ট, শূন্য আর্টিকেল ও Genitiv)) | `A2 M07` | `B1 M05` | A2 M07-এ Nullartikel যোগ করার পাশাপাশি B1 M05 (Genitiv)-এ Genitiv-এ বিশেষণ বিভক্তি (`wegen des schlechten Wetters`) যুক্ত করতে হবে। |
| `GB1-44` | B1 | kritisch | **Zeichensetzung & Rechtschreibung für B1 Schreiben (Kommaregeln, dass vs. das, ß vs. ss, Anrede)** (B1 লেখার বিরামচিহ্ন ও বানানবিধি (কমা, dass বনাম das, ß বনাম ss, আনুষ্ঠানিক সম্ভাষণ)) | `B1 M04, B1 M10, B1 M12` | `B1 M12` | বিচ্ছিন্ন টিপ হিসেবে আছে; B1 M12-এ `dass vs das`, `ß vs ss` ও কমার একত্রিত চেকলিস্ট যুক্ত করলে পরিপূর্ণ হবে। |

---

## ৫. পরবর্তী এজেন্টের জন্য মডিউল-ভিত্তিক কাজের তালিকা (Actionable Target Map)

Phase 1 শুরু করলে প্রতিটি A1–B1 মডিউলে ঠিক কোন কোন আইটেম যোগ/সম্পূর্ণ করতে হবে:

- **`A1 M01`** (1টি): `GA1-22` (PARTIAL_A1_B1)
- **`A1 M02`** (1টি): `GA1-01` (PARTIAL_A1_B1)
- **`A1 M03`** (2টি): `GA1-10` (PARTIAL_A1_B1), `GA1-31` (MISSING)
- **`A1 M04`** (2টি): `GA1-02` (PARTIAL_A1_B1), `GA1-33` (MISSING)
- **`A1 M05`** (3টি): `GA1-09` (PARTIAL_A1_B1), `GA1-29` (PARTIAL_A1_B1), `GA1-30` (MISSING)
- **`A1 M06`** (2টি): `GA1-23` (MISSING), `GA1-24` (PARTIAL_A1_B1)
- **`A1 M07`** (3টি): `GA1-04` (PARTIAL_A1_B1), `GA1-20` (PARTIAL_A1_B1), `GA1-34` (MISSING)
- **`A1 M09`** (2টি): `GA1-12` (PARTIAL_A1_B1), `GA1-18` (PARTIAL_A1_B1)
- **`A1 M10`** (1টি): `GA1-05` (PARTIAL_A1_B1)
- **`A1 M11`** (1টি): `GA1-27` (PARTIAL_A1_B1)
- **`A1 M12`** (1টি): `GA1-06` (PARTIAL_A1_B1)
- **`A1 M14`** (1টি): `GA1-19` (PARTIAL_A1_B1)
- **`A1 M15`** (2টি): `GA1-08` (PARTIAL_A1_B1), `GA1-16` (PARTIAL_A1_B1)
- **`A1 M16`** (1টি): `GA1-25` (PARTIAL_A1_B1)
- **`A2 M02`** (2টি): `GA2-05` (PARTIAL_A1_B1), `GA2-29` (MISSING)
- **`A2 M05`** (5টি): `GA2-14` (PARTIAL_A1_B1), `GA2-25` (MISSING), `GA2-26` (PARTIAL_A1_B1), `GA2-31` (MISSING), `GB1-32` (MISSING)
- **`A2 M06`** (4টি): `GA2-27` (PARTIAL_A1_B1), `GA2-28` (MISSING), `GA2-32` (MISSING), `GA2-33` (MISSING)
- **`A2 M07`** (3টি): `GA2-16` (PARTIAL_A1_B1), `GA2-17` (MISSING), `GA2-18` (MISSING)
- **`A2 M08`** (1টি): `GA2-30` (PARTIAL_A1_B1)
- **`A2 M09`** (1টি): `GA2-07` (MISSING)
- **`A2 M12`** (1টি): `GA2-24` (IN_B2_ONLY)
- **`B1 M01`** (1টি): `GB1-03` (PARTIAL_A1_B1)
- **`B1 M02`** (3টি): `GB1-14` (PARTIAL_A1_B1), `GB1-17` (PARTIAL_A1_B1), `GB1-18` (MISSING)
- **`B1 M03`** (3টি): `GB1-19` (IN_B2_ONLY), `GB1-20` (PARTIAL_A1_B1), `GB1-22` (IN_B2_ONLY)
- **`B1 M04`** (2টি): `GB1-23` (PARTIAL_A1_B1), `GB1-25` (MISSING)
- **`B1 M05`** (3টি): `GB1-04` (PARTIAL_A1_B1), `GB1-29` (PARTIAL_A1_B1), `GB1-31` (PARTIAL_A1_B1)
- **`B1 M06`** (5টি): `GB1-26` (IN_B2_ONLY), `GB1-27` (IN_B2_ONLY), `GB1-30` (PARTIAL_A1_B1), `GB1-45` (MISSING), `GB1-46` (MISSING)
- **`B1 M07`** (5টি): `GA2-13` (PARTIAL_A1_B1), `GB1-07` (MISSING), `GB1-09` (IN_B2_ONLY), `GB1-11` (PARTIAL_A1_B1), `GB1-15` (MISSING)
- **`B1 M08`** (2টি): `GB1-08` (MISSING), `GB1-48` (MISSING)
- **`B1 M09`** (4টি): `GB1-33` (IN_B2_ONLY), `GB1-34` (MISSING), `GB1-36` (MISSING), `GB1-47` (MISSING)
- **`B1 M10`** (5টি): `GB1-10` (PARTIAL_A1_B1), `GB1-35` (MISSING), `GB1-39` (IN_B2_ONLY), `GB1-41` (MISSING), `GB1-42` (IN_B2_ONLY)
- **`B1 M11`** (3টি): `GB1-02` (PARTIAL_A1_B1), `GB1-16` (IN_B2_ONLY), `GB1-43` (MISSING)
- **`B1 M12`** (1টি): `GB1-44` (PARTIAL_A1_B1)
