/* ESATI BD — Goethe-Zertifikat A2 4-Skill Exam Trainer & Timed Mock Exam Data
 * Strictly Deutsch + বাংলা · Strictly A1+A2 Grammar (0 B1/B2 leaks) · Official Goethe A2 Structure */
(function(){
"use strict";
window.ESA_EXAM_DATA = window.ESA_EXAM_DATA || {};
window.ESA_EXAM_DATA.A2 = {
  level: "A2",
  examName: "Goethe-Zertifikat A2",
  passRuleBn: "মোট ১০০-এ কমপক্ষে ৬০ পয়েন্ট (লিখিত ব্লকে ≥ ৪৫/৭৫ এবং মৌখিকে ≥ ১৫/২৫ — সব অংশে অংশগ্রহণ বাধ্যতামূলক)।",
  writtenBlockMin: 90,
  modular: false,
  timers: { lesen: 30, hoeren: 30, schreiben: 30, sprechen: 15, sprechenPrep: 0 },

  /* =========================================================================
   * 1. LESEN (4 Teile · 20 Questions total: 5 + 5 + 5 + 5)
   * ========================================================================= */
  lesen: [
    {
      teil: 1,
      titleDe: "Teil 1 · Zeitung / Magazin",
      titleBn: "অংশ ১ · পত্রিকা / ম্যাগাজিন প্রতিবেদন (৫টি প্রশ্ন · a/b/c)",
      instructionBn: "নিচের ম্যাগাজিন প্রতিবেদনটি মনোযোগ দিয়ে পড়ুন এবং ১–৫ নম্বর প্রশ্নের জন্য সঠিক উত্তর (a, b অথবা c) বাছাই করুন।",
      sharedOptions: null,
      passages: [
        {
          id: "A2-L1-P1",
          kind: "article",
          badgeDe: "Stadtmagazin",
          titleDe: "Mit dem Fahrrad sicher durch die Stadt",
          metaDe: "Münchner Stadtanzeiger · 14. Mai",
          bodyDe: "Vor drei Jahren hat Lukas Brenner in München eine kleine Fahrradwerkstatt gegründet, weil viele Nachbarn alte Fahrräder im Keller hatten. Heute ist das Projekt viel größer als am Anfang. Jeden Samstagvormittag von 10:00 bis 13:00 Uhr können Besucher ihre kaputten Fahrräder in die Gartenstraße 18 bringen.\n\nIn der Werkstatt werden Werkzeuge und Luftpumpen kostenlos zur Verfügung gestellt. Freiwillige Helfer zeigen den Besuchern, wie man Bremsen, Lichter oder Reifen selbst repariert. Die Hilfe kostet nichts. Man bezahlt nur für neue Ersatzteile, wenn ein altes Teil nicht mehr funktioniert.\n\nSeit dem Frühling bietet das Team auch einen praktischen Fahrradkurs für neue Bewohner und Auszubildende an, um sicher im Stadtverkehr zu fahren. Tariq Rahman, der eine Ausbildung als Mechatroniker macht, hilft jeden zweiten Samstag mit. Er sagt, dass er in der Werkstatt viel über Technik lernt und auch schnell besser Deutsch spricht.\n\nWenn es am Samstag stark regnet, findet das Fahrtraining nicht im Stadtpark statt, sondern alle treffen sich im hellen Werkstattraum. Am nächsten Wochenende organisiert die Gruppe eine große Sommertour an der Isar. Wer mitfahren möchte, muss sich bis Mittwochabend auf der Webseite anmelden.",
          bodyBn: "তিন বছর আগে লুকাস ব্রেনার মিউনিখে একটি ছোট সাইকেল মেরামতের ওয়ার্কশপ প্রতিষ্ঠা করেছেন, কারণ অনেক প্রতিবেশীর বেসমেন্টে পুরোনো সাইকেল পড়ে ছিল। আজ এই প্রকল্পটি শুরুর চেয়ে অনেক বড়। প্রতি শনিবার সকাল ১০:০০ থেকে দুপুর ১:০০ পর্যন্ত দর্শনার্থীরা তাঁদের নষ্ট সাইকেল গার্টেনস্ট্রাসে ১৮-তে নিয়ে আসতে পারেন।\n\nওয়ার্কশপটিতে যন্ত্রপাতি ও হাওয়া দেওয়ার পাম্প বিনা মূল্যে সরবরাহ করা হয়। স্বেচ্ছাসেবী সহায়তাকারীরা দর্শনার্থীদের দেখিয়ে দেন কীভাবে নিজেই ব্রেক, লাইট বা টায়ার মেরামত করা যায়। সাহায্যের জন্য কোনো টাকা লাগে না। পুরোনো কোনো অংশ আর কাজ না করলে কেবল নতুন খুচরা যন্ত্রাংশের দাম দিতে হয়।\n\nবসন্তকাল থেকে দলটি নতুন বাসিন্দা ও আউসবিল্ডুং শিক্ষার্থীদের জন্য একটি ব্যবহারিক সাইকেল কোর্সও দিচ্ছে, যাতে তাঁরা শহরের যানজটে নিরাপদে সাইকেল চালাতে পারেন। তারিক রহমান, যিনি মেকাট্রনিকার হিসেবে আউসবিল্ডুং করছেন, প্রতি দ্বিতীয় শনিবার সাহায্য করেন। তিনি বলেন যে ওয়ার্কশপে তিনি প্রযুক্তি সম্পর্কে অনেক কিছু শেখেন এবং দ্রুত আরও ভালো জার্মানও বলেন।\n\nশনিবার প্রবল বৃষ্টি হলে চালানোর অনুশীলন সিটি পার্কে হয় না, বরং সবাই উজ্জ্বল ওয়ার্কশপ কক্ষে একত্র হন। আগামী সপ্তাহান্তে দলটি ইজার নদীর তীরে একটি বড় গ্রীষ্মকালীন সাইকেল ভ্রমণের আয়োজন করছে। যাঁরা সাথে যেতে চান, তাঁদের বুধবার সন্ধ্যার মধ্যে ওয়েবসাইটে নিবন্ধন করতে হবে।",
          questions: [
            {
              id: "A2-L1-1",
              promptDe: "Warum hat Lukas Brenner die Fahrradwerkstatt gegründet?",
              promptBn: "লুকাস ব্রেনার কেন সাইকেল ওয়ার্কশপটি প্রতিষ্ঠা করেছেন?",
              type: "mc",
              options: [
                "a) Er wollte alte Fahrräder günstig verkaufen.",
                "b) Viele Leute in der Nachbarschaft hatten alte Fahrräder im Keller.",
                "c) Er musste ein Projekt für seine Ausbildung machen."
              ],
              answer: 1,
              explainBn: "প্রথম অনুচ্ছেদে স্পষ্ট লেখা আছে: „weil viele Nachbarn alte Fahrräder im Keller hatten“ — অর্থাৎ অনেক প্রতিবেশীর বেসমেন্টে পুরোনো সাইকেল ছিল। তাই (b) সঠিক।",
              grammarMod: 1
            },
            {
              id: "A2-L1-2",
              promptDe: "Wofür müssen die Besucher in der Werkstatt bezahlen?",
              promptBn: "ওয়ার্কশপে দর্শনার্থীদের কিসের জন্য টাকা দিতে হয়?",
              type: "mc",
              options: [
                "a) Nur für neue Ersatzteile.",
                "b) Für die Werkzeuge und die Luftpumpen.",
                "c) Für die Hilfe am Samstagvormittag."
              ],
              answer: 0,
              explainBn: "দ্বিতীয় অনুচ্ছেদে বলা হয়েছে, যন্ত্রপাতি ও সাহায্য সম্পূর্ণ ফ্রি („Die Hilfe kostet nichts“), শুধু নতুন খুচরা যন্ত্রাংশ লাগলে তার দাম দিতে হয় („Man bezahlt nur für neue Ersatzteile“)।",
              grammarMod: 10
            },
            {
              id: "A2-L1-3",
              promptDe: "Wer ist Tariq Rahman?",
              promptBn: "তারিক রহমান কে?",
              type: "mc",
              options: [
                "a) Der Chef der Fahrradwerkstatt in München.",
                "b) Ein Deutschlehrer für neue Bewohner.",
                "c) Ein Auszubildender, der jeden zweiten Samstag hilft."
              ],
              answer: 2,
              explainBn: "তৃতীয় অনুচ্ছেদে আছে: „Tariq Rahman, der eine Ausbildung als Mechatroniker macht, hilft jeden zweiten Samstag mit.“ — তিনি একজন আউসবিল্ডুং শিক্ষার্থী যিনি প্রতি দ্বিতীয় শনিবার সাহায্য করেন।",
              grammarMod: 8
            },
            {
              id: "A2-L1-4",
              promptDe: "Was passiert, wenn es am Samstag stark regnet?",
              promptBn: "শনিবার প্রবল বৃষ্টি হলে কী হয়?",
              type: "mc",
              options: [
                "a) Der Fahrradkurs fällt ganz aus.",
                "b) Alle treffen sich drinnen im Werkstattraum.",
                "c) Die Gruppe fährt sofort an die Isar."
              ],
              answer: 1,
              explainBn: "শেষ অনুচ্ছেদে `wenn`-বাক্যে লেখা আছে: প্রবল বৃষ্টি হলে অনুশীলন পার্কে হয় না, সবাই ভেতরে ওয়ার্কশপ কক্ষে দেখা করেন („alle treffen sich im hellen Werkstattraum“)।",
              grammarMod: 6
            },
            {
              id: "A2-L1-5",
              promptDe: "Was müssen Interessierte für die Sommertour tun?",
              promptBn: "গ্রীষ্মকালীন সাইকেল ভ্রমণের জন্য আগ্রহীদের কী করতে হবে?",
              type: "mc",
              options: [
                "a) Sich bis Mittwochabend online anmelden.",
                "b) Am Samstag um 10:00 Uhr in der Werkstatt anrufen.",
                "c) Eigene Werkzeuge und Ersatzteile mitbringen."
              ],
              answer: 0,
              explainBn: "শেষ বাক্যে বলা আছে: „Wer mitfahren möchte, muss sich bis Mittwochabend auf der Webseite anmelden.“ — বুধবার সন্ধ্যার মধ্যে ওয়েবসাইটে নিবন্ধন করতে হবে।",
              grammarMod: 4
            }
          ]
        }
      ]
    },
    {
      teil: 2,
      titleDe: "Teil 2 · Informationstafel im Kaufhaus",
      titleBn: "অংশ ২ · ডিপার্টমেন্ট স্টোরের তথ্য-বোর্ড (৫টি প্রশ্ন · সঠিক তলা বাছাই)",
      instructionBn: "ডিপার্টমেন্ট স্টোরের তলাভিত্তিক তথ্য-বোর্ডটি দেখুন এবং ১–৫ নম্বর পরিস্থিতির জন্য সঠিক তলা বা „anderer Ort“ (অন্য স্থান) বাছাই করুন।",
      sharedOptions: null,
      passages: [
        {
          id: "A2-L2-P1",
          kind: "infoboard",
          badgeDe: "Informationstafel",
          titleDe: "Kaufhaus Zentrum · Wegweiser",
          metaDe: "Öffnungszeiten: Mo–Sa 09:30 – 20:00 Uhr · Hauptstraße 42",
          bodyDe: "3. OG · Freizeit, Restaurant & Service\nSelbstbedienungsrestaurant „Panorama“ · Sonnenterrasse · Kinderbetreuung · Kunden-WC · Reisebüro · Fundbüro\n\n2. OG · Technik, Büro & Medien\nHandys und Tablets · Kopfhörer · Schreibwaren · Bücher und Wörterbücher · Kalender · Foto-Service (Passfotos sofort)\n\n1. OG · Wohnen & Haushalt\nKüchengeräte · Töpfe und Pfannen · Bettwäsche · Handtücher · Lampen · Gardinen · Umtausch-Kasse\n\nEG · Mode & Kosmetik\nDamen- und Herrenmode · Sportkleidung · Schuhe · Taschen · Parfüm · Information · Geldautomat (Eingang Nord)\n\nUG · Lebensmittel & Alltag\nSupermarkt (frisches Obst, Gemüse, Käse) · Bäckerei · Apotheke · Blumenladen · Schlüsseldienst · Paketstation",
          bodyBn: "৩য় তলা (3. OG) · অবসর, রেস্তোরাঁ ও সেবা: সেলফ-সার্ভিস রেস্তোরাঁ „প্যানোরামা“ · রোদেলা টেরেস · শিশুদের দেখভাল · টয়লেট · ট্রাভেল এজেন্সি · হারানো জিনিসপত্রের অফিস (Fundbüro)\n\n২য় তলা (2. OG) · প্রযুক্তি, অফিস ও মিডিয়া: মোবাইল ও ট্যাবলেট · হেডফোন · স্টেশনারি · বই ও অভিধান · ক্যালেন্ডার · ফটো-সার্ভিস (তাৎক্ষণিক পাসপোর্ট ছবি)\n\n১ম তলা (1. OG) · বাসাবাড়ি ও গৃহস্থালি: রান্নাঘরের যন্ত্রপাতি · হাঁড়ি-পাতিল · বিছানার চাদর · তোয়ালে · বাতি · পর্দা · পণ্য বদলানোর কাউন্টার (Umtausch-Kasse)\n\nনিচতলা (EG) · ফ্যাশন ও প্রসাধনী: নারী-পুরুষের পোশাক · খেলার পোশাক · জুতা · ব্যাগ · পারফিউম · তথ্যকেন্দ্র · এটিএম বুথ (উত্তর প্রবেশপথ)\n\nবেসমেন্ট (UG) · খাদ্য ও নিত্যপ্রয়োজনীয়: সুপারমার্কেট (তাজা ফল, সবজি, পনির) · বেকারি · ফার্মেসি · ফুলের দোকান · চাবি তৈরির দোকান · পার্সেল স্টেশন",
          questions: [
            {
              id: "A2-L2-1",
              promptDe: "Sie möchten ein Wörterbuch für Ihren Deutschkurs kaufen und sofort ein neues Passfoto bekommen. Wohin gehen Sie?",
              promptBn: "আপনি জার্মান কোর্সের জন্য একটি অভিধান কিনতে চান এবং সাথে সাথে নতুন পাসপোর্ট ছবি তুলতে চান। আপনি কোন তলায় যাবেন?",
              type: "mc",
              options: [
                "a) 1. OG",
                "b) 2. OG",
                "c) anderer Ort"
              ],
              answer: 1,
              explainBn: "তথ্য-বোর্ডে `2. OG`-এ „Bücher und Wörterbücher“ এবং „Foto-Service (Passfotos sofort)“ দুটিই রয়েছে। তাই সঠিক উত্তর (b) 2. OG।",
              grammarMod: 2
            },
            {
              id: "A2-L2-2",
              promptDe: "Sie haben gestern hier eine warme Jacke gekauft, aber sie ist zu groß. Sie möchten die Jacke umtauschen. Wohin gehen Sie?",
              promptBn: "আপনি গতকাল এখান থেকে একটি গরম জ্যাকেট কিনেছেন, কিন্তু এটি বেশি বড়। আপনি জ্যাকেটটি বদলাতে চান। কোথায় যাবেন?",
              type: "mc",
              options: [
                "a) EG",
                "b) 1. OG",
                "c) 3. OG"
              ],
              answer: 1,
              explainBn: "সাবধান! পোশাক নিচতলায় (`EG`) বিক্রি হয়, কিন্তু পণ্য বদলানোর কাউন্টার (`Umtausch-Kasse`) আছে `1. OG`-এ। এটি আসল Goethe A2 পরীক্ষার জনপ্রিয় ফাঁদ!",
              grammarMod: 5
            },
            {
              id: "A2-L2-3",
              promptDe: "Sie haben Ihren Regenschirm im Kaufhaus vergessen und möchten fragen, ob jemand ihn gefunden hat. Wohin gehen Sie?",
              promptBn: "আপনি ডিপার্টমেন্ট স্টোরে আপনার ছাতা ভুলে ফেলে গেছেন এবং জানতে চান কেউ তা পেয়েছে কি না। কোথায় যাবেন?",
              type: "mc",
              options: [
                "a) 3. OG",
                "b) UG",
                "c) anderer Ort"
              ],
              answer: 0,
              explainBn: "হারানো জিনিসপত্রের অফিসকে জার্মানে `Fundbüro` বলে, যা বোর্ড অনুযায়ী `3. OG`-এ অবস্থিত। তাই (a) সঠিক।",
              grammarMod: 9
            },
            {
              id: "A2-L2-4",
              promptDe: "Sie brauchen ein frisches Brot, Tabletten gegen Kopfschmerzen und einen zweiten Wohnungsschlüssel. Wohin gehen Sie?",
              promptBn: "আপনার তাজা রুটি, মাথাব্যথার ট্যাবলেট এবং বাসার আরেকটি চাবি দরকার। আপনি কোথায় যাবেন?",
              type: "mc",
              options: [
                "a) EG",
                "b) 1. OG",
                "c) UG"
              ],
              answer: 2,
              explainBn: "বেকারি (`Bäckerei`), ফার্মেসি (`Apotheke`) এবং চাবি তৈরির দোকান (`Schlüsseldienst`)—তিনটিই বেসমেন্টে (`UG`) রয়েছে।",
              grammarMod: 7
            },
            {
              id: "A2-L2-5",
              promptDe: "Sie möchten heute Abend mit Freunden einen neuen Film im Kino sehen. Wohin gehen Sie?",
              promptBn: "আপনি আজ সন্ধ্যায় বন্ধুদের সাথে সিনেমা হলে নতুন একটি ছবি দেখতে চান। আপনি কোথায় যাবেন?",
              type: "mc",
              options: [
                "a) 3. OG",
                "b) 2. OG",
                "c) anderer Ort"
              ],
              answer: 2,
              explainBn: "পুরো তথ্য-বোর্ডের কোনো তলাতেই সিনেমা হল (`Kino`) নেই। তাই সঠিক উত্তর (c) `anderer Ort` (অন্য স্থান)।",
              grammarMod: 2
            }
          ]
        }
      ]
    },
    {
      teil: 3,
      titleDe: "Teil 3 · E-Mail von einer Kollegin",
      titleBn: "অংশ ৩ · সহকর্মীর ইমেইল (৫টি প্রশ্ন · a/b/c)",
      instructionBn: "সহকর্মী সাবিনের লেখা ইমেইলটি পড়ুন এবং ১–৫ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বাছাই করুন।",
      sharedOptions: null,
      passages: [
        {
          id: "A2-L3-P1",
          kind: "email",
          badgeDe: "E-Mail",
          titleDe: "Betreff: Dienstplan nächste Woche & unser Sommerfest",
          metaDe: "Von: Sabine Krüger <s.krueger@klinik-nord.de> · An: Nadia Akter",
          bodyDe: "Liebe Nadia,\n\nes ist schön, dass du jetzt seit zwei Wochen in unserem Team bist! Ich hoffe, dass du dich bei uns wohlfühlst. Ich schreibe dir heute, weil sich unser Dienstplan für nächste Woche etwas geändert hat.\n\nAm Montag musst du nicht um 6:30 Uhr zur Frühschicht kommen. Unser Chef, Herr Vogt, hat gesagt, dass du von 9:00 bis 12:00 Uhr eine Einführung für neue Auszubildende in Raum 204 hast. Nach dem Mittagessen arbeitest du dann zusammen mit mir auf Station B. Bring am Montag bitte bequeme weiße Schuhe und ein kleines Notizbuch mit.\n\nAm Freitagabend ab 18:00 Uhr feiern wir unser Sommerfest im Garten hinter der Klinik. Alle Kollegen bringen etwas zum Essen oder Trinken mit. Ich mache einen frischen Kartoffelsalat. Möchtest du vielleicht etwas Süßes aus Bangladesch mitbringen? Wenn dein Bruder Zeit hat, darfst du ihn sehr gern mitbringen!\n\nKönntest du mir bis Mittwochabend kurz schreiben, ob du am Freitag kommst? Wenn du noch Fragen zum Dienstplan hast, ruf mich einfach an.\n\nLiebe Grüße\nSabine",
          bodyBn: "প্রিয় নাদিয়া,\n\nখুব ভালো লাগছে যে তুমি এখন দুই সপ্তাহ ধরে আমাদের দলে আছ! আমি আশা করি তুমি আমাদের এখানে স্বচ্ছন্দ বোধ করছ। আজ তোমাকে লিখছি, কারণ আগামী সপ্তাহের জন্য আমাদের ডিউটি তালিকা কিছুটা বদলেছে।\n\nসোমবার তোমাকে সকাল ৬:৩০-এ সকালের শিফটে আসতে হবে না। আমাদের বস জনাব ফোগট বলেছেন যে সকাল ৯:০০ থেকে দুপুর ১২:০০ পর্যন্ত রুম ২০৪-এ নতুন আউসবিল্ডুং শিক্ষার্থীদের জন্য তোমার একটি পরিচিতি সেশন আছে। দুপুরের খাবারের পর তুমি আমার সাথে স্টেশন বি-তে কাজ করবে। সোমবার দয়া করে আরামদায়ক সাদা জুতা এবং একটি ছোট নোটবুক নিয়ে এসো।\n\nশুক্রবার সন্ধ্যা ৬:০০ থেকে আমরা ক্লিনিকের পেছনের বাগানে আমাদের গ্রীষ্মকালীন উৎসব পালন করব। সব সহকর্মী খাবার বা পানীয় কিছু না কিছু নিয়ে আসবেন। আমি তাজা আলুর সালাদ তৈরি করছি। তুমি কি বাংলাদেশ থেকে মিষ্টি কোনো খাবার আনতে চাও? তোমার ভাইয়ের সময় থাকলে তুমি তাকেও আনন্দের সাথে নিয়ে আসতে পারো!\n\nবুধবার সন্ধ্যার মধ্যে আমাকে একটু লিখে জানাতে পারবে তুমি শুক্রবার আসছ কি না? ডিউটি তালিকা নিয়ে আরও কোনো প্রশ্ন থাকলে আমাকে সহজভাবে ফোন কোরো।\n\nশুভেচ্ছান্তে,\nসাবিনে",
          questions: [
            {
              id: "A2-L3-1",
              promptDe: "Warum schreibt Sabine diese E-Mail an Nadia?",
              promptBn: "সাবিনে নাদিয়াকে এই ইমেইলটি কেন লিখেছেন?",
              type: "mc",
              options: [
                "a) Nadia muss am Wochenende Überstunden machen.",
                "b) Der Dienstplan hat sich geändert und es gibt Infos zum Sommerfest.",
                "c) Sabine ist nächste Woche im Urlaub."
              ],
              answer: 1,
              explainBn: "ইমেইলে দুটি মূল বিষয় রয়েছে: আগামী সপ্তাহের ডিউটি তালিকার পরিবর্তন („weil sich unser Dienstplan ... geändert hat“) এবং শুক্রবারের গ্রীষ্মকালীন উৎসব। তাই (b) সঠিক।",
              grammarMod: 1
            },
            {
              id: "A2-L3-2",
              promptDe: "Wann und wo beginnt Nadias Tag am Montag?",
              promptBn: "সোমবার নাদিয়ার দিন কখন এবং কোথায় শুরু হবে?",
              type: "mc",
              options: [
                "a) Um 6:30 Uhr auf Station B.",
                "b) Nach dem Mittagessen im Garten.",
                "c) Um 9:00 Uhr in Raum 204."
              ],
              answer: 2,
              explainBn: "দ্বিতীয় অনুচ্ছেদে আছে: সোমবার ৬:৩০-এ আসতে হবে না; সকাল ৯:০০ থেকে ১২:০০ পর্যন্ত রুম ২০৪-এ পরিচিতি সেশন („von 9:00 bis 12:00 Uhr eine Einführung ... in Raum 204“)।",
              grammarMod: 3
            },
            {
              id: "A2-L3-3",
              promptDe: "Was soll Nadia am Montag zur Arbeit mitbringen?",
              promptBn: "সোমবার নাদিয়ার কাজে কী নিয়ে যেতে হবে?",
              type: "mc",
              options: [
                "a) Bequeme weiße Schuhe und ein Notizbuch.",
                "b) Einen frischen Kartoffelsalat.",
                "c) Ein neues Buch für Herrn Vogt."
              ],
              answer: 0,
              explainBn: "ইমেইলে লেখা আছে: „Bring am Montag bitte bequeme weiße Schuhe und ein kleines Notizbuch mit.“ — আরামদায়ক সাদা জুতা ও নোটবুক।",
              grammarMod: 7
            },
            {
              id: "A2-L3-4",
              promptDe: "Was schreibt Sabine über das Sommerfest am Freitag?",
              promptBn: "শুক্রবারের গ্রীষ্মকালীন উৎসব সম্পর্কে সাবিনে কী লিখেছেন?",
              type: "mc",
              options: [
                "a) Nur Mitarbeiter der Klinik dürfen kommen.",
                "b) Alle essen im Restaurant in der Stadt.",
                "c) Nadia darf gern ihren Bruder zum Fest mitbringen."
              ],
              answer: 2,
              explainBn: "তৃতীয় অনুচ্ছেদে আছে: „Wenn dein Bruder Zeit hat, darfst du ihn sehr gern mitbringen!“ — অর্থাৎ নাদিয়ার ভাইয়ের সময় থাকলে সে তাকে নিয়ে আসতে পারবে।",
              grammarMod: 6
            },
            {
              id: "A2-L3-5",
              promptDe: "Was soll Nadia bis Mittwochabend tun?",
              promptBn: "বুধবার সন্ধ্যার মধ্যে নাদিয়ার কী করা উচিত?",
              type: "mc",
              options: [
                "a) Sabine schreiben, ob sie zum Sommerfest kommt.",
                "b) Den neuen Dienstplan ausdrucken.",
                "c) Herrn Vogt eine kurze SMS schicken."
              ],
              answer: 0,
              explainBn: "শেষ অনুচ্ছেদে পরোক্ষ প্রশ্ন (`ob`) রয়েছে: „Könntest du mir bis Mittwochabend kurz schreiben, ob du am Freitag kommst?“ — শুক্রবার আসবে কি না তা সাবিনেকে জানাতে হবে।",
              grammarMod: 9
            }
          ]
        }
      ]
    },
    {
      teil: 4,
      titleDe: "Teil 4 · Anzeigen im Internet",
      titleBn: "অংশ ৪ · ইন্টারনেটের বিজ্ঞাপন মিলানো (৫টি প্রশ্ন · a–f অথবা 0)",
      instructionBn: "উপরের ৬টি ইন্টারনেট বিজ্ঞাপন (a–f) পড়ুন এবং নিচের ৫টি পরিস্থিতির সাথে সঠিক বিজ্ঞাপনটি মেলান। কোনো বিজ্ঞাপন না মিললে `0` বাছাই করুন।",
      sharedOptions: [
        {
          code: "a",
          titleDe: "www.kochclub-berlin.de",
          bodyDe: "Gemeinsam kochen am Samstagabend! Wir kochen internationale Gerichte (asiatisch, italienisch, vegetarisch) in kleinen Gruppen. Keine Erfahrung nötig. Preis: 25 € inklusive Zutaten. Ort: Berlin-Mitte.",
          bodyBn: "শনিবার সন্ধ্যায় একসাথে রান্না! আমরা ছোট দলে আন্তর্জাতিক খাবার (এশীয়, ইতালীয়, নিরামিষ) রান্না করি। পূর্ব অভিজ্ঞতা লাগবে না। ফি: উপকরণসহ ২৫ ইউরো। স্থান: বার্লিন-মিটে।"
        },
        {
          code: "b",
          titleDe: "www.deutsch-im-beruf.de",
          bodyDe: "Abendkurs Deutsch A2/B1 für Auszubildende und Berufstätige! Immer Dienstag und Donnerstag von 18:30 bis 20:30 Uhr, online oder im Klassenzimmer. Wir üben E-Mails, Telefonate und Gespräche am Arbeitsplatz.",
          bodyBn: "আউসবিল্ডুং শিক্ষার্থী ও কর্মজীবীদের জন্য সান্ধ্যকালীন জার্মান A2/B1 কোর্স! প্রতি মঙ্গল ও বৃহস্পতিবার সন্ধ্যা ১৮:৩০ থেকে ২০:৩০, অনলাইন বা শ্রেণিকক্ষে। আমরা ইমেইল, ফোনালাপ ও কর্মক্ষেত্রের কথোপকথন অনুশীলন করি।"
        },
        {
          code: "c",
          titleDe: "www.fit-und-aktiv-hamburg.de",
          bodyDe: "Schwimmkurs für erwachsene Anfänger! Kleine Gruppen (max. 6 Personen) am Sonntagvormittag von 10:00 bis 11:30 Uhr im Hallenbad Nord. Lernen Sie Schritt für Schritt sicher schwimmen.",
          bodyBn: "প্রাপ্তবয়স্ক নতুনদের জন্য সাঁতার কোর্স! রবিবার সকাল ১০:০০ থেকে ১১:৩০ পর্যন্ত হালেনবাড নর্ড-এ ছোট দলে (সর্বোচ্চ ৬ জন)। ধাপে ধাপে নিরাপদে সাঁতার শিখুন।"
        },
        {
          code: "d",
          titleDe: "www.laptop-hilfe-schnell.de",
          bodyDe: "Ist Ihr Laptop langsam oder das Display kaputt? Unsere Werkstatt repariert Computer und Handys schnell und günstig. Für Schüler und Auszubildende gibt es 20 % Rabatt. Mo–Fr 10–18 Uhr, ohne Termin!",
          bodyBn: "আপনার ল্যাপটপ কি ধীর বা ডিসপ্লে নষ্ট? আমাদের ওয়ার্কশপ দ্রুত ও সাশ্রয়ী মূল্যে কম্পিউটার ও মোবাইল মেরামত করে। শিক্ষার্থী ও আউসবিল্ডুং প্রার্থীদের জন্য ২০% ছাড়। সোম–শুক্র ১০–১৮টা, অ্যাপয়েন্টমেন্ট ছাড়াই!"
        },
        {
          code: "e",
          titleDe: "www.musikschule-klang.de",
          bodyDe: "Gitarren- und Klavierunterricht für Kinder und Jugendliche (6–16 Jahre). Unterricht montags bis freitags am Nachmittag. Eine Probestunde ist kostenlos. Sie können ein Instrument für 15 € im Monat mieten.",
          bodyBn: "শিশু ও কিশোরদের (৬–১৬ বছর) জন্য গিটার ও পিয়ানো ক্লাস। সোমবার থেকে শুক্রবার বিকেলে ক্লাস। একটি ট্রায়াল ক্লাস ফ্রি। মাসে ১৫ ইউরোয় বাদ্যযন্ত্র ভাড়া নেওয়া যায়।"
        },
        {
          code: "f",
          titleDe: "www.mitfahr-netz.de",
          bodyDe: "Günstig reisen in Deutschland! Suchen oder bieten Sie freie Plätze im Auto für Wochenendfahrten zwischen großen Städten (z. B. Berlin – München oder Köln – Hamburg). Anmeldung kostenlos.",
          bodyBn: "জার্মানিতে কম খরচে ভ্রমণ! বড় শহরগুলোর মধ্যে (যেমন বার্লিন–মিউনিখ বা কোলন–হামবুর্গ) সপ্তাহান্তের গাড়ি যাত্রায় খালি আসন খুঁজুন বা শেয়ার করুন। নিবন্ধন ফ্রি।"
        }
      ],
      passages: [
        {
          id: "A2-L4-P1",
          kind: "ad",
          badgeDe: "Situationen",
          titleDe: "5 Situationen · Passende Anzeige finden",
          bodyDe: "Lesen Sie die Situationen 1–5 und die Anzeigen a–f oben. Gibt es keine passende Anzeige, wählen Sie 0.",
          bodyBn: "উপরের a–f বিজ্ঞাপনগুলো পড়ে ১–৫ পরিস্থিতির সাথে মিলিয়ে সঠিক অক্ষর বাছাই করুন। কোনোটি না মিললে 0 বাছাই করুন।",
          questions: [
            {
              id: "A2-L4-1",
              promptDe: "Karim macht eine Ausbildung im Krankenhaus und arbeitet bis 17:00 Uhr. Er sucht abends einen Kurs, um besser auf Deutsch zu telefonieren und E-Mails zu schreiben.",
              promptBn: "করিম হাসপাতালে আউসবিল্ডুং করেন এবং বিকেল ৫টা পর্যন্ত কাজ করেন। জার্মানে আরও ভালোভাবে ফোনে কথা বলা ও ইমেইল লেখার জন্য তিনি সন্ধ্যায় একটি কোর্স খুঁজছেন।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "0"],
              answer: 1,
              explainBn: "বিজ্ঞাপন `b` (`deutsch-im-beruf.de`) আউসবিল্ডুং শিক্ষার্থীদের জন্য সন্ধ্যা ১৮:৩০–২০:৩০ সময়ে ইমেইল ও ফোনালাপ অনুশীলনের কোর্স দিচ্ছে। তাই `b` সঠিক।",
              grammarMod: 8
            },
            {
              id: "A2-L4-2",
              promptDe: "Farhana möchte am Wochenende günstig von Köln nach Hamburg fahren, weil der Zug zu teuer ist. Sie hat kein eigenes Auto.",
              promptBn: "ফারহানা সপ্তাহান্তে কোলন থেকে হামবুর্গে কম খরচে যেতে চান, কারণ ট্রেনের ভাড়া বেশি। তাঁর নিজের গাড়ি নেই।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "0"],
              answer: 5,
              explainBn: "বিজ্ঞাপন `f` (`mitfahr-netz.de`) সপ্তাহান্তে বড় শহরগুলোর মধ্যে (যেমন কোলন–হামবুর্গ) গাড়িতে শেয়ার করে কম খরচে যাওয়ার সুযোগ দেয়। তাই `f` সঠিক।",
              grammarMod: 1
            },
            {
              id: "A2-L4-3",
              promptDe: "Das Display von Tanvirs Laptop ist kaputt. Er ist Auszubildender und sucht eine günstige Werkstatt, die das Gerät schnell und ohne Termin repariert.",
              promptBn: "তানভীরের ল্যাপটপের ডিসপ্লে নষ্ট হয়ে গেছে। তিনি একজন আউসবিল্ডুং শিক্ষার্থী এবং অ্যাপয়েন্টমেন্ট ছাড়াই দ্রুত ও কম খরচে মেরামতের দোকান খুঁজছেন।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "0"],
              answer: 3,
              explainBn: "বিজ্ঞাপন `d` (`laptop-hilfe-schnell.de`) ডিসপ্লে মেরামত করে, অ্যাপয়েন্টমেন্ট ছাড়াই সেবা দেয় এবং আউসবিল্ডুং শিক্ষার্থীদের ২০% ছাড় দেয়। তাই `d` সঠিক।",
              grammarMod: 10
            },
            {
              id: "A2-L4-4",
              promptDe: "Meera ist 24 Jahre alt und möchte am Wochenende gern Klavier spielen lernen. Sie hat noch nie gespielt.",
              promptBn: "মীরা ২৪ বছর বয়সী এবং সপ্তাহান্তে পিয়ানো বাজানো শিখতে চান। তিনি আগে কখনো বাজাননি।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "0"],
              answer: 6,
              explainBn: "ফাঁদ খেয়াল করুন! বিজ্ঞাপন `e` কেবল ৬–১৬ বছর বয়সী শিশু-কিশোরদের জন্য এবং সোম–শুক্র বিকেলে। ২৪ বছর বয়সী মীরার সপ্তাহান্তের ক্লাসের জন্য কোনো বিজ্ঞাপন মিলছে না, তাই সঠিক উত্তর `0`!",
              grammarMod: 7
            },
            {
              id: "A2-L4-5",
              promptDe: "Hasan möchte am Sonntagvormittag endlich schwimmen lernen. Er lernt am liebsten in einer kleinen Gruppe mit anderen Erwachsenen.",
              promptBn: "হাসান রবিবার সকালে অবশেষে সাঁতার শিখতে চান। তিনি অন্য প্রাপ্তবয়স্কদের সাথে ছোট দলে শিখতে সবচেয়ে বেশি পছন্দ করেন।",
              type: "match",
              options: ["a", "b", "c", "d", "e", "f", "0"],
              answer: 2,
              explainBn: "বিজ্ঞাপন `c` (`fit-und-aktiv-hamburg.de`) প্রাপ্তবয়স্ক নতুনদের জন্য রবিবার সকাল ১০:০০–১১:৩০ ছোট দলে সাঁতার শেখায়। তাই `c` সঠিক।",
              grammarMod: 5
            }
          ]
        }
      ]
    }
  ],

  /* =========================================================================
   * 2. HÖREN (4 Teile · 20 Questions total: 5 + 5 + 5 + 5 · maxPlays: 2, 1, 1, 2)
   * ========================================================================= */
  hoeren: [
    {
      teil: 1,
      titleDe: "Teil 1 · Radio- und Telefonansagen",
      titleBn: "অংশ ১ · রেডিও ও ফোনের ঘোষণা (৫টি অডিও · প্রতিটি ২ বার শোনা যাবে)",
      maxPlays: 2,
      instructionBn: "৫টি ছোট ঘোষণা ও ফোনের বার্তা মনোযোগ দিয়ে শুনুন (অফিসিয়াল নিয়ম অনুযায়ী প্রতিটি সর্বোচ্চ ২ বার শোনা যাবে) এবং প্রতিটি প্রশ্নের সঠিক উত্তর (a, b বা c) বাছাই করুন।",
      tracks: [
        {
          id: "A2-H1-T1",
          titleDe: "Ansage 1 · Am Hauptbahnhof",
          titleBn: "ঘোষণা ১ · প্রধান রেলস্টেশনে",
          lines: [
            {
              who: "Ansage",
              de: "Achtung am Gleis vier! Der Intercity 2045 nach Frankfurt Hauptbahnhof, planmäßige Abfahrt 14 Uhr 15, hat heute 15 Minuten Verspätung.",
              bn: "৪ নম্বর প্ল্যাটফর্মে দৃষ্টি আকর্ষণ করছি! ফ্রাঙ্কফুর্ট প্রধান স্টেশনগামী ইন্টারসিটি ২০৪৫, যার নির্ধারিত ছাড়ার সময় ১৪:১৫, আজ ১৫ মিনিট বিলম্বে ছাড়বে।"
            },
            {
              who: "Ansage",
              de: "Bitte beachten Sie die Gleisänderung: Der Zug fährt heute um 14 Uhr 30 nicht von Gleis vier, sondern von Gleis sieben ab. Wir bitten um Entschuldigung.",
              bn: "দয়া করে প্ল্যাটফর্ম পরিবর্তন লক্ষ করুন: ট্রেনটি আজ ১৪:৩০-এ ৪ নম্বর প্ল্যাটফর্ম থেকে নয়, বরং ৭ নম্বর প্ল্যাটফর্ম থেকে ছাড়বে। আমরা আন্তরিকভাবে দুঃখিত।"
            }
          ],
          questions: [
            {
              id: "A2-H1-1",
              promptDe: "Von welchem Gleis fährt der Zug nach Frankfurt heute ab?",
              promptBn: "ফ্রাঙ্কফুর্টগামী ট্রেনটি আজ কোন প্ল্যাটফর্ম থেকে ছাড়বে?",
              type: "mc",
              options: [
                "a) Von Gleis 4.",
                "b) Von Gleis 7.",
                "c) Von Gleis 15."
              ],
              answer: 1,
              explainBn: "ঘোষণায় বলা হয়েছে ট্রেনটি ৪ নম্বর নয়, বরং `Gleis sieben` (৭ নম্বর প্ল্যাটফর্ম) থেকে ছাড়বে; ১৫ ছিল বিলম্বের মিনিট সংখ্যা। তাই (b) সঠিক।",
              grammarMod: 6
            }
          ]
        },
        {
          id: "A2-H1-T2",
          titleDe: "Ansage 2 · Nachricht auf der Mailbox",
          titleBn: "ঘোষণা ২ · ফোনের ভয়েসমেইলে বার্তা",
          lines: [
            {
              who: "Praxis Dr. Keller",
              de: "Guten Tag, Herr Hossain, hier spricht die Zahnarztpraxis Doktor Keller. Sie haben am Dienstag um 10 Uhr einen Termin bei uns.",
              bn: "শুভ দিন জনাব হোসেন, আমি দাঁতের ডাক্তার কেলারের চেম্বার থেকে বলছি। মঙ্গলবার সকাল ১০টায় আমাদের এখানে আপনার একটি অ্যাপয়েন্টমেন্ট আছে।"
            },
            {
              who: "Praxis Dr. Keller",
              de: "Leider ist Doktor Keller krank, und wir müssen den Termin verschieben. Könnten Sie am Donnerstag um 15 Uhr 30 kommen? Bitte rufen Sie uns heute noch vor 17 Uhr zurück. Vielen Dank!",
              bn: "দুঃখিত, ডাক্তার কেলার অসুস্থ এবং আমাদের অ্যাপয়েন্টমেন্টটি পেছাতে হবে। আপনি কি বৃহস্পতিবার বিকেল ১৫:৩০-এ আসতে পারবেন? দয়া করে আজ বিকেল ৫টার আগে আমাদের ফিরতি কল করুন। অনেক ধন্যবাদ!"
            }
          ],
          questions: [
            {
              id: "A2-H1-2",
              promptDe: "Wann schlägt die Praxis den neuen Termin vor?",
              promptBn: "চেম্বার থেকে নতুন অ্যাপয়েন্টমেন্টের কোন সময়টি প্রস্তাব করা হয়েছে?",
              type: "mc",
              options: [
                "a) Am Dienstag um 10:00 Uhr.",
                "b) Heute vor 17:00 Uhr.",
                "c) Am Donnerstag um 15:30 Uhr."
              ],
              answer: 2,
              explainBn: "মঙ্গলবার ১০:০০ ছিল পুরোনো সময়, আর আজ ১৭:০০-এর আগে ফোন করতে বলা হয়েছে। নতুন অ্যাপয়েন্টমেন্টের প্রস্তাব হলো বৃহস্পতিবার ১৫:৩০ („am Donnerstag um 15 Uhr 30“)।",
              grammarMod: 12
            }
          ]
        },
        {
          id: "A2-H1-T3",
          titleDe: "Ansage 3 · Wetterbericht im Radio",
          titleBn: "ঘোষণা ৩ · রেডিওতে আবহাওয়ার খবর",
          lines: [
            {
              who: "Radiosprecher",
              de: "Und jetzt das Wetter für unsere Region: Heute Vormittag bleibt es noch kühl und stark bewölkt bei 14 Grad.",
              bn: "আর এখন আমাদের অঞ্চলের আবহাওয়া: আজ সকালটা ১৪ ডিগ্রি তাপমাত্রায় ঠান্ডা ও ঘন মেঘাচ্ছন্ন থাকবে।"
            },
            {
              who: "Radiosprecher",
              de: "Am Nachmittag kommt aber endlich die Sonne heraus, und es wird angenehm warm mit 21 Grad. Erst morgen früh beginnt es stark zu regnen — vergessen Sie morgen also Ihren Regenschirm nicht!",
              bn: "তবে বিকেলে অবশেষে রোদ উঠবে এবং ২১ ডিগ্রিতে আরামদায়ক উষ্ণতা থাকবে। আগামীকাল সকাল থেকে প্রবল বৃষ্টি শুরু হবে — তাই আগামীকাল ছাতা নিতে ভুলবেন না!"
            }
          ],
          questions: [
            {
              id: "A2-H1-3",
              promptDe: "Wie wird das Wetter heute Nachmittag?",
              promptBn: "আজ বিকেলের আবহাওয়া কেমন হবে?",
              type: "mc",
              options: [
                "a) Sonnig und wärmer.",
                "b) Den ganzen Nachmittag regnerisch.",
                "c) Kühl und stark bewölkt."
              ],
              answer: 0,
              explainBn: "সকালে ঠান্ডা ও মেঘলা থাকবে, আর আগামীকাল বৃষ্টি হবে; কিন্তু আজ বিকেলে রোদ উঠবে ও তাপমাত্রা ২১ ডিগ্রি হবে („kommt die Sonne heraus, und es wird angenehm warm“)।",
              grammarMod: 5
            }
          ]
        },
        {
          id: "A2-H1-T4",
          titleDe: "Ansage 4 · Im Supermarkt",
          titleBn: "ঘোষণা ৪ · সুপারমার্কেটে ঘোষণা",
          lines: [
            {
              who: "Ansage",
              de: "Liebe Kundinnen und Kunden, heute gibt es in unserer Obstabteilung frische Erdbeeren für nur 2 Euro 49, und nicht 3 Euro 99!",
              bn: "প্রিয় ক্রেতাবৃন্দ, আজ আমাদের ফলের বিভাগে ৩ ইউরো ৯৯-এর বদলে মাত্র ২ ইউরো ৪৯-এ তাজা স্ট্রবেরি পাওয়া যাচ্ছে!"
            },
            {
              who: "Ansage",
              de: "Und noch eine wichtige Information: Unsere Bäckerei am Ausgang schließt heute schon um 18 Uhr und nicht wie sonst um 20 Uhr. Der Supermarkt bleibt aber normal bis 21 Uhr geöffnet.",
              bn: "আরও একটি জরুরি তথ্য: বের হওয়ার পথের কাছে আমাদের বেকারি আজ রাত ৮টার বদলে সন্ধ্যা ৬টাতেই বন্ধ হয়ে যাবে। তবে সুপারমার্কেট যথারীতি রাত ৯টা পর্যন্ত খোলা থাকবে।"
            }
          ],
          questions: [
            {
              id: "A2-H1-4",
              promptDe: "Wann schließt die Bäckerei heute?",
              promptBn: "বেকারিটি আজ কখন বন্ধ হবে?",
              type: "mc",
              options: [
                "a) Um 18:00 Uhr.",
                "b) Um 20:00 Uhr.",
                "c) Um 21:00 Uhr."
              ],
              answer: 0,
              explainBn: "সাধারণত বেকারি ২০:০০-এ বন্ধ হয় এবং সুপারমার্কেট ২১:০০ পর্যন্ত খোলা থাকে, কিন্তু আজ বেকারি সন্ধ্যা ১৮:০০-এ বন্ধ হবে („schließt heute schon um 18 Uhr“)।",
              grammarMod: 2
            }
          ]
        },
        {
          id: "A2-H1-T5",
          titleDe: "Ansage 5 · Nachricht von Lena",
          titleBn: "ঘোষণা ৫ · বন্ধু লেনার ভয়েস বার্তা",
          lines: [
            {
              who: "Lena",
              de: "Hallo Rahim, hier ist Lena! Ich bin schon in der Stadt. Wir wollten uns ja eigentlich im Café neben dem Kino treffen, aber dort sind leider alle Tische besetzt.",
              bn: "হ্যালো রহিম, আমি লেনা বলছি! আমি ইতিমধ্যেই শহরে পৌঁছে গেছি। আমাদের তো আসলে সিনেমা হলের পাশের ক্যাফেতে দেখা করার কথা ছিল, কিন্তু সেখানে সব টেবিল ভর্তি।"
            },
            {
              who: "Lena",
              de: "Ich habe unsere beiden Kinokarten schon abgeholt und warte jetzt draußen direkt vor dem Kinoeingang auf dich. Bis gleich!",
              bn: "আমি আমাদের দুজনের সিনেমার টিকিট ইতিমধ্যেই নিয়ে নিয়েছি এবং এখন বাইরে সরাসরি সিনেমা হলের প্রবেশপথের সামনে তোমার জন্য অপেক্ষা করছি। একটু পরেই দেখা হচ্ছে!"
            }
          ],
          questions: [
            {
              id: "A2-H1-5",
              promptDe: "Wo wartet Lena auf Rahim?",
              promptBn: "লেনা রহিমের জন্য কোথায় অপেক্ষা করছে?",
              type: "mc",
              options: [
                "a) Im Café neben dem Kino.",
                "b) Draußen vor dem Kinoeingang.",
                "c) An der Kasse im Kino."
              ],
              answer: 1,
              explainBn: "ক্যাফেতে সব টেবিল ভর্তি থাকায় লেনা এখন বাইরে সিনেমা হলের প্রবেশপথের সামনে অপেক্ষা করছে („warte jetzt draußen direkt vor dem Kinoeingang“)।",
              grammarMod: 3
            }
          ]
        }
      ]
    },
    {
      teil: 2,
      titleDe: "Teil 2 · Längeres Gespräch",
      titleBn: "অংশ ২ · দীর্ঘ কথোপকথন (৫টি প্রশ্ন · সর্বোচ্চ ১ বার শোনা যাবে)",
      maxPlays: 1,
      instructionBn: "দুই রুমমেট জোনাস ও মিনার সপ্তাহের পরিকল্পনার কথোপকথনটি মনোযোগ দিয়ে শুনুন (অফিসিয়াল নিয়মে কেবল ১ বার শোনা যাবে) এবং ৫টি প্রশ্নের উত্তর দিন।",
      tracks: [
        {
          id: "A2-H2-T1",
          titleDe: "Gespräch · Wochenplanung für den Besuch",
          titleBn: "কথোপকথন · অতিথিদের জন্য সপ্তাহের পরিকল্পনা",
          lines: [
            {
              who: "Jonas",
              de: "Hallo Mina! Gut, dass du zu Hause bist. Wir müssen diese Woche gut planen, weil am Samstag meine Eltern zu Besuch kommen.",
              bn: "হ্যালো মিনা! ভালো হয়েছে তুমি বাসায় আছ। এই সপ্তাহটা আমাদের ভালোভাবে পরিকল্পনা করতে হবে, কারণ শনিবার আমার মা-বাবা বেড়াতে আসছেন।"
            },
            {
              who: "Mina",
              de: "Stimmt! Ich habe am Montag leider keine Zeit zum Einkaufen, weil ich bis 19 Uhr in der Berufsschule bin. Aber am Dienstag kann ich in den Supermarkt gehen.",
              bn: "ঠিক বলেছ! সোমবার আমার দুর্ভাগ্যবশত বাজার করার সময় নেই, কারণ সন্ধ্যা ৭টা পর্যন্ত আমি ভোকেশনাল স্কুলে থাকব। তবে মঙ্গলবার আমি সুপারমার্কেটে যেতে পারব।"
            },
            {
              who: "Jonas",
              de: "Super, danke! Dann putze ich am Montagabend die Küche und das Bad. Und wer räumt das Wohnzimmer auf?",
              bn: "দারুণ, ধন্যবাদ! তাহলে সোমবার সন্ধ্যায় আমি রান্নাঘর আর বাথরুম পরিষ্কার করব। আর বসার ঘর কে গোছাবে?"
            },
            {
              who: "Mina",
              de: "Am Mittwoch habe ich frei. Da kann ich das Wohnzimmer aufräumen und frische Blumen auf den Tisch stellen.",
              bn: "বুধবার আমার ছুটি আছে। তখন আমি বসার ঘর গোছাতে পারব এবং টেবিলে তাজা ফুল সাজিয়ে রাখতে পারব।"
            },
            {
              who: "Jonas",
              de: "Das wäre wunderbar! Ich wollte eigentlich am Donnerstag einen Kuchen backen, aber ich habe um 17 Uhr einen Termin beim Arzt.",
              bn: "তা হলে দারুণ হবে! আমি আসলে বৃহস্পতিবার একটা কেক বানাতে চেয়েছিলাম, কিন্তু বিকেল ৫টায় ডাক্তারের সাথে আমার অ্যাপয়েন্টমেন্ট আছে।"
            },
            {
              who: "Mina",
              de: "Kein Problem! Dann kaufe ich am Freitag nach der Arbeit einen frischen Apfelkuchen in der Bäckerei am Bahnhof. Der schmeckt dort am besten!",
              bn: "কোনো সমস্যা নেই! তাহলে শুক্রবার কাজের পর আমি স্টেশনের পাশের বেকারি থেকে তাজা আপেল কেক কিনে আনব। ওখানকার কেক সবচেয়ে মজার!"
            },
            {
              who: "Jonas",
              de: "Perfekt! Und am Donnerstagabend koche ich dann schon eine große Gemüsesuppe für Samstag, oder?",
              bn: "একদম ঠিক! আর বৃহস্পতিবার সন্ধ্যায় আমি তাহলে শনিবারের জন্য বড় এক হাঁড়ি সবজির স্যুপ রান্না করে রাখব, নাকি?"
            },
            {
              who: "Mina",
              de: "Lieber am Freitagabend, dann ist die Suppe am Samstag noch frischer! Am Donnerstag sollst du dich nach dem Arzt ausruhen.",
              bn: "বরং শুক্রবার সন্ধ্যায় কোরো, তাহলে শনিবার স্যুপটা আরও তাজা থাকবে! বৃহস্পতিবার ডাক্তারের পর তোমার বিশ্রাম নেওয়া উচিত।"
            },
            {
              who: "Jonas",
              de: "Du hast recht. Am Samstag kommen meine Eltern um 11 Uhr am Hauptbahnhof an. Ich hole sie mit dem Auto ab.",
              bn: "তুমি ঠিক বলেছ। শনিবার সকাল ১১টায় আমার মা-বাবা প্রধান রেলস্টেশনে পৌঁছাবেন। আমি গাড়ি নিয়ে তাঁদের আনতে যাব।"
            },
            {
              who: "Mina",
              de: "Schön! Ich bleibe dann in der Wohnung, koche Kaffee und decke den Tisch. Sollen wir am Nachmittag mit ihnen in den Stadtpark gehen?",
              bn: "সুন্দর! আমি তাহলে বাসায় থাকব, কফি বানাব আর টেবিল সাজাব। বিকেলে কি তাঁদের নিয়ে সিটি পার্কে যাব?"
            },
            {
              who: "Jonas",
              de: "Wenn das Wetter schön ist, gehen wir gern in den Park. Und wenn es regnet, besuchen wir zusammen das Stadtmuseum.",
              bn: "আবহাওয়া ভালো থাকলে আনন্দের সাথে পার্কে যাব। আর বৃষ্টি হলে সবাই মিলে শহর জাদুঘর দেখতে যাব।"
            },
            {
              who: "Mina",
              de: "Tolle Idee! Ich freue mich schon sehr auf das Wochenende.",
              bn: "চমৎকার বুদ্ধি! সপ্তাহান্তের জন্য আমি এখনই খুব আনন্দিত।"
            }
          ],
          questions: [
            {
              id: "A2-H2-1",
              promptDe: "Warum planen Jonas und Mina diese Woche so genau?",
              promptBn: "জোনাস ও মিনা এই সপ্তাহটি এত খুঁটিনাটিভাবে পরিকল্পনা করছে কেন?",
              type: "mc",
              options: [
                "a) Sie ziehen in eine größere Wohnung um.",
                "b) Jonas' Eltern kommen am Samstag zu Besuch.",
                "c) Mina feiert am Samstag ihren Geburtstag."
              ],
              answer: 1,
              explainBn: "প্রথম সংলাপেই জোনাস বলেছে: „weil am Samstag meine Eltern zu Besuch kommen“ — শনিবার তার মা-বাবা বেড়াতে আসছেন।",
              grammarMod: 1
            },
            {
              id: "A2-H2-2",
              promptDe: "Was macht Mina am Dienstag?",
              promptBn: "মিনা মঙ্গলবার কী করবে?",
              type: "mc",
              options: [
                "a) Sie geht in den Supermarkt einkaufen.",
                "b) Sie räumt das Wohnzimmer auf.",
                "c) Sie putzt die Küche und das Bad."
              ],
              answer: 0,
              explainBn: "দ্বিতীয় লাইনে মিনা বলেছে: „Aber am Dienstag kann ich in den Supermarkt gehen.“ (বসার ঘর বুধবার গোছাবে, আর রান্নাঘর-বাথরুম জোনাস সোমবার পরিষ্কার করবে)।",
              grammarMod: 2
            },
            {
              id: "A2-H2-3",
              promptDe: "Warum backt Jonas am Donnerstag keinen Kuchen?",
              promptBn: "জোনাস বৃহস্পতিবার কেক বানাবে না কেন?",
              type: "mc",
              options: [
                "a) Er muss bis 19 Uhr arbeiten.",
                "b) Er hat kein Mehl und keine Äpfel.",
                "c) Er hat um 17 Uhr einen Termin beim Arzt."
              ],
              answer: 2,
              explainBn: "জোনাস বলেছে: „Ich wollte eigentlich am Donnerstag einen Kuchen backen, aber ich habe um 17 Uhr einen Termin beim Arzt.“",
              grammarMod: 3
            },
            {
              id: "A2-H2-4",
              promptDe: "Woher bekommen sie den Kuchen für Samstag?",
              promptBn: "শনিবারের কেকটি তাঁরা কোথা থেকে পাবে?",
              type: "mc",
              options: [
                "a) Mina backt ihn am Mittwoch selbst.",
                "b) Mina kauft ihn am Freitag in der Bäckerei.",
                "c) Jonas' Eltern bringen ihn aus ihrer Stadt mit."
              ],
              answer: 1,
              explainBn: "মিনা বলেছে: „Dann kaufe ich am Freitag nach der Arbeit einen frischen Apfelkuchen in der Bäckerei am Bahnhof.“ — শুক্রবার বেকারি থেকে কিনবে।",
              grammarMod: 5
            },
            {
              id: "A2-H2-5",
              promptDe: "Was machen sie am Samstagnachmittag, wenn es regnet?",
              promptBn: "শনিবার বিকেলে বৃষ্টি হলে তাঁরা কী করবে?",
              type: "mc",
              options: [
                "a) Sie besuchen zusammen das Stadtmuseum.",
                "b) Sie gehen auch bei Regen in den Stadtpark.",
                "c) Sie fahren mit dem Auto zum Hauptbahnhof."
              ],
              answer: 0,
              explainBn: "শেষের দিকের `wenn`-বাক্যে জোনাস বলেছে: „Und wenn es regnet, besuchen wir zusammen das Stadtmuseum.“ — বৃষ্টি হলে শহর জাদুঘরে যাবে।",
              grammarMod: 6
            }
          ]
        }
      ]
    },
    {
      teil: 3,
      titleDe: "Teil 3 · Kurze Alltagsgespräche",
      titleBn: "অংশ ৩ · দৈনন্দিন ছোট কথোপকথন (৫টি সংলাপ · প্রতিটি ১ বার শোনা যাবে)",
      maxPlays: 1,
      instructionBn: "৫টি ছোট দৈনন্দিন কথোপকথন শুনুন (অফিসিয়াল নিয়ম অনুযায়ী প্রতিটি কেবল ১ বার শোনা যাবে) এবং প্রতিটি প্রশ্নের সঠিক উত্তর বাছাই করুন।",
      tracks: [
        {
          id: "A2-H3-T1",
          titleDe: "Gespräch 1 · Im Bekleidungsgeschäft",
          titleBn: "সংলাপ ১ · পোশাকের দোকানে",
          lines: [
            {
              who: "Mann",
              de: "Entschuldigung, ich habe gestern dieses blaue Hemd in Größe M gekauft, aber es ist leider zu eng. Haben Sie es in Größe L?",
              bn: "মাফ করবেন, গতকাল আমি এম সাইজের এই নীল শার্টটি কিনেছি, কিন্তু এটি বেশ টাইট হচ্ছে। আপনাদের কাছে কি এল সাইজ আছে?"
            },
            {
              who: "Verkäuferin",
              de: "Einen Moment, ich schaue nach. In Blau haben wir Größe L leider nicht mehr. Ich habe noch Grün und Weiß in Größe L.",
              bn: "এক মুহূর্ত, আমি দেখে বলছি। নীল রঙে এল সাইজ আর নেই। এল সাইজে আমার কাছে সবুজ আর সাদা আছে।"
            },
            {
              who: "Mann",
              de: "Grün gefällt mir nicht so gut. Aber das weiße Hemd passt perfekt für mein Praktikum. Kann ich das weiße nehmen?",
              bn: "সবুজ আমার তেমন পছন্দ নয়। তবে সাদা শার্টটি আমার ইন্টার্নশিপের জন্য একদম মানানসই। আমি কি সাদাটি নিতে পারি?"
            },
            {
              who: "Verkäuferin",
              de: "Natürlich, der Preis ist genau gleich. Hier ist Ihr weißes Hemd!",
              bn: "অবশ্যই, দাম একদম একই। এই নিন আপনার সাদা শার্ট!"
            }
          ],
          questions: [
            {
              id: "A2-H3-1",
              promptDe: "Welches Hemd nimmt der Mann am Ende mit?",
              promptBn: "লোকটি শেষ পর্যন্ত কোন শার্টটি নেয়?",
              type: "mc",
              options: [
                "a) Ein blaues Hemd in Größe L.",
                "b) Ein grünes Hemd in Größe L.",
                "c) Ein weißes Hemd in Größe L."
              ],
              answer: 2,
              explainBn: "নীল রঙে L শেষ হয়ে গেছে, সবুজ পছন্দ হয়নি; তাই লোকটি সাদা এল সাইজের শার্টটি নিয়েছে („Kann ich das weiße nehmen?“)।",
              grammarMod: 7
            }
          ]
        },
        {
          id: "A2-H3-T2",
          titleDe: "Gespräch 2 · Mittagspause im Betrieb",
          titleBn: "সংলাপ ২ · অফিসে দুপুরের বিরতি",
          lines: [
            {
              who: "Kollege",
              de: "Hey Amina, es ist schon 12 Uhr 30! Sollen wir heute bei dem Italiener um die Ecke Pizza essen?",
              bn: "এই আমিনা, এখনই ১২:৩০ বেজে গেছে! আজ কি মোড়ের ইতালীয় রেস্তোরাঁয় পিৎজা খাব?"
            },
            {
              who: "Amina",
              de: "Oh, ich habe gestern Abend schon Pizza gegessen. Heute möchte ich lieber etwas Warmes und Leichtes essen, vielleicht eine Suppe.",
              bn: "ওহ, আমি গতকাল সন্ধ্যাতেই পিৎজা খেয়েছি। আজ বরং গরম আর হালকা কিছু খেতে চাই, হয়তো কোনো স্যুপ।"
            },
            {
              who: "Kollege",
              de: "In unserer Kantine gibt es heute frische Linsensuppe mit Brot für nur vier Euro. Und sie ist viel günstiger als im Restaurant!",
              bn: "আমাদের ক্যান্টিনে আজ রুটিসহ তাজা ডালের স্যুপ আছে মাত্র চার ইউরোয়। আর রেস্তোরাঁর চেয়ে অনেক সাশ্রয়ী!"
            },
            {
              who: "Amina",
              de: "Perfekt! Dann gehen wir sofort in die Kantine.",
              bn: "দারুণ! তাহলে চলো এখনই ক্যান্টিনে যাই।"
            }
          ],
          questions: [
            {
              id: "A2-H3-2",
              promptDe: "Was essen die Kollegen heute zu Mittag?",
              promptBn: "সহকর্মীরা আজ দুপুরে কী খাবে?",
              type: "mc",
              options: [
                "a) Pizza beim Italiener.",
                "b) Linsensuppe mit Brot in der Kantine.",
                "c) Nur einen kalten Salat."
              ],
              answer: 1,
              explainBn: "আমিনা গতকালই পিৎজা খেয়েছে, তাই তারা ক্যান্টিনে চার ইউরোর তাজা ডালের স্যুপ ও রুটি (`Linsensuppe mit Brot`) খেতে যাচ্ছে।",
              grammarMod: 5
            }
          ]
        },
        {
          id: "A2-H3-T3",
          titleDe: "Gespräch 3 · In der Apotheke",
          titleBn: "সংলাপ ৩ · ফার্মেসিতে",
          lines: [
            {
              who: "Frau",
              de: "Guten Tag! Ich habe mich erkältet und habe seit gestern starken Husten. Können Sie mir etwas empfehlen?",
              bn: "শুভ দিন! আমার ঠান্ডা লেগেছে এবং গতকাল থেকে বেশ কাশি হচ্ছে। আপনি কি আমাকে কিছু পরামর্শ দিতে পারেন?"
            },
            {
              who: "Apotheker",
              de: "Ja, dieser pflanzliche Hustensaft hilft sehr gut. Sie sollen ihn zweimal täglich einnehmen — morgens und abends nach dem Essen.",
              bn: "হ্যাঁ, এই ভেষজ কাশির সিরাপটি খুব ভালো কাজ করে। খাবারের পর দিনে দুইবার — সকাল ও সন্ধ্যায় — এটি সেবন করবেন।"
            },
            {
              who: "Frau",
              de: "Gut, zweimal am Tag nach dem Essen. Und darf ich morgen arbeiten gehen?",
              bn: "ঠিক আছে, খাবারের পর দিনে দুইবার। আর আমি কি আগামীকাল কাজে যেতে পারব?"
            },
            {
              who: "Apotheker",
              de: "Wenn Sie kein Fieber haben, ja. Aber trinken Sie viel warmen Tee und ruhen Sie sich abends gut aus.",
              bn: "আপনার জ্বর না থাকলে পারবেন। তবে প্রচুর গরম চা পান করবেন এবং সন্ধ্যায় ভালো করে বিশ্রাম নেবেন।"
            }
          ],
          questions: [
            {
              id: "A2-H3-3",
              promptDe: "Wie soll die Frau den Hustensaft einnehmen?",
              promptBn: "মহিলাটির কাশির সিরাপ কীভাবে খাওয়া উচিত?",
              type: "mc",
              options: [
                "a) Zweimal am Tag nach dem Essen.",
                "b) Dreimal am Tag vor dem Essen.",
                "c) Einmal abends mit kaltem Wasser."
              ],
              answer: 0,
              explainBn: "ফার্মাসিস্ট `sollen` দিয়ে স্পষ্ট নির্দেশ দিয়েছেন: „Sie sollen ihn zweimal täglich einnehmen — morgens und abends nach dem Essen.“",
              grammarMod: 4
            }
          ]
        },
        {
          id: "A2-H3-T4",
          titleDe: "Gespräch 4 · Am Fahrkartenschalter",
          titleBn: "সংলাপ ৪ · ট্রেনের টিকিট কাউন্টারে",
          lines: [
            {
              who: "Reisender",
              de: "Guten Morgen! Ich möchte heute nach Bremen fahren und abends wieder zurückkommen. Was kostet eine Fahrkarte?",
              bn: "শুভ সকাল! আমি আজ ব্রেমেনে যেতে চাই এবং সন্ধ্যায় আবার ফিরে আসতে চাই। টিকিটের দাম কত?"
            },
            {
              who: "Mitarbeiterin",
              de: "Eine einfache Fahrt kostet 29 Euro — hin und zurück also 58 Euro. Aber für Sie habe ich einen besseren Tipp: das Niedersachsen-Tagesticket.",
              bn: "একমুখী ভাড়া ২৯ ইউরো — অর্থাৎ যাওয়া-আসা ৫৮ ইউরো। তবে আপনার জন্য আরও ভালো পরামর্শ আছে: নিডারজাক্সেন ডে-টিকিট।"
            },
            {
              who: "Reisender",
              de: "Wie viel kostet das Tagesticket? Und gilt es auch für die Rückfahrt?",
              bn: "ডে-টিকিটের দাম কত? আর এটি দিয়ে কি ফেরার যাত্রাও করা যাবে?"
            },
            {
              who: "Mitarbeiterin",
              de: "Es kostet nur 26 Euro für den ganzen Tag, hin und zurück in allen Regionalzügen. — Super, dann nehme ich das Tagesticket!",
              bn: "সব আঞ্চলিক ট্রেনে সারা দিনের যাওয়া-আসাসহ মাত্র ২৬ ইউরো। — দারুণ, তাহলে আমি ডে-টিকিটটাই নিচ্ছি!"
            }
          ],
          questions: [
            {
              id: "A2-H3-4",
              promptDe: "Welches Ticket kauft der Mann?",
              promptBn: "লোকটি কোন টিকিটটি কিনল?",
              type: "mc",
              options: [
                "a) Eine einfache Fahrkarte für 29 Euro.",
                "b) Ein Tagesticket für 26 Euro.",
                "c) Zwei Einzelfahrkarten für 58 Euro."
              ],
              answer: 1,
              explainBn: "একমুখী টিকিটের চেয়ে ২৬ ইউরোর ডে-টিকিটে পুরো দিনের যাওয়া-আসা অনেক সাশ্রয়ী হওয়ায় লোকটি `Tagesticket für 26 Euro` কিনল।",
              grammarMod: 8
            }
          ]
        },
        {
          id: "A2-H3-T5",
          titleDe: "Gespräch 5 · Bei der Bank",
          titleBn: "সংলাপ ৫ · ব্যাংকে",
          lines: [
            {
              who: "Auszubildende",
              de: "Guten Tag! Ich fange nächste Woche meine Ausbildung an und möchte ein Girokonto eröffnen.",
              bn: "শুভ দিন! আমি আগামী সপ্তাহে আমার আউসবিল্ডুং শুরু করছি এবং একটি জিরো-অ্যাকাউন্ট খুলতে চাই।"
            },
            {
              who: "Bankberater",
              de: "Sehr gern! Dafür werden Ihr Reisepass, Ihr Ausbildungsvertrag und Ihre Meldebescheinigung geprüft. Haben Sie alles dabei?",
              bn: "অবশ্যই! এর জন্য আপনার পাসপোর্ট, আউসবিল্ডুং চুক্তিপত্র এবং ঠিকানা নিবন্ধন সনদ (Meldebescheinigung) যাচাই করা হয়। আপনার কাছে কি সব আছে?"
            },
            {
              who: "Auszubildende",
              de: "Oh nein! Den Reisepass und den Ausbildungsvertrag habe ich hier, aber die Meldebescheinigung liegt noch zu Hause auf dem Schreibtisch.",
              bn: "ওহ না! পাসপোর্ট আর আউসবিল্ডুং চুক্তিপত্র আমার সাথে আছে, কিন্তু মেল্ডেবেশাইনিগুং বাসায় পড়ার টেবিলে রয়ে গেছে।"
            },
            {
              who: "Bankberater",
              de: "Kein Problem! Wir füllen heute schon das Formular aus, und Sie bringen die Meldebescheinigung einfach morgen früh ohne neuen Termin vorbei.",
              bn: "কোনো সমস্যা নেই! আমরা আজই ফর্মটি পূরণ করে রাখি, আর আপনি আগামীকাল সকালে নতুন অ্যাপয়েন্টমেন্ট ছাড়াই মেল্ডেবেশাইনিগুংটি নিয়ে আসবেন।"
            }
          ],
          questions: [
            {
              id: "A2-H3-5",
              promptDe: "Welches Dokument hat die Frau heute vergessen?",
              promptBn: "মেয়েটি আজ কোন কাগজটি ভুলে বাসায় রেখে এসেছে?",
              type: "mc",
              options: [
                "a) Ihren Reisepass.",
                "b) Ihren Ausbildungsvertrag.",
                "c) Ihre Meldebescheinigung."
              ],
              answer: 2,
              explainBn: "তার সাথে পাসপোর্ট ও চুক্তিপত্র আছে, কিন্তু `Meldebescheinigung` বাসার টেবিলে রয়ে গেছে („liegt noch zu Hause auf dem Schreibtisch“)।",
              grammarMod: 10
            }
          ]
        }
      ]
    },
    {
      teil: 4,
      titleDe: "Teil 4 · Interview im Radio",
      titleBn: "অংশ ৪ · রেডিও সাক্ষাৎকার (৫টি Ja/Nein প্রশ্ন · ২ বার শোনা যাবে)",
      maxPlays: 2,
      instructionBn: "রেডিও সাক্ষাৎকারটি মনোযোগ দিয়ে শুনুন (অফিসিয়াল নিয়মে সর্বোচ্চ ২ বার শোনা যাবে) এবং প্রতিটি প্রশ্নের জন্য সঠিক উত্তর `Ja` অথবা `Nein` বাছাই করুন।",
      tracks: [
        {
          id: "A2-H4-T1",
          titleDe: "Radiointerview · Ausbildung und Alltag in Köln",
          titleBn: "রেডিও সাক্ষাৎকার · কোলন শহরে আউসবিল্ডুং ও দৈনন্দিন জীবন",
          lines: [
            {
              who: "Moderatorin",
              de: "Herzlich willkommen in unserer Sendung „Jung im Beruf“! Heute ist Samir bei uns im Studio. Hallo Samir! Seit wann wohnst du schon in Köln?",
              bn: "আমাদের „পেশায় তারুণ্য“ অনুষ্ঠানে স্বাগতম! আজ আমাদের স্টুডিওতে অতিথি হিসেবে আছেন সামির। হ্যালো সামির! তুমি কতদিন ধরে কোলনে থাকছ?"
            },
            {
              who: "Samir",
              de: "Hallo! Ich wohne seit anderthalb Jahren in Köln. Am Anfang war vieles neu für mich, aber jetzt gefällt mir die Stadt sehr gut.",
              bn: "হ্যালো! আমি দেড় বছর ধরে কোলনে থাকছি। শুরুতে অনেক কিছু আমার কাছে নতুন ছিল, কিন্তু এখন শহরটা আমার খুব ভালো লাগে।"
            },
            {
              who: "Moderatorin",
              de: "Und was machst du hier genau? Studierst du Informatik an der Universität?",
              bn: "আর তুমি এখানে ঠিক কী করছ? বিশ্ববিদ্যালয়ে কি ইনফরমেটিক্স পড়ছ?"
            },
            {
              who: "Samir",
              de: "Nein, ich mache eine Ausbildung als Fachinformatiker in einer mittelgroßen Firma. Drei Tage pro Woche arbeite ich im Betrieb und zwei Tage gehe ich in die Berufsschule.",
              bn: "না, আমি মাঝারি আকারের একটি কোম্পানিতে ফাখইনফরমেটিকার হিসেবে আউসবিল্ডুং করছি। সপ্তাহে তিন দিন কোম্পানিতে কাজ করি এবং দুই দিন ভোকেশনাল স্কুলে যাই।"
            },
            {
              who: "Moderatorin",
              de: "Das klingt super! Musstest du schon vor deiner Reise nach Deutschland Deutsch lernen?",
              bn: "শুনতে দারুণ লাগছে! জার্মানিতে আসার আগেই কি তোমাকে জার্মান শিখতে হয়েছিল?"
            },
            {
              who: "Samir",
              de: "Ja, ich habe in Dhaka ein ganzes Jahr lang einen Deutschkurs besucht. Als ich hier angekommen bin, konnte ich schon gut lesen, aber beim Sprechen war ich noch etwas nervös.",
              bn: "হ্যাঁ, আমি ঢাকায় পুরো এক বছর একটি জার্মান কোর্স করেছি। আমি যখন এখানে পৌঁছেছিলাম, তখন ভালো পড়তে পারতাম, তবে কথা বলার সময় কিছুটা নার্ভাস লাগতো।"
            },
            {
              who: "Moderatorin",
              de: "Und wie hast du dein Deutsch im Alltag verbessert? Hast du jeden Abend allein mit dem Lehrbuch gelernt?",
              bn: "আর দৈনন্দিন জীবনে তোমার জার্মান কীভাবে আরও ভালো করলে? প্রতি সন্ধ্যায় কি একা পাঠ্যবই নিয়ে পড়েছ?"
            },
            {
              who: "Samir",
              de: "Nein, nicht allein mit dem Buch! Ich spiele zweimal pro Woche Fußball in einem Sportverein. Dort rede ich viel mit meinen Mitspielern, und das hilft mir wirklich sehr.",
              bn: "না, একা বই দিয়ে নয়! আমি সপ্তাহে দুইবার একটি স্পোর্টস ক্লাবে ফুটবল খেলি। সেখানে সতীর্থদের সাথে অনেক কথা বলি, আর তা আমাকে দারুণ সাহায্য করে।"
            },
            {
              who: "Moderatorin",
              de: "Kochst du auch jeden Tag selbst für die Arbeit, oder isst du mittags in der Firma?",
              bn: "তুমি কি কাজের জন্য প্রতিদিন নিজেই রান্না করো, নাকি দুপুরে কোম্পানিতে খাও?"
            },
            {
              who: "Samir",
              de: "Unter der Woche esse ich mittags meistens in der Kantine, weil es schneller geht. Aber am Wochenende koche ich am liebsten selbst scharfes Curry für meine Freunde.",
              bn: "সপ্তাহের কাজের দিনগুলোতে দুপুরে বেশিরভাগ সময় ক্যান্টিনে খাই, কারণ এতে সময় বাঁচে। তবে সপ্তাহান্তে আমি বন্ধুদের জন্য নিজে ঝাল কারি রান্না করতে সবচেয়ে বেশি ভালোবাসি।"
            },
            {
              who: "Moderatorin",
              de: "Eine letzte Frage: Was sind deine Pläne für die Zukunft, wenn deine Ausbildung fertig ist?",
              bn: "একটি শেষ প্রশ্ন: তোমার আউসবিল্ডুং শেষ হয়ে গেলে ভবিষ্যতের পরিকল্পনা কী?"
            },
            {
              who: "Samir",
              de: "Ich würde gern noch ein paar Jahre in derselben Firma weiterarbeiten, um noch mehr Erfahrung zu sammeln. Vielen Dank für das nette Gespräch!",
              bn: "আরও অভিজ্ঞতা অর্জনের জন্য আমি একই কোম্পানিতে আরও কয়েক বছর কাজ চালিয়ে যেতে চাই। চমৎকার আলোচনার জন্য অনেক ধন্যবাদ!"
            }
          ],
          questions: [
            {
              id: "A2-H4-1",
              promptDe: "Studiert Samir Informatik an der Universität in Köln?",
              promptBn: "সামির কি কোলন বিশ্ববিদ্যালয়ে ইনফরমেটিক্স পড়ছে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 1,
              explainBn: "সামির স্পষ্ট বলেছে: „Nein, ich mache eine Ausbildung als Fachinformatiker“ — সে বিশ্ববিদ্যালয়ে নয়, বরং আউসবিল্ডুং করছে। তাই উত্তর `Nein`।",
              grammarMod: 1
            },
            {
              id: "A2-H4-2",
              promptDe: "Hat Samir schon vor seiner Ankunft in Deutschland einen Deutschkurs gemacht?",
              promptBn: "জার্মানিতে পৌঁছানোর আগেই কি সামির জার্মান কোর্স করেছে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 0,
              explainBn: "সামির জানিয়েছে: „Ja, ich habe in Dhaka ein ganzes Jahr lang einen Deutschkurs besucht.“ — ঢাকায় এক বছর কোর্স করেছে। তাই উত্তর `Ja`।",
              grammarMod: 11
            },
            {
              id: "A2-H4-3",
              promptDe: "Hilft der Fußballverein Samir beim Deutschsprechen?",
              promptBn: "ফুটবল ক্লাবটি কি সামিরকে জার্মান বলতে সাহায্য করে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 0,
              explainBn: "সামির বলেছে, স্পোর্টস ক্লাবে সতীর্থদের সাথে কথা বলা তাকে অনেক সাহায্য করে („und das hilft mir wirklich sehr“)। তাই উত্তর `Ja`।",
              grammarMod: 9
            },
            {
              id: "A2-H4-4",
              promptDe: "Kocht Samir jeden Mittag selbst für die Arbeit?",
              promptBn: "সামির কি প্রতিদিন দুপুরের কাজের জন্য নিজেই রান্না করে?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 1,
              explainBn: "কাজের দিনগুলোতে দুপুরে সে সাধারণত ক্যান্টিনে খায় („Unter der Woche esse ich mittags meistens in der Kantine“), শুধু সপ্তাহান্তে নিজে রান্না করে। তাই উত্তর `Nein`।",
              grammarMod: 5
            },
            {
              id: "A2-H4-5",
              promptDe: "Möchte Samir nach der Ausbildung in seiner jetzigen Firma weiterarbeiten?",
              promptBn: "আউসবিল্ডুং শেষ হওয়ার পরও কি সামির তার বর্তমান কোম্পানিতে কাজ করতে চায়?",
              type: "jn",
              options: ["Ja", "Nein"],
              answer: 0,
              explainBn: "শেষ উত্তরে সামির `würde gern` ও `um ... zu` ব্যবহার করে বলেছে: „Ich würde gern noch ein paar Jahre in derselben Firma weiterarbeiten, um noch mehr Erfahrung zu sammeln.“ তাই উত্তর `Ja`।",
              grammarMod: 12
            }
          ]
        }
      ]
    }
  ],

  /* =========================================================================
   * 3. SCHREIBEN (2 Teile · 4 Tasks total: 2 × Teil 1 SMS + 2 × Teil 2 E-Mail)
   * ========================================================================= */
  schreiben: [
    {
      id: "A2-S1-A",
      teil: 1,
      mode: "text",
      titleDe: "Teil 1 · SMS an Freunde (Set 1: Verspätung)",
      titleBn: "অংশ ১ · বন্ধুকে SMS (সেট ১: দেরি হওয়ার বার্তা)",
      recommendedMin: 12,
      scenarioDe: "Sie möchten sich um 17:00 Uhr mit Ihrem Freund Tim im Café treffen. Aber Ihre S-Bahn hat 20 Minuten Verspätung. Schreiben Sie eine SMS an Tim (20–35 Wörter).",
      scenarioBn: "আপনার বন্ধু টিমের সাথে বিকেল ৫:০০টায় ক্যাফেতে দেখা করার কথা। কিন্তু আপনার এস-বান ট্রেন ২০ মিনিট দেরিতে চলছে। টিমকে ২০–৩৫ শব্দের একটি SMS লিখুন।",
      targetWords: [20, 35],
      excludeGreetingNote: false,
      leitpunkte: [
        {
          de: "Entschuldigen Sie sich für die Verspätung.",
          bn: "দেরির জন্য দুঃখ প্রকাশ করুন।"
        },
        {
          de: "Schreiben Sie, warum Sie zu spät kommen.",
          bn: "কেন দেরি হচ্ছে তার কারণ লিখুন।"
        },
        {
          de: "Sagen Sie, wann Sie genau da sind oder was Tim machen soll.",
          bn: "ঠিক কখন পৌঁছাবেন অথবা টিম কী করতে পারে তা লিখুন।"
        }
      ],
      redemittel: [
        { de: "Hallo Tim, es tut mir sehr leid!", bn: "হ্যালো টিম, আমি খুবই দুঃখিত!" },
        { de: "Ich komme leider etwas später, weil …", bn: "দুঃখিত, আমার একটু দেরি হচ্ছে, কারণ …" },
        { de: "Meine S-Bahn hat 20 Minuten Verspätung.", bn: "আমার এস-বান ২০ মিনিট দেরিতে চলছে।" },
        { de: "Ich bin um 17:20 Uhr im Café.", bn: "আমি ১৭:২০-এ ক্যাফেতে পৌঁছাব।" },
        { de: "Du kannst schon einen Kaffee bestellen.", bn: "তুমি ইতিমধ্যেই একটি কফি অর্ডার করতে পারো।" },
        { de: "Bis gleich!", bn: "একটু পরেই দেখা হচ্ছে!" }
      ],
      modelDe: "Hallo Tim, es tut mir leid, aber ich komme heute etwas später, weil meine S-Bahn 20 Minuten Verspätung hat. Ich bin um 17:20 Uhr da. Bestell gern schon einen Kaffee! Bis gleich!",
      modelBn: "হ্যালো টিম, আমি দুঃখিত, কিন্তু আজ আমার একটু দেরি হচ্ছে, কারণ আমার এস-বান ২০ মিনিট দেরিতে চলছে। আমি ১৭:২০-এ পৌঁছে যাব। তুমি চাইলে আগে থেকেই কফি অর্ডার কোরো! একটু পরেই দেখা হচ্ছে!",
      grammarMods: [1, 2, 6]
    },
    {
      id: "A2-S1-B",
      teil: 1,
      mode: "text",
      titleDe: "Teil 1 · SMS an Freunde (Set 2: Umzug)",
      titleBn: "অংশ ১ · বন্ধুকে SMS (সেট ২: বাসা বদলে সাহায্য)",
      recommendedMin: 12,
      scenarioDe: "Ihre Freundin Clara zieht am Samstag in eine neue Wohnung um. Sie hat Sie gefragt, ob Sie ihr helfen können. Schreiben Sie eine SMS an Clara (20–35 Wörter).",
      scenarioBn: "আপনার বন্ধু ক্লারা শনিবার নতুন বাসায় উঠছে। সে আপনাকে জিজ্ঞেস করেছে আপনি তাকে সাহায্য করতে পারবেন কি না। ক্লারাকে ২০–৩৫ শব্দের একটি SMS লিখুন।",
      targetWords: [20, 35],
      excludeGreetingNote: false,
      leitpunkte: [
        {
          de: "Sagen Sie, ob Sie am Samstag helfen können.",
          bn: "শনিবার সাহায্য করতে পারবেন কি না তা জানান।"
        },
        {
          de: "Schreiben Sie, wann Sie kommen und was Sie mitbringen können.",
          bn: "কখন আসবেন এবং কী আনতে পারবেন তা লিখুন।"
        },
        {
          de: "Stellen Sie eine Frage zur neuen Wohnung oder zum Weg.",
          bn: "নতুন বাসা বা রাস্তা নিয়ে একটি প্রশ্ন করুন।"
        }
      ],
      redemittel: [
        { de: "Liebe Clara, ich helfe dir sehr gern!", bn: "প্রিয় ক্লারা, আমি তোমাকে খুব আনন্দের সাথে সাহায্য করব!" },
        { de: "Ich habe am Samstag ab 10 Uhr Zeit.", bn: "শনিবার সকাল ১০টা থেকে আমার সময় আছে।" },
        { de: "Ich kann Werkzeug und Getränke mitbringen.", bn: "আমি যন্ত্রপাতি ও পানীয় নিয়ে আসতে পারি।" },
        { de: "Kannst du mir bitte die neue Adresse schicken?", bn: "তুমি কি দয়া করে নতুন ঠিকানাটা পাঠাতে পারবে?" },
        { de: "In welchem Stock ist die Wohnung?", bn: "বাসাটি কত তলায়?" },
        { de: "Bis Samstag!", bn: "শনিবার দেখা হচ্ছে!" }
      ],
      modelDe: "Liebe Clara, ich helfe dir am Samstag sehr gern beim Umzug! Ich komme um 10 Uhr und bringe Werkzeug und Wasser mit. Kannst du mir noch deine neue Adresse schicken? Bis Samstag!",
      modelBn: "প্রিয় ক্লারা, শনিবার বাসা বদলাতে আমি তোমাকে খুব আনন্দের সাথে সাহায্য করব! আমি সকাল ১০টায় আসব এবং যন্ত্রপাতি ও পানি নিয়ে আসব। তুমি কি আমাকে তোমার নতুন ঠিকানাটা পাঠাতে পারবে? শনিবার দেখা হচ্ছে!",
      grammarMods: [2, 4, 9]
    },
    {
      id: "A2-S2-A",
      teil: 2,
      mode: "text",
      titleDe: "Teil 2 · Halbformelle E-Mail (Set 1: Team-Essen)",
      titleBn: "অংশ ২ · আধা-আনুষ্ঠানিক ইমেইল (সেট ১: অফিসের ডিনারে আমন্ত্রণ)",
      recommendedMin: 18,
      scenarioDe: "Ihre Chefin, Frau Weber, hat das ganze Team am Freitagabend um 19:00 Uhr zu einem Essen im Restaurant „Altstadt“ eingeladen. Schreiben Sie eine E-Mail an Frau Weber (30–45 Wörter).",
      scenarioBn: "আপনার বস মিসেস ভেবার শুক্রবার সন্ধ্যা ৭:০০টায় „আল্টস্টাট“ রেস্তোরাঁয় পুরো দলকে রাতের খাবারের দাওয়াত দিয়েছেন। মিসেস ভেবারকে ৩০–৪৫ শব্দের একটি ইমেইল লিখুন।",
      targetWords: [30, 45],
      excludeGreetingNote: false,
      leitpunkte: [
        {
          de: "Bedanken Sie sich für die Einladung und sagen Sie, dass Sie kommen.",
          bn: "আমন্ত্রণের জন্য ধন্যবাদ জানান এবং বলুন যে আপনি আসবেন।"
        },
        {
          de: "Schreiben Sie, was Sie gern essen (z. B. kein Fleisch / vegetarisch).",
          bn: "আপনি কী খেতে পছন্দ করেন (যেমন মাংস খান না / নিরামিষ) তা লিখুন।"
        },
        {
          de: "Fragen Sie nach dem Weg oder nach einer Mitfahrgelegenheit.",
          bn: "রাস্তা অথবা কারও সাথে গাড়িতে যাওয়ার সুযোগ আছে কি না জিজ্ঞেস করুন।"
        }
      ],
      redemittel: [
        { de: "Sehr geehrte Frau Weber,", bn: "শ্রদ্ধেয় মিসেস ভেবার," },
        { de: "vielen Dank für die freundliche Einladung!", bn: "সদয় আমন্ত্রণের জন্য অনেক ধন্যবাদ!" },
        { de: "Ich komme am Freitagabend sehr gern mit.", bn: "শুক্রবার সন্ধ্যায় আমি খুব আনন্দের সাথে আসব।" },
        { de: "Ich esse kein Fleisch, aber Fisch und Gemüse schmecken mir sehr gut.", bn: "আমি মাংস খাই না, তবে মাছ আর সবজি আমার খুব ভালো লাগে।" },
        { de: "Könnten Sie mir bitte sagen, wie ich mit dem Bus zum Restaurant komme?", bn: "দয়া করে বলতে পারবেন বাসে করে কীভাবে রেস্তোরাঁয় যাওয়া যায়?" },
        { de: "Mit freundlichen Grüßen", bn: "শুভেচ্ছান্তে (আনুষ্ঠানিক)" }
      ],
      modelDe: "Sehr geehrte Frau Weber,\n\nvielen Dank für die nette Einladung! Ich komme am Freitag um 19 Uhr sehr gern mit. Ich esse am liebsten vegetarisch oder Fisch. Könnten Sie mir sagen, ob ein Bus zum Restaurant fährt?\n\nMit freundlichen Grüßen\nRahim Ahmed",
      modelBn: "শ্রদ্ধেয় মিসেস ভেবার,\n\nসুন্দর আমন্ত্রণের জন্য অনেক ধন্যবাদ! আমি শুক্রবার সন্ধ্যা ৭টায় খুব আনন্দের সাথে আসব। আমি নিরামিষ অথবা মাছ খেতে সবচেয়ে বেশি পছন্দ করি। দয়া করে বলতে পারবেন রেস্তোরাঁয় কোনো বাস যায় কি না?\n\nশুভেচ্ছান্তে,\nরহিম আহমেদ",
      grammarMods: [3, 5, 9]
    },
    {
      id: "A2-S2-B",
      teil: 2,
      mode: "text",
      titleDe: "Teil 2 · Halbformelle E-Mail (Set 2: Termin absagen)",
      titleBn: "অংশ ২ · আধা-আনুষ্ঠানিক ইমেইল (সেট ২: অসুস্থতার কারণে অ্যাপয়েন্টমেন্ট পরিবর্তন)",
      recommendedMin: 18,
      scenarioDe: "Sie haben morgen um 10:00 Uhr ein wichtiges Gespräch mit Ihrem Ausbilder, Herrn Berger. Aber Sie haben sich stark erkältet und müssen zu Hause bleiben. Schreiben Sie eine E-Mail an Herrn Berger (30–45 Wörter).",
      scenarioBn: "আগামীকাল সকাল ১০:০০টায় আপনার প্রশিক্ষক জনাব বের্গারের সাথে একটি গুরুত্বপূর্ণ মিটিং আছে। কিন্তু আপনার বেশ ঠান্ডা লেগেছে এবং বাসায় থাকতে হবে। জনাব বের্গারকে ৩০–৪৫ শব্দের একটি ইমেইল লিখুন।",
      targetWords: [30, 45],
      excludeGreetingNote: false,
      leitpunkte: [
        {
          de: "Entschuldigen Sie sich und sagen Sie den Termin ab.",
          bn: "দুঃখ প্রকাশ করুন এবং মিটিংটি বাতিল করার কথা জানান।"
        },
        {
          de: "Erklären Sie den Grund (Krankheit / Arzt).",
          bn: "কারণটি (অসুস্থতা / ডাক্তারের পরামর্শ) ব্যাখ্যা করুন।"
        },
        {
          de: "Schlagen Sie einen neuen Termin für nächste Woche vor.",
          bn: "আগামী সপ্তাহের জন্য নতুন একটি সময় প্রস্তাব করুন।"
        }
      ],
      redemittel: [
        { de: "Sehr geehrter Herr Berger,", bn: "শ্রদ্ধেয় জনাব বের্গার," },
        { de: "es tut mir sehr leid, aber ich kann morgen leider nicht kommen.", bn: "আমি খুবই দুঃখিত, কিন্তু আগামীকাল আসতে পারব না।" },
        { de: "Ich habe mich stark erkältet und habe Fieber.", bn: "আমার বেশ ঠান্ডা লেগেছে এবং জ্বর আছে।" },
        { de: "Der Arzt sagt, dass ich mich drei Tage ausruhen soll.", bn: "ডাক্তার বলেছেন যে আমার তিন দিন বিশ্রাম নেওয়া উচিত।" },
        { de: "Wäre nächste Woche Dienstag um 10 Uhr möglich?", bn: "আগামী সপ্তাহে মঙ্গলবার সকাল ১০টা কি সম্ভব হবে?" },
        { de: "Vielen Dank für Ihr Verständnis!", bn: "আপনার বোঝাপড়ার জন্য অনেক ধন্যবাদ!" }
      ],
      modelDe: "Sehr geehrter Herr Berger,\n\nes tut mir leid, aber ich muss unseren Termin morgen absagen, weil ich mich stark erkältet habe. Der Arzt sagt, dass ich im Bett bleiben soll. Könnten wir nächste Woche Dienstag sprechen?\n\nMit freundlichen Grüßen\nNadia Akter",
      modelBn: "শ্রদ্ধেয় জনাব বের্গার,\n\nআমি দুঃখিত, কিন্তু আগামীকালের মিটিংটি আমাকে বাতিল করতে হচ্ছে, কারণ আমার বেশ ঠান্ডা লেগেছে। ডাক্তার বলেছেন যে আমার বিছানায় থাকা উচিত। আমরা কি আগামী সপ্তাহে মঙ্গলবার কথা বলতে পারি?\n\nশুভেচ্ছান্তে,\nনাদিয়া আক্তার",
      grammarMods: [1, 4, 12]
    }
  ]
};
})();
