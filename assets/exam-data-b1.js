/* ESATI BD — Goethe-Zertifikat B1 (Ausbildung Main Target) 4-Skill Exam & Modular Mock Data
 * Official goethe.de structure:
 *   Lesen: 5 Teile = 30 Fragen (6 + 6 + 7 + 7 + 4) · 65 Min.
 *   Hören: 4 Teile = 30 Fragen (10 + 5 + 7 + 8) · 40 Min. · Playback [2, 1, 1, 2]
 *   Schreiben: 3 Teile × 2 Sets = 6 Aufgaben · 60 Min. (~80 / ~80 / ~40 Wörter ohne Anrede & Gruß)
 * Strictly Deutsch + বাংলা · Strictly Goethe A1–B1 grammar ceiling (0 B2-only leaks) */
(function(){
"use strict";

window.ESA_EXAM_DATA = window.ESA_EXAM_DATA || {};

window.ESA_EXAM_DATA.B1 = {
  level: "B1",
  examName: "Goethe-Zertifikat B1",
  passRuleBn: "মডুলার পরীক্ষা: ৪টি মডিউলের (Lesen, Hören, Schreiben, Sprechen) প্রতিটিতে আলাদাভাবে কমপক্ষে ৬০% (৬০/১০০) পেতে হবে।",
  writtenBlockMin: null,
  modular: true,
  timers: { lesen: 65, hoeren: 40, schreiben: 60, sprechen: 15, sprechenPrep: 15 },

  /* =========================================================================
   * LESEN — 5 Teile, 30 Fragen (6 + 6 + 7 + 7 + 4)
   * ========================================================================= */
  lesen: [
    /* ---------- LESEN TEIL 1: Blog / Tagebucheintrag (6 Richtig/Falsch) ---------- */
    {
      teil: 1,
      titleDe: "Teil 1 · Blog / Tagebucheintrag",
      titleBn: "অংশ ১ · ব্লগ বা ডায়েরি লেখা (Richtig / Falsch)",
      instructionBn: "নিচের জার্মান ব্লগ পোস্টটি মনোযোগ দিয়ে পড়ুন এবং প্রতিটি বিবৃতি সঠিক (Richtig) না ভুল (Falsch) তা বাছাই করুন।",
      sharedOptions: null,
      passages: [
        {
          id: "B1-L1-P1",
          kind: "blog",
          badgeDe: "Blog",
          titleDe: "Mein erstes Jahr in Hamburg: Neustart mit einer Ausbildung",
          metaDe: "Gepostet von Tariq Rahman · 14. Oktober · Kategorie: Alltag & Ausbildung",
          bodyDe:
            "Heute vor genau einem Jahr bin ich am Flughafen Hamburg gelandet. Bevor ich nach Deutschland flog, hatte ich in Dhaka fast ein ganzes Jahr lang jeden Tag Deutsch gelernt, weil ich hier eine duale Ausbildung als Mechatroniker beginnen wollte. Als ich endlich das Visum und den Vertrag in der Hand hielt, war ich gleichzeitig glücklich und sehr nervös.\n\n" +
            "Im ersten Monat wohnte ich bei meinem Cousin in Altona. Danach suchte ich schnell ein eigenes Zimmer, weil ich unabhängig sein wollte. Obwohl die Mieten in Hamburg ziemlich hoch sind, fand ich über ein Studentenportal ein kleines Zimmer in einer Dreier-WG. Meine Mitbewohnerin Jana und mein Mitbewohner Leon sind super nett. Sie sprechen immer langsam und deutlich mit mir, damit ich alles verstehe.\n\n" +
            "In meiner Ausbildung wechselt sich der Alltag zwischen dem Betrieb und der Berufsschule ab. Am Anfang fiel mir besonders der Fachunterricht schwer, denn viele technische Wörter kannte ich noch nicht. Trotzdem gab ich nicht auf. Jeden Abend schrieb ich neue Begriffe auf kleine Karten, und mein Ausbilder Herr Klein erklärte mir jede Maschine mit viel Geduld. Nachdem ich die ersten Monate überstanden hatte, machte mir die Arbeit in der Werkstatt immer mehr Spaß.\n\n" +
            "Am Wochenende spiele ich seit März in einem kleinen Fußballverein im Stadtteil. Dort habe ich schnell neue Freunde gefunden, die gar nicht aus meiner Firma kommen. Wenn mich heute jemand aus Bangladesch um Rat fragt, sage ich immer: Habt keine Angst vor Fehlern! Je öfter man im Alltag spricht, desto schneller wird man sicher. Im nächsten Monat besucht mich meine Familie zum ersten Mal – darauf freue ich mich schon riesig.",
          bodyBn:
            "ঠিক এক বছর আগে আজকের দিনেই আমি হামবুর্গ বিমানবন্দরে নেমেছিলাম। জার্মানিতে উড়াল দেওয়ার আগে আমি ঢাকায় প্রায় পুরো এক বছর প্রতিদিন জার্মান শিখেছিলাম, কারণ আমি এখানে মেকাট্রনিক্সে একটি ডুয়াল Ausbildung শুরু করতে চেয়েছিলাম। যখন অবশেষে ভিসা ও চুক্তিপত্র হাতে পেলাম, তখন আমি একই সাথে খুব খুশি আর ভীষণ নার্ভাস ছিলাম।\n\n" +
            "প্রথম মাসে আমি আলটোনায় আমার চাচাতো ভাইয়ের বাসায় ছিলাম। এরপর আমি দ্রুত নিজের একটি ঘর খুঁজলাম, কারণ আমি স্বাধীন হতে চেয়েছিলাম। যদিও হামবুর্গে বাসাভাড়া বেশ বেশি, তবুও একটি স্টুডেন্ট পোর্টালের মাধ্যমে তিনজনের একটি WG-তে ছোট একটি ঘর পেয়ে গেলাম। আমার রুমমেট ইয়ানা ও লিওন দারুণ আন্তরিক। তারা সবসময় আমার সাথে ধীরে ও স্পষ্টভাবে কথা বলে, যাতে আমি সব বুঝতে পারি।\n\n" +
            "আমার Ausbildung-এ প্রতিদিনের রুটিন কারখানা (Betrieb) ও বৃত্তিমূলক স্কুলের (Berufsschule) মধ্যে পালাক্রমে চলে। শুরুতে বিশেষ করে বিষয়ভিত্তিক ক্লাসগুলো আমার কাছে খুব কঠিন লাগত, কারণ অনেক কারিগরি শব্দ আমার অজানা ছিল। তবুও আমি হাল ছাড়িনি। প্রতিদিন সন্ধ্যায় নতুন শব্দ ছোট কার্ডে লিখে রাখতাম, আর আমার প্রশিক্ষক হের ক্লাইন অনেক ধৈর্য নিয়ে প্রতিটি মেশিন বুঝিয়ে দিতেন। প্রথম কয়েক মাস পার করার পর ওয়ার্কশপের কাজ আমার কাছে আরও আনন্দদায়ক হয়ে উঠল।\n\n" +
            "মার্চ মাস থেকে আমি সপ্তাহান্তে এলাকার একটি ছোট ফুটবল ক্লাবে খেলছি। সেখানে দ্রুত এমন নতুন বন্ধু পেয়েছি, যারা আমার কোম্পানির কেউ নয়। আজ বাংলাদেশ থেকে কেউ আমার কাছে পরামর্শ চাইলে আমি সবসময় বলি: ভুল করতে ভয় পেয়ো না! দৈনন্দিন জীবনে যত বেশি কথা বলা যায়, তত দ্রুত আত্মবিশ্বাস বাড়ে। আগামী মাসে আমার পরিবার প্রথমবারের মতো আমাকে দেখতে আসছে—এ নিয়ে আমি ভীষণ আনন্দিত।",
          questions: [
            {
              id: "B1-L1-1",
              promptDe: "Tariq hat erst nach seiner Ankunft in Hamburg angefangen, Deutsch zu lernen.",
              promptBn: "তারিক হামবুর্গে পৌঁছানোর পরই কেবল জার্মান শেখা শুরু করেছিল।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। ব্লগে লেখা আছে: „Bevor ich nach Deutschland flog, hatte ich in Dhaka fast ein ganzes Jahr lang jeden Tag Deutsch gelernt.“ — অর্থাৎ সে ঢাকাতেই প্রায় এক বছর জার্মান শিখেছিল।",
              grammarMod: 1
            },
            {
              id: "B1-L1-2",
              promptDe: "Tariq wohnt heute nicht mehr bei seinem Cousin, sondern in einer WG.",
              promptBn: "তারিক এখন আর তার চাচাতো ভাইয়ের বাসায় থাকে না, বরং একটি WG-তে থাকে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। প্রথম মাসে চাচাতো ভাইয়ের বাসায় থাকার পর সে একটি তিনজনের WG-তে নিজের ঘর নিয়েছে।",
              grammarMod: 5
            },
            {
              id: "B1-L1-3",
              promptDe: "Am Anfang hatte Tariq in der Berufsschule Probleme mit technischen Fachwörtern.",
              promptBn: "শুরুতে Berufsschule-এ কারিগরি শব্দ নিয়ে তারিকের সমস্যা হয়েছিল।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। পাঠে আছে: „Am Anfang fiel mir besonders der Fachunterricht schwer, denn viele technische Wörter kannte ich noch nicht.“",
              grammarMod: 1
            },
            {
              id: "B1-L1-4",
              promptDe: "Sein Ausbilder Herr Klein hatte leider kaum Zeit, ihm die Maschinen zu erklären.",
              promptBn: "তার প্রশিক্ষক হের ক্লাইনের মেশিন বোঝানোর মতো তেমন সময়ই ছিল না।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। উল্টো লেখা আছে: „mein Ausbilder Herr Klein erklärte mir jede Maschine mit viel Geduld.“ — তিনি অনেক ধৈর্য নিয়ে প্রতিটি মেশিন বুঝিয়ে দিতেন।",
              grammarMod: 1
            },
            {
              id: "B1-L1-5",
              promptDe: "Im Fußballverein hat Tariq Freunde außerhalb seines Betriebs kennengelernt.",
              promptBn: "ফুটবল ক্লাবে তারিক তার প্রতিষ্ঠানের বাইরের বন্ধুদের সাথে পরিচিত হয়েছে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। পাঠে আছে: „Dort habe ich schnell neue Freunde gefunden, die gar nicht aus meiner Firma kommen.“ (Relativsatz)।",
              grammarMod: 4
            },
            {
              id: "B1-L1-6",
              promptDe: "Tariqs Familie hat ihn im letzten Sommer schon einmal in Hamburg besucht.",
              promptBn: "তারিকের পরিবার গত গ্রীষ্মেই একবার তাকে হামবুর্গে দেখতে এসেছিল।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। শেষ বাক্যে বলা হয়েছে: „Im nächsten Monat besucht mich meine Familie zum ersten Mal“ — আগামী মাসে তারা প্রথমবারের মতো আসছে।",
              grammarMod: 6
            }
          ]
        }
      ]
    },

    /* ---------- LESEN TEIL 2: Zwei Presseberichte (3 + 3 = 6 MC a/b/c) ---------- */
    {
      teil: 2,
      titleDe: "Teil 2 · Zwei Presseberichte",
      titleBn: "অংশ ২ · দুটি সংবাদ প্রতিবেদন (a / b / c)",
      instructionBn: "দুটি সংবাদ প্রতিবেদন পড়ুন এবং প্রতিটি প্রতিবেদনের নিচের ৩টি করে মোট ৬টি বহুনির্বাচনি (a, b, c) প্রশ্নের সঠিক উত্তর বেছে নিন।",
      sharedOptions: null,
      passages: [
        {
          id: "B1-L2-P1",
          kind: "article",
          badgeDe: "Pressebericht 1",
          titleDe: "Duale Ausbildung: Betriebe unterstützen internationale Auszubildende gezielt",
          metaDe: "Wirtschaftszeitung Nord · Bildung & Beruf",
          bodyDe:
            "In vielen deutschen Regionen fehlen junge Fachkräfte – besonders in der Pflege, im Handwerk und in der Informatik. Deshalb suchen immer mehr kleine und mittelgroße Betriebe motivierte Bewerberinnen und Bewerber aus dem Ausland. Während früher vor allem große Konzerne internationale Auszubildende aufnahmen, öffnen heute auch Familienbetriebe ihre Türen.\n\n" +
            "Damit der Start in Deutschland gut gelingt, bieten viele Arbeitgeber zusätzliche Hilfe an. In zahlreichen Firmen werden kostenlose Deutschkurse direkt während der Arbeitszeit organisiert. Außerdem bekommt jeder neue Azubi oft einen erfahrenen Kollegen als Paten, der bei Fragen im Betrieb oder bei Behördengängen hilft. Ein weiterer Vorteil der dualen Ausbildung ist das monatliche Gehalt, das bereits ab dem ersten Ausbildungsjahr gezahlt wird.\n\n" +
            "Trotz dieser guten Chancen bleibt die Wohnungssuche in Großstädten eine echte Hürde. Einige Betriebe haben deshalb eine praktische Lösung gefunden: Sie mieten selbst kleine Wohnungen an und stellen sie den neuen Auszubildenden zu günstigen Preisen zur Verfügung. Manche Handwerkskammern richten zusätzlich Beratungsstellen ein, an die sich internationale Bewerber bei Fragen zum Vertrag wenden können. Laut einer aktuellen Umfrage bleiben über achtzig Prozent der internationalen Azubis nach der Prüfung gern in ihrem Ausbildungsbetrieb.",
          bodyBn:
            "জার্মানির অনেক অঞ্চলে তরুণ দক্ষ কর্মীর অভাব রয়েছে—বিশেষ করে নার্সিং (Pflege), কারিগরি পেশা (Handwerk) ও তথ্যপ্রযুক্তি (Informatik) খাতে। তাই দিন দিন আরও বেশি ছোট ও মাঝারি প্রতিষ্ঠান বিদেশ থেকে আগ্রহী আবেদনকারীদের খুঁজছে। আগে যেখানে মূলত বড় কোম্পানিগুলো বিদেশি Auszubildende নিত, আজ পারিবারিক ব্যবসাগুলোও তাদের দরজা খুলে দিচ্ছে।\n\n" +
            "জার্মানিতে শুরুটা যাতে ভালো হয়, সেজন্য অনেক নিয়োগদাতা অতিরিক্ত সহায়তা দেয়। বহু প্রতিষ্ঠানে কাজের সময়ের মধ্যেই বিনামূল্যে জার্মান কোর্সের আয়োজন করা হয়। তাছাড়া প্রতিটি নতুন Azubi প্রায়ই একজন অভিজ্ঞ সহকর্মীকে মেন্টর (Pate) হিসেবে পায়, যিনি কর্মক্ষেত্রের প্রশ্ন বা সরকারি অফিসের কাজে সাহায্য করেন। ডুয়াল Ausbildung-এর আরেকটি বড় সুবিধা হলো মাসিক বেতন, যা প্রশিক্ষণের প্রথম বছর থেকেই দেওয়া হয়।\n\n" +
            "এত ভালো সুযোগ থাকা সত্ত্বেও বড় শহরে বাসা খোঁজা এখনো বড় একটি বাধা। তাই কিছু প্রতিষ্ঠান একটি বাস্তবসম্মত সমাধান বের করেছে: তারা নিজেরাই ছোট ফ্ল্যাট ভাড়া নিয়ে নতুন Auszubildende-দের সাশ্রয়ী মূল্যে থাকার ব্যবস্থা করে দেয়। কিছু Handwerkskammer অতিরিক্ত পরামর্শকেন্দ্রও চালু করছে, যেখানে আন্তর্জাতিক আবেদনকারীরা চুক্তি নিয়ে যেকোনো প্রশ্ন করতে পারেন। সাম্প্রতিক এক জরিপ অনুযায়ী, ৮০ শতাংশের বেশি আন্তর্জাতিক Azubi পরীক্ষা পাসের পর তাদের প্রশিক্ষণ প্রতিষ্ঠানেই থেকে যেতে পছন্দ করে।",
          questions: [
            {
              id: "B1-L2-1",
              promptDe: "In diesem Artikel geht es darum, ...",
              promptBn: "এই প্রবন্ধের মূল বিষয় হলো ...",
              type: "mc",
              options: [
                "a) wie deutsche Betriebe ausländische Auszubildende gewinnen und begleiten.",
                "b) warum immer weniger Jugendliche eine Ausbildung im Ausland machen.",
                "c) dass nur große Konzerne noch Auszubildende bezahlen können."
              ],
              answer: 0,
              explainBn: "সঠিক উত্তর (a)। পুরো প্রতিবেদনে দেখানো হয়েছে কীভাবে জার্মান প্রতিষ্ঠানগুলো বিদেশি Auszubildende খুঁজছে এবং ভাষা, মেন্টর ও বাসস্থানের মাধ্যমে তাদের সহায়তা করছে।",
              grammarMod: 7
            },
            {
              id: "B1-L2-2",
              promptDe: "Welche Unterstützung bieten viele Arbeitgeber während der Ausbildung an?",
              promptBn: "প্রশিক্ষণ চলাকালীন অনেক নিয়োগদাতা কী ধরনের সহায়তা দেয়?",
              type: "mc",
              options: [
                "a) Sie bezahlen den Flug der gesamten Familie.",
                "b) Sie organisieren Sprachkurse in der Arbeitszeit und stellen Paten bereit.",
                "c) Sie übernehmen die Prüfungen in der Berufsschule."
              ],
              answer: 1,
              explainBn: "সঠিক উত্তর (b)। পাঠে আছে: „kostenlose Deutschkurse direkt während der Arbeitszeit organisiert“ এবং „einen erfahrenen Kollegen als Paten“।",
              grammarMod: 3
            },
            {
              id: "B1-L2-3",
              promptDe: "Wie helfen manche Firmen beim Problem der Wohnungssuche?",
              promptBn: "বাসা খোঁজার সমস্যায় কিছু কোম্পানি কীভাবে সাহায্য করে?",
              type: "mc",
              options: [
                "a) Sie bauen eigene Hotels neben der Berufsschule.",
                "b) Sie erlauben allen Auszubildenden, im Büro zu übernachten.",
                "c) Sie mieten Wohnungen an und vermieten sie günstig an ihre Azubis."
              ],
              answer: 2,
              explainBn: "সঠিক উত্তর (c)। তৃতীয় অনুচ্ছেদে বলা হয়েছে: „Sie mieten selbst kleine Wohnungen an und stellen sie den neuen Auszubildenden zu günstigen Preisen zur Verfügung.“",
              grammarMod: 8
            }
          ]
        },
        {
          id: "B1-L2-P2",
          kind: "article",
          badgeDe: "Pressebericht 2",
          titleDe: "Mehr Platz für Fahrräder: Wie deutsche Städte den Berufsverkehr verändern",
          metaDe: "Stadtkurier · Mobilität & Umwelt",
          bodyDe:
            "Morgens um acht Uhr sieht man in Städten wie Münster, Freiburg oder Karlsruhe ein besonderes Bild: Hunderte Berufstätige, Schüler und Auszubildende fahren auf breiten, gut beleuchteten Radwegen zur Arbeit. In den letzten fünf Jahren haben viele Gemeinden viel Geld in den Ausbau des Fahrradverkehrs gesteckt, sodass immer mehr Pendler ihr Auto zu Hause stehen lassen.\n\n" +
            "Besonders beliebt sind die neuen Fahrradparkhäuser an den Bahnhöfen. Dort können die Räder sicher und trocken abgestellt werden, ohne dass man Angst vor Diebstahl haben muss. Wer eine längere Strecke fährt, nutzt inzwischen oft ein E-Bike. Viele Arbeitgeber fördern diesen Trend, indem sie ein günstiges Dienstrad anbieten, das man auch in der Freizeit nutzen darf.\n\n" +
            "Natürlich steigen nicht alle Menschen sofort um. Wenn es im Winter früh dunkel wird oder stark regnet, nehmen manche doch lieber den Bus oder die Straßenbahn. Außerdem wünschen sich viele Bürger noch mehr sichere Kreuzungen und bessere Beleuchtung in den Außenbezirken. Verkehrsplaner betonen jedoch, dass sich die Investitionen lohnen: Wo es sichere Wege gibt, sinkt die Zahl der Unfälle und die Luft in der Innenstadt wird spürbar sauberer.",
          bodyBn:
            "সকাল আটটার সময় মুনস্টার, ফ্রাইবুর্গ বা কার্লসরুহের মতো শহরে এক বিশেষ দৃশ্য চোখে পড়ে: শত শত চাকরিজীবী, শিক্ষার্থী ও Auszubildende প্রশস্ত ও সুআলোকিত সাইকেল লেন দিয়ে কাজে যাচ্ছেন। গত পাঁচ বছরে অনেক পৌরসভা সাইকেল চলাচলের উন্নয়নে বড় অঙ্কের অর্থ ব্যয় করেছে, যার ফলে দিন দিন আরও বেশি যাত্রী গাড়ি বাড়িতে রেখে বের হচ্ছেন।\n\n" +
            "রেলস্টেশনগুলোতে তৈরি নতুন সাইকেল পার্কিং হাউসগুলো বিশেষভাবে জনপ্রিয়। সেখানে চুরির ভয় ছাড়াই নিরাপদে ও শুকনো জায়গায় সাইকেল রাখা যায়। যাদের পথ একটু লম্বা, তারা এখন প্রায়ই ই-বাইক ব্যবহার করেন। অনেক নিয়োগদাতা সাশ্রয়ী মূল্যে অফিসের সাইকেল (Dienstrad) দিয়ে এই প্রবণতাকে উৎসাহিত করছে, যা অবসর সময়েও ব্যবহার করা যায়।\n\n" +
            "অবশ্য সবাই সাথে সাথেই সাইকেলে অভ্যস্ত হয়ে যায় না। শীতকালে তাড়াতাড়ি সন্ধ্যা হয়ে গেলে বা ভারী বৃষ্টি হলে অনেকে বাস বা ট্রাম বেছে নেন। তাছাড়া অনেক নাগরিক শহরের বাইরের এলাকাগুলোতে আরও নিরাপদ মোড় এবং উন্নত আলোর ব্যবস্থা চান। তবে পরিবহন পরিকল্পনাকারীরা জোর দিয়ে বলছেন যে এই বিনিয়োগ সার্থক: যেখানে নিরাপদ সাইকেল পথ রয়েছে, সেখানে দুর্ঘটনার সংখ্যা কমছে এবং শহরের কেন্দ্রের বাতাস লক্ষণীয়ভাবে পরিষ্কার হচ্ছে।",
          questions: [
            {
              id: "B1-L2-4",
              promptDe: "Worum geht es in diesem Pressebericht?",
              promptBn: "এই সংবাদ প্রতিবেদনটি কী নিয়ে লেখা?",
              type: "mc",
              options: [
                "a) Um ein Verbot von Autos in allen deutschen Innenstädten.",
                "b) Um Maßnahmen, die das Fahrradfahren auf dem Arbeitsweg attraktiver machen.",
                "c) Um hohe Strafen für Fahrradfahrer bei Regen."
              ],
              answer: 1,
              explainBn: "সঠিক উত্তর (b)। প্রতিবেদনে সাইকেল লেন, নিরাপদ পার্কিং হাউস ও Dienstrad-এর মতো উদ্যোগ নিয়ে আলোচনা করা হয়েছে যা কাজে সাইকেল ব্যবহারকে জনপ্রিয় করছে।",
              grammarMod: 7
            },
            {
              id: "B1-L2-5",
              promptDe: "Was sagt der Text über das Dienstrad von Arbeitgebern?",
              promptBn: "নিয়োগদাতাদের দেওয়া Dienstrad সম্পর্কে পাঠে কী বলা হয়েছে?",
              type: "mc",
              options: [
                "a) Die Mitarbeiter dürfen es auch nach Feierabend privat fahren.",
                "b) Es darf nur zwischen Bahnhof und Firma benutzt werden.",
                "c) Nur Führungskräfte bekommen ein E-Bike."
              ],
              answer: 0,
              explainBn: "সঠিক উত্তর (a)। দ্বিতীয় অনুচ্ছেদে আছে: „ein günstiges Dienstrad anbieten, das man auch in der Freizeit nutzen darf.“ — অবসর সময়েও ব্যবহার করা যায়।",
              grammarMod: 4
            },
            {
              id: "B1-L2-6",
              promptDe: "Welchen positiven Effekt nennen die Verkehrsplaner?",
              promptBn: "পরিবহন পরিকল্পনাকারীরা কোন ইতিবাচক ফলের কথা উল্লেখ করেছেন?",
              type: "mc",
              options: [
                "a) Die Busse fahren im Winter doppelt so schnell.",
                "b) Es gibt mehr kostenlose Parkplätze für Autos.",
                "c) Es passieren weniger Unfälle und die Luftqualität verbessert sich."
              ],
              answer: 2,
              explainBn: "সঠিক উত্তর (c)। শেষ বাক্যে আছে: „sinkt die Zahl der Unfälle und die Luft in der Innenstadt wird spürbar sauberer.“",
              grammarMod: 7
            }
          ]
        }
      ]
    },

    /* ---------- LESEN TEIL 3: Anzeigen zuordnen (10 Anzeigen a-j + 0, 7 Situationen) ---------- */
    {
      teil: 3,
      titleDe: "Teil 3 · Anzeigen zuordnen",
      titleBn: "অংশ ৩ · বিজ্ঞাপন ও পরিস্থিতি মেলানো (a–j অথবা 0)",
      instructionBn: "প্রথমে উপরের ১০টি বিজ্ঞাপন (a–j) পড়ুন। তারপর নিচের ৭টি পরিস্থিতির জন্য সবচেয়ে উপযুক্ত বিজ্ঞাপনের অক্ষর বেছে নিন। কোনো বিজ্ঞাপন না মিললে 0 বাছাই করুন।",
      sharedOptions: [
        {
          code: "a",
          titleDe: "Sprachschule Dialog · Abendkurs Deutsch B1/B2",
          bodyDe: "Sie arbeiten tagsüber und möchten Ihr Deutsch verbessern? Unser Abendkurs findet montags und mittwochs von 18:30 bis 20:45 Uhr statt. Gezieltes Training für das Goethe-Zertifikat B1 in kleinen Gruppen. Auszubildende erhalten 25 % Rabatt!",
          bodyBn: "আপনি কি দিনে কাজ করেন এবং জার্মান উন্নত করতে চান? আমাদের সান্ধ্য কোর্স সোম ও বুধবার ১৮:৩০–২০:৪৫। ছোট দলে Goethe B1 প্রস্তুতি। Auszubildende-দের জন্য ২৫% ছাড়!"
        },
        {
          code: "b",
          titleDe: "Helles WG-Zimmer in Bremen-Neustadt (ab 1. Mai)",
          bodyDe: "16 qm, komplett möbliert mit Schreibtisch und Bett, 420 € warm. Nur 10 Minuten mit der Straßenbahn zum Hauptbahnhof. Ruhige Nichtraucher-WG mit zwei netten Azubis. Leider sind im Haus keine Haustiere erlaubt.",
          bodyBn: "১৬ বর্গমিটার সম্পূর্ণ আসবাবসহ ঘর, ভাড়া ৪২০ ইউরো (সব বিলসহ)। ট্রামে মূল স্টেশন ১০ মিনিট। শান্ত ধূমপানমুক্ত WG, দুজন Azubi থাকে। দুঃখজনকভাবে কোনো পোষা প্রাণী অনুমোদিত নয়।"
        },
        {
          code: "c",
          titleDe: "Fahrradwerkstatt „Ruckzuck“ – Schnellservice",
          bodyDe: "Reifen platt oder Bremse kaputt? Wir reparieren Ihr Fahrrad ohne Termin, meistens noch am selben Tag! Außerdem verkaufen wir geprüfte Gebrauchträder ab 140 € mit 6 Monaten Garantie. Geöffnet Di–Sa 9–18 Uhr.",
          bodyBn: "টায়ার পাংচার বা ব্রেক নষ্ট? অ্যাপয়েন্টমেন্ট ছাড়াই বেশিরভাগ ক্ষেত্রে একই দিনে সাইকেল মেরামত! এছাড়া ৬ মাসের গ্যারান্টিসহ ১৪০ ইউরো থেকে ব্যবহৃত সাইকেল। মঙ্গল–শনি ৯–১৮টা।"
        },
        {
          code: "d",
          titleDe: "Schülerpraktikum in der IT-Abteilung (4 Wochen)",
          bodyDe: "Wir bieten ein vierwöchiges, unbezahltes Praktikum für Schülerinnen und Schüler ab Klasse 10. Arbeitszeit Mo–Fr 9–15 Uhr direkt vor Ort im Büro (kein Homeoffice). Ideal zum Kennenlernen von Hardware und Netzwerken.",
          bodyBn: "দশম শ্রেণি থেকে শিক্ষার্থীদের জন্য ৪ সপ্তাহের অবৈতনিক ইন্টার্নশিপ। সোম–শুক্র ৯–১৫টা সরাসরি অফিসে (কোনো Homeoffice নেই)। হার্ডওয়্যার ও নেটওয়ার্ক চেনার দারুণ সুযোগ।"
        },
        {
          code: "e",
          titleDe: "Bäckerei Sonnenschein sucht Aushilfe am Wochenende",
          bodyDe: "Freundliche Verstärkung für Samstag und Sonntag (6:30–12:30 Uhr) gesucht! Aufgaben: Verkauf von Brot und Kuchen, Kaffee zubereiten. 14 € pro Stunde. Erfahrung ist nicht nötig, aber gute Deutschkenntnisse sind wichtig.",
          bodyBn: "শনি ও রবিবার সকাল ৬:৩০–১২:৩০ কাজের জন্য কর্মী প্রয়োজন! কাজ: রুটি-কেক বিক্রি ও কফি বানানো। ঘণ্টায় ১৪ ইউরো। পূর্ব-অভিজ্ঞতা লাগবে না, তবে ভালো জার্মান জানা জরুরি।"
        },
        {
          code: "f",
          titleDe: "Kostenlose Bewerbungshilfe im Jugendzentrum Mitte",
          bodyDe: "Du suchst eine Ausbildung oder einen Job? Jeden Donnerstag von 15 bis 18 Uhr prüfen unsere Berater deinen Lebenslauf und dein Anschreiben. Außerdem kannst du bei uns das Vorstellungsgespräch auf Deutsch üben. Kostenlos und ohne Anmeldung!",
          bodyBn: "Ausbildung বা চাকরি খুঁজছেন? প্রতি বৃহস্পতিবার ১৫–১৮টা আমাদের পরামর্শদাতারা আপনার CV ও কভার লেটার যাচাই করবেন এবং জার্মান ভাষায় ইন্টারভিউ অনুশীলন করাবেন। বিনামূল্যে ও নিবন্ধন ছাড়াই!"
        },
        {
          code: "g",
          titleDe: "Secondhand-Möbelmarkt „Neuer Glanz“",
          bodyDe: "Gut erhaltene Schreibtische, Regale, Stühle und Küchensachen zu sehr fairen Preisen – ideal für die erste eigene Wohnung! Gegen 20 € liefern wir Ihre Möbel innerhalb der Stadt direkt nach Hause. Mo–Fr 10–18 Uhr.",
          bodyBn: "সাশ্রয়ী দামে ভালো মানের পড়ার টেবিল, তাক, চেয়ার ও রান্নাঘরের জিনিস—প্রথম নিজের বাসার জন্য দারুণ! ২০ ইউরোর বিনিময়ে শহরের ভেতরে সরাসরি বাসায় ডেলিভারি। সোম–শুক্র ১০–১৮টা।"
        },
        {
          code: "h",
          titleDe: "Nachhilfe in Mathematik und Physik (Online / Vor Ort)",
          bodyDe: "Schwierigkeiten in der Berufsschule oder vor Prüfungen? Erfahrener Ingenieur erklärt Mathe und Physik ruhig und verständlich. Flexible Termine am Nachmittag oder Wochenende, auch bequem online. Erste Probestunde gratis!",
          bodyBn: "Berufsschule বা পরীক্ষার আগে গণিত ও পদার্থবিজ্ঞানে সমস্যা? অভিজ্ঞ প্রকৌশলী সহজভাবে শেখান। বিকেলে বা সপ্তাহান্তে সুবিধামতো সময়, অনলাইনেও সম্ভব। প্রথম ট্রায়াল ক্লাস ফ্রি!"
        },
        {
          code: "i",
          titleDe: "Kleiner Umzugsservice – nur samstags",
          bodyDe: "Sie müssen wenige Möbel oder Kartons transportieren? Ich biete einen kleinen Transporter inklusive Fahrer für 35 € pro Stunde an. Nur am Samstag verfügbar! Bitte mindestens fünf Tage vorher telefonisch reservieren.",
          bodyBn: "অল্প আসবাব বা কার্টন সরাতে হবে? ড্রাইভারসহ ছোট ট্রান্সপোর্টার ঘণ্টায় ৩৫ ইউরো। শুধুমাত্র শনিবারে পাওয়া যাবে! অনুগ্রহ করে অন্তত ৫ দিন আগে ফোনে বুক করুন।"
        },
        {
          code: "j",
          titleDe: "Sportverein Grün-Weiß · Fitness & Badminton",
          bodyDe: "Bewegung nach der Arbeit! Unsere Abendkurse starten ab 19 Uhr. Kein Jahresvertrag nötig – die flexible Monatskarte kostet für Auszubildende nur 18 €. Badmintonschläger können kostenlos vor Ort ausgeliehen werden.",
          bodyBn: "কাজের পর শরীরচর্চা! আমাদের সান্ধ্য ক্লাস শুরু সন্ধ্যা ৭টা থেকে। কোনো বাৎসরিক চুক্তির দরকার নেই—Auszubildende-দের মাসিক কার্ড মাত্র ১৮ ইউরো। ব্যাডমিন্টন র‍্যাকেট বিনামূল্যে ধার পাওয়া যায়।"
        }
      ],
      passages: [
        {
          id: "B1-L3-P1",
          kind: "ad",
          badgeDe: "Situationen",
          titleDe: "7 Situationen · Passende Anzeige finden",
          bodyDe: "Lesen Sie die Situationen 1–7 und die Anzeigen a–j oben. Gibt es keine passende Anzeige, wählen Sie 0.",
          bodyBn: "উপরের a–j বিজ্ঞাপনগুলো পড়ে ১–৭ পরিস্থিতির সাথে মিলিয়ে সঠিক অক্ষর বাছাই করুন। কোনোটি না মিললে 0 বাছাই করুন।",
          questions: [
            {
              id: "B1-L3-1",
              promptDe: "Hasan macht eine Ausbildung im Krankenhaus und arbeitet bis 17 Uhr. Er sucht abends einen günstigen Kurs zur Vorbereitung auf die B1-Prüfung.",
              promptBn: "হাসান হাসপাতালে Ausbildung করছে এবং বিকেল ৫টা পর্যন্ত কাজ করে। সে সন্ধ্যায় B1 পরীক্ষার প্রস্তুতির জন্য সাশ্রয়ী একটি কোর্স খুঁজছে।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "0"],
              answer: 0,
              explainBn: "সঠিক উত্তর: a। Sprachschule Dialog-এ সন্ধ্যা ১৮:৩০ থেকে Goethe B1 প্রস্তুতি কোর্স আছে এবং Auszubildende-দের জন্য ২৫% ছাড় দেওয়া হয়।",
              grammarMod: 8
            },
            {
              id: "B1-L3-2",
              promptDe: "Nadia hat nächste Woche ein Vorstellungsgespräch für eine Ausbildung. Sie möchte ihren Lebenslauf kostenlos prüfen lassen und das Gespräch üben.",
              promptBn: "নাদিয়ার আগামী সপ্তাহে Ausbildung-এর একটি ইন্টারভিউ আছে। সে বিনামূল্যে তার CV যাচাই করাতে এবং ইন্টারভিউ অনুশীলন করতে চায়।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "0"],
              answer: 5,
              explainBn: "সঠিক উত্তর: f। Jugendzentrum Mitte প্রতি বৃহস্পতিবার বিনামূল্যে CV ও কভার লেটার পরীক্ষা করে এবং জার্মান ইন্টারভিউ অনুশীলন করায়।",
              grammarMod: 3
            },
            {
              id: "B1-L3-3",
              promptDe: "Karim sucht ab Mai ein möbliertes WG-Zimmer in der Nähe vom Bahnhof. Wichtig: Er möchte seine kleine Katze unbedingt mitnehmen.",
              promptBn: "করিম মে মাস থেকে স্টেশনের কাছে আসবাবসহ একটি WG ঘর খুঁজছে। জরুরি শর্ত: সে অবশ্যই তার ছোট বিড়ালটিকে সাথে নিতে চায়।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "0"],
              answer: 10,
              explainBn: "সঠিক উত্তর: 0 (কোনো বিজ্ঞাপন মিলছে না)। বিজ্ঞাপন b-তে WG ঘর আছে ঠিকই, কিন্তু স্পষ্ট লেখা আছে „Leider sind im Haus keine Haustiere erlaubt“ (পোষা প্রাণী নিষিদ্ধ)।",
              grammarMod: 5
            },
            {
              id: "B1-L3-4",
              promptDe: "Rafi ist gerade in seine erste Wohnung gezogen. Er braucht einen günstigen Schreibtisch und möchte, dass der Laden ihn nach Hause liefert.",
              promptBn: "রাফি সবেমাত্র তার প্রথম ফ্ল্যাটে উঠেছে। তার একটি কম দামের পড়ার টেবিল দরকার এবং সে চায় দোকান থেকে সেটি বাসায় পৌঁছে দেওয়া হোক।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "0"],
              answer: 6,
              explainBn: "সঠিক উত্তর: g। „Neuer Glanz“-এ সাশ্রয়ী দামে ব্যবহৃত পড়ার টেবিল পাওয়া যায় এবং ২০ ইউরোতে শহরের ভেতরে বাসায় ডেলিভারি দেয়।",
              grammarMod: 4
            },
            {
              id: "B1-L3-5",
              promptDe: "Am Dienstagmorgen geht die Bremse von Samiras Fahrrad kaputt. Sie braucht das Rad dringend und sucht eine schnelle Reparatur ohne Termin.",
              promptBn: "মঙ্গলবার সকালে সামিরার সাইকেলের ব্রেক নষ্ট হয়ে গেছে। সাইকেলটি তার খুব দরকার, তাই সে অ্যাপয়েন্টমেন্ট ছাড়াই দ্রুত মেরামতের জায়গা খুঁজছে।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "0"],
              answer: 2,
              explainBn: "সঠিক উত্তর: c। Fahrradwerkstatt „Ruckzuck“ মঙ্গল–শনি খোলা থাকে এবং অ্যাপয়েন্টমেন্ট ছাড়াই সাধারণত একই দিনে ব্রেক/টায়ার মেরামত করে।",
              grammarMod: 8
            },
            {
              id: "B1-L3-6",
              promptDe: "Farhan versteht manche Themen in Mathematik in der Berufsschule nicht gut. Er möchte online Nachhilfe nehmen und zuerst eine Probestunde testen.",
              promptBn: "ফারহান Berufsschule-এর গণিতের কিছু অধ্যায় ভালো বুঝতে পারছে না। সে অনলাইনে প্রাইভেট পড়তে চায় এবং আগে একটি ট্রায়াল ক্লাস দেখতে চায়।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "0"],
              answer: 7,
              explainBn: "সঠিক উত্তর: h। একজন অভিজ্ঞ প্রকৌশলী গণিত ও পদার্থবিজ্ঞানে অনলাইন সহায়তা দেন এবং প্রথম Probestunde সম্পূর্ণ বিনামূল্যে।",
              grammarMod: 2
            },
            {
              id: "B1-L3-7",
              promptDe: "Tanvir sucht ein bezahltes IT-Praktikum für drei Monate, bei dem er mindestens zweimal pro Woche im Homeoffice arbeiten kann.",
              promptBn: "তানভীর তিন মাসের একটি বেতনভুক্ত IT ইন্টার্নশিপ খুঁজছে, যেখানে সে সপ্তাহে অন্তত দুই দিন Homeoffice করতে পারবে।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "0"],
              answer: 10,
              explainBn: "সঠিক উত্তর: 0 (কোনো বিজ্ঞাপন মিলছে না)। বিজ্ঞাপন d-এর IT ইন্টার্নশিপটি মাত্র ৪ সপ্তাহের, অবৈতনিক (unbezahlt) এবং সেখানে কোনো Homeoffice-এর সুযোগ নেই।",
              grammarMod: 4
            }
          ]
        }
      ]
    },

    /* ---------- LESEN TEIL 4: Lesermeinungen im Forum (7 passages × 1 Ja/Nein) ---------- */
    {
      teil: 4,
      titleDe: "Teil 4 · Lesermeinungen im Forum",
      titleBn: "অংশ ৪ · অনলাইন ফোরামে পাঠকদের মতামত (Ja / Nein)",
      instructionBn: "অনলাইন ফোরামের বিষয়: „Soll es ein kostenloses Deutschlandticket für alle Auszubildenden geben?“ (সব Auszubildende-দের জন্য কি বিনামূল্যে Deutschlandticket থাকা উচিত?)। প্রতিটি মতামত পড়ে নির্ধারণ করুন ওই ব্যক্তি এর পক্ষে (Ja) না বিপক্ষে (Nein)।",
      sharedOptions: null,
      passages: [
        {
          id: "B1-L4-P1",
          kind: "forum",
          badgeDe: "Lesermeinung 1",
          titleDe: "Lukas, 21, Köln",
          bodyDe:
            "Im ersten Ausbildungsjahr verdiene ich nicht viel Geld, aber meine WG-Miete ist sehr hoch. Wenn ich jeden Monat auch noch für Bus und Bahn zahlen muss, bleibt am Ende kaum etwas übrig. Ein kostenloses Deutschlandticket wäre eine riesige Hilfe, damit ich entspannt zur Berufsschule fahren und am Wochenende meine Eltern besuchen kann.",
          bodyBn:
            "প্রথম প্রশিক্ষণ বছরে আমার আয় বেশি নয়, অথচ WG-র ভাড়া অনেক বেশি। প্রতি মাসে বাস-ট্রেনের ভাড়াও দিতে হলে শেষে তেমন কিছুই বাঁচে না। বিনামূল্যে Deutschlandticket থাকলে তা বড় সহায়তা হতো, যাতে নিশ্চিন্তে Berufsschule-এ যেতে এবং সপ্তাহান্তে মা-বাবাকে দেখতে যেতে পারি।",
          questions: [
            {
              id: "B1-L4-1",
              promptDe: "Ist Lukas für ein kostenloses Deutschlandticket für Auszubildende?",
              promptBn: "লুকাস কি Auszubildende-দের জন্য বিনামূল্যে Deutschlandticket-এর পক্ষে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 0,
              explainBn: "হ্যাঁ (Ja)। লুকাস বলছেন এটি তার জন্য „eine riesige Hilfe“ (বড় সহায়তা) হবে, কারণ তার আয় কম ও ভাড়া বেশি।",
              grammarMod: 2
            }
          ]
        },
        {
          id: "B1-L4-P2",
          kind: "forum",
          badgeDe: "Lesermeinung 2",
          titleDe: "Sabine, 48, Stuttgart",
          bodyDe:
            "Natürlich finde ich es gut, wenn junge Menschen während der Ausbildung unterstützt werden. Aber ein völlig kostenloses Ticket kostet den Staat sehr viel Geld, das wir dringend für pünktliche Züge und bessere Busverbindungen brauchen. Meiner Meinung nach reicht ein günstiger Rabatt, zum Beispiel zwanzig Euro im Monat, statt das Ticket komplett gratis zu machen.",
          bodyBn:
            "অবশ্যই আমি মনে করি প্রশিক্ষণের সময় তরুণদের সহায়তা করা ভালো। কিন্তু সম্পূর্ণ বিনামূল্যে টিকিট দিতে গেলে রাষ্ট্রের অনেক টাকা খরচ হবে, যা সময়মতো ট্রেন ও ভালো বাস সংযোগের জন্য জরুরি। আমার মতে পুরোপুরি ফ্রি না করে মাসে ২০ ইউরোর মতো কম দামের ছাড়ই যথেষ্ট।",
          questions: [
            {
              id: "B1-L4-2",
              promptDe: "Ist Sabine für ein kostenloses Deutschlandticket für Auszubildende?",
              promptBn: "সাবিনে কি Auszubildende-দের জন্য বিনামূল্যে Deutschlandticket-এর পক্ষে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 1,
              explainBn: "না (Nein)। সাবিনে তরুণদের সহায়তা সমর্থন করলেও সম্পূর্ণ বিনামূল্যের টিকিটের বিপক্ষে; তিনি ফ্রি-এর বদলে মাসে ~২০ ইউরোর ছাড় চান।",
              grammarMod: 8
            }
          ]
        },
        {
          id: "B1-L4-P3",
          kind: "forum",
          badgeDe: "Lesermeinung 3",
          titleDe: "Mehmet, 24, Berlin",
          bodyDe:
            "Viele Auszubildende haben weite Wege zwischen ihrem Betrieb und der Berufsschule. Wenn sie kostenlos mit der Bahn fahren können, kaufen sich weniger junge Leute ein altes Auto. Das schont nicht nur den Geldbeutel der Azubis, sondern hilft auch der Umwelt. Deshalb bin ich absolut für diese Idee!",
          bodyBn:
            "অনেক Auszubildende-কে তাদের প্রতিষ্ঠান ও Berufsschule-এর মধ্যে অনেক দূর যাতায়াত করতে হয়। তারা বিনামূল্যে ট্রেনে চড়তে পারলে কম সংখ্যক তরুণ পুরোনো গাড়ি কিনবে। এতে শুধু Azubi-দের টাকাই বাঁচবে না, পরিবেশেরও উপকার হবে। তাই আমি পুরোপুরি এই ধারণার পক্ষে!",
          questions: [
            {
              id: "B1-L4-3",
              promptDe: "Ist Mehmet für ein kostenloses Deutschlandticket für Auszubildende?",
              promptBn: "মেহমেত কি Auszubildende-দের জন্য বিনামূল্যে Deutschlandticket-এর পক্ষে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 0,
              explainBn: "হ্যাঁ (Ja)। মেহমেত স্পষ্ট বলেছেন „Deshalb bin ich absolut für diese Idee!“ এবং এর অর্থনৈতিক ও পরিবেশগত সুবিধা দেখিয়েছেন।",
              grammarMod: 9
            }
          ]
        },
        {
          id: "B1-L4-P4",
          kind: "forum",
          badgeDe: "Lesermeinung 4",
          titleDe: "Katrin, 35, Kiel",
          bodyDe:
            "Ich halte das für unfair gegenüber anderen Gruppen. Studierende, Praktikanten und Menschen mit niedrigem Lohn müssen ihr Ticket schließlich auch selbst bezahlen. Warum sollte nur eine einzige Gruppe gar nichts zahlen? Besser wäre ein faires Sozialticket für alle mit wenig Einkommen, statt eines kostenlosen Tickets nur für Azubis.",
          bodyBn:
            "অন্য গোষ্ঠীগুলোর তুলনায় আমি এটিকে অন্যায্য মনে করি। বিশ্ববিদ্যালয়ের শিক্ষার্থী, ইন্টার্ন এবং কম আয়ের মানুষদেরও তো নিজের টিকিট নিজে কিনতে হয়। শুধু একটি গোষ্ঠী কেন একেবারেই টাকা দেবে না? কেবল Azubi-দের জন্য ফ্রি টিকিটের বদলে সব স্বল্প আয়ের মানুষের জন্য ন্যায্য সোশ্যাল টিকিট ভালো হতো।",
          questions: [
            {
              id: "B1-L4-4",
              promptDe: "Ist Katrin für ein kostenloses Deutschlandticket für Auszubildende?",
              promptBn: "ক্যাটরিন কি Auszubildende-দের জন্য বিনামূল্যে Deutschlandticket-এর পক্ষে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 1,
              explainBn: "না (Nein)। ক্যাটরিন মনে করেন শুধু Azubi-দের ফ্রি টিকিট দেওয়া অন্যদের প্রতি অন্যায্য (unfair); তিনি সবার জন্য সোশ্যাল টিকিটের পক্ষে।",
              grammarMod: 5
            }
          ]
        },
        {
          id: "B1-L4-P5",
          kind: "forum",
          badgeDe: "Lesermeinung 5",
          titleDe: "Jana, 19, Leipzig",
          bodyDe:
            "Überall hört man, dass tausende Ausbildungsplätze frei bleiben. Ein kostenloses Ticket im ganzen Land würde die duale Ausbildung sofort attraktiver machen. Dann könnten sich Jugendliche auch in einer Nachbarstadt bewerben, ohne jeden Monat hohe Fahrtkosten zu haben. Für die Zukunft unserer Betriebe wäre das eine kluge Entscheidung.",
          bodyBn:
            "সব জায়গায় শোনা যায় হাজার হাজার Ausbildung পদ খালি পড়ে আছে। সারা দেশের জন্য বিনামূল্যের টিকিট ডুয়াল Ausbildung-কে সাথে সাথে আরও আকর্ষণীয় করে তুলত। তখন তরুণরা প্রতি মাসে বেশি যাতায়াত খরচ ছাড়াই পাশের শহরেও আবেদন করতে পারত। আমাদের প্রতিষ্ঠানগুলোর ভবিষ্যতের জন্য এটি বুদ্ধিমানের মতো পদক্ষেপ হতো।",
          questions: [
            {
              id: "B1-L4-5",
              promptDe: "Ist Jana für ein kostenloses Deutschlandticket für Auszubildende?",
              promptBn: "ইয়ানা কি Auszubildende-দের জন্য বিনামূল্যে Deutschlandticket-এর পক্ষে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 0,
              explainBn: "হ্যাঁ (Ja)। ইয়ানার মতে এটি ডুয়াল Ausbildung-কে আরও আকর্ষণীয় করবে এবং পাশের শহরে আবেদনের সুযোগ বাড়াবে।",
              grammarMod: 2
            }
          ]
        },
        {
          id: "B1-L4-P6",
          kind: "forum",
          badgeDe: "Lesermeinung 6",
          titleDe: "Thomas, 56, Augsburg",
          bodyDe:
            "Auf dem Land nützt ein kostenloses Bahnticket leider kaum etwas, weil dort oft nur zweimal am Tag ein Bus fährt. Auszubildende in kleinen Dörfern brauchen trotzdem ein Auto oder ein Moped, um pünktlich zur Frühschicht zu kommen. Statt eines Gratis-Tickets sollten Betriebe lieber einen direkten Fahrtkostenzuschuss zahlen.",
          bodyBn:
            "গ্রামাঞ্চলে বিনামূল্যের ট্রেন টিকিট তেমন কোনো কাজে আসে না, কারণ সেখানে অনেক সময় দিনে মাত্র দুবার বাস চলে। ছোট গ্রামের Auszubildende-দের ভোরের শিফটে সময়মতো পৌঁছাতে তবুও গাড়ি বা মোপেড লাগে। ফ্রি টিকিটের বদলে প্রতিষ্ঠানগুলো বরং সরাসরি যাতায়াত ভাতা দিক।",
          questions: [
            {
              id: "B1-L4-6",
              promptDe: "Ist Thomas für ein kostenloses Deutschlandticket für Auszubildende?",
              promptBn: "টমাস কি Auszubildende-দের জন্য বিনামূল্যে Deutschlandticket-এর পক্ষে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 1,
              explainBn: "না (Nein)। টমাসের যুক্তি হলো গ্রামে বাস-ট্রেন কম থাকায় ফ্রি টিকিট কাজে লাগে না; তার বদলে সরাসরি যাতায়াত ভাতা (Fahrtkostenzuschuss) দেওয়া উচিত।",
              grammarMod: 5
            }
          ]
        },
        {
          id: "B1-L4-P7",
          kind: "forum",
          badgeDe: "Lesermeinung 7",
          titleDe: "Amina, 22, Frankfurt",
          bodyDe:
            "Seit ich meine Ausbildung in der Krankenpflege mache, arbeite ich oft im Schichtdienst, auch sehr früh morgens und am Wochenende. Ein kostenloses Deutschlandticket zeigt, dass unsere tägliche Arbeit geschätzt wird. Außerdem können wir internationale Azubis damit am freien Tag leicht andere deutsche Städte kennenlernen und sparen jeden Monat wichtiges Geld.",
          bodyBn:
            "আমি নার্সিংয়ে Ausbildung শুরু করার পর থেকে প্রায়ই শিফটে কাজ করি, এমনকি খুব ভোরে এবং সপ্তাহান্তেও। বিনামূল্যের Deutschlandticket দেখাবে যে আমাদের প্রতিদিনের কাজকে মূল্যায়ন করা হচ্ছে। তাছাড়া ছুটির দিনে আমরা আন্তর্জাতিক Azubi-রা এর মাধ্যমে সহজেই জার্মানির অন্য শহরগুলো ঘুরে দেখতে পারব এবং প্রতি মাসে গুরুত্বপূর্ণ কিছু টাকা বাঁচাতে পারব।",
          questions: [
            {
              id: "B1-L4-7",
              promptDe: "Ist Amina für ein kostenloses Deutschlandticket für Auszubildende?",
              promptBn: "আমিনা কি Auszubildende-দের জন্য বিনামূল্যে Deutschlandticket-এর পক্ষে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 0,
              explainBn: "হ্যাঁ (Ja)। আমিনা এটিকে Azubi-দের কাজের স্বীকৃতি হিসেবে দেখেন এবং ছুটির দিনে অন্যান্য শহর ঘোরার সুবিধার কথা বলেছেন।",
              grammarMod: 3
            }
          ]
        }
      ]
    },

    /* ---------- LESEN TEIL 5: Regeln & Hinweise (4 MC a/b/c) ---------- */
    {
      teil: 5,
      titleDe: "Teil 5 · Regeln & Hinweise im Betrieb",
      titleBn: "অংশ ৫ · প্রতিষ্ঠানের নিয়মাবলি ও নির্দেশিকা (a / b / c)",
      instructionBn: "নতুন Auszubildende-দের জন্য প্রতিষ্ঠানের অফিসিয়াল নিয়মাবলি পড়ুন এবং নিচের ৪টি প্রশ্নের সঠিক উত্তর (a, b, c) বাছাই করুন।",
      sharedOptions: null,
      passages: [
        {
          id: "B1-L5-P1",
          kind: "rules",
          badgeDe: "Betriebsordnung",
          titleDe: "Wichtige Hinweise für neue Auszubildende – TechniWerk GmbH",
          metaDe: "Personalabteilung · Stand: Januar · Bitte sorgfältig lesen",
          bodyDe:
            "Herzlich willkommen bei der TechniWerk GmbH! Damit Ihre Ausbildung von Anfang an reibungslos läuft, beachten Sie bitte die folgenden Regeln:\n\n" +
            "1. Arbeitszeit und Pausen\n" +
            "Die reguläre Arbeitszeit dauert montags bis freitags von 7:30 Uhr bis 16:00 Uhr, inklusive einer 30-minütigen Mittagspause. Bitte melden Sie sich jeden Morgen bei der Ankunft und abends beim Verlassen des Gebäudes mit Ihrer Chipkarte am Terminal an und ab. Überstunden dürfen nur gemacht werden, wenn der zuständige Meister vorher zugestimmt hat.\n\n" +
            "2. Verhalten bei Krankheit\n" +
            "Falls Sie krank sind und nicht arbeiten können, müssen Sie Ihren Ausbilder unbedingt vor 8:00 Uhr telefonisch informieren. Eine kurze Nachricht per SMS oder Chat reicht leider nicht aus. Dauert die Krankheit länger als zwei Kalendertage, muss spätestens am dritten Tag eine ärztliche Krankmeldung vorliegen.\n\n" +
            "3. Berufsschule und Berichtsheft\n" +
            "Die Unterrichtstage in der Berufsschule zählen als bezahlte Arbeitszeit. Fällt der Unterricht einmal aus und es sind mehr als drei Stunden frei, kommen Sie bitte in den Betrieb zurück. Ihr wöchentliches Berichtsheft muss jeden Freitag bis 14:00 Uhr vollständig ausgefüllt beim Ausbilder abgegeben werden.\n\n" +
            "4. Arbeitskleidung und Mobiltelefone\n" +
            "Sicherheitsschuhe und Arbeitsjacke werden von der Firma kostenlos gestellt und müssen in der gesamten Werkstatt getragen werden. Private Handys dürfen während der Arbeitszeit nicht benutzt werden; sie müssen im Spind bleiben und sind nur in den Pausen erlaubt.\n\n" +
            "5. Urlaub und Ansprechpartner\n" +
            "Ihr Jahresurlaub soll möglichst in den Ferien der Berufsschule genommen werden. Urlaubsanträge müssen mindestens vier Wochen vorher schriftlich eingereicht werden. Bei Fragen hilft Ihnen Frau König im Personalbüro gern weiter.",
          bodyBn:
            "TechniWerk GmbH-এ আপনাকে আন্তরিক স্বাগতম! আপনার Ausbildung শুরু থেকেই যাতে নির্বিঘ্নে চলে, সেজন্য অনুগ্রহ করে নিচের নিয়মগুলো মেনে চলুন:\n\n" +
            "১. কর্মঘণ্টা ও বিরতি\n" +
            "নিয়মিত কর্মঘণ্টা সোমবার থেকে শুক্রবার সকাল ৭:৩০ থেকে বিকেল ৪:০০ পর্যন্ত, যার মধ্যে ৩০ মিনিটের দুপুরের বিরতি রয়েছে। প্রতিদিন সকালে আসার সময় এবং বিকেলে ভবন ছাড়ার সময় চিপকার্ড দিয়ে টার্মিনালে পাঞ্চ (লগ-ইন/লগ-আউট) করুন। সংশ্লিষ্ট মেইস্টারের পূর্ব-অনুমতি থাকলেই কেবল ওভারটাইম করা যাবে।\n\n" +
            "২. অসুস্থ হলে করণীয়\n" +
            "আপনি অসুস্থ হয়ে কাজে আসতে না পারলে অবশ্যই সকাল ৮:০০-এর আগে ফোন করে আপনার প্রশিক্ষককে জানাতে হবে। শুধু ছোট SMS বা চ্যাট বার্তা যথেষ্ট নয়। অসুস্থতা দুই ক্যালেন্ডার দিনের বেশি স্থায়ী হলে সর্বোচ্চ তৃতীয় দিনের মধ্যে ডাক্তারের সার্টিফিকেট (Krankmeldung) জমা থাকতে হবে।\n\n" +
            "৩. Berufsschule ও Berichtsheft\n" +
            "Berufsschule-এর ক্লাসের দিনগুলো বেতনভুক্ত কর্মঘণ্টা হিসেবে গণ্য হয়। কখনো ক্লাস বাতিল হলে এবং তিন ঘণ্টার বেশি সময় ফাঁকা থাকলে অনুগ্রহ করে কারখানায় ফিরে আসুন। আপনার সাপ্তাহিক Berichtsheft প্রতি শুক্রবার দুপুর ২:০০-এর মধ্যে সম্পূর্ণ পূরণ করে প্রশিক্ষকের কাছে জমা দিতে হবে।\n\n" +
            "৪. কাজের পোশাক ও মোবাইল ফোন\n" +
            "নিরাপত্তা জুতা ও কাজের জ্যাকেট কোম্পানি থেকে বিনামূল্যে দেওয়া হয় এবং পুরো ওয়ার্কশপে তা পরা বাধ্যতামূলক। কর্মঘণ্টা চলাকালীন ব্যক্তিগত মোবাইল ব্যবহার করা যাবে না; এগুলো লকারে (Spind) রাখতে হবে এবং কেবল বিরতির সময় ব্যবহার করা যাবে।\n\n" +
            "৫. ছুটি ও যোগাযোগ\n" +
            "আপনার বার্ষিক ছুটি যথাসম্ভব Berufsschule-এর ছুটির সময়ে নিতে হবে। ছুটির আবেদন অন্তত চার সপ্তাহ আগে লিখিতভাবে জমা দিতে হবে। যেকোনো প্রশ্নে পার্সোনেল অফিসের ফ্রাউ ক্যোনিগ আপনাকে আনন্দের সাথে সাহায্য করবেন।",
          questions: [
            {
              id: "B1-L5-1",
              promptDe: "Wann dürfen Auszubildende Überstunden machen?",
              promptBn: "Auszubildende কখন ওভারটাইম করতে পারবেন?",
              type: "mc",
              options: [
                "a) Immer, wenn sie ihre Chipkarte am Terminal benutzen.",
                "b) Nur wenn der Meister vorher sein Einverständnis gegeben hat.",
                "c) Nur freitags nach 14:00 Uhr."
              ],
              answer: 1,
              explainBn: "সঠিক উত্তর (b)। ১ নম্বর নিয়মে বলা আছে: „Überstunden dürfen nur gemacht werden, wenn der zuständige Meister vorher zugestimmt hat.“ (Passiv mit Modalverb)।",
              grammarMod: 10
            },
            {
              id: "B1-L5-2",
              promptDe: "Was müssen Sie tun, wenn Sie morgens krank aufwachen?",
              promptBn: "সকালে অসুস্থ অবস্থায় ঘুম ভাঙলে আপনাকে কী করতে হবে?",
              type: "mc",
              options: [
                "a) Vor 8:00 Uhr den Ausbilder anrufen.",
                "b) Dem Ausbilder einfach eine SMS schreiben.",
                "c) Schon am ersten Tag sofort eine ärztliche Bescheinigung bringen."
              ],
              answer: 0,
              explainBn: "সঠিক উত্তর (a)। ২ নম্বর নিয়মে স্পষ্ট বলা আছে সকাল ৮:০০-এর আগে ফোন করতে হবে (SMS যথেষ্ট নয়), আর ডাক্তারের কাগজ তৃতীয় দিনে লাগে।",
              grammarMod: 10
            },
            {
              id: "B1-L5-3",
              promptDe: "Wann muss das Berichtsheft abgegeben werden?",
              promptBn: "সাপ্তাহিক Berichtsheft কখন জমা দিতে হবে?",
              type: "mc",
              options: [
                "a) Einmal im Monat bei der Personalabteilung.",
                "b) Jeden Montagmorgen vor 7:30 Uhr.",
                "c) Jeden Freitag bis spätestens 14:00 Uhr beim Ausbilder."
              ],
              answer: 2,
              explainBn: "সঠিক উত্তর (c)। ৩ নম্বর নিয়মে আছে: „Ihr wöchentliches Berichtsheft muss jeden Freitag bis 14:00 Uhr vollständig ausgefüllt beim Ausbilder abgegeben werden.“",
              grammarMod: 10
            },
            {
              id: "B1-L5-4",
              promptDe: "Welche Regel gilt für private Handys im Betrieb?",
              promptBn: "প্রতিষ্ঠানে ব্যক্তিগত মোবাইল সম্পর্কে কী নিয়ম রয়েছে?",
              type: "mc",
              options: [
                "a) Man darf sie nur während der Pausen benutzen.",
                "b) Sie sind auf dem gesamten Firmengelände komplett verboten.",
                "c) Man darf sie in der Werkstatt in der Arbeitsjacke tragen."
              ],
              answer: 0,
              explainBn: "সঠিক উত্তর (a)। ৪ নম্বর নিয়মে লেখা আছে কাজের সময় মোবাইল লকারে রাখতে হবে এবং „sind nur in den Pausen erlaubt“ (কেবল বিরতির সময় ব্যবহার করা যাবে)।",
              grammarMod: 3
            }
          ]
        }
      ]
    }
  ],

  /* =========================================================================
   * HÖREN — 4 Teile, 30 Fragen (10 + 5 + 7 + 8), maxPlays [2, 1, 1, 2]
   * ========================================================================= */
  hoeren: [
    /* ---------- HÖREN TEIL 1: 5 kurze Alltagstexte × 2 Fragen = 10 (maxPlays: 2) ---------- */
    {
      teil: 1,
      titleDe: "Teil 1 · Fünf kurze Alltagstexte",
      titleBn: "অংশ ১ · ৫টি ছোট দৈনন্দিন অডিও (২ বার)",
      maxPlays: 2,
      instructionBn: "৫টি ছোট দৈনন্দিন অডিও (ফোন বার্তা, স্টেশন ঘোষণা, রেডিও) শুনুন। প্রতিটি অডিও সর্বোচ্চ ২ বার শুনতে পারবেন এবং প্রতিটি থেকে ২টি প্রশ্ন (১টি Richtig/Falsch ও ১টি a/b/c) উত্তর দিন।",
      tracks: [
        {
          id: "B1-H1-T1",
          titleDe: "Text 1 · Nachricht auf dem Anrufbeantworter (Zahnarztpraxis)",
          titleBn: "অডিও ১ · ডেন্টিস্ট ক্লিনিক থেকে ফোন বার্তা",
          lines: [
            {
              who: "Sprecherin (Praxis)",
              de: "Guten Tag, Frau Akter, hier spricht Frau Böhm von der Zahnarztpraxis Dr. Lindner.",
              bn: "শুভ দিন, মিস আক্তার, আমি ডক্টর লিন্ডনারের ডেন্টাল ক্লিনিক থেকে ফ্রাউ বোম বলছি।"
            },
            {
              who: "Sprecherin (Praxis)",
              de: "Leider ist Herr Dr. Lindner heute krank geworden, deshalb müssen wir Ihren Termin morgen um 10 Uhr verschieben.",
              bn: "দুঃখজনকভাবে ডক্টর লিন্ডনার আজ অসুস্থ হয়ে পড়েছেন, তাই আগামীকাল সকাল ১০টার আপনার অ্যাপয়েন্টমেন্ট আমাদের পেছাতে হবে।"
            },
            {
              who: "Sprecherin (Praxis)",
              de: "Wir können Ihnen entweder am Donnerstag um 15:30 Uhr oder am Freitag um 9:15 Uhr einen neuen Termin anbieten.",
              bn: "আমরা আপনাকে বৃহস্পতিবার বিকেল ৩:৩০ অথবা শুক্রবার সকাল ৯:১৫-এ নতুন অ্যাপয়েন্টমেন্ট দিতে পারি।"
            },
            {
              who: "Sprecherin (Praxis)",
              de: "Bitte rufen Sie uns heute noch bis 17 Uhr unter der Nummer 44 82 10 zurück und denken Sie beim Termin an Ihre Gesundheitskarte. Vielen Dank!",
              bn: "অনুগ্রহ করে আজ বিকেল ৫টার মধ্যেই আমাদের ৪৪ ৮২ ১০ নম্বরে কল ব্যাক করুন এবং অ্যাপয়েন্টমেন্টের দিন আপনার স্বাস্থ্য কার্ড আনতে ভুলবেন না। অনেক ধন্যবাদ!"
            }
          ],
          questions: [
            {
              id: "B1-H1-1",
              promptDe: "Frau Akter soll morgen wie geplant um 10 Uhr in die Zahnarztpraxis kommen.",
              promptBn: "মিস আক্তারকে আগামীকাল পূর্বনির্ধারিত সকাল ১০টাতেই ডেন্টাল ক্লিনিকে যেতে হবে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। ডাক্তার অসুস্থ হওয়ায় আগামীকাল ১০টার অ্যাপয়েন্টমেন্ট পেছাতে (verschieben) হচ্ছে।",
              grammarMod: 7
            },
            {
              id: "B1-H1-2",
              promptDe: "Was soll Frau Akter heute tun?",
              promptBn: "মিস আক্তারের আজ কী করা উচিত?",
              type: "mc",
              options: [
                "a) Die Praxis bis 17 Uhr zurückrufen.",
                "b) Sofort ihre Gesundheitskarte vorbeibringen.",
                "c) Eine E-Mail an Herrn Dr. Lindner schicken."
              ],
              answer: 0,
              explainBn: "সঠিক উত্তর (a)। ক্লিনিক থেকে অনুরোধ করা হয়েছে: „Bitte rufen Sie uns heute noch bis 17 Uhr … zurück.“",
              grammarMod: 6
            }
          ]
        },
        {
          id: "B1-H1-T2",
          titleDe: "Text 2 · Durchsage im Regionalzug nach Hannover",
          titleBn: "অডিও ২ · হ্যানোভারগামী ট্রেনে ঘোষণা",
          lines: [
            {
              who: "Zugbegleiter",
              de: "Sehr geehrte Fahrgäste, bitte beachten Sie eine wichtige Information zu unserer Weiterfahrt nach Hannover.",
              bn: "সম্মানিত যাত্রীবৃন্দ, হ্যানোভার অভিমুখে আমাদের পরবর্তী যাত্রার একটি জরুরি তথ্য অনুগ্রহ করে শুনুন।"
            },
            {
              who: "Zugbegleiter",
              de: "Wegen einer technischen Störung an einem Signal bei Celle haben wir zurzeit etwa zwanzig Minuten Verspätung.",
              bn: "সেলের কাছে একটি সিগন্যালে কারিগরি ত্রুটির কারণে আমাদের বর্তমানে প্রায় ২০ মিনিট দেরি হচ্ছে।"
            },
            {
              who: "Zugbegleiter",
              de: "Der ICE nach Hamburg um 14:12 Uhr auf Gleis 7 kann leider nicht auf uns warten. Der nächste Zug Richtung Hamburg fährt um 14:52 Uhr von Gleis 9.",
              bn: "প্ল্যাটফর্ম ৭ থেকে ২:১২-এর হামবুর্গগামী ICE ট্রেনটি দুঃখজনকভাবে আমাদের জন্য অপেক্ষা করতে পারবে না। হামবুর্গের পরের ট্রেন ২:৫২-এ প্ল্যাটফর্ম ৯ থেকে ছাড়বে।"
            },
            {
              who: "Zugbegleiter",
              de: "Als kleine Entschuldigung bekommen Sie in Wagen 3 kostenlosen Kaffee oder Tee. Vielen Dank für Ihr Verständnis!",
              bn: "ছোট্ট দুঃখপ্রকাশ হিসেবে ৩ নম্বর বগিতে আপনারা বিনামূল্যে কফি বা চা পাবেন। আপনার সহযোগিতার জন্য ধন্যবাদ!"
            }
          ],
          questions: [
            {
              id: "B1-H1-3",
              promptDe: "Der ICE nach Hamburg wartet auf die Fahrgäste aus diesem Zug.",
              promptBn: "হামবুর্গগামী ICE ট্রেনটি এই ট্রেনের যাত্রীদের জন্য অপেক্ষা করবে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। ঘোষণায় বলা হয়েছে: „Der ICE nach Hamburg … kann leider nicht auf uns warten.“",
              grammarMod: 5
            },
            {
              id: "B1-H1-4",
              promptDe: "Von welchem Gleis fährt der nächste Zug nach Hamburg ab?",
              promptBn: "হামবুর্গগামী পরবর্তী ট্রেন কোন প্ল্যাটফর্ম থেকে ছাড়বে?",
              type: "mc",
              options: [
                "a) Von Gleis 3.",
                "b) Von Gleis 7.",
                "c) Von Gleis 9."
              ],
              answer: 2,
              explainBn: "সঠিক উত্তর (c)। আগের ICE ছিল প্ল্যাটফর্ম ৭-এ, আর পরের ট্রেন ২:৫২-এ প্ল্যাটফর্ম ৯ (Gleis 9) থেকে ছাড়বে।",
              grammarMod: 1
            }
          ]
        },
        {
          id: "B1-H1-T3",
          titleDe: "Text 3 · Radiotipp zum Wochenende (Ausbildungsmesse)",
          titleBn: "অডিও ৩ · রেডিওতে সপ্তাহান্তের অনুষ্ঠান তথ্য (Ausbildung মেলা)",
          lines: [
            {
              who: "Moderator",
              de: "Und hier kommt noch ein toller Tipp für alle, die gerade eine Ausbildungsstelle suchen!",
              bn: "আর এখন যারা Ausbildung-এর সুযোগ খুঁজছেন, তাদের সবার জন্য একটি চমৎকার তথ্য!"
            },
            {
              who: "Moderator",
              de: "Am kommenden Samstag findet in der Stadthalle von 10 bis 16 Uhr der „Tag der offenen Ausbildung“ statt.",
              bn: "আগামী শনিবার সকাল ১০টা থেকে বিকেল ৪টা পর্যন্ত স্টাডহালে-তে অনুষ্ঠিত হচ্ছে „Tag der offenen Ausbildung“।"
            },
            {
              who: "Moderator",
              de: "Mehr als vierzig Betriebe aus den Bereichen Pflege, IT, Handwerk und Hotel stellen sich vor. Der Eintritt ist völlig kostenlos, und Experten prüfen sogar Ihren Lebenslauf.",
              bn: "নার্সিং, আইটি, কারিগরি ও হোটেল খাতের ৪০টির বেশি প্রতিষ্ঠান সেখানে পরিচিতি তুলে ধরবে। প্রবেশ সম্পূর্ণ ফ্রি, আর বিশেষজ্ঞরা আপনার CV-ও যাচাই করে দেবেন।"
            },
            {
              who: "Moderator",
              de: "Achtung: Die Messe läuft wirklich nur am Samstag, denn am Sonntag bleibt die Halle geschlossen.",
              bn: "সতর্কতা: মেলাটি সত্যিই কেবল শনিবার চলবে, কারণ রবিবার হল বন্ধ থাকবে।"
            }
          ],
          questions: [
            {
              id: "B1-H1-5",
              promptDe: "Besucher müssen für die Ausbildungsmesse keinen Eintritt bezahlen.",
              promptBn: "Ausbildung মেলায় ঢোকার জন্য দর্শনার্থীদের কোনো প্রবেশমূল্য দিতে হবে না।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। সঞ্চালক বলেছেন: „Der Eintritt ist völlig kostenlos“ — প্রবেশ সম্পূর্ণ বিনামূল্যে।",
              grammarMod: 2
            },
            {
              id: "B1-H1-6",
              promptDe: "Wann kann man die Messe in der Stadthalle besuchen?",
              promptBn: "স্টাডহালে-তে মেলাটি কখন দেখতে যাওয়া যাবে?",
              type: "mc",
              options: [
                "a) Am Samstag und am Sonntag.",
                "b) Nur am Samstag von 10 bis 16 Uhr.",
                "c) Am Freitagabend ab 16 Uhr."
              ],
              answer: 1,
              explainBn: "সঠিক উত্তর (b)। স্পষ্ট জানানো হয়েছে মেলাটি কেবল শনিবার ১০টা থেকে ১৬টা পর্যন্ত চলবে এবং রবিবার বন্ধ থাকবে।",
              grammarMod: 1
            }
          ]
        },
        {
          id: "B1-H1-T4",
          titleDe: "Text 4 · Sprachnachricht von einem Kollegen",
          titleBn: "অডিও ৪ · এক সহকর্মীর ভয়েস মেসেজ (টিম ভ্রমণ)",
          lines: [
            {
              who: "Lukas",
              de: "Hi Imran, hier ist Lukas aus der Werkstatt. Ich wollte dir kurz Bescheid sagen, dass sich unser Plan für den Betriebsausflug am Freitag geändert hat.",
              bn: "হাই ইমরান, ওয়ার্কশপ থেকে লুকাস বলছি। তোমাকে সংক্ষেপে জানাতে চেয়েছিলাম যে শুক্রবারের অফিস পিকনিকের পরিকল্পনা বদলে গেছে।"
            },
            {
              who: "Lukas",
              de: "Weil der Wetterbericht für den ganzen Tag starken Regen ansagt, machen wir leider keine Fahrradtour.",
              bn: "যেহেতু আবহাওয়ার পূর্বাভাসে সারাদিন ভারী বৃষ্টির কথা বলা হয়েছে, তাই আমরা দুঃখজনকভাবে সাইকেল ট্যুর করছি না।"
            },
            {
              who: "Lukas",
              de: "Stattdessen treffen wir uns um 10:30 Uhr vor dem Technikmuseum. Nach der Führung gehen wir alle zusammen in ein gemütliches Restaurant am Fluss.",
              bn: "তার বদলে আমরা সকাল ১০:৩০-এ টেকনিক-মিউজিয়ামের সামনে দেখা করব। গাইডেড ট্যুরের পর সবাই মিলে নদীর ধারের একটি সুন্দর রেস্টুরেন্টে খেতে যাব।"
            },
            {
              who: "Lukas",
              de: "Nimm bitte bequeme Schuhe und einen Regenschirm mit. Bis Freitag!",
              bn: "অনুগ্রহ করে আরামদায়ক জুতা আর একটি ছাতা সাথে নিয়ে এসো। শুক্রবার দেখা হবে!"
            }
          ],
          questions: [
            {
              id: "B1-H1-7",
              promptDe: "Am Freitag macht das Team trotz des Regens eine Fahrradtour.",
              promptBn: "বৃষ্টি সত্ত্বেও টিমটি শুক্রবার সাইকেল ট্যুর করবে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। ভারী বৃষ্টির পূর্বাভাসের কারণে সাইকেল ট্যুর বাতিল করা হয়েছে („machen wir leider keine Fahrradtour“)।",
              grammarMod: 5
            },
            {
              id: "B1-H1-8",
              promptDe: "Was unternimmt das Team stattdessen am Freitag?",
              promptBn: "তার বদলে শুক্রবার টিমটি কী করবে?",
              type: "mc",
              options: [
                "a) Es besucht das Technikmuseum und geht danach essen.",
                "b) Es arbeitet ganz normal in der Werkstatt.",
                "c) Es macht eine Bootsfahrt auf dem Fluss."
              ],
              answer: 0,
              explainBn: "সঠিক উত্তর (a)। লুকাস বলেছেন তারা ১০:৩০-এ টেকনিক-মিউজিয়ামে যাবে এবং পরে নদীর ধারের রেস্টুরেন্টে একসাথে খাবে।",
              grammarMod: 8
            }
          ]
        },
        {
          id: "B1-H1-T5",
          titleDe: "Text 5 · Wetter- und Verkehrsbericht im Radio",
          titleBn: "অডিও ৫ · রেডিওতে আবহাওয়া ও ট্রাফিক খবর",
          lines: [
            {
              who: "Nachrichtensprecherin",
              de: "Guten Morgen, es ist 7 Uhr. Hier kommen das Wetter und der aktuelle Verkehr für heute.",
              bn: "শুভ সকাল, এখন সকাল ৭টা। আজকের আবহাওয়া ও সাম্প্রতিক ট্রাফিক খবর শুনুন।"
            },
            {
              who: "Nachrichtensprecherin",
              de: "Im Süden Deutschlands scheint den ganzen Tag die Sonne bei angenehmen zweiundzwanzig Grad. Im Norden ziehen ab dem Nachmittag jedoch dunkle Wolken mit kräftigem Regen und Wind auf.",
              bn: "জার্মানির দক্ষিণে সারাদিন রোদ থাকবে এবং আরামদায়ক ২২ ডিগ্রি তাপমাত্রা থাকবে। তবে উত্তরে বিকেল থেকে কালো মেঘসহ প্রবল বৃষ্টি ও বাতাস বইবে।"
            },
            {
              who: "Nachrichtensprecherin",
              de: "Und jetzt zum Verkehr: Auf der Autobahn A7 Richtung Hamburg gibt es zwischen Soltau und Bispingen sechs Kilometer Stau wegen einer Baustelle.",
              bn: "আর এখন ট্রাফিক খবর: হামবুর্গমুখী A7 অটোবানে সলটাউ ও বিসপিংগেনের মাঝে একটি নির্মাণকাজের কারণে ৬ কিলোমিটার যানজট রয়েছে।"
            },
            {
              who: "Nachrichtensprecherin",
              de: "Autofahrer sollten die Strecke großräumig umfahren und die Bundesstraße B4 nehmen.",
              bn: "গাড়িচালকদের এই পথ এড়িয়ে B4 সড়ক ব্যবহার করা উচিত।"
            }
          ],
          questions: [
            {
              id: "B1-H1-9",
              promptDe: "Im Süden Deutschlands bleibt das Wetter heute sonnig und angenehm warm.",
              promptBn: "জার্মানির দক্ষিণাঞ্চলে আজ আবহাওয়া রৌদ্রোজ্জ্বল ও আরামদায়ক উষ্ণ থাকবে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। খবরে বলা হয়েছে: „Im Süden Deutschlands scheint den ganzen Tag die Sonne bei angenehmen zweiundzwanzig Grad.“",
              grammarMod: 7
            },
            {
              id: "B1-H1-10",
              promptDe: "Warum gibt es auf der Autobahn A7 einen langen Stau?",
              promptBn: "A7 অটোবানে দীর্ঘ যানজট কেন তৈরি হয়েছে?",
              type: "mc",
              options: [
                "a) Wegen starken Schneefalls im Norden.",
                "b) Wegen einer Baustelle auf der Strecke.",
                "c) Wegen eines großen Stadtfestes."
              ],
              answer: 1,
              explainBn: "সঠিক উত্তর (b)। সঞ্চালিকা বলেছেন: „sechs Kilometer Stau wegen einer Baustelle“ (একটি নির্মাণকাজের কারণে — wegen + Genitiv)।",
              grammarMod: 5
            }
          ]
        }
      ]
    },

    /* ---------- HÖREN TEIL 2: Vortrag / Einführung im Betrieb (5 MC, maxPlays: 1) ---------- */
    {
      teil: 2,
      titleDe: "Teil 2 · Einführung für neue Auszubildende",
      titleBn: "অংশ ২ · নতুন Auszubildende-দের পরিচিতি বক্তৃতা (১ বার)",
      maxPlays: 1,
      instructionBn: "ক্লিনিকের প্রশিক্ষণ-প্রধান (Ausbildungsleiter) নতুন Auszubildende-দের স্বাগত জানিয়ে গুরুত্বপূর্ণ নির্দেশনা দিচ্ছেন। অফিসিয়াল নিয়ম অনুযায়ী অডিওটি কেবল ১ বার শুনতে পারবেন এবং নিচের ৫টি প্রশ্নের উত্তর (a, b, c) বেছে নিন।",
      tracks: [
        {
          id: "B1-H2-T1",
          titleDe: "Begrüßung und Rundgang im Klinikum Nord",
          titleBn: "ক্লিনিকুম নর্ড-এ স্বাগত বক্তব্য ও পরিচিতি",
          lines: [
            {
              who: "Herr Bergmann",
              de: "Guten Morgen zusammen und herzlich willkommen im Klinikum Nord! Ich heiße Thomas Bergmann und leite hier die Ausbildung.",
              bn: "সবাইকে শুভ সকাল এবং ক্লিনিকুম নর্ড-এ আন্তরিক স্বাগতম! আমার নাম টমাস বার্গমান এবং আমি এখানকার প্রশিক্ষণ পরিচালনা করি।"
            },
            {
              who: "Herr Bergmann",
              de: "Ich freue mich sehr, dass heute achtzehn neue Auszubildende aus sechs verschiedenen Ländern bei uns anfangen – sowohl in der Pflege als auch in der Verwaltung.",
              bn: "আমি খুবই আনন্দিত যে আজ ছয়টি ভিন্ন দেশ থেকে ১৮ জন নতুন Auszubildende আমাদের এখানে শুরু করছেন—নার্সিং ও প্রশাসন উভয় শাখাতেই।"
            },
            {
              who: "Herr Bergmann",
              de: "Lassen Sie mich kurz den Ablauf für heute erklären: Zuerst machen wir einen kleinen Rundgang durch das Hauptgebäude. Danach holen wir im Untergeschoss Ihre Arbeitskleidung ab, und um 12:30 Uhr essen wir gemeinsam in der Kantine – heute sind Sie natürlich alle unsere Gäste.",
              bn: "আজকের কর্মসূচি সংক্ষেপে বলি: প্রথমে আমরা মূল ভবন ঘুরে দেখব। এরপর বেজমেন্ট থেকে আপনাদের কাজের পোশাক সংগ্রহ করব, আর ১২:৩০-এ সবাই মিলে ক্যান্টিনে খাব—আজ অবশ্যই আপনারাই আমাদের অতিথি।"
            },
            {
              who: "Herr Bergmann",
              de: "Ab nächsten Montag beginnt zuerst Ihr sechswöchiger Theorieblock in der Pflegeschule. Die Schule liegt etwa fünfzehn Minuten mit dem Bus von hier entfernt. Erst danach startet Ihr erster praktischer Einsatz auf einer Station.",
              bn: "আগামী সোমবার থেকে প্রথমে নার্সিং স্কুলে আপনাদের ছয় সপ্তাহের তাত্ত্বিক ক্লাস শুরু হবে। স্কুলটি এখান থেকে বাসে প্রায় ১৫ মিনিট দূরে। এরপরই কেবল কোনো ওয়ার্ডে আপনাদের প্রথম ব্যবহারিক কাজ শুরু হবে।"
            },
            {
              who: "Herr Bergmann",
              de: "Keine Sorge, Sie sind am Anfang nie allein: Jede und jeder von Ihnen bekommt eine erfahrene Praxisanleiterin, die alle Schritte ruhig zeigt und regelmäßig Feedback gibt.",
              bn: "চিন্তার কিছু নেই, শুরুতে আপনারা কখনোই একা থাকবেন না: আপনাদের প্রত্যেকে একজন অভিজ্ঞ Praxisanleiterin পাবেন, যিনি প্রতিটি ধাপ শান্তভাবে দেখিয়ে দেবেন এবং নিয়মিত মতামত দেবেন।"
            },
            {
              who: "Herr Bergmann",
              de: "Ein wichtiger Punkt ist der Dienstplan. Er wird immer zwei Wochen im Voraus im Online-Portal veröffentlicht. Falls Sie einmal eine Schicht tauschen möchten, sprechen Sie bitte zuerst mit der Stationsleitung.",
              bn: "একটি গুরুত্বপূর্ণ বিষয় হলো ডিউটি রুটিন (Dienstplan)। এটি সবসময় দুই সপ্তাহ আগেই অনলাইন পোর্টালে প্রকাশ করা হয়। কখনো কোনো শিফট বদলাতে চাইলে অনুগ্রহ করে আগে ওয়ার্ড-প্রধানের সাথে কথা বলবেন।"
            },
            {
              who: "Herr Bergmann",
              de: "Für unsere internationalen Auszubildenden gibt es außerdem ein kostenloses Sprachtraining für medizinisches Deutsch. Es findet jeden Mittwochnachmittag um 16 Uhr in Raum 204 statt.",
              bn: "আমাদের আন্তর্জাতিক Auszubildende-দের জন্য মেডিকেল জার্মান ভাষার একটি বিনামূল্যের প্রশিক্ষণও রয়েছে। এটি প্রতি বুধবার বিকেল ৪টায় ২০৪ নম্বর কক্ষে হয়।"
            },
            {
              who: "Herr Bergmann",
              de: "Noch ein praktischer Hinweis zur Anfahrt: Weil unsere Autoparkplätze sehr knapp sind, übernimmt das Klinikum die Hälfte der Kosten für Ihr Monatsticket im Nahverkehr. Fahrräder können sicher in der abgeschlossenen Fahrradgarage hinter Haus B abgestellt werden.",
              bn: "যাতায়াত নিয়ে আরেকটি বাস্তব পরামর্শ: আমাদের গাড়ি পার্কিংয়ের জায়গা খুব কম থাকায় ক্লিনিক আপনার মাসিক গণপরিবহন টিকিটের অর্ধেক খরচ বহন করে। আর সাইকেলগুলো ভবন বি-র পেছনের তালাবদ্ধ গ্যারেজে নিরাপদে রাখা যায়।"
            },
            {
              who: "Herr Bergmann",
              de: "Zum Schluss eine feste Hygieneregel: Auf den Stationen dürfen weder Ringe noch Armbanduhren getragen werden. Haben Sie jetzt noch Fragen? Wenn nicht, gehen wir einfach direkt los Richtung Empfang!",
              bn: "সবশেষে একটি কঠোর স্বাস্থ্যবিধি: ওয়ার্ডগুলোতে আংটি কিংবা হাতঘড়ি কোনোটিই পরা যাবে না। এখন কি আপনাদের কোনো প্রশ্ন আছে? না থাকলে চলুন সরাসরি রিসেপশনের দিকে যাই!"
            }
          ],
          questions: [
            {
              id: "B1-H2-1",
              promptDe: "Was müssen die neuen Auszubildenden heute für das Mittagessen in der Kantine bezahlen?",
              promptBn: "আজ ক্যান্টিনে দুপুরের খাবারের জন্য নতুন Auszubildende-দের কত টাকা দিতে হবে?",
              type: "mc",
              options: [
                "a) Die Hälfte des normalen Preises.",
                "b) Nichts, denn die Klinik lädt sie heute ein.",
                "c) Den normalen Mitarbeiterpreis."
              ],
              answer: 1,
              explainBn: "সঠিক উত্তর (b)। হের বার্গমান বলেছেন: „heute sind Sie natürlich alle unsere Gäste“ — আজ ক্লিনিক তাদের আমন্ত্রণ জানাচ্ছে, তাই কোনো টাকা দিতে হবে না।",
              grammarMod: 9
            },
            {
              id: "B1-H2-2",
              promptDe: "Wann beginnen die neuen Auszubildenden ihre Arbeit direkt auf einer Station?",
              promptBn: "নতুন Auszubildende-রা কখন সরাসরি কোনো ওয়ার্ডে ব্যবহারিক কাজ শুরু করবে?",
              type: "mc",
              options: [
                "a) Schon am nächsten Montag.",
                "b) Nach einem sechswöchigen Theorieblock in der Schule.",
                "c) Erst nach einem halben Jahr."
              ],
              answer: 1,
              explainBn: "সঠিক উত্তর (b)। আগামী সোমবার থেকে ছয় সপ্তাহের থিওরি ব্লক হবে এবং „Erst danach startet Ihr erster praktischer Einsatz auf einer Station“।",
              grammarMod: 1
            },
            {
              id: "B1-H2-3",
              promptDe: "Wie früh erfahren die Auszubildenden ihren Dienstplan?",
              promptBn: "Auszubildende-রা কত আগে তাদের ডিউটি রুটিন (Dienstplan) জানতে পারবে?",
              type: "mc",
              options: [
                "a) Immer zwei Wochen vor Beginn im Online-Portal.",
                "b) Einen Tag vorher per Telefon.",
                "c) Einmal im Jahr per Post."
              ],
              answer: 0,
              explainBn: "সঠিক উত্তর (a)। বক্তৃতায় আছে: „Er wird immer zwei Wochen im Voraus im Online-Portal veröffentlicht.“ (Passiv Präsens)।",
              grammarMod: 3
            },
            {
              id: "B1-H2-4",
              promptDe: "Was bietet das Klinikum am Mittwochnachmittag an?",
              promptBn: "ক্লিনিক বুধবার বিকেলে কী সুবিধা দেয়?",
              type: "mc",
              options: [
                "a) Einen kostenlosen Kurs für medizinisches Deutsch.",
                "b) Eine Fahrradreparatur hinter Haus B.",
                "c) Ein Treffen mit der Stationsleitung."
              ],
              answer: 0,
              explainBn: "সঠিক উত্তর (a)। আন্তর্জাতিক শিক্ষার্থীদের জন্য প্রতি বুধবার বিকেল ৪টায় ২০৪ নম্বর কক্ষে বিনামূল্যে মেডিকেল জার্মান প্রশিক্ষণ হয়।",
              grammarMod: 7
            },
            {
              id: "B1-H2-5",
              promptDe: "Wie unterstützt das Klinikum die Anfahrt mit öffentlichen Verkehrsmitteln?",
              promptBn: "গণপরিবহনে যাতায়াতের ক্ষেত্রে ক্লিনিক কীভাবে সহায়তা করে?",
              type: "mc",
              options: [
                "a) Es stellt jedem Azubi ein eigenes Auto zur Verfügung.",
                "b) Es bezahlt das Monatsticket zu hundert Prozent.",
                "c) Es übernimmt fünfzig Prozent der Kosten für das Monatsticket."
              ],
              answer: 2,
              explainBn: "সঠিক উত্তর (c)। হের বার্গমান স্পষ্ট বলেছেন: „übernimmt das Klinikum die Hälfte der Kosten für Ihr Monatsticket im Nahverkehr.“ (অর্ধেক = ৫০%)।",
              grammarMod: 5
            }
          ]
        }
      ]
    },

    /* ---------- HÖREN TEIL 3: Alltagsgespräch (7 Richtig/Falsch, maxPlays: 1) ---------- */
    {
      teil: 3,
      titleDe: "Teil 3 · Alltagsgespräch zwischen zwei Personen",
      titleBn: "অংশ ৩ · দুজন বন্ধুর দৈনন্দিন কথোপকথন (১ বার)",
      maxPlays: 1,
      instructionBn: "দুজন বন্ধু ও সহকর্মী (Nina ও Arif) একটি ক্যাফেতে বসে নতুন বাসা ও উইকএন্ড ভ্রমণ নিয়ে কথা বলছেন। অফিসিয়াল নিয়ম অনুযায়ী অডিওটি কেবল ১ বার শুনতে পারবেন এবং নিচের ৭টি বিবৃতি Richtig না Falsch তা বাছাই করুন।",
      tracks: [
        {
          id: "B1-H3-T1",
          titleDe: "Gespräch im Café: Neue WG und Ausflug an die Ostsee",
          titleBn: "ক্যাফেতে আড্ডা: নতুন WG ও বাল্টিক সাগর ভ্রমণ",
          lines: [
            {
              who: "Nina",
              de: "Hallo Arif! Schön, dich endlich wiederzusehen. Wie läuft es in deiner neuen Wohnung?",
              bn: "হ্যালো আরিফ! অবশেষে আবার দেখা হয়ে খুব ভালো লাগল। তোমার নতুন বাসায় কেমন চলছে?"
            },
            {
              who: "Arif",
              de: "Hi Nina! Super, ich bin letzten Samstag eingezogen und fühle mich schon richtig wohl. Meine alte Wohnung war zwar etwas günstiger, aber sie lag direkt an einer lauten Hauptstraße.",
              bn: "হাই নিনা! দারুণ, আমি গত শনিবার উঠেছি এবং ইতিমধ্যেই বেশ আরাম পাচ্ছি। আমার আগের বাসাটা একটু সস্তা ছিল বটে, কিন্তু সেটা ছিল একদম কোলাহলপূর্ণ বড় রাস্তার পাশে।"
            },
            {
              who: "Nina",
              de: "Und mit wem wohnst du jetzt zusammen?",
              bn: "আর তুমি এখন কাদের সাথে থাকছ?"
            },
            {
              who: "Arif",
              de: "Wir sind zu dritt: Jonas studiert Informatik und Lisa macht eine Ausbildung als Köchin. Das Beste ist, dass wir jeden Sonntagabend zusammen kochen – meistens asiatisch oder italienisch.",
              bn: "আমরা তিনজন: ইয়োনাস ইনফরমেটিক্স পড়ে আর লিসা শেফ হিসেবে Ausbildung করছে। সবচেয়ে মজার ব্যাপার হলো আমরা প্রতি রবিবার সন্ধ্যায় একসাথে রান্না করি—বেশিরভাগ সময় এশিয়ান বা ইতালিয়ান খাবার।"
            },
            {
              who: "Nina",
              de: "Das klingt ja fantastisch! Übrigens, hast du am nächsten Wochenende schon etwas vor?",
              bn: "শুনতেই দারুণ লাগছে! যাইহোক, আগামী সপ্তাহান্তে তোমার কি কোনো পরিকল্পনা আছে?"
            },
            {
              who: "Arif",
              de: "Ja, genau darüber wollte ich mit dir sprechen! Ich fahre am Samstag mit zwei Kollegen aus meinem Betrieb nach Lübeck und an die Ostsee. Hast du Lust mitzukommen?",
              bn: "হ্যাঁ, ঠিক এই ব্যাপারেই তোমার সাথে কথা বলতে চেয়েছিলাম! আমি শনিবার আমার প্রতিষ্ঠানের দুজন সহকর্মীর সাথে ল্যুবেক আর বাল্টিক সাগরে যাচ্ছি। তোমার কি সাথে যাওয়ার ইচ্ছে আছে?"
            },
            {
              who: "Nina",
              de: "Oh, an die Ostsee! Fahrt ihr mit dem Auto oder mit dem Zug?",
              bn: "বাহ, বাল্টিক সাগরে! তোমরা কি গাড়িতে যাচ্ছ নাকি ট্রেনে?"
            },
            {
              who: "Arif",
              de: "Auf jeden Fall mit dem Regionalzug. Wir haben alle das Deutschlandticket, deshalb brauchen wir nichts extra zu zahlen. Außerdem sind die Parkplätze am Strand total teuer.",
              bn: "অবশ্যই আঞ্চলিক ট্রেনে। আমাদের সবারই Deutschlandticket আছে, তাই আলাদা করে কিছু দিতে হবে না। তাছাড়া সমুদ্রসৈকতের পার্কিং ভীষণ ব্যয়বহুল।"
            },
            {
              who: "Nina",
              de: "Wann wollt ihr denn losfahren? Ich muss nämlich am Samstagvormittag noch bis 13 Uhr im Café arbeiten.",
              bn: "তোমরা কখন রওনা দিতে চাও? আসলে আমাকে শনিবার সকালে দুপুর ১টা পর্যন্ত ক্যাফেতে কাজ করতে হবে।"
            },
            {
              who: "Arif",
              de: "Die anderen wollen schon um neun Uhr morgens fahren. Aber kein Problem: Du kannst einfach einen späteren Zug nehmen und wir treffen uns gegen 15 Uhr am Bahnhof in Lübeck.",
              bn: "বাকিরা সকাল ৯টাতেই রওনা দিতে চায়। তবে কোনো সমস্যা নেই: তুমি পরের একটি ট্রেনে চলে এসো, আমরা বিকেল ৩টার দিকে ল্যুবেক স্টেশনে দেখা করব।"
            },
            {
              who: "Nina",
              de: "Das wäre perfekt! Wo übernachtet ihr eigentlich? Die Hotels am Meer sind im Sommer doch oft ausgebucht.",
              bn: "তাহলে তো দারুণ হবে! তোমরা আসলে রাতে কোথায় থাকছ? গ্রীষ্মে সমুদ্রের ধারের হোটেলগুলো তো প্রায়ই বুক থাকে।"
            },
            {
              who: "Arif",
              de: "Genau, wir haben kein freies Hotelzimmer mehr bekommen. Deshalb haben wir eine kleine Jugendherberge in der Nähe vom Hafen gebucht. Das Frühstück ist sogar schon im Preis enthalten.",
              bn: "একদম ঠিক, আমরা কোনো ফাঁকা হোটেল রুম পাইনি। তাই বন্দরের কাছে একটি ছোট ইয়ুথ হোস্টেল (Jugendherberge) বুক করেছি। সকালের নাশতাও ভাড়ার মধ্যেই আছে।"
            },
            {
              who: "Nina",
              de: "Super, hoffentlich gibt es dort noch ein Bett für mich!",
              bn: "দারুণ, আশা করি ওখানে আমার জন্যও একটা বিছানা খালি আছে!"
            },
            {
              who: "Arif",
              de: "Ich rufe die Jugendherberge heute Nachmittag direkt an und frage nach. Komm doch am Freitagabend zu mir in die neue WG – dann zeige ich dir mein Zimmer und wir planen alles in Ruhe.",
              bn: "আমি আজ বিকেলেই ইয়ুথ হোস্টেলে সরাসরি ফোন করে খোঁজ নেব। তুমি শুক্রবার সন্ধ্যায় আমার নতুন WG-তে এসো—তাহলে তোমাকে আমার ঘরটা দেখাব আর নিশ্চিন্তে সব পরিকল্পনা করব।"
            }
          ],
          questions: [
            {
              id: "B1-H3-1",
              promptDe: "Arifs neue Wohnung ist billiger als seine alte Wohnung.",
              promptBn: "আরিফের নতুন বাসা তার আগের বাসার চেয়ে সস্তা।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। আরিফ বলেছেন: „Meine alte Wohnung war zwar etwas günstiger, aber sie lag direkt an einer lauten Hauptstraße.“ — অর্থাৎ আগের বাসাটাই বেশি সস্তা ছিল।",
              grammarMod: 9
            },
            {
              id: "B1-H3-2",
              promptDe: "Arif und seine Mitbewohner kochen jeden Sonntagabend gemeinsam.",
              promptBn: "আরিফ ও তার রুমমেটরা প্রতি রবিবার সন্ধ্যায় একসাথে রান্না করে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। আরিফ স্পষ্ট বলেছেন: „dass wir jeden Sonntagabend zusammen kochen“।",
              grammarMod: 1
            },
            {
              id: "B1-H3-3",
              promptDe: "Die Gruppe möchte mit dem Auto an die Ostsee fahren.",
              promptBn: "দলটি গাড়িতে করে বাল্টিক সাগরে যেতে চায়।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। তারা Deutschlandticket দিয়ে আঞ্চলিক ট্রেনে যাবে („Auf jeden Fall mit dem Regionalzug“), কারণ সৈকতে পার্কিং খুব ব্যয়বহুল।",
              grammarMod: 2
            },
            {
              id: "B1-H3-4",
              promptDe: "Nina hat am Samstagvormittag keine Zeit, weil sie arbeiten muss.",
              promptBn: "নিনার শনিবার সকালে সময় নেই, কারণ তাকে কাজ করতে হবে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। নিনা বলেছেন: „Ich muss nämlich am Samstagvormittag noch bis 13 Uhr im Café arbeiten.“",
              grammarMod: 5
            },
            {
              id: "B1-H3-5",
              promptDe: "Nina soll nachkommen und die Gruppe um 15 Uhr am Bahnhof in Lübeck treffen.",
              promptBn: "নিনা পরে যাবে এবং বিকেল ৩টায় ল্যুবেক স্টেশনে দলটির সাথে দেখা করবে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। আরিফ প্রস্তাব দিয়েছেন পরের ট্রেনে এসে বিকেল ৩টার দিকে ল্যুবেক স্টেশনে দেখা করতে, এবং নিনা রাজি হয়েছেন।",
              grammarMod: 2
            },
            {
              id: "B1-H3-6",
              promptDe: "Arif und seine Kollegen schlafen in einem großen Hotel direkt am Strand.",
              promptBn: "আরিফ ও তার সহকর্মীরা সমুদ্রসৈকতের পাশেই একটি বড় হোটেলে থাকবেন।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 1,
              explainBn: "ভুল (Falsch)। হোটেল খালি না থাকায় তারা বন্দরের কাছে একটি ছোট ইয়ুথ হোস্টেল (Jugendherberge) বুক করেছেন।",
              grammarMod: 7
            },
            {
              id: "B1-H3-7",
              promptDe: "Am Freitagabend lädt Arif Nina in seine neue WG ein.",
              promptBn: "শুক্রবার সন্ধ্যায় আরিফ নিনাকে তার নতুন WG-তে আমন্ত্রণ জানিয়েছে।",
              type: "rf",
              options: ["Richtig", "Falsch"],
              answer: 0,
              explainBn: "সঠিক (Richtig)। শেষ লাইনে আরিফ বলেছেন: „Komm doch am Freitagabend zu mir in die neue WG“।",
              grammarMod: 10
            }
          ]
        }
      ]
    },

    /* ---------- HÖREN TEIL 4: Radiodiskussion (8 Speaker-Attribution MC, maxPlays: 2) ---------- */
    {
      teil: 4,
      titleDe: "Teil 4 · Radiodiskussion",
      titleBn: "অংশ ৪ · রেডিও আলোচনা: কে কোন কথা বলেছেন? (২ বার)",
      maxPlays: 2,
      instructionBn: "রেডিও অনুষ্ঠান „Beruf & Zukunft“-এ সঞ্চালিকা (Moderatorin) এবং দুজন অতিথি (Frau Weber ও Herr Demir) „Ausbildung oder Studium?“ বিষয়ে আলোচনা করছেন। অডিওটি সর্বোচ্চ ২ বার শুনুন এবং প্রতিটি বক্তব্য কে বলেছেন তা বাছাই করুন।",
      tracks: [
        {
          id: "B1-H4-T1",
          titleDe: "Radiotalk „Beruf & Zukunft“: Ausbildung oder Studium?",
          titleBn: "রেডিও আলোচনা: Ausbildung নাকি বিশ্ববিদ্যালয় পড়াশোনা?",
          lines: [
            {
              who: "Moderatorin",
              de: "Herzlich willkommen zu unserer Sendung „Beruf und Zukunft“! Heute diskutieren wir über eine Frage, die viele junge Menschen beschäftigt: Ist eine duale Ausbildung oder ein Studium die bessere Wahl? Bei mir im Studio sind die Berufsberaterin Frau Weber und der IT-Ausbildungsleiter Herr Demir.",
              bn: "আমাদের অনুষ্ঠান „Beruf und Zukunft“-এ স্বাগতম! আজ আমরা এমন একটি প্রশ্ন নিয়ে আলোচনা করছি যা অনেক তরুণকে ভাবায়: ডুয়াল Ausbildung নাকি বিশ্ববিদ্যালয়ে পড়াশোনা—কোনটি ভালো? স্টুডিওতে আমার সাথে আছেন ক্যারিয়ার পরামর্শক ফ্রাউ ভেবার এবং IT প্রশিক্ষণ-প্রধান হের দেমির।"
            },
            {
              who: "Frau Weber",
              de: "Guten Tag! In meiner Beratung erlebe ich sehr oft, dass Eltern ihre Kinder unbedingt an die Universität schicken wollen, obwohl viele Jugendliche viel lieber praktisch arbeiten als jahrelang nur Theorie zu lesen.",
              bn: "শুভ দিন! আমার পরামর্শকাজে আমি প্রায়ই দেখি, মা-বাবা সন্তানদের যেকোনো মূল্যে বিশ্ববিদ্যালয়ে পাঠাতে চান, যদিও অনেক তরুণ বছরের পর বছর শুধু তত্ত্ব পড়ার চেয়ে হাতে-কলমে কাজ করতেই বেশি ভালোবাসে।"
            },
            {
              who: "Herr Demir",
              de: "Da stimme ich vollkommen zu. In unserem IT-Betrieb verdienen die Auszubildenden vom ersten Monat an ihr eigenes Geld und lösen echte Probleme für Kunden, statt nur im Hörsaal zu sitzen.",
              bn: "আমি এর সাথে পুরোপুরি একমত। আমাদের IT প্রতিষ্ঠানে Auszubildende-রা প্রথম মাস থেকেই নিজের টাকা আয় করে এবং শুধু লেকচার হলে বসে না থেকে গ্রাহকদের বাস্তব সমস্যার সমাধান করে।"
            },
            {
              who: "Moderatorin",
              de: "Viele Hörerinnen und Hörer fragen sich aber: Sind die Karrierechancen nach einer Ausbildung heute wirklich so gut wie nach einem Studium?",
              bn: "কিন্তু অনেক শ্রোতা প্রশ্ন করেন: Ausbildung-এর পর ক্যারিয়ারের সুযোগ কি সত্যিই বিশ্ববিদ্যালয়ের ডিগ্রির মতো ভালো?"
            },
            {
              who: "Herr Demir",
              de: "Auf jeden Fall! Fachkräfte mit einer guten Ausbildung werden in Deutschland dringend gesucht. Wer fleißig ist, kann nach ein paar Jahren eine Weiterbildung zum Meister oder Fachwirt machen und später selbst ein Team leiten.",
              bn: "অবশ্যই! জার্মানিতে ভালো Ausbildung-সম্পন্ন দক্ষ কর্মীর প্রচণ্ড চাহিদা রয়েছে। কেউ পরিশ্রমী হলে কয়েক বছর পর Meister বা Fachwirt প্রশিক্ষণ নিয়ে পরে নিজেই একটি টিম পরিচালনা করতে পারে।"
            },
            {
              who: "Frau Weber",
              de: "Trotzdem darf man das Studium nicht schlechtreden. Für Berufe wie Ärztin, Lehrer oder Architekt ist ein Hochschulabschluss nun einmal Pflicht. Beide Wege haben ihre eigenen Stärken.",
              bn: "তবুও বিশ্ববিদ্যালয়ের পড়াশোনাকে খাটো করা যাবে না। ডাক্তার, শিক্ষক বা স্থপতির মতো পেশার জন্য বিশ্ববিদ্যালয়ের ডিগ্রি বাধ্যতামূলক। দুটি পথেরই নিজস্ব শক্তি আছে।"
            },
            {
              who: "Moderatorin",
              de: "Immer mehr junge Menschen aus dem Ausland bewerben sich ebenfalls für eine Ausbildung in Deutschland. Worauf achten Sie bei solchen Bewerbungen besonders, Herr Demir?",
              bn: "বিদেশ থেকেও দিন দিন আরও বেশি তরুণ জার্মানিতে Ausbildung-এর জন্য আবেদন করছে। এ ধরনের আবেদনে আপনি বিশেষ করে কী দেখেন, হের দেমির?"
            },
            {
              who: "Herr Demir",
              de: "Mir sind ein sicheres B1-Deutsch und echtes Interesse am Beruf viel wichtiger als perfekte Schulnoten. Wenn jemand zuverlässig ist und gern im Team lernt, geben wir ihm gern eine Chance.",
              bn: "আমার কাছে স্কুলের নিখুঁত নম্বরের চেয়ে আত্মবিশ্বাসী B1 জার্মান ভাষা আর পেশার প্রতি প্রকৃত আগ্রহ অনেক বেশি গুরুত্বপূর্ণ। কেউ নির্ভরযোগ্য হলে এবং টিমে শিখতে ভালোবাসলে আমরা তাকে আনন্দের সাথে সুযোগ দিই।"
            },
            {
              who: "Frau Weber",
              de: "Und ich rate jedem jungen Menschen – egal ob aus Deutschland oder dem Ausland – zuerst ein kurzes Praktikum zu machen. So sieht man den echten Arbeitsalltag, bevor man einen Dreijahresvertrag unterschreibt.",
              bn: "আর আমি প্রতিটি তরুণকে—জার্মানি থেকে হোক বা বিদেশ থেকে—প্রথমে একটি ছোট ইন্টার্নশিপ (Praktikum) করার পরামর্শ দিই। তাতে তিন বছরের চুক্তিতে স্বাক্ষর করার আগেই বাস্তব কর্মজীবন দেখা যায়।"
            },
            {
              who: "Moderatorin",
              de: "Ein wichtiger Punkt ist außerdem, dass die erste Entscheidung nicht für das ganze Leben gilt: Viele Auszubildende studieren später einfach neben dem Beruf weiter.",
              bn: "আরেকটি গুরুত্বপূর্ণ দিক হলো প্রথম সিদ্ধান্তই সারা জীবনের জন্য চূড়ান্ত নয়: অনেক Auszubildende পরে কাজের পাশাপাশিই বিশ্ববিদ্যালয়ে পড়াশোনা চালিয়ে যান।"
            },
            {
              who: "Herr Demir",
              de: "Genau! Zwei meiner ehemaligen Azubis arbeiten heute in Teilzeit bei uns und studieren gleichzeitig Wirtschaftsinformatik. Diese Kombination aus Praxis und Studium kommt bei Arbeitgebern super an.",
              bn: "একদম ঠিক! আমার দুজন প্রাক্তন Azubi এখন আমাদের এখানে পার্ট-টাইম কাজ করছে এবং একই সাথে Wirtschaftsinformatik পড়ছে। বাস্তব অভিজ্ঞতা ও পড়াশোনার এই সমন্বয় নিয়োগদাতাদের কাছে দারুণ সমাদৃত।"
            },
            {
              who: "Frau Weber",
              de: "Am wichtigsten finde ich: Man sollte seinen Berufsweg niemals nur deshalb wählen, weil die besten Freunde das Gleiche tun. Jeder sollte ehrlich überlegen, was wirklich zu ihm passt.",
              bn: "আমার কাছে সবচেয়ে জরুরি কথা হলো: কেবল ঘনিষ্ঠ বন্ধুরা একই পথে যাচ্ছে বলেই কখনো নিজের ক্যারিয়ার বেছে নেওয়া উচিত নয়। প্রত্যেকেরই সৎভাবে ভাবা উচিত কোনটি তার সাথে সত্যিই মানানসই।"
            },
            {
              who: "Moderatorin",
              de: "Herzlichen Dank, Frau Weber und Herr Demir, für dieses spannende Gespräch! Liebe Hörerinnen und Hörer, kostenlose Adressen für die Berufsberatung finden Sie ab sofort auf unserer Internetseite.",
              bn: "চমৎকার এই আলোচনার জন্য ফ্রাউ ভেবার ও হের দেমিরকে আন্তরিক ধন্যবাদ! প্রিয় শ্রোতাবৃন্দ, বিনামূল্যে ক্যারিয়ার পরামর্শের ঠিকানা এখন থেকেই আমাদের ওয়েবসাইটে পাবেন।"
            },
            {
              who: "Herr Demir",
              de: "Vielen Dank für die Einladung – und trauen Sie sich einfach, sich zu bewerben, auch wenn Ihr Deutsch noch nicht perfekt ist!",
              bn: "আমন্ত্রণের জন্য ধন্যবাদ—আর আপনার জার্মান এখনো নিখুঁত না হলেও সাহস করে আবেদন করুন!"
            },
            {
              who: "Frau Weber",
              de: "Ich danke auch und wünsche allen Zuhörern viel Erfolg bei der Berufswahl!",
              bn: "আমিও ধন্যবাদ জানাই এবং সব শ্রোতার পেশা নির্বাচনে অনেক সাফল্য কামনা করি!"
            }
          ],
          questions: [
            {
              id: "B1-H4-1",
              promptDe: "Wer sagt, dass Eltern ihre Kinder oft lieber an der Universität sehen als in einer Ausbildung?",
              promptBn: "কে বলছেন যে মা-বাবা প্রায়ই সন্তানদের Ausbildung-এর চেয়ে বিশ্ববিদ্যালয়ে দেখতে বেশি পছন্দ করেন?",
              type: "mc",
              options: ["a) Moderatorin", "b) Frau Weber", "c) Herr Demir"],
              answer: 1,
              explainBn: "সঠিক উত্তর: b) Frau Weber। তিনি বলেছেন: „dass Eltern ihre Kinder unbedingt an die Universität schicken wollen“।",
              grammarMod: 5
            },
            {
              id: "B1-H4-2",
              promptDe: "Wer betont, dass Auszubildende sofort eigenes Geld verdienen und praktische Aufgaben lösen?",
              promptBn: "কে জোর দিয়ে বলছেন যে Auszubildende-রা শুরু থেকেই নিজের টাকা আয় করে এবং বাস্তব সমস্যার সমাধান করে?",
              type: "mc",
              options: ["a) Moderatorin", "b) Frau Weber", "c) Herr Demir"],
              answer: 2,
              explainBn: "সঠিক উত্তর: c) Herr Demir। তিনি বলেছেন তার IT প্রতিষ্ঠানে Azubi-রা প্রথম মাস থেকেই বেতন পায় ও গ্রাহকের বাস্তব সমস্যা সমাধান করে।",
              grammarMod: 8
            },
            {
              id: "B1-H4-3",
              promptDe: "Wer weist darauf hin, dass man nach einer Ausbildung auch Meister werden und ein Team leiten kann?",
              promptBn: "কে উল্লেখ করেন যে Ausbildung-এর পর Meister হয়ে একটি টিম পরিচালনা করাও সম্ভব?",
              type: "mc",
              options: ["a) Moderatorin", "b) Frau Weber", "c) Herr Demir"],
              answer: 2,
              explainBn: "সঠিক উত্তর: c) Herr Demir। তিনি Meister বা Fachwirt হয়ে টিম লিড করার সুযোগের কথা বলেছেন।",
              grammarMod: 6
            },
            {
              id: "B1-H4-4",
              promptDe: "Wer erinnert daran, dass für manche Berufe wie Ärztin oder Lehrer ein Studium nötig bleibt?",
              promptBn: "কে মনে করিয়ে দেন যে ডাক্তার বা শিক্ষকের মতো কিছু পেশার জন্য বিশ্ববিদ্যালয়ের ডিগ্রি আবশ্যক?",
              type: "mc",
              options: ["a) Moderatorin", "b) Frau Weber", "c) Herr Demir"],
              answer: 1,
              explainBn: "সঠিক উত্তর: b) Frau Weber। তিনি বলেছেন: „Für Berufe wie Ärztin, Lehrer oder Architekt ist ein Hochschulabschluss nun einmal Pflicht.“",
              grammarMod: 5
            },
            {
              id: "B1-H4-5",
              promptDe: "Wer sagt, dass gutes B1-Deutsch und echtes Interesse wichtiger sind als perfekte Schulnoten?",
              promptBn: "কে বলছেন যে ভালো B1 জার্মান ও প্রকৃত আগ্রহ স্কুলের নিখুঁত নম্বরের চেয়ে বেশি গুরুত্বপূর্ণ?",
              type: "mc",
              options: ["a) Moderatorin", "b) Frau Weber", "c) Herr Demir"],
              answer: 2,
              explainBn: "সঠিক উত্তর: c) Herr Demir। তিনি বলেছেন: „Mir sind ein sicheres B1-Deutsch und echtes Interesse am Beruf viel wichtiger als perfekte Schulnoten.“",
              grammarMod: 6
            },
            {
              id: "B1-H4-6",
              promptDe: "Wer empfiehlt ein kurzes Praktikum, bevor man einen Ausbildungsvertrag unterschreibt?",
              promptBn: "কে তিন বছরের চুক্তিতে স্বাক্ষরের আগে একটি ছোট Praktikum করার পরামর্শ দেন?",
              type: "mc",
              options: ["a) Moderatorin", "b) Frau Weber", "c) Herr Demir"],
              answer: 1,
              explainBn: "সঠিক উত্তর: b) Frau Weber। তিনি বলেছেন আগে একটি ছোট Praktikum করলে বাস্তব কর্মজীবন বোঝা যায়।",
              grammarMod: 1
            },
            {
              id: "B1-H4-7",
              promptDe: "Wer sagt, dass die erste Berufsentscheidung nicht für immer gilt, weil man später nebenbei studieren kann?",
              promptBn: "কে বলছেন যে প্রথম সিদ্ধান্তই সারা জীবনের জন্য নয়, কারণ পরে কাজের পাশাপাশিও পড়াশোনা করা যায়?",
              type: "mc",
              options: ["a) Moderatorin", "b) Frau Weber", "c) Herr Demir"],
              answer: 0,
              explainBn: "সঠিক উত্তর: a) Moderatorin। সঞ্চালিকাই প্রথম এই পয়েন্টটি তোলেন: „dass die erste Entscheidung nicht für das ganze Leben gilt: Viele Auszubildende studieren später einfach neben dem Beruf weiter.“",
              grammarMod: 7
            },
            {
              id: "B1-H4-8",
              promptDe: "Wer weist am Ende der Sendung auf kostenlose Beratungsadressen auf der Website hin?",
              promptBn: "অনুষ্ঠানের শেষে কে ওয়েবসাইটে বিনামূল্যে পরামর্শের ঠিকানার কথা জানান?",
              type: "mc",
              options: ["a) Moderatorin", "b) Frau Weber", "c) Herr Demir"],
              answer: 0,
              explainBn: "সঠিক উত্তর: a) Moderatorin। শেষের দিকে সঞ্চালিকা শ্রোতাদের ওয়েবসাইটের কথা জানান।",
              grammarMod: 11
            }
          ]
        }
      ]
    }
  ],

  /* =========================================================================
   * SCHREIBEN — 3 Teile × 2 Sets = 6 Aufgaben (60 Min. gesamt: 20 + 25 + 15)
   * ========================================================================= */
  schreiben: [
    /* ---------- SCHREIBEN TEIL 1, SET 1 ---------- */
    {
      id: "B1-S1-A",
      teil: 1,
      mode: "text",
      titleDe: "Teil 1 · Persönliche E-Mail (Set 1)",
      titleBn: "অংশ ১ · বন্ধুকে ব্যক্তিগত ইমেইল (সেট ১ · প্রায় ৮০ শব্দ)",
      recommendedMin: 20,
      scenarioDe:
        "Sie haben vor einem Monat eine Ausbildung in einer neuen deutschen Stadt begonnen. Schreiben Sie Ihrem Freund Lukas eine E-Mail über Ihren Start (ca. 80 Wörter).",
      scenarioBn:
        "এক মাস আগে আপনি জার্মানির একটি নতুন শহরে Ausbildung শুরু করেছেন। আপনার বন্ধু লুকাসকে আপনার শুরুর অভিজ্ঞতা জানিয়ে প্রায় ৮০ শব্দের একটি ব্যক্তিগত ইমেইল লিখুন।",
      targetWords: [75, 100],
      excludeGreetingNote: false,
      leitpunkte: [
        { de: "Beschreiben Sie Ihren neuen Betrieb und Ihre Kolleginnen und Kollegen.", bn: "আপনার নতুন প্রতিষ্ঠান ও সহকর্মীদের বর্ণনা দিন।" },
        { de: "Begründen Sie, was am Anfang schwierig war und wie Sie das Problem gelöst haben.", bn: "শুরুতে কোন বিষয়টি কঠিন ছিল এবং কীভাবে তা সমাধান করেছেন তা ব্যাখ্যা করুন।" },
        { de: "Schlagen Sie vor, dass Lukas Sie bald am Wochenende besucht.", bn: "লুকাসকে শিগগিরই কোনো সপ্তাহান্তে আপনার শহরে বেড়াতে আসার প্রস্তাব দিন।" }
      ],
      redemittel: [
        { de: "Lieber Lukas, wie geht es dir?", bn: "প্রিয় লুকাস, তুমি কেমন আছ?" },
        { de: "Seit einem Monat mache ich meine Ausbildung bei …", bn: "এক মাস ধরে আমি …-এ আমার Ausbildung করছি।" },
        { de: "Obwohl der Anfang nicht einfach war, …", bn: "যদিও শুরুটা সহজ ছিল না, …" },
        { de: "Deshalb habe ich jeden Abend geübt.", bn: "তাই আমি প্রতিদিন সন্ধ্যায় অনুশীলন করেছি।" },
        { de: "Hast du Lust, mich nächstes Wochenende zu besuchen?", bn: "আগামী সপ্তাহান্তে আমার এখানে বেড়াতে আসার ইচ্ছে আছে?" },
        { de: "Ich freue mich schon auf deine Antwort!", bn: "আমি তোমার উত্তরের অপেক্ষায় রইলাম!" }
      ],
      modelDe:
        "Lieber Lukas,\n\nwie geht es dir? Ich wollte dir endlich von meinem ersten Monat in München erzählen. Mein Ausbildungsbetrieb ist sehr modern, und die Kollegen sind wirklich hilfsbereit. Obwohl ich am Anfang wegen der vielen Fachwörter ziemlich nervös war, geht es jetzt viel besser. Ich habe jeden Abend neue Wörter wiederholt und meinen Ausbilder immer gefragt, wenn ich etwas nicht verstanden habe.\n\nHast du Lust, mich am nächsten Wochenende zu besuchen? Dann zeige ich dir die Stadt und meine neue WG. Gib mir bitte kurz Bescheid!\n\nViele Grüße\nTariq",
      modelBn:
        "প্রিয় লুকাস,\n\nতুমি কেমন আছ? অবশেষে মিউনিখে আমার প্রথম মাসের কথা তোমাকে জানাতে চাইলাম। আমার প্রশিক্ষণ প্রতিষ্ঠানটি বেশ আধুনিক, আর সহকর্মীরা সত্যিই খুব সাহায্যকারী। যদিও শুরুতে অনেক কারিগরি শব্দের কারণে আমি বেশ নার্ভাস ছিলাম, এখন অনেক ভালো চলছে। আমি প্রতিদিন সন্ধ্যায় নতুন শব্দ রিভিশন দিয়েছি এবং কিছু না বুঝলেই আমার প্রশিক্ষককে জিজ্ঞাসা করেছি।\n\nআগামী সপ্তাহান্তে আমার এখানে বেড়াতে আসার ইচ্ছে আছে? তাহলে তোমাকে শহরটা আর আমার নতুন WG দেখাব। অনুগ্রহ করে সংক্ষেপে জানিও!\n\nঅনেক শুভেচ্ছা\nতারিক",
      grammarMods: [1, 5, 7, 12]
    },

    /* ---------- SCHREIBEN TEIL 1, SET 2 ---------- */
    {
      id: "B1-S1-B",
      teil: 1,
      mode: "text",
      titleDe: "Teil 1 · Persönliche E-Mail (Set 2)",
      titleBn: "অংশ ১ · বন্ধুকে ব্যক্তিগত ইমেইল (সেট ২ · প্রায় ৮০ শব্দ)",
      recommendedMin: 20,
      scenarioDe:
        "Sie haben letzte Woche das Goethe-Zertifikat B1 bestanden und am Samstag mit Ihrem Kurs gefeiert. Ihre Freundin Sara war leider krank und konnte nicht kommen. Schreiben Sie ihr eine E-Mail (ca. 80 Wörter).",
      scenarioBn:
        "গত সপ্তাহে আপনি Goethe-Zertifikat B1 পাস করেছেন এবং শনিবার কোর্সের সবার সাথে উদযাপন করেছেন। আপনার বান্ধবী সারা অসুস্থ থাকায় আসতে পারেনি। তাকে প্রায় ৮০ শব্দের একটি ইমেইল লিখুন।",
      targetWords: [75, 100],
      excludeGreetingNote: false,
      leitpunkte: [
        { de: "Beschreiben Sie, wie die Prüfung und die kleine Feier waren.", bn: "পরীক্ষা এবং ছোট অনুষ্ঠানটি কেমন হয়েছিল তা বর্ণনা করুন।" },
        { de: "Erklären Sie, warum Sie Sara vermisst haben, und berichten Sie über Ihre nächsten Pläne.", bn: "সারাকে কেন মিস করেছেন তা বলুন এবং আপনার পরবর্তী পরিকল্পনা জানান।" },
        { de: "Machen Sie einen Vorschlag für ein Treffen nächste Woche.", bn: "আগামী সপ্তাহে দেখা করার একটি প্রস্তাব দিন।" }
      ],
      redemittel: [
        { de: "Liebe Sara, ich hoffe, es geht dir wieder besser!", bn: "প্রিয় সারা, আশা করি তুমি এখন ভালো আছ!" },
        { de: "Zum Glück habe ich alle vier Module bestanden.", bn: "ভাগ্যক্রমে আমি চারটি মডিউলই পাস করেছি।" },
        { de: "Es war sehr schade, dass du nicht dabei sein konntest.", bn: "তুমি উপস্থিত থাকতে পারোনি বলে খুব খারাপ লেগেছে।" },
        { de: "Nachdem ich das Zertifikat bekommen habe, möchte ich …", bn: "সার্টিফিকেট পাওয়ার পর আমি … করতে চাই।" },
        { de: "Wollen wir uns am Mittwoch auf einen Kaffee treffen?", bn: "আমরা কি বুধবার কফি খেতে দেখা করব?" },
        { de: "Sag mir einfach, wann du Zeit hast!", bn: "তোমার কখন সময় আছে আমাকে শুধু জানিয়ে দিও!" }
      ],
      modelDe:
        "Liebe Sara,\n\nich hoffe, du bist wieder ganz gesund! Ich habe tolle Neuigkeiten: Ich habe die B1-Prüfung bestanden! Obwohl der Teil Hören ziemlich schnell war, hat am Ende alles gut geklappt. Am Samstag haben wir im Café gefeiert, und wir haben dich alle sehr vermisst, weil es mit dir immer so lustig ist. Nächste Woche schicke ich endlich meine Bewerbungen für eine Pflege-Ausbildung ab.\n\nHast du am Donnerstagnachmittag Zeit für einen Kaffee? Dann kann ich dir alles genau erzählen.\n\nLiebe Grüße\nNadia",
      modelBn:
        "প্রিয় সারা,\n\nআশা করি তুমি এখন পুরোপুরি সুস্থ হয়ে গেছ! আমার কাছে দারুণ খবর আছে: আমি B1 পরীক্ষা পাস করেছি! যদিও Hören অংশটি বেশ দ্রুত ছিল, শেষ পর্যন্ত সব ভালোভাবেই হয়েছে। শনিবার আমরা ক্যাফেতে উদযাপন করেছি এবং আমরা সবাই তোমাকে খুব মিস করেছি, কারণ তুমি থাকলে সবসময় খুব মজা হয়। আগামী সপ্তাহে আমি অবশেষে নার্সিং Ausbildung-এর জন্য আমার আবেদনপত্র পাঠাব।\n\nবৃহস্পতিবার বিকেলে কফি খাওয়ার সময় আছে তোমার? তাহলে তোমাকে সবকিছু বিস্তারিত বলতে পারব।\n\nভালোবাসা ও শুভেচ্ছা\nনাদিয়া",
      grammarMods: [1, 5, 6, 12]
    },

    /* ---------- SCHREIBEN TEIL 2, SET 1 ---------- */
    {
      id: "B1-S2-A",
      teil: 2,
      mode: "text",
      titleDe: "Teil 2 · Meinung im Online-Forum (Set 1)",
      titleBn: "অংশ ২ · অনলাইন ফোরামে মতামত (সেট ১ · প্রায় ৮০ শব্দ)",
      recommendedMin: 25,
      scenarioDe:
        "Sie haben im Internet eine Diskussion zum Thema „Handyverbot in der Berufsschule“ gelesen. Im Forum steht folgender Beitrag von Timo:\n„Ich finde ein komplettes Handyverbot in der Berufsschule falsch. Wir sind keine kleinen Kinder mehr und nutzen das Smartphone oft für Wörterbücher oder Fachinfos.“\nSchreiben Sie nun Ihre Meinung zu diesem Thema (ca. 80 Wörter).",
      scenarioBn:
        "আপনি অনলাইনে „Handyverbot in der Berufsschule“ (বৃত্তিমূলক স্কুলে মোবাইল নিষিদ্ধকরণ) বিষয়ে একটি আলোচনা পড়েছেন। ফোরামে টিমোর মন্তব্য:\n„আমি Berufsschule-এ পুরোপুরি মোবাইল নিষিদ্ধ করাকে ভুল মনে করি। আমরা আর ছোট শিশু নই এবং প্রায়ই অভিধান বা বিষয়ভিত্তিক তথ্যের জন্য স্মার্টফোন ব্যবহার করি।“\nএই বিষয়ে আপনার নিজের মতামত প্রায় ৮০ শব্দে লিখুন।",
      targetWords: [75, 100],
      excludeGreetingNote: false,
      leitpunkte: [
        { de: "Nehmen Sie Stellung zu Timos Meinung.", bn: "টিমোর বক্তব্যের ব্যাপারে আপনার অবস্থান স্পষ্ট করুন।" },
        { de: "Nennen Sie Vor- und Nachteile von Smartphones im Unterricht.", bn: "ক্লাসে স্মার্টফোন ব্যবহারের সুবিধা ও অসুবিধা উল্লেখ করুন।" },
        { de: "Berichten Sie kurz von eigenen Erfahrungen oder machen Sie einen Lösungsvorschlag.", bn: "আপনার নিজের অভিজ্ঞতা সংক্ষেপে বলুন অথবা একটি সমাধান প্রস্তাব করুন।" }
      ],
      redemittel: [
        { de: "Das Thema finde ich sehr wichtig und aktuell.", bn: "বিষয়টি আমার কাছে খুব গুরুত্বপূর্ণ ও সমসাময়িক।" },
        { de: "Ich stimme Timo teilweise zu, aber …", bn: "আমি টিমোর সাথে আংশিকভাবে একমত, তবে …" },
        { de: "Einerseits ist das Handy praktisch, um Wörter nachzuschlagen.", bn: "একদিকে শব্দ খোঁজার জন্য মোবাইল সুবিধাজনক।" },
        { de: "Andererseits lenken Nachrichten im Unterricht stark ab.", bn: "অন্যদিকে ক্লাসের মধ্যে মেসেজ মনোযোগ নষ্ট করে।" },
        { de: "Aus eigener Erfahrung weiß ich, dass …", bn: "নিজের অভিজ্ঞতা থেকে আমি জানি যে …" },
        { de: "Deshalb finde ich klare Regeln besser als ein Verbot.", bn: "তাই নিষেধাজ্ঞার চেয়ে স্পষ্ট নিয়ম আমার কাছে বেশি ভালো মনে হয়।" }
      ],
      modelDe:
        "Das Thema finde ich sehr interessant. Ich stimme Timo teilweise zu, weil ein Smartphone im Unterricht wirklich nützlich sein kann. Besonders für internationale Auszubildende ist es eine große Hilfe, um unbekannte Fachwörter schnell nachzuschlagen. Andererseits lenken ständige Nachrichten oder soziale Medien viele Schüler stark ab, sodass sie dem Lehrer nicht mehr richtig zuhören. Aus eigener Erfahrung weiß ich, dass man ohne Handy oft konzentrierter lernt. Deshalb halte ich ein komplettes Verbot nicht für nötig, sondern schlage eine klare Regel vor: Im Unterricht bleibt das Handy in der Tasche und darf nur benutzt werden, wenn der Lehrer es erlaubt.",
      modelBn:
        "বিষয়টি আমার কাছে খুব আকর্ষণীয়। আমি টিমোর সাথে আংশিকভাবে একমত, কারণ ক্লাসে স্মার্টফোন সত্যিই উপকারী হতে পারে। বিশেষ করে আন্তর্জাতিক Auszubildende-দের জন্য অজানা কারিগরি শব্দ দ্রুত খুঁজে দেখতে এটি বড় সহায়তা। অন্যদিকে ক্রমাগত মেসেজ বা সোশ্যাল মিডিয়া অনেক শিক্ষার্থীর মনোযোগ নষ্ট করে, যার ফলে তারা শিক্ষকের কথা ঠিকমতো শোনে না। নিজের অভিজ্ঞতা থেকে আমি জানি যে মোবাইল ছাড়া অনেক সময় বেশি মনোযোগ দিয়ে শেখা যায়। তাই আমি সম্পূর্ণ নিষেধাজ্ঞা জরুরি মনে করি না, বরং একটি স্পষ্ট নিয়মের প্রস্তাব দিই: ক্লাসের সময় ফোন ব্যাগে থাকবে এবং কেবল শিক্ষক অনুমতি দিলেই ব্যবহার করা যাবে।",
      grammarMods: [7, 8, 9, 10]
    },

    /* ---------- SCHREIBEN TEIL 2, SET 2 ---------- */
    {
      id: "B1-S2-B",
      teil: 2,
      mode: "text",
      titleDe: "Teil 2 · Meinung im Online-Forum (Set 2)",
      titleBn: "অংশ ২ · অনলাইন ফোরামে মতামত (সেট ২ · প্রায় ৮০ শব্দ)",
      recommendedMin: 25,
      scenarioDe:
        "Im Forum diskutieren Leser über das Thema „Online-Sprachkurse oder Präsenzkurse?“. Miriam schreibt:\n„Ich lerne Deutsch lieber im Internet, weil ich keinen langen Weg habe und flexibel üben kann. Eine richtige Sprachschule braucht man heute nicht mehr.“\nSchreiben Sie nun Ihre Meinung im Forum (ca. 80 Wörter).",
      scenarioBn:
        "অনলাইন ফোরামে পাঠকেরা „Online-Sprachkurse oder Präsenzkurse?“ (অনলাইন বনাম সরাসরি ভাষা কোর্স) নিয়ে আলোচনা করছেন। মিরিয়াম লিখেছেন:\n„আমি ইন্টারনেটে জার্মান শিখতে বেশি পছন্দ করি, কারণ দীর্ঘ পথ যেতে হয় না এবং সুবিধামতো সময়ে অনুশীলন করা যায়। আজ আর সরাসরি কোনো ভাষা স্কুলের দরকার নেই।“\nএই বিষয়ে ফোরামে আপনার মতামত প্রায় ৮০ শব্দে লিখুন।",
      targetWords: [75, 100],
      excludeGreetingNote: false,
      leitpunkte: [
        { de: "Gehen Sie auf Miriams Aussage ein und nennen Sie Ihre Meinung.", bn: "মিরিয়ামের বক্তব্যের জবাব দিন এবং নিজের মতামত লিখুন।" },
        { de: "Vergleichen Sie Vor- und Nachteile beider Lernformen.", bn: "দুটি শেখার পদ্ধতির সুবিধা ও অসুবিধা তুলনা করুন।" },
        { de: "Erzählen Sie kurz von Ihrer eigenen Erfahrung beim Deutschlernen.", bn: "জার্মান শেখার ক্ষেত্রে আপনার নিজের অভিজ্ঞতা সংক্ষেপে বলুন।" }
      ],
      redemittel: [
        { de: "Ich kann Miriam gut verstehen, trotzdem bin ich anderer Meinung.", bn: "আমি মিরিয়ামের কথা বুঝতে পারছি, তবুও আমার মত ভিন্ন।" },
        { de: "Zwar spart man beim Online-Kurs viel Zeit, aber …", bn: "যদিও অনলাইন কোর্সে অনেক সময় বাঁচে, কিন্তু …" },
        { de: "In einer Sprachschule spricht man viel aktiver miteinander.", bn: "ভাষা স্কুলে একে অপরের সাথে অনেক বেশি সক্রিয়ভাবে কথা বলা যায়।" },
        { de: "Außerdem lernt man dort neue Freunde kennen.", bn: "তাছাড়া সেখানে নতুন বন্ধুদের সাথে পরিচিত হওয়া যায়।" },
        { de: "Als ich Deutsch gelernt habe, hat mir … sehr geholfen.", bn: "আমি যখন জার্মান শিখেছিলাম, তখন … আমাকে খুব সাহায্য করেছে।" },
        { de: "Am besten kombiniert man beide Möglichkeiten.", bn: "সবচেয়ে ভালো হলো দুটি সুযোগই একসাথে কাজে লাগানো।" }
      ],
      modelDe:
        "Ich kann Miriam gut verstehen, trotzdem teile ich ihre Meinung nicht ganz. Zwar spart ein Online-Kurs viel Zeit und man kann flexibel zu Hause lernen, aber man verliert vor dem Bildschirm schneller die Konzentration. In einer Sprachschule übt man das Sprechen viel natürlicher, weil man direkt mit dem Lehrer und den Mitschülern diskutiert. Als ich mich auf die B1-Prüfung vorbereitet habe, habe ich sowohl einen Präsenzkurs besucht als auch abends online Vokabeln trainiert. Meiner Meinung nach sind Sprachschulen also weiter wichtig, doch eine Kombination aus beiden Formen funktioniert am besten.",
      modelBn:
        "আমি মিরিয়ামের কথা ভালোভাবেই বুঝতে পারছি, তবুও তার মতের সাথে পুরোপুরি একমত নই। যদিও অনলাইন কোর্সে অনেক সময় বাঁচে এবং ঘরে বসে সুবিধামতো শেখা যায়, কিন্তু স্ক্রিনের সামনে মনোযোগ দ্রুত কমে যায়। একটি ভাষা স্কুলে কথা বলার অনুশীলন অনেক বেশি স্বাভাবিক হয়, কারণ সরাসরি শিক্ষক ও সহপাঠীদের সাথে আলোচনা করা যায়। আমি যখন B1 পরীক্ষার প্রস্তুতি নিয়েছিলাম, তখন আমি সরাসরি কোর্সেও গিয়েছি আবার সন্ধ্যায় অনলাইনে শব্দভান্ডার অনুশীলন করেছি। তাই আমার মতে ভাষা স্কুল এখনো গুরুত্বপূর্ণ, তবে দুটি পদ্ধতির সমন্বয়ই সবচেয়ে ভালো কাজ করে।",
      grammarMods: [1, 5, 7, 9]
    },

    /* ---------- SCHREIBEN TEIL 3, SET 1 ---------- */
    {
      id: "B1-S3-A",
      teil: 3,
      mode: "text",
      titleDe: "Teil 3 · Formelle E-Mail an den Ausbilder (Set 1)",
      titleBn: "অংশ ৩ · প্রশিক্ষকের কাছে আনুষ্ঠানিক ইমেইল (সেট ১ · Anrede ও Gruß বাদে ~৪০ শব্দ)",
      recommendedMin: 15,
      scenarioDe:
        "Ihr Ausbilder, Herr Becker, hat Sie am Dienstag um 15:00 Uhr zu einem Feedbackgespräch eingeladen. Genau zu dieser Zeit haben Sie leider einen wichtigen Termin bei der Ausländerbehörde. Schreiben Sie Herrn Becker eine höfliche E-Mail (ca. 40 Wörter ohne Anrede und Gruß).",
      scenarioBn:
        "আপনার প্রশিক্ষক হের বেকার মঙ্গলবার বিকেল ৩:০০টায় আপনাকে একটি ফিডব্যাক মিটিংয়ে আমন্ত্রণ জানিয়েছেন। দুর্ভাগ্যবশত ঠিক ওই সময়েই Ausländerbehörde-তে আপনার একটি জরুরি অ্যাপয়েন্টমেন্ট আছে। হের বেকারকে ভদ্র আনুষ্ঠানিক ইমেইল লিখুন (Anrede ও Gruß বাদে প্রায় ৪০ শব্দ)।",
      targetWords: [35, 55],
      excludeGreetingNote: true,
      leitpunkte: [
        { de: "Entschuldigen Sie sich höflich und erklären Sie den Grund für Ihre Absage.", bn: "ভদ্রভাবে ক্ষমা চান এবং উপস্থিত না হতে পারার কারণ ব্যাখ্যা করুন।" },
        { de: "Schlagen Sie einen neuen Tag und eine Uhrzeit für das Gespräch vor.", bn: "মিটিংয়ের জন্য নতুন একটি দিন ও সময় প্রস্তাব করুন।" },
        { de: "Bitten Sie um eine kurze Rückmeldung.", bn: "সংক্ষিপ্ত নিশ্চিতকরণের অনুরোধ করুন।" }
      ],
      redemittel: [
        { de: "Sehr geehrter Herr Becker,", bn: "সম্মানিত হের বেকার," },
        { de: "vielen Dank für Ihre Einladung zum Feedbackgespräch.", bn: "ফিডব্যাক মিটিংয়ের আমন্ত্রণের জন্য অনেক ধন্যবাদ।" },
        { de: "Leider muss ich den Termin am Dienstag absagen, da ich …", bn: "দুঃখিত, মঙ্গলবারের মিটিংটি আমাকে বাতিল করতে হচ্ছে, কারণ …" },
        { de: "Wäre es möglich, das Gespräch auf Mittwoch zu verschieben?", bn: "মিটিংটি কি বুধবারে সরিয়ে নেওয়া সম্ভব হবে?" },
        { de: "Ich bitte um Ihr Verständnis und freue mich auf eine kurze Antwort.", bn: "আপনার সহযোগিতা কামনা করছি এবং সংক্ষিপ্ত উত্তরের অপেক্ষায় রইলাম।" },
        { de: "Mit freundlichen Grüßen", bn: "বিনীত নিবেদক" }
      ],
      modelDe:
        "Sehr geehrter Herr Becker,\n\nvielen Dank für Ihre Einladung zum Feedbackgespräch. Leider kann ich am Dienstag um 15:00 Uhr nicht kommen, da ich genau dann einen dringenden Termin bei der Ausländerbehörde habe. Wäre es möglich, unser Gespräch auf Mittwoch um 15:00 Uhr zu verschieben? Ich bitte um Entschuldigung und eine kurze Rückmeldung.\n\nMit freundlichen Grüßen\nImran Hossain",
      modelBn:
        "সম্মানিত হের বেকার,\n\nফিডব্যাক মিটিংয়ের আমন্ত্রণের জন্য অনেক ধন্যবাদ। দুঃখিত, আমি মঙ্গলবার বিকেল ৩:০০টায় আসতে পারব না, কারণ ঠিক ওই সময়েই Ausländerbehörde-তে আমার একটি জরুরি অ্যাপয়েন্টমেন্ট আছে। আমাদের মিটিংটি কি বুধবার বিকেল ৩:০০টায় সরিয়ে নেওয়া সম্ভব হবে? আমি ক্ষমা প্রার্থনা করছি এবং একটি সংক্ষিপ্ত উত্তরের অনুরোধ জানাচ্ছি।\n\nবিনীত নিবেদক\nইমরান হোসেন",
      grammarMods: [2, 5, 10, 12]
    },

    /* ---------- SCHREIBEN TEIL 3, SET 2 ---------- */
    {
      id: "B1-S3-B",
      teil: 3,
      mode: "text",
      titleDe: "Teil 3 · Halbformelle E-Mail an die Kursleiterin (Set 2)",
      titleBn: "অংশ ৩ · কোর্স শিক্ষিকার কাছে ইমেইল (সেট ২ · Anrede ও Gruß বাদে ~৪০ শব্দ)",
      recommendedMin: 15,
      scenarioDe:
        "Sie besuchen einen Deutschkurs zur B1-Prüfungsvorbereitung. Weil sich Ihre Schicht im Betrieb nächste Woche ändert, können Sie am Mittwochabend nicht zum Unterricht kommen. Schreiben Sie Ihrer Kursleiterin, Frau Sommer, eine höfliche E-Mail (ca. 40 Wörter ohne Anrede und Gruß).",
      scenarioBn:
        "আপনি B1 পরীক্ষার প্রস্তুতির একটি জার্মান কোর্স করছেন। আগামী সপ্তাহে আপনার প্রতিষ্ঠানে কাজের শিফট বদলে যাওয়ায় বুধবার সন্ধ্যায় ক্লাসে যেতে পারবেন না। আপনার শিক্ষিকা ফ্রাউ জমারকে ভদ্র ইমেইল লিখুন (Anrede ও Gruß বাদে প্রায় ৪০ শব্দ)।",
      targetWords: [35, 55],
      excludeGreetingNote: true,
      leitpunkte: [
        { de: "Entschuldigen Sie sich und nennen Sie den Grund für Ihr Fehlen.", bn: "ক্ষমা চান এবং অনুপস্থিতির কারণ জানান।" },
        { de: "Fragen Sie nach den Hausaufgaben und den Unterrichtsmaterialien.", bn: "হোমওয়ার্ক ও ক্লাসের পড়াশোনার উপকরণ সম্পর্কে জিজ্ঞাসা করুন।" },
        { de: "Sagen Sie, dass Sie bis Freitag alles nachholen werden.", bn: "জানান যে শুক্রবারের আগেই আপনি সব পড়া গুছিয়ে নেবেন।" }
      ],
      redemittel: [
        { de: "Liebe Frau Sommer,", bn: "প্রিয় ফ্রাউ জমার," },
        { de: "es tut mir sehr leid, dass ich am Mittwoch nicht kommen kann.", bn: "আমি খুবই দুঃখিত যে বুধবার ক্লাসে আসতে পারব না।" },
        { de: "Meine Arbeitszeit im Betrieb hat sich kurzfristig geändert.", bn: "আমার প্রতিষ্ঠানে কাজের সময় হঠাৎ বদলে গেছে।" },
        { de: "Könnten Sie mir bitte die Hausaufgaben per E-Mail schicken?", bn: "অনুগ্রহ করে কি আমাকে হোমওয়ার্কগুলো ইমেইলে পাঠাতে পারবেন?" },
        { de: "Ich werde bis Freitag alles sorgfältig nachholen.", bn: "শুক্রবারের মধ্যে আমি সবকিছু মনোযোগ দিয়ে পড়ে নেব।" },
        { de: "Herzliche Grüße", bn: "আন্তরিক শুভেচ্ছা" }
      ],
      modelDe:
        "Liebe Frau Sommer,\n\nes tut mir sehr leid, aber am kommenden Mittwoch kann ich leider nicht am Deutschkurs teilnehmen, weil sich meine Schicht im Betrieb geändert hat. Könnten Sie mir bitte kurz schreiben, welche Seiten wir üben und was die Hausaufgabe ist? Ich werde bis Freitag alles sorgfältig vorbereiten.\n\nFreundliche Grüße\nFarhana Akter",
      modelBn:
        "প্রিয় ফ্রাউ জমার,\n\nআমি খুবই দুঃখিত, কিন্তু আগামী বুধবার আমি জার্মান ক্লাসে অংশ নিতে পারব না, কারণ আমার প্রতিষ্ঠানে কাজের শিফট বদলে গেছে। আপনি কি অনুগ্রহ করে সংক্ষেপে জানাতে পারবেন আমরা কোন পৃষ্ঠাগুলো অনুশীলন করব এবং হোমওয়ার্ক কী? শুক্রবারের মধ্যে আমি সবকিছু মনোযোগ দিয়ে প্রস্তুত করে নেব।\n\nআন্তরিক শুভেচ্ছা\nফারহানা আক্তার",
      grammarMods: [2, 6, 8, 12]
    }
  ]
};

})();
