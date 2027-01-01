(function () {
  "use strict";
  window.ESA_EXAM_DATA = window.ESA_EXAM_DATA || {};
  window.ESA_EXAM_DATA.A1 = {
    level: "A1",
    examName: "Goethe-Zertifikat A1: Start Deutsch 1",
    passRuleBn: "মোট ১০০-এ কমপক্ষে ৬০ পয়েন্ট (৬০%), লিখিত ব্লকে ≥ ৩৫/৭৫ এবং সব অংশে অংশগ্রহণ বাধ্যতামূলক।",
    writtenBlockMin: 65,
    modular: false,
    timers: {
      lesen: 25,
      hoeren: 20,
      schreiben: 20,
      sprechen: 15,
      sprechenPrep: 0
    },
    lesen: [
      {
        teil: 1,
        titleDe: "Teil 1: Kurze E-Mails & Notizen",
        titleBn: "অংশ ১: ছোট ই-মেইল ও নোট",
        instructionBn: "নিচের দুটি ছোট ই-মেইল মনোযোগ দিয়ে পড়ুন। প্রতিটি বাক্য সঠিক (Richtig) না ভুল (Falsch) তা বাছাই করুন।",
        sharedOptions: null,
        passages: [
          {
            id: "A1-L1-P1",
            kind: "email",
            badgeDe: "E-Mail",
            titleDe: "Einladung zum Geburtstag",
            metaDe: "Von: Lukas Weber · An: Tariq Hossain · Betreff: Mein Geburtstag am Samstag",
            bodyDe:
              "Hallo Tariq,\n" +
              "am Samstag habe ich Geburtstag! Ich mache am Abend eine Party bei mir zu Hause. Die Party fängt um 19:00 Uhr an. Meine Schwester Anna kocht Suppe und ich kaufe Getränke und Kuchen. Du musst nichts mitbringen, aber du kannst gern deine Kamera mitbringen. Wir essen zusammen und hören Musik. Meine Adresse ist Parkstraße 12 in München. Kannst du kommen? Schreib mir bitte heute Abend eine SMS!\n" +
              "Viele Grüße\n" +
              "Lukas",
            bodyBn:
              "হ্যালো তারিক,\n" +
              "শনিবার আমার জন্মদিন! আমি সন্ধ্যায় আমার বাসায় একটি পার্টি করছি। পার্টি সন্ধ্যা ১৯:০০টায় শুরু হবে। আমার বোন আনা স্যুপ রান্না করছে এবং আমি পানীয় ও কেক কিনছি। তোমাকে কিছুই আনতে হবে না, তবে তুমি চাইলে আনন্দের সাথে তোমার ক্যামেরা আনতে পারো। আমরা একসাথে খাব এবং গান শুনব। আমার ঠিকানা পার্কস্ট্রাসে ১২, মিউনিখ। তুমি কি আসতে পারবে? দয়া করে আজ সন্ধ্যায় আমাকে একটি এসএমএস লিখো!\n" +
              "অনেক শুভেচ্ছা\n" +
              "লুকাস",
            questions: [
              {
                id: "A1-L1-Q1",
                promptDe: "Die Party von Lukas beginnt am Samstag um 19:00 Uhr.",
                promptBn: "লুকাসের পার্টি শনিবার সন্ধ্যা ১৯:০০টায় শুরু হয়।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 0,
                explainBn: "ই-মেইলে লেখা আছে: 'am Samstag habe ich Geburtstag!' এবং 'Die Party fängt um 19:00 Uhr an.' এখানে 'fängt ... an' (anfangen) ও 'beginnt' (beginnen)-এর অর্থ একই—শুরু হওয়া। তাই উত্তর Richtig।",
                grammarMod: 7
              },
              {
                id: "A1-L1-Q2",
                promptDe: "Tariq muss Getränke und Kuchen zur Party mitbringen.",
                promptBn: "তারিককে পার্টিতে পানীয় ও কেক নিয়ে আসতে হবে।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 1,
                explainBn: "ই-মেইলে লুকাস লিখেছে: 'ich kaufe Getränke und Kuchen. Du musst nichts mitbringen.' অর্থাৎ পানীয় ও কেক লুকাস নিজেই কিনবে, তারিককে কিছু আনতে হবে না। তাই উত্তর Falsch।",
                grammarMod: 10
              }
            ]
          },
          {
            id: "A1-L1-P2",
            kind: "email",
            badgeDe: "E-Mail",
            titleDe: "Termin in der Sprachschule",
            metaDe: "Von: Frau Klein (Sprachschule Berlin) · An: Nadia Akter · Betreff: Ihr Deutschkurs A1",
            bodyDe:
              "Sehr geehrte Frau Akter,\n" +
              "vielen Dank für Ihre Anmeldung! Ihr Deutschkurs A1 beginnt am Montag, am 4. Mai, um 9:00 Uhr. Der Kurs ist von Montag bis Donnerstag im Raum 204. Am Freitag gibt es keinen Unterricht.\n" +
              "Bitte kommen Sie am Montag um 8:30 Uhr zum Büro, denn Sie müssen noch Ihr Kursbuch kaufen. Das Buch kostet 18 Euro. Sie können bar oder mit Karte bezahlen. Bringen Sie bitte auch Ihren Pass mit!\n" +
              "Mit freundlichen Grüßen\n" +
              "Sabine Klein",
            bodyBn:
              "শ্রদ্ধেয় মিসেস আক্তার,\n" +
              "আপনার নিবন্ধনের জন্য অনেক ধন্যবাদ! আপনার A1 জার্মান কোর্স সোমবার, ৪ মে সকাল ৯:০০টায় শুরু হবে। ক্লাস সোমবার থেকে বৃহস্পতিবার কক্ষ ২০৪-এ হবে। শুক্রবার কোনো ক্লাস নেই।\n" +
              "দয়া করে সোমবার সকাল ৮:৩০টায় অফিসে আসুন, কারণ আপনাকে এখনো আপনার কোর্সের বই কিনতে হবে। বইটির দাম ১৮ ইউরো। আপনি নগদ অথবা কার্ডে টাকা পরিশোধ করতে পারবেন। দয়া করে আপনার পাসপোর্টও সাথে নিয়ে আসুন!\n" +
              "বিনীত শুভেচ্ছাসহ\n" +
              "সাবিনে ক্লাইন",
            questions: [
              {
                id: "A1-L1-Q3",
                promptDe: "Frau Akter hat am Freitag keinen Deutschkurs.",
                promptBn: "মিসেস আক্তারের শুক্রবার কোনো জার্মান ক্লাস নেই।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 0,
                explainBn: "ই-মেইলে স্পষ্ট লেখা আছে: 'Der Kurs ist von Montag bis Donnerstag... Am Freitag gibt es keinen Unterricht.' অর্থাৎ শুক্রবার কোনো ক্লাস নেই। তাই উত্তর Richtig।",
                grammarMod: 6
              },
              {
                id: "A1-L1-Q4",
                promptDe: "Das Kursbuch ist kostenlos.",
                promptBn: "কোর্সের বইটি বিনামূল্যে পাওয়া যাবে।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 1,
                explainBn: "ই-মেইলে লেখা আছে: 'Sie müssen noch Ihr Kursbuch kaufen. Das Buch kostet 18 Euro.' বইটি বিনামূল্যে (kostenlos) নয়, এর দাম ১৮ ইউরো। তাই উত্তর Falsch।",
                grammarMod: 5
              },
              {
                id: "A1-L1-Q5",
                promptDe: "Man kann das Buch auch mit Karte bezahlen.",
                promptBn: "বইটির দাম কার্ডেও পরিশোধ করা যায়।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 0,
                explainBn: "ই-মেইলে লেখা আছে: 'Sie können bar oder mit Karte bezahlen.' অর্থাৎ নগদ অথবা কার্ড—দুইভাবেই টাকা দেওয়া যায়। তাই উত্তর Richtig।",
                grammarMod: 15
              }
            ]
          }
        ]
      },
      {
        teil: 2,
        titleDe: "Teil 2: Websites & Anzeigen",
        titleBn: "অংশ ২: ওয়েবসাইট ও বিজ্ঞাপন",
        instructionBn: "প্রতিটি প্রশ্নের নিচে দুটি ছোট ওয়েবসাইট বা বিজ্ঞাপন (a এবং b) দেওয়া আছে। পরিস্থিতির সাথে কোনটি মিলছে—a না b—তা বাছাই করুন।",
        sharedOptions: null,
        passages: [
          {
            id: "A1-L2-P1",
            kind: "web",
            badgeDe: "Websites",
            titleDe: "Reise nach Hamburg",
            metaDe: "Websites a) und b)",
            bodyDe:
              "a) www.bahn-ticket-nord.de\n" +
              "Günstig mit dem Zug durch Deutschland! Zugtickets nach Hamburg, Berlin und Köln. Sie können online buchen und sofort drucken. Tickets ab 19 Euro.\n\n" +
              "b) www.hotel-hamburg-mitte.de\n" +
              "Schlafen im Zentrum von Hamburg! Einzelzimmer ab 55 Euro pro Nacht, Frühstück inklusive. Nur 5 Minuten zu Fuß vom Hauptbahnhof.",
            bodyBn:
              "a) www.bahn-ticket-nord.de\n" +
              "কম খরচে ট্রেনে পুরো জার্মানি ভ্রমণ! হামবুর্গ, বার্লিন ও কোলন যাওয়ার ট্রেনের টিকিট। আপনি অনলাইনে বুক করতে এবং সাথে সাথে প্রিন্ট করতে পারবেন। টিকিট ১৯ ইউরো থেকে শুরু।\n\n" +
              "b) www.hotel-hamburg-mitte.de\n" +
              "হামবুর্গের কেন্দ্রস্থলে থাকার ব্যবস্থা! একক রুম প্রতি রাত ৫৫ ইউরো থেকে, সকালের নাস্তাসহ। প্রধান রেলস্টেশন থেকে মাত্র ৫ মিনিটের হাঁটা পথ।",
            questions: [
              {
                id: "A1-L2-Q1",
                promptDe: "Sie wollen morgen mit dem Zug nach Hamburg fahren. Welche Website hilft Ihnen?",
                promptBn: "আপনি আগামীকাল ট্রেনে করে হামবুর্গ যেতে চান। কোন ওয়েবসাইটটি আপনার কাজে লাগবে?",
                type: "mc",
                options: [
                  "a) www.bahn-ticket-nord.de",
                  "b) www.hotel-hamburg-mitte.de"
                ],
                answer: 0,
                explainBn: "আপনি ট্রেনে ('mit dem Zug') হামবুর্গ যেতে চান। ওয়েবসাইট a)-তে ট্রেনের টিকিট ('Zugtickets nach Hamburg') পাওয়া যায়, আর b)-তে শুধু হোটেলের তথ্য আছে। তাই উত্তর a)।",
                grammarMod: 14
              }
            ]
          },
          {
            id: "A1-L2-P2",
            kind: "web",
            badgeDe: "Anzeigen",
            titleDe: "Deutschkurs am Abend",
            metaDe: "Websites a) und b)",
            bodyDe:
              "a) www.sprachzentrum-sued.de\n" +
              "Intensivkurs Deutsch A1 am Vormittag: Montag bis Freitag, 9:00 bis 13:00 Uhr. Lernen Sie schnell mit maximal 10 Personen! Anmeldung telefonisch oder im Büro.\n\n" +
              "b) www.abendkurs-deutsch.de\n" +
              "Sie arbeiten am Tag? Kein Problem! Unsere Deutschkurse A1 und A2 sind am Dienstag und Donnerstag von 18:30 bis 21:00 Uhr. Anmeldung direkt online!",
            bodyBn:
              "a) www.sprachzentrum-sued.de\n" +
              "সকালে নিবিড় জার্মান কোর্স A1: সোমবার থেকে শুক্রবার, সকাল ৯:০০ থেকে দুপুর ১৩:০০টা। সর্বোচ্চ ১০ জনের সাথে দ্রুত শিখুন! ফোনে অথবা অফিসে নিবন্ধন করুন।\n\n" +
              "b) www.abendkurs-deutsch.de\n" +
              "আপনি কি দিনে কাজ করেন? কোনো সমস্যা নেই! আমাদের A1 ও A2 জার্মান কোর্স মঙ্গলবার ও বৃহস্পতিবার সন্ধ্যা ১৮:৩০ থেকে রাত ২১:০০টা পর্যন্ত। সরাসরি অনলাইনে নিবন্ধন করুন!",
            questions: [
              {
                id: "A1-L2-Q2",
                promptDe: "Sie arbeiten von 8:00 bis 17:00 Uhr und suchen einen Deutschkurs.",
                promptBn: "আপনি সকাল ৮:০০ থেকে বিকেল ১৭:০০টা পর্যন্ত কাজ করেন এবং একটি জার্মান কোর্স খুঁজছেন।",
                type: "mc",
                options: [
                  "a) www.sprachzentrum-sued.de",
                  "b) www.abendkurs-deutsch.de"
                ],
                answer: 1,
                explainBn: "আপনি দিনে (৮:০০–১৭:০০) কাজ করেন, তাই সকালের কোর্সে (a) যেতে পারবেন না। ওয়েবসাইট b)-তে সন্ধ্যা ১৮:৩০ থেকে ২১:০০টা পর্যন্ত কোর্স আছে। তাই উত্তর b)।",
                grammarMod: 8
              }
            ]
          },
          {
            id: "A1-L2-P3",
            kind: "web",
            badgeDe: "Anzeigen",
            titleDe: "Wohnungssuche in Frankfurt",
            metaDe: "Websites a) und b)",
            bodyDe:
              "a) www.wohnung-frankfurt-info.de\n" +
              "Wohnung in Frankfurt: 2 Zimmer, Küche und Bad, 55 Quadratmeter. Miete: 720 Euro warm. Zur U-Bahn sind es nur 3 Minuten zu Fuß. Frei ab 1. Juni.\n\n" +
              "b) www.moebel-markt-hessen.de\n" +
              "Tische, Stühle, Betten und Schränke für Ihre Wohnung! Alles sofort da. Lieferung nach Hause ab 25 Euro. Montag bis Samstag geöffnet.",
            bodyBn:
              "a) www.wohnung-frankfurt-info.de\n" +
              "ফ্রাঙ্কফুর্টে বাসা: ২টি রুম, রান্নাঘর ও বাথরুম, ৫৫ বর্গমিটার। ভাড়া: ৭২০ ইউরো (সব বিলসহ)। ইউ-বান স্টেশনে হেঁটে যেতে মাত্র ৩ মিনিট লাগে। ১ জুন থেকে খালি।\n\n" +
              "b) www.moebel-markt-hessen.de\n" +
              "আপনার বাসার জন্য টেবিল, চেয়ার, খাট ও আলমারি! সবকিছু সাথে সাথে পাওয়া যায়। বাসায় ডেলিভারি ২৫ ইউরো থেকে। সোমবার থেকে শনিবার খোলা।",
            questions: [
              {
                id: "A1-L2-Q3",
                promptDe: "Sie suchen eine Wohnung mit zwei Zimmern in Frankfurt.",
                promptBn: "আপনি ফ্রাঙ্কফুর্টে দুই রুমের একটি বাসা খুঁজছেন।",
                type: "mc",
                options: [
                  "a) www.wohnung-frankfurt-info.de",
                  "b) www.moebel-markt-hessen.de"
                ],
                answer: 0,
                explainBn: "আপনি ফ্রাঙ্কফুর্টে ২ রুমের বাসা খুঁজছেন। বিজ্ঞাপন a)-তে ২ রুমের বাসার তথ্য আছে, আর b)-তে শুধু আসবাবপত্র ('Möbel') বিক্রি হয়। তাই উত্তর a)।",
                grammarMod: 6
              }
            ]
          },
          {
            id: "A1-L2-P4",
            kind: "web",
            badgeDe: "Websites",
            titleDe: "Arzt am Sonntag",
            metaDe: "Websites a) und b)",
            bodyDe:
              "a) www.hausarzt-dr-meier.de\n" +
              "Praxis Dr. Meier. Sprechzeiten: Montag, Dienstag und Donnerstag von 8:00 bis 16:00 Uhr. Mittwoch und Freitag von 8:00 bis 12:00 Uhr. Samstag und Sonntag geschlossen.\n\n" +
              "b) www.notdienst-apotheke-arzt.de\n" +
              "Krank am Wochenende? Hier finden Sie Informationen: Welche Praxis hat am Samstag und Sonntag geöffnet? Telefon rund um die Uhr: 116 117.",
            bodyBn:
              "a) www.hausarzt-dr-meier.de\n" +
              "ডা. মায়ারের চেম্বার। রোগী দেখার সময়: সোমবার, মঙ্গলবার ও বৃহস্পতিবার সকাল ৮:০০ থেকে বিকেল ১৬:০০টা। বুধবার ও শুক্রবার সকাল ৮:০০ থেকে দুপুর ১২:০০টা। শনিবার ও রবিবার বন্ধ।\n\n" +
              "b) www.notdienst-apotheke-arzt.de\n" +
              "সাপ্তাহিক ছুটির দিনে অসুস্থ? এখানে তথ্য পাবেন: শনিবার ও রবিবার কোন চেম্বার খোলা আছে? ২৪ ঘণ্টা ফোন: ১১৬ ১১৭।",
            questions: [
              {
                id: "A1-L2-Q4",
                promptDe: "Es ist Sonntag und Sie haben Kopfschmerzen und Fieber. Sie brauchen heute einen Arzt.",
                promptBn: "আজ রবিবার এবং আপনার মাথাব্যথা ও জ্বর আছে। আজ আপনার একজন ডাক্তার দরকার।",
                type: "mc",
                options: [
                  "a) www.hausarzt-dr-meier.de",
                  "b) www.notdienst-apotheke-arzt.de"
                ],
                answer: 1,
                explainBn: "ডা. মায়ারের চেম্বার (a) শনিবার ও রবিবার বন্ধ ('geschlossen') থাকে। ওয়েবসাইট b)-তে শনিবার ও রবিবারে খোলা ডাক্তারের তথ্য পাওয়া যায়। তাই উত্তর b)।",
                grammarMod: 10
              }
            ]
          },
          {
            id: "A1-L2-P5",
            kind: "web",
            badgeDe: "Websites",
            titleDe: "Winterjacke kaufen",
            metaDe: "Websites a) und b)",
            bodyDe:
              "a) www.mode-sparen-online.de\n" +
              "Kleidung für den Winter: Jacken, Mäntel, Pullover und Schuhe. Alles sehr billig! Jacken schon ab 29 Euro. Wir schicken das Paket in 2 Tagen zu Ihnen nach Hause.\n\n" +
              "b) www.reinigung-blitz.de\n" +
              "Ihre Jacke oder Ihr Mantel ist schmutzig? Wir waschen Ihre Kleidung schnell und sauber. Bringen Sie Ihre Kleidung einfach vorbei! Preis pro Jacke: 9 Euro.",
            bodyBn:
              "a) www.mode-sparen-online.de\n" +
              "শীতের পোশাক: জ্যাকেট, কোট, সোয়েটার ও জুতা। সবকিছু খুব সস্তা! জ্যাকেট মাত্র ২৯ ইউরো থেকে শুরু। আমরা ২ দিনের মধ্যে পার্সেল আপনার বাসায় পাঠিয়ে দিই।\n\n" +
              "b) www.reinigung-blitz.de\n" +
              "আপনার জ্যাকেট বা কোট কি ময়লা? আমরা আপনার কাপড় দ্রুত ও পরিষ্কারভাবে ধুয়ে দিই। আপনার কাপড় শুধু দিয়ে যান! প্রতি জ্যাকেটের খরচ: ৯ ইউরো।",
            questions: [
              {
                id: "A1-L2-Q5",
                promptDe: "Sie möchten eine Jacke für den Winter kaufen.",
                promptBn: "আপনি শীতের জন্য একটি জ্যাকেট কিনতে চান।",
                type: "mc",
                options: [
                  "a) www.mode-sparen-online.de",
                  "b) www.reinigung-blitz.de"
                ],
                answer: 0,
                explainBn: "আপনি জ্যাকেট কিনতে ('kaufen') চান। ওয়েবসাইট a)-তে শীতের জ্যাকেট বিক্রি হয়, আর b) হলো কাপড় ধোয়ার লন্ড্রি ('Reinigung')। তাই উত্তর a)।",
                grammarMod: 13
              }
            ]
          }
        ]
      },
      {
        teil: 3,
        titleDe: "Teil 3: Schilder & Hinweise",
        titleBn: "অংশ ৩: সাইনবোর্ড ও বিজ্ঞপ্তি",
        instructionBn: "প্রতিটি সাইনবোর্ড বা নোটিশ মনোযোগ দিয়ে পড়ুন এবং নিচের বাক্যটি সঠিক (Richtig) না ভুল (Falsch) তা বাছাই করুন।",
        sharedOptions: null,
        passages: [
          {
            id: "A1-L3-P1",
            kind: "sign",
            badgeDe: "Schild · Supermarkt",
            titleDe: "Im Supermarkt",
            metaDe: "Eingangstür",
            bodyDe:
              "FRISCHMARKT ÖFFNUNGSZEITEN\n" +
              "Montag bis Freitag: 7:00 – 21:00 Uhr\n" +
              "Samstag: 8:00 – 20:00 Uhr\n" +
              "Sonntag: geschlossen\n" +
              "Achtung: Heute ab 19:00 Uhr: Brot nur 1 Euro, Äpfel nur 1,50 Euro!",
            bodyBn:
              "ফ্রিশমার্কট খোলার সময়সূচি\n" +
              "সোমবার থেকে শুক্রবার: সকাল ৭:০০ – রাত ২১:০০টা\n" +
              "শনিবার: সকাল ৮:০০ – রাত ২০:০০টা\n" +
              "রবিবার: বন্ধ\n" +
              "মনোযোগ দিন: আজ সন্ধ্যা ১৯:০০টা থেকে রুটি মাত্র ১ ইউরো, আপেল মাত্র ১.৫০ ইউরো!",
            questions: [
              {
                id: "A1-L3-Q1",
                promptDe: "Am Samstag können Sie um 20:30 Uhr noch im Supermarkt einkaufen.",
                promptBn: "শনিবার রাত ২০:৩০টায় আপনি এখনো সুপারমার্কেটে কেনাকাটা করতে পারবেন।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 1,
                explainBn: "সাইনবোর্ডে লেখা আছে: 'Samstag: 8:00 – 20:00 Uhr'। অর্থাৎ শনিবার রাত ২০:০০টায় দোকান বন্ধ হয়ে যায়, তাই ২০:৩০টায় কেনাকাটা করা যাবে না। উত্তর Falsch।",
                grammarMod: 7
              }
            ]
          },
          {
            id: "A1-L3-P2",
            kind: "sign",
            badgeDe: "Hinweis · Arztpraxis",
            titleDe: "In der Arztpraxis",
            metaDe: "Wartezimmer",
            bodyDe:
              "Liebe Patientinnen und Patienten!\n" +
              "Bitte machen Sie Ihr Handy im Wartezimmer aus.\n" +
              "Sie dürfen hier nicht telefonieren und nicht rauchen.\n" +
              "Für einen Termin bringen Sie bitte immer Ihre Krankenkassenkarte mit.\n" +
              "Vielen Dank!",
            bodyBn:
              "প্রিয় রোগীবৃন্দ!\n" +
              "দয়া করে অপেক্ষাকক্ষে (Wartezimmer) আপনার মোবাইল ফোন বন্ধ করুন।\n" +
              "আপনি এখানে ফোনে কথা বলতে পারবেন না এবং ধূমপান করতে পারবেন না।\n" +
              "অ্যাপয়েন্টমেন্টের জন্য দয়া করে সবসময় আপনার স্বাস্থ্যবিমা কার্ড (Krankenkassenkarte) সাথে নিয়ে আসুন।\n" +
              "অনেক ধন্যবাদ!",
            questions: [
              {
                id: "A1-L3-Q2",
                promptDe: "Im Wartezimmer darf man nicht telefonieren.",
                promptBn: "অপেক্ষাকক্ষে ফোনে কথা বলার অনুমতি নেই।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 0,
                explainBn: "বিজ্ঞপ্তিতে লেখা আছে: 'Sie dürfen hier nicht telefonieren' (আপনি এখানে ফোনে কথা বলতে পারবেন না)। তাই 'darf man nicht telefonieren' কথাটি সঠিক (Richtig)।",
                grammarMod: 15
              }
            ]
          },
          {
            id: "A1-L3-P3",
            kind: "sign",
            badgeDe: "Hinweis · Bahnhof",
            titleDe: "Am Bahnhof",
            metaDe: "Informationstafel",
            bodyDe:
              "Achtung, Reisende!\n" +
              "Der Aufzug zu Gleis 4 ist heute kaputt.\n" +
              "Bitte benutzen Sie die Treppe oder den Aufzug bei Gleis 3.\n" +
              "Brauchen Sie Hilfe mit dem Gepäck? Kommen Sie bitte zur Information am Ausgang Süd.",
            bodyBn:
              "মনোযোগ দিন, যাত্রীবৃন্দ!\n" +
              "প্ল্যাটফর্ম ৪-এ যাওয়ার লিফট আজ নষ্ট।\n" +
              "দয়া করে সিঁড়ি অথবা প্ল্যাটফর্ম ৩-এর কাছের লিফট ব্যবহার করুন।\n" +
              "লাগেজ নিয়ে আপনার কি সাহায্য দরকার? দয়া করে দক্ষিণ প্রস্থান পথের (Ausgang Süd) তথ্যকেন্দ্রে আসুন।",
            questions: [
              {
                id: "A1-L3-Q3",
                promptDe: "Der Aufzug zu Gleis 4 funktioniert heute nicht.",
                promptBn: "প্ল্যাটফর্ম ৪-এ যাওয়ার লিফট আজ কাজ করছে না।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 0,
                explainBn: "তথ্যবোর্ডে লেখা আছে: 'Der Aufzug zu Gleis 4 ist heute kaputt.' এখানে 'kaputt' ও 'funktioniert nicht'-এর অর্থ একই—নষ্ট বা কাজ করছে না। তাই উত্তর Richtig।",
                grammarMod: 9
              }
            ]
          },
          {
            id: "A1-L3-P4",
            kind: "sign",
            badgeDe: "Schild · Bürgeramt",
            titleDe: "Am Bürgeramt",
            metaDe: "Bürgeramt Mitte",
            bodyDe:
              "BÜRGERAMT MITTE — ANMELDUNG\n" +
              "Möchten Sie sich anmelden?\n" +
              "Ohne Termin ist heute keine Anmeldung möglich.\n" +
              "Bitte buchen Sie zuerst einen Termin im Internet: www.amt-termin.de\n" +
              "Oder rufen Sie an: 030 115 (Montag bis Freitag, 8:00 – 18:00 Uhr).",
            bodyBn:
              "ব্যুর্গারআম্ট মিটে — ঠিকানা নিবন্ধন\n" +
              "আপনি কি নিবন্ধন করতে চান?\n" +
              "অ্যাপয়েন্টমেন্ট ছাড়া আজ কোনো নিবন্ধন সম্ভব নয়।\n" +
              "দয়া করে প্রথমে ইন্টারনেটে একটি অ্যাপয়েন্টমেন্ট বুক করুন: www.amt-termin.de\n" +
              "অথবা ফোন করুন: ০৩০ ১১৫ (সোমবার থেকে শুক্রবার, সকাল ৮:০০ – সন্ধ্যা ১৮:০০টা)।",
            questions: [
              {
                id: "A1-L3-Q4",
                promptDe: "Sie können heute ohne Termin im Bürgeramt warten und sich anmelden.",
                promptBn: "আপনি আজ অ্যাপয়েন্টমেন্ট ছাড়াই ব্যুর্গারআম্টে অপেক্ষা করে নিবন্ধন করতে পারবেন।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 1,
                explainBn: "নোটিশে স্পষ্ট লেখা আছে: 'Ohne Termin ist heute keine Anmeldung möglich.' অর্থাৎ অ্যাপয়েন্টমেন্ট ছাড়া আজ কোনো নিবন্ধন করা যাবে না। তাই উত্তর Falsch।",
                grammarMod: 15
              }
            ]
          },
          {
            id: "A1-L3-P5",
            kind: "sign",
            badgeDe: "Hinweis · Sprachschule",
            titleDe: "In der Sprachschule",
            metaDe: "Aushang im Flur",
            bodyDe:
              "Achtung, liebe Kursteilnehmer!\n" +
              "Der Kurs A1.2 mit Frau Berg ist heute nicht im Raum 102.\n" +
              "Der Unterricht ist heute im Raum 305 im 3. Stock.\n" +
              "Die Pause ist wie immer um 10:30 Uhr in der Cafeteria.",
            bodyBn:
              "মনোযোগ দিন, প্রিয় কোর্স অংশগ্রহণকারীরা!\n" +
              "মিসেস বের্গের সাথে A1.2 ক্লাস আজ কক্ষ ১০২-এ নয়।\n" +
              "আজ ক্লাস ৩য় তলার কক্ষ ৩০৫-এ হবে।\n" +
              "বিরতি সবসময়ের মতো সকাল ১০:৩০টায় ক্যাফেটেরিয়ায় হবে।",
            questions: [
              {
                id: "A1-L3-Q5",
                promptDe: "Der Deutschkurs mit Frau Berg ist heute im Raum 305.",
                promptBn: "মিসেস বের্গের জার্মান ক্লাস আজ কক্ষ ৩০৫-এ হবে।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 0,
                explainBn: "নোটিশে লেখা আছে: 'Der Unterricht ist heute im Raum 305 im 3. Stock.' অর্থাৎ আজকের ক্লাস কক্ষ ৩০৫-এ হবে। তাই উত্তর Richtig।",
                grammarMod: 6
              }
            ]
          }
        ]
      }
    ],
    hoeren: [
      {
        teil: 1,
        titleDe: "Teil 1: Kurze Alltagsgespräche",
        titleBn: "অংশ ১: ছোট দৈনন্দিন কথোপকথন",
        maxPlays: 2,
        instructionBn: "প্রতিটি ছোট কথোপকথন আপনি সর্বোচ্চ ২ বার শুনতে পারবেন। শুনে প্রতিটি প্রশ্নের জন্য সঠিক উত্তর (a, b বা c) বাছাই করুন।",
        tracks: [
          {
            id: "A1-H1-T1",
            titleDe: "Im Café",
            titleBn: "ক্যাফেতে",
            lines: [
              {
                who: "Kellner",
                de: "Guten Tag! Was möchten Sie, bitte?",
                bn: "শুভ দিন! দয়া করে বলুন, আপনি কী নেবেন?"
              },
              {
                who: "Kundin",
                de: "Ich möchte einen Kaffee mit Milch und ein Stück Kuchen.",
                bn: "আমি দুধসহ একটি কফি এবং এক টুকরো কেক চাই।"
              },
              {
                who: "Kellner",
                de: "Tut mir leid, wir haben heute keinen Kuchen. Möchten Sie ein Brötchen mit Käse?",
                bn: "দুঃখিত, আজ আমাদের কাছে কেক নেই। আপনি কি পনিরসহ একটি ছোট রুটি নেবেন?"
              },
              {
                who: "Kundin",
                de: "Ja, gut! Dann nehme ich ein Brötchen mit Käse und den Kaffee.",
                bn: "হ্যাঁ, ঠিক আছে! তাহলে আমি পনিরসহ একটি ছোট রুটি এবং কফিটি নিচ্ছি।"
              }
            ],
            questions: [
              {
                id: "A1-H1-Q1",
                promptDe: "Was isst die Kundin im Café?",
                promptBn: "ক্রেতা ক্যাফেতে কী খাবেন?",
                type: "mc",
                options: [
                  "a) Ein Stück Kuchen",
                  "b) Ein Brötchen mit Käse",
                  "c) Eine Suppe"
                ],
                answer: 1,
                explainBn: "প্রথমে ক্রেতা কেক চেয়েছিলেন, কিন্তু ওয়েটার জানান আজ কেক নেই ('wir haben heute keinen Kuchen')। শেষে তিনি পনিরসহ একটি ছোট রুটি ('ein Brötchen mit Käse') নেন। তাই উত্তর b)।",
                grammarMod: 4
              }
            ]
          },
          {
            id: "A1-H1-T2",
            titleDe: "Im Bekleidungsgeschäft",
            titleBn: "কাপড়ের দোকানে",
            lines: [
              {
                who: "Kunde",
                de: "Entschuldigung, wie viel kostet die Jacke in Blau?",
                bn: "মাফ করবেন, নীল রঙের জ্যাকেটটির দাম কত?"
              },
              {
                who: "Verkäuferin",
                de: "Die Jacke in Blau kostet 65 Euro. Aber die Jacke in Schwarz ist heute billig.",
                bn: "নীল রঙের জ্যাকেটটির দাম ৬৫ ইউরো। কিন্তু কালো রঙের জ্যাকেটটি আজ সস্তা।"
              },
              {
                who: "Kunde",
                de: "Oh, gut! Wie viel kostet sie?",
                bn: "ওহ, ভালো! এটির দাম কত?"
              },
              {
                who: "Verkäuferin",
                de: "Sie kostet nur 49 Euro. Und das T-Shirt kostet 15 Euro.",
                bn: "এটির দাম মাত্র ৪৯ ইউরো। আর টি-শার্টটির দাম ১৫ ইউরো।"
              }
            ],
            questions: [
              {
                id: "A1-H1-Q2",
                promptDe: "Wie viel kostet die Jacke in Schwarz?",
                promptBn: "কালো রঙের জ্যাকেটটির দাম কত?",
                type: "mc",
                options: [
                  "a) 15 Euro",
                  "b) 49 Euro",
                  "c) 65 Euro"
                ],
                answer: 1,
                explainBn: "নীল জ্যাকেটের দাম ৬৫ ইউরো এবং টি-শার্টের দাম ১৫ ইউরো। কালো জ্যাকেটের দাম মাত্র ৪৯ ইউরো ('Sie kostet nur 49 Euro')। তাই উত্তর b)।",
                grammarMod: 5
              }
            ]
          },
          {
            id: "A1-H1-T3",
            titleDe: "Termin beim Arzt",
            titleBn: "ডাক্তারের অ্যাপয়েন্টমেন্ট",
            lines: [
              {
                who: "Patient",
                de: "Guten Tag! Ich brauche bitte einen Termin bei Frau Dr. Braun.",
                bn: "শুভ দিন! আমার ডা. ব্রাউনের কাছে একটি অ্যাপয়েন্টমেন্ট দরকার।"
              },
              {
                who: "Helferin",
                de: "Geht es am Mittwoch um 10:00 Uhr?",
                bn: "বুধবার সকাল ১০:০০টায় কি হবে?"
              },
              {
                who: "Patient",
                de: "Am Mittwoch um 10:00 Uhr muss ich arbeiten. Haben Sie einen Termin am Nachmittag?",
                bn: "বুধবার সকাল ১০:০০টায় আমাকে কাজ করতে হবে। বিকেলে কি কোনো সময় আছে?"
              },
              {
                who: "Helferin",
                de: "Ja, am Donnerstag um 15:30 Uhr ist noch ein Termin frei.",
                bn: "হ্যাঁ, বৃহস্পতিবার বিকেল ১৫:৩০টায় এখনো একটি সময় খালি আছে।"
              }
            ],
            questions: [
              {
                id: "A1-H1-Q3",
                promptDe: "Wann hat der Patient den Termin bei der Ärztin?",
                promptBn: "রোগীর ডাক্তারের কাছে অ্যাপয়েন্টমেন্ট কখন?",
                type: "mc",
                options: [
                  "a) Am Mittwoch um 10:00 Uhr",
                  "b) Am Mittwoch um 15:30 Uhr",
                  "c) Am Donnerstag um 15:30 Uhr"
                ],
                answer: 2,
                explainBn: "বুধবার সকাল ১০:০০টায় রোগীর কাজ আছে ('muss ich arbeiten')। তাই সহকারিণী বৃহস্পতিবার বিকেল ১৫:৩০টায় ('am Donnerstag um 15:30 Uhr') অ্যাপয়েন্টমেন্ট দেন। উত্তর c)।",
                grammarMod: 10
              }
            ]
          },
          {
            id: "A1-H1-T4",
            titleDe: "Der Weg zur Arbeit",
            titleBn: "কাজে যাওয়ার পথ",
            lines: [
              {
                who: "Kollegin",
                de: "Hallo Rafiq! Wie kommst du jeden Tag zur Arbeit? Mit dem Auto?",
                bn: "হ্যালো রফিক! তুমি প্রতিদিন কীভাবে কাজে আসো? গাড়িতে?"
              },
              {
                who: "Rafiq",
                de: "Nein, ich habe kein Auto. Früher bin ich oft mit dem Bus gefahren.",
                bn: "না, আমার কোনো গাড়ি নেই। আগে আমি প্রায়ই বাসে করে যেতাম।"
              },
              {
                who: "Kollegin",
                de: "Und jetzt? Fährst du mit der U-Bahn?",
                bn: "আর এখন? তুমি কি ইউ-বানে (মেট্রো) আসো?"
              },
              {
                who: "Rafiq",
                de: "Ja, genau! Mit der U-Bahn brauche ich nur zwanzig Minuten.",
                bn: "হ্যাঁ, ঠিক তাই! ইউ-বানে আমার মাত্র বিশ মিনিট লাগে।"
              }
            ],
            questions: [
              {
                id: "A1-H1-Q4",
                promptDe: "Wie fährt Rafiq jetzt zur Arbeit?",
                promptBn: "রফিক এখন কীভাবে কাজে যান?",
                type: "mc",
                options: [
                  "a) Mit der U-Bahn",
                  "b) Mit dem Bus",
                  "c) Mit dem Auto"
                ],
                answer: 0,
                explainBn: "রফিকের গাড়ি নেই এবং আগে তিনি বাসে যেতেন ('bin ich oft mit dem Bus gefahren')। এখন তিনি ইউ-বানে ('Mit der U-Bahn') কাজে যান। তাই উত্তর a)।",
                grammarMod: 9
              }
            ]
          },
          {
            id: "A1-H1-T5",
            titleDe: "Am Wochenende",
            titleBn: "সাপ্তাহিক ছুটিতে",
            lines: [
              {
                who: "Markus",
                de: "Hallo Samira! Wie war dein Wochenende? Warst du im Kino?",
                bn: "হ্যালো সামিরা! তোমার সাপ্তাহিক ছুটি কেমন কাটল? তুমি কি সিনেমা হলে গিয়েছিলে?"
              },
              {
                who: "Samira",
                de: "Nein, das Wetter war sehr schön und sonnig. Ich bin mit meiner Freundin nach Potsdam gefahren.",
                bn: "না, আবহাওয়া খুব সুন্দর ও রোদেলা ছিল। আমি আমার বান্ধবীর সাথে পটসডামে গিয়েছিলাম।"
              },
              {
                who: "Markus",
                de: "Toll! Habt ihr dort ein Museum besucht?",
                bn: "দারুণ! তোমরা কি সেখানে কোনো জাদুঘর দেখেছ?"
              },
              {
                who: "Samira",
                de: "Nein, wir sind im Park spazieren gegangen und haben Eis gegessen.",
                bn: "না, আমরা পার্কে হাঁটতে গিয়েছিলাম এবং আইসক্রিম খেয়েছি।"
              }
            ],
            questions: [
              {
                id: "A1-H1-Q5",
                promptDe: "Was hat Samira am Wochenende gemacht?",
                promptBn: "সামিরা সাপ্তাহিক ছুটিতে কী করেছেন?",
                type: "mc",
                options: [
                  "a) Sie war im Kino.",
                  "b) Sie hat ein Museum besucht.",
                  "c) Sie ist nach Potsdam gefahren."
                ],
                answer: 2,
                explainBn: "সামিরা সিনেমা হলে ('Kino') বা জাদুঘরে ('Museum') যাননি। তিনি বান্ধবীর সাথে পটসডামে গিয়েছিলেন ('Ich bin mit meiner Freundin nach Potsdam gefahren')। তাই উত্তর c)।",
                grammarMod: 12
              }
            ]
          },
          {
            id: "A1-H1-T6",
            titleDe: "In der Firma",
            titleBn: "অফিসে",
            lines: [
              {
                who: "Besucher",
                de: "Entschuldigung! Ich habe um elf Uhr einen Termin bei Frau Weber. Wo ist ihr Büro?",
                bn: "মাফ করবেন! সকাল ১১টায় মিসেস ভেবারের সাথে আমার একটি মিটিং আছে। তাঁর অফিস কোথায়?"
              },
              {
                who: "Empfang",
                de: "Frau Weber ist heute nicht im ersten Stock. Ihr Büro ist jetzt im zweiten Stock, Zimmer 214.",
                bn: "মিসেস ভেবার আজ প্রথম তলায় নেই। তাঁর অফিস এখন দ্বিতীয় তলায়, কক্ষ ২১৪।"
              },
              {
                who: "Besucher",
                de: "Im zweiten Stock, Zimmer 214? Vielen Dank!",
                bn: "দ্বিতীয় তলায়, কক্ষ ২১৪? অনেক ধন্যবাদ!"
              },
              {
                who: "Empfang",
                de: "Bitte schön! Der Aufzug ist gleich dort links.",
                bn: "কোনো ব্যাপার না! লিফটটি ঠিক ওখানে বাম দিকে।"
              }
            ],
            questions: [
              {
                id: "A1-H1-Q6",
                promptDe: "Wo ist das Büro von Frau Weber jetzt?",
                promptBn: "মিসেস ভেবারের অফিস এখন কোথায়?",
                type: "mc",
                options: [
                  "a) Im zweiten Stock, Zimmer 214",
                  "b) Im ersten Stock, Zimmer 214",
                  "c) Im zweiten Stock, Zimmer 114"
                ],
                answer: 0,
                explainBn: "রিসেপশন থেকে জানানো হয়েছে মিসেস ভেবার প্রথম তলায় নন, তাঁর অফিস এখন দ্বিতীয় তলায়, কক্ষ ২১৪ ('im zweiten Stock, Zimmer 214')। তাই উত্তর a)।",
                grammarMod: 16
              }
            ]
          }
        ]
      },
      {
        teil: 2,
        titleDe: "Teil 2: Durchsagen",
        titleBn: "অংশ ২: জনসম্মুখে ঘোষণা (Durchsagen)",
        maxPlays: 1,
        instructionBn: "স্টেশন, সুপারমার্কেট, বিমানবন্দর ও দোকানের প্রতিটি ঘোষণা আপনি মাত্র ১ বার শুনতে পারবেন। শুনে বাক্যটি সঠিক (Richtig) না ভুল (Falsch) তা বাছাই করুন।",
        tracks: [
          {
            id: "A1-H2-T1",
            titleDe: "Durchsage am Bahnhof",
            titleBn: "রেলস্টেশনে ঘোষণা",
            lines: [
              {
                who: "Durchsage",
                de: "Achtung, eine Information für die Fahrgäste nach Köln!",
                bn: "মনোযোগ দিন, কোলনগামী যাত্রীদের জন্য একটি ঘোষণা!"
              },
              {
                who: "Durchsage",
                de: "Der Zug ICE 512 nach Köln fährt heute nicht von Gleis 7. Er fährt heute von Gleis 11.",
                bn: "কোলনগামী ট্রেন ICE 512 আজ প্ল্যাটফর্ম ৭ থেকে ছাড়ছে না। এটি আজ প্ল্যাটফর্ম ১১ থেকে ছাড়বে।"
              },
              {
                who: "Durchsage",
                de: "Bitte gehen Sie sofort zu Gleis 11! Abfahrt ist in fünf Minuten.",
                bn: "দয়া করে এখনই প্ল্যাটফর্ম ১১-এ যান! পাঁচ মিনিটের মধ্যে ট্রেন ছাড়বে।"
              }
            ],
            questions: [
              {
                id: "A1-H2-Q1",
                promptDe: "Der Zug nach Köln fährt heute von Gleis 11 ab.",
                promptBn: "কোলনগামী ট্রেনটি আজ প্ল্যাটফর্ম ১১ থেকে ছাড়ছে।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 0,
                explainBn: "ঘোষণায় বলা হয়েছে: 'Der Zug ICE 512 nach Köln fährt heute nicht von Gleis 7. Er fährt heute von Gleis 11.' অর্থাৎ ট্রেনটি প্ল্যাটফর্ম ১১ থেকে ছাড়বে। উত্তর Richtig।",
                grammarMod: 11
              }
            ]
          },
          {
            id: "A1-H2-T2",
            titleDe: "Durchsage im Supermarkt",
            titleBn: "সুপারমার্কেটে ঘোষণা",
            lines: [
              {
                who: "Durchsage",
                de: "Liebe Kundinnen und Kunden! Heute haben wir ein Angebot beim Obst und Gemüse.",
                bn: "প্রিয় ক্রেতাবৃন্দ! আজ আমাদের ফল ও সবজির বিভাগে একটি বিশেষ ছাড় রয়েছে।"
              },
              {
                who: "Durchsage",
                de: "Ein Kilo Bananen kostet heute nur 1,20 Euro und ein Kilo Tomaten kostet 1,80 Euro.",
                bn: "এক কেজি কলার দাম আজ মাত্র ১.২০ ইউরো এবং এক কেজি টমেটোর দাম ১.৮০ ইউরো।"
              },
              {
                who: "Durchsage",
                de: "Das Angebot ist nur heute bis 20:00 Uhr. Vielen Dank für Ihren Einkauf!",
                bn: "এই ছাড়টি শুধু আজ রাত ২০:০০টা পর্যন্ত। আপনার কেনাকাটার জন্য অনেক ধন্যবাদ!"
              }
            ],
            questions: [
              {
                id: "A1-H2-Q2",
                promptDe: "Ein Kilo Tomaten kostet heute 1,20 Euro.",
                promptBn: "এক কেজি টমেটোর দাম আজ ১.২০ ইউরো।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 1,
                explainBn: "ঘোষণায় বলা হয়েছে এক কেজি কলার ('Bananen') দাম ১.২০ ইউরো, কিন্তু এক কেজি টমেটোর ('Tomaten') দাম ১.৮০ ইউরো। তাই উত্তর Falsch।",
                grammarMod: 5
              }
            ]
          },
          {
            id: "A1-H2-T3",
            titleDe: "Durchsage am Flughafen",
            titleBn: "বিমানবন্দরে ঘোষণা",
            lines: [
              {
                who: "Durchsage",
                de: "Achtung! Eine Durchsage für Herrn Rahim Uddin, Flug LH 402 nach Frankfurt.",
                bn: "মনোযোগ দিন! ফ্রাঙ্কফুর্টগামী ফ্লাইট LH 402-এর যাত্রী জনাব রহিম উদ্দিনের জন্য একটি ঘোষণা।"
              },
              {
                who: "Durchsage",
                de: "Bitte kommen Sie sofort zum Ausgang B14. Das Flugzeug startet in zehn Minuten.",
                bn: "দয়া করে এখনই গেট (Ausgang) B14-এ আসুন। বিমানটি দশ মিনিটের মধ্যে ছাড়বে।"
              }
            ],
            questions: [
              {
                id: "A1-H2-Q3",
                promptDe: "Herr Rahim Uddin muss sofort zum Ausgang B14 kommen.",
                promptBn: "জনাব রহিম উদ্দিনকে এখনই গেট B14-এ আসতে হবে।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 0,
                explainBn: "বিমানবন্দরের ঘোষণায় বলা হয়েছে: 'Bitte kommen Sie sofort zum Ausgang B14.' (এখনই গেট B14-এ আসুন)। তাই উত্তর Richtig।",
                grammarMod: 15
              }
            ]
          },
          {
            id: "A1-H2-T4",
            titleDe: "Durchsage im Kaufhaus",
            titleBn: "ডিপার্টমেন্টাল স্টোরে ঘোষণা",
            lines: [
              {
                who: "Durchsage",
                de: "Liebe Gäste! Unser Kaufhaus schließt in fünfzehn Minuten, um 20:00 Uhr.",
                bn: "প্রিয় অতিথিবৃন্দ! আমাদের ডিপার্টমেন্টাল স্টোর পনেরো মিনিটের মধ্যে, রাত ২০:০০টায় বন্ধ হয়ে যাবে।"
              },
              {
                who: "Durchsage",
                de: "Bitte gehen Sie jetzt zur Kasse im Erdgeschoss. Morgen öffnen wir wieder um 9:00 Uhr.",
                bn: "দয়া করে এখন নিচতলার ক্যাশ কাউন্টারে যান। আগামীকাল আমরা আবার সকাল ৯:০০টায় খুলব।"
              }
            ],
            questions: [
              {
                id: "A1-H2-Q4",
                promptDe: "Morgen öffnet das Kaufhaus um 8:00 Uhr.",
                promptBn: "আগামীকাল ডিপার্টমেন্টাল স্টোরটি সকাল ৮:০০টায় খুলবে।",
                type: "rf",
                options: ["Richtig", "Falsch"],
                answer: 1,
                explainBn: "ঘোষণায় স্পষ্ট বলা হয়েছে: 'Morgen öffnen wir wieder um 9:00 Uhr.' অর্থাৎ আগামীকাল সকাল ৯:০০টায় খুলবে, ৮:০০টায় নয়। তাই উত্তর Falsch।",
                grammarMod: 7
              }
            ]
          }
        ]
      },
      {
        teil: 3,
        titleDe: "Teil 3: Telefonansagen & Mailbox",
        titleBn: "অংশ ৩: টেলিফোন বার্তা ও ভয়েসমেল (Mailbox)",
        maxPlays: 2,
        instructionBn: "প্রতিটি টেলিফোন বার্তা আপনি সর্বোচ্চ ২ বার শুনতে পারবেন। শুনে প্রতিটি প্রশ্নের সঠিক উত্তর (a, b বা c) বাছাই করুন।",
        tracks: [
          {
            id: "A1-H3-T1",
            titleDe: "Nachricht von Lukas",
            titleBn: "লুকাসের বার্তা",
            lines: [
              {
                who: "Lukas",
                de: "Hallo Imrul, hier ist Lukas. Wir wollen heute Abend zusammen essen.",
                bn: "হ্যালো ইমরুল, আমি লুকাস বলছি। আমরা আজ সন্ধ্যায় একসাথে খেতে চাই।"
              },
              {
                who: "Lukas",
                de: "Ich habe heute leider viel Arbeit im Büro. Um 18:00 Uhr kann ich leider nicht kommen.",
                bn: "আজ অফিসে দুর্ভাগ্যবশত আমার অনেক কাজ আছে। সন্ধ্যা ১৮:০০টায় আমি আসতে পারব না।"
              },
              {
                who: "Lukas",
                de: "Kannst du um 19:30 Uhr zum Bahnhof kommen? Ruf mich bitte zurück! Tschüss!",
                bn: "তুমি কি সন্ধ্যা ১৯:৩০টায় স্টেশনে আসতে পারবে? দয়া করে আমাকে পাল্টা ফোন করো! বিদায়!"
              }
            ],
            questions: [
              {
                id: "A1-H3-Q1",
                promptDe: "Wann möchte Lukas Imrul treffen?",
                promptBn: "লুকাস ইমরুলের সাথে কখন দেখা করতে চান?",
                type: "mc",
                options: [
                  "a) Um 18:00 Uhr",
                  "b) Um 19:30 Uhr",
                  "c) Um 20:30 Uhr"
                ],
                answer: 1,
                explainBn: "লুকাসের অফিসে অনেক কাজ থাকায় সন্ধ্যা ১৮:০০টায় তিনি আসতে পারবেন না। তিনি ১৯:৩০টায় ('um 19:30 Uhr') স্টেশনে আসতে বলেছেন। তাই উত্তর b)।",
                grammarMod: 7
              }
            ]
          },
          {
            id: "A1-H3-T2",
            titleDe: "Anruf von der Sprachschule",
            titleBn: "ভাষা স্কুল থেকে ফোন",
            lines: [
              {
                who: "Frau König",
                de: "Guten Tag, Herr Hasan! Hier ist Frau König von der Sprachschule Dialog.",
                bn: "শুভ দিন, জনাব হাসান! আমি ডায়ালগ ভাষা স্কুল থেকে মিসেস ক্যোনিগ বলছি।"
              },
              {
                who: "Frau König",
                de: "Ihr Zertifikat für Deutsch A1 ist da! Sie können es am Dienstag oder am Mittwoch abholen.",
                bn: "আপনার জার্মান A1-এর সার্টিফিকেট চলে এসেছে! আপনি মঙ্গলবার অথবা বুধবার এটি সংগ্রহ করতে পারবেন।"
              },
              {
                who: "Frau König",
                de: "Unser Büro ist von 9:00 bis 15:00 Uhr geöffnet. Bei Fragen rufen Sie bitte an: 040 52 84 19. Auf Wiederhören!",
                bn: "আমাদের অফিস সকাল ৯:০০ থেকে বিকেল ১৫:০০টা পর্যন্ত খোলা থাকে। কোনো প্রশ্ন থাকলে দয়া করে ফোন করুন: ০৪০ ৫২ ৮৪ ১৯। বিদায়!"
              }
            ],
            questions: [
              {
                id: "A1-H3-Q2",
                promptDe: "Wie ist die Telefonnummer von der Sprachschule?",
                promptBn: "ভাষা স্কুলের ফোন নম্বর কত?",
                type: "mc",
                options: [
                  "a) 040 52 48 19",
                  "b) 040 52 84 91",
                  "c) 040 52 84 19"
                ],
                answer: 2,
                explainBn: "বার্তার শেষে মিসেস ক্যোনিগ নম্বরটি বলেছেন: '040 52 84 19'। অঙ্কগুলো সঠিকভাবে মেলালে উত্তর c)।",
                grammarMod: 2
              }
            ]
          },
          {
            id: "A1-H3-T3",
            titleDe: "Anrufbeantworter der Arztpraxis",
            titleBn: "ডাক্তারের চেম্বারের স্বয়ংক্রিয় বার্তা",
            lines: [
              {
                who: "Ansage",
                de: "Guten Tag! Hier ist der Anrufbeantworter von Praxis Dr. Hoffmann.",
                bn: "শুভ দিন! এটি ডা. হফম্যানের চেম্বারের স্বয়ংক্রিয় বার্তা।"
              },
              {
                who: "Ansage",
                de: "Unsere Praxis macht Urlaub vom 10. August bis zum 21. August.",
                bn: "আমাদের চেম্বার ১০ আগস্ট থেকে ২১ আগস্ট পর্যন্ত ছুটিতে আছে।"
              },
              {
                who: "Ansage",
                de: "Ab Montag, dem 24. August, sind wir wieder für Sie da. Für Notfälle rufen Sie bitte Dr. Lange an.",
                bn: "সোমবার ২৪ আগস্ট থেকে আমরা আবার আপনাদের জন্য আছি। জরুরি প্রয়োজনে দয়া করে ডা. লাঙ্গেকে ফোন করুন।"
              }
            ],
            questions: [
              {
                id: "A1-H3-Q3",
                promptDe: "Ab wann ist die Praxis Dr. Hoffmann wieder geöffnet?",
                promptBn: "ডা. হফম্যানের চেম্বার আবার কবে থেকে খোলা থাকবে?",
                type: "mc",
                options: [
                  "a) Ab dem 24. August",
                  "b) Ab dem 21. August",
                  "c) Ab dem 10. August"
                ],
                answer: 0,
                explainBn: "চেম্বারটি ১০ আগস্ট থেকে ২১ আগস্ট পর্যন্ত ছুটিতে ('Urlaub') আছে এবং ২৪ আগস্ট ('Ab Montag, dem 24. August') থেকে আবার খুলবে। তাই উত্তর a)।",
                grammarMod: 16
              }
            ]
          },
          {
            id: "A1-H3-T4",
            titleDe: "Nachricht von der Werkstatt",
            titleBn: "রিপেয়ার শপ (Werkstatt) থেকে বার্তা",
            lines: [
              {
                who: "Herr Krause",
                de: "Guten Tag, Frau Rahman! Hier ist Krause von Fahrrad-Service.",
                bn: "শুভ দিন, মিসেস রহমান! আমি বাইসাইকেল সার্ভিস থেকে ক্রাউজে বলছি।"
              },
              {
                who: "Herr Krause",
                de: "Wir haben Ihr Fahrrad repariert. Es fährt wieder sehr gut!",
                bn: "আমরা আপনার বাইসাইকেলটি মেরামত করেছি। এটি আবার খুব ভালো চলছে!"
              },
              {
                who: "Herr Krause",
                de: "Die Reparatur kostet 35 Euro. Sie können das Fahrrad heute bis 18:00 Uhr oder morgen ab 9:00 Uhr abholen.",
                bn: "মেরামতের খরচ ৩৫ ইউরো। আপনি আজ সন্ধ্যা ১৮:০০টা পর্যন্ত অথবা আগামীকাল সকাল ৯:০০টা থেকে সাইকেলটি নিতে পারবেন।"
              }
            ],
            questions: [
              {
                id: "A1-H3-Q4",
                promptDe: "Was sagt Herr Krause über das Fahrrad?",
                promptBn: "জনাব ক্রাউজে বাইসাইকেলটি সম্পর্কে কী বলেছেন?",
                type: "mc",
                options: [
                  "a) Das Fahrrad ist noch kaputt.",
                  "b) Das Fahrrad ist fertig und kostet 35 Euro.",
                  "c) Die Werkstatt ist heute geschlossen."
                ],
                answer: 1,
                explainBn: "জনাব ক্রাউজে জানান সাইকেলটি মেরামত হয়ে গেছে ('Wir haben Ihr Fahrrad repariert'), খরচ ৩৫ ইউরো এবং আজ ১৮:০০টা পর্যন্ত নেওয়া যাবে। তাই উত্তর b)।",
                grammarMod: 12
              }
            ]
          },
          {
            id: "A1-H3-T5",
            titleDe: "Nachricht von der Vermieterin",
            titleBn: "বাড়িওয়ালির বার্তা",
            lines: [
              {
                who: "Frau Becker",
                de: "Hallo Herr Karim! Hier ist Ihre Vermieterin, Frau Becker.",
                bn: "হ্যালো জনাব করিম! আমি আপনার বাড়িওয়ালি মিসেস বেকার বলছি।"
              },
              {
                who: "Frau Becker",
                de: "Am Freitag um 14:00 Uhr kommt der Handwerker vorbei. Er prüft die Heizung im Wohnzimmer.",
                bn: "শুক্রবার দুপুর ১৪:০০টায় মিস্ত্রি বাসায় আসবেন। তিনি বসার ঘরের হিটার (Heizung) পরীক্ষা করবেন।"
              },
              {
                who: "Frau Becker",
                de: "Sind Sie am Freitag zu Hause? Oder geben Sie bitte den Schlüssel bei Frau Schulz im Erdgeschoss ab. Danke!",
                bn: "আপনি কি শুক্রবার বাসায় থাকবেন? অথবা দয়া করে নিচতলার মিসেস শুলৎসের কাছে চাবিটি দিয়ে রাখুন। ধন্যবাদ!"
              }
            ],
            questions: [
              {
                id: "A1-H3-Q5",
                promptDe: "Warum kommt der Handwerker am Freitag?",
                promptBn: "শুক্রবার মিস্ত্রি কেন আসবেন?",
                type: "mc",
                options: [
                  "a) Er bringt einen Schlüssel.",
                  "b) Er putzt die Küche.",
                  "c) Er prüft die Heizung."
                ],
                answer: 2,
                explainBn: "বাড়িওয়ালি মিসেস বেকার বলেছেন: 'Er prüft die Heizung im Wohnzimmer.' অর্থাৎ মিস্ত্রি বসার ঘরের হিটার পরীক্ষা করতে আসবেন। তাই উত্তর c)।",
                grammarMod: 6
              }
            ]
          }
        ]
      }
    ],
    schreiben: [
      {
        id: "A1-S1-T1",
        teil: 1,
        mode: "form",
        recommendedMin: 5,
        titleDe: "Teil 1: Formular ausfüllen — Deutschkurs-Anmeldung",
        titleBn: "অংশ ১: ফরম পূরণ — জার্মান কোর্সে নিবন্ধন",
        instructionBn: "নিচের অনুচ্ছেদটি ভালোভাবে পড়ুন এবং নিবন্ধন ফরমের ৫টি ফাঁকা ঘর (১–৫) সঠিক জার্মান শব্দ বা সংখ্যা দিয়ে পূরণ করুন।",
        scenarioDe:
          "Ihr Freund Farhan Ahmed kommt aus Bangladesch und wohnt jetzt in München, Goethestraße 14 (Postleitzahl: 80336). Er ist 23 Jahre alt, ledig und hat keine Kinder. Er möchte ab dem 1. Juni einen Deutschkurs am Abend besuchen. Er möchte den Kurs mit Karte bezahlen. Bitte füllen Sie fünf Informationen im Anmeldeformular aus!",
        scenarioBn:
          "আপনার বন্ধু ফারহান আহমেদ বাংলাদেশ থেকে এসেছেন এবং এখন মিউনিখের গোয়েটেস্ট্রাসে ১৪ (পোস্টকোড: ৮০৩৩৬) ঠিকানায় থাকেন। তাঁর বয়স ২৩ বছর, তিনি অবিবাহিত এবং তাঁর কোনো সন্তান নেই। তিনি ১ জুন থেকে সন্ধ্যার একটি জার্মান কোর্স করতে চান। তিনি কার্ডে কোর্স ফি পরিশোধ করতে চান। দয়া করে নিবন্ধন ফরমের ৫টি তথ্য পূরণ করুন!",
        fields: [
          {
            key: "wohnort",
            labelDe: "1. Wohnort (Stadt)",
            labelBn: "১. বর্তমান শহর (Wohnort)",
            answers: ["München", "Muenchen", "80336 München", "80336 Muenchen"],
            hintBn: "অনুচ্ছেদে দেখুন: 'wohnt jetzt in ...' — শহরের জার্মান নাম লিখুন।"
          },
          {
            key: "familienstand",
            labelDe: "2. Familienstand",
            labelBn: "২. বৈবাহিক অবস্থা (Familienstand)",
            answers: ["ledig", "Ledig"],
            hintBn: "তিনি বিবাহিত না অবিবাহিত? অনুচ্ছেদে একটি জার্মান শব্দ দেওয়া আছে (মডিউল ০৩)।"
          },
          {
            key: "kursbeginn",
            labelDe: "3. Kursbeginn (Datum)",
            labelBn: "৩. কোর্স শুরুর তারিখ (Kursbeginn)",
            answers: ["1. Juni", "01. Juni", "1.6.", "01.06.", "am 1. Juni", "ab 1. Juni", "ab dem 1. Juni"],
            hintBn: "কোর্স কোন তারিখ থেকে শুরু হবে? ('ab dem ...')।"
          },
          {
            key: "kurszeit",
            labelDe: "4. Kurszeit (Vormittag / Abend)",
            labelBn: "৪. কোর্সের সময় (Vormittag / Abend)",
            answers: ["Abend", "am Abend", "Abendkurs"],
            hintBn: "তিনি সকালে (Vormittag) না সন্ধ্যায় (Abend) কোর্স করতে চান?"
          },
          {
            key: "zahlungsart",
            labelDe: "5. Zahlungsart (bar / mit Karte)",
            labelBn: "৫. পরিশোধের মাধ্যম (bar / mit Karte)",
            answers: ["mit Karte", "Karte", "EC-Karte", "Bankkarte"],
            hintBn: "তিনি কীভাবে ফি পরিশোধ করবেন—নগদ (bar) না কার্ডে (mit Karte)?"
          }
        ],
        grammarMods: [2, 3, 5, 15, 16]
      },
      {
        id: "A1-S2-T1",
        teil: 2,
        mode: "text",
        recommendedMin: 15,
        titleDe: "Teil 2 (Aufgabe 1): E-Mail an eine Sprachschule",
        titleBn: "অংশ ২ (টাস্ক ১): ভাষা স্কুলে আনুষ্ঠানিক ই-মেইল",
        instructionBn: "প্রায় ৩০ শব্দে একটি ছোট ও ভদ্র ই-মেইল লিখুন। নিচের ৩টি মূল পয়েন্ট (Leitpunkte) অবশ্যই যুক্ত করুন এবং শুরুতে সম্বোধন ও শেষে বিদায় শুভেচ্ছা দিন।",
        scenarioDe:
          "Sie wohnen bald in Hamburg und suchen einen Deutschkurs bei der Sprachschule 'Hallo Deutsch'. Schreiben Sie eine E-Mail!",
        scenarioBn:
          "আপনি শীঘ্রই হামবুর্গে থাকবেন এবং 'Hallo Deutsch' ভাষা স্কুলে একটি জার্মান কোর্স খুঁজছেন। একটি ই-মেইল লিখুন!",
        targetWords: [25, 40],
        excludeGreetingNote: false,
        leitpunkte: [
          {
            de: "Warum schreiben Sie?",
            bn: "আপনি কেন ই-মেইল লিখছেন? (কোর্স খুঁজছেন)"
          },
          {
            de: "Fragen Sie nach den Kurszeiten und dem Preis.",
            bn: "কোর্সের সময়সূচি ও খরচ সম্পর্কে জিজ্ঞাসা করুন।"
          },
          {
            de: "Fragen Sie: Wie können Sie sich anmelden?",
            bn: "জিজ্ঞাসা করুন: কীভাবে নিবন্ধন করতে পারবেন?"
          }
        ],
        redemittel: [
          {
            de: "Sehr geehrte Damen und Herren,",
            bn: "মাননীয় মহোদয়/মহোদয়া (আনুষ্ঠানিক সম্বোধন)"
          },
          {
            de: "ich wohne bald in Hamburg und möchte einen Deutschkurs machen.",
            bn: "আমি শীঘ্রই হামবুর্গে থাকব এবং একটি জার্মান কোর্স করতে চাই।"
          },
          {
            de: "Wann ist der Kurs und wie viel kostet er?",
            bn: "কোর্সটি কখন হয় এবং এর খরচ কত?"
          },
          {
            de: "Wie kann ich mich anmelden?",
            bn: "আমি কীভাবে নিবন্ধন করতে পারি?"
          },
          {
            de: "Vielen Dank für Ihre Antwort!",
            bn: "আপনার উত্তরের জন্য অনেক ধন্যবাদ!"
          },
          {
            de: "Mit freundlichen Grüßen",
            bn: "বিনীত শুভেচ্ছাসহ (আনুষ্ঠানিক বিদায়)"
          }
        ],
        modelDe:
          "Sehr geehrte Damen und Herren,\n" +
          "ich wohne bald in Hamburg und möchte einen Deutschkurs machen. Wann ist der Kurs und wie viel kostet er? Wie kann ich mich anmelden? Vielen Dank!\n" +
          "Mit freundlichen Grüßen\n" +
          "Rafiq Hasan",
        modelBn:
          "মাননীয় মহোদয়/মহোদয়া,\n" +
          "আমি শীঘ্রই হামবুর্গে থাকব এবং একটি জার্মান কোর্স করতে চাই। কোর্সটি কখন হয় এবং এর খরচ কত? আমি কীভাবে নিবন্ধন করতে পারি? অনেক ধন্যবাদ!\n" +
          "বিনীত শুভেচ্ছাসহ\n" +
          "রফিক হাসান",
        grammarMods: [2, 4, 5, 10, 15]
      },
      {
        id: "A1-S2-T2",
        teil: 2,
        mode: "text",
        recommendedMin: 15,
        titleDe: "Teil 2 (Aufgabe 2): Einladung — Antwort an eine Freundin",
        titleBn: "অংশ ২ (টাস্ক ২): দাওয়াতের উত্তর — বান্ধবীকে ই-মেইল",
        instructionBn: "আপনার বান্ধবী আনা আপনাকে শনিবার তাঁর জন্মদিনের পার্টিতে দাওয়াত দিয়েছেন। প্রায় ৩০ শব্দে একটি বন্ধুত্বপূর্ণ উত্তর লিখুন এবং নিচের ৩টি পয়েন্ট যুক্ত করুন।",
        scenarioDe:
          "Ihre Freundin Anna hat am Samstag Geburtstag und lädt Sie zur Party ein. Schreiben Sie eine E-Mail an Anna.",
        scenarioBn:
          "আপনার বান্ধবী আনার শনিবার জন্মদিন এবং তিনি আপনাকে পার্টিতে দাওয়াত দিয়েছেন। আনাকে একটি ই-মেইল লিখুন।",
        targetWords: [25, 40],
        excludeGreetingNote: false,
        leitpunkte: [
          {
            de: "Sagen Sie Danke für die Einladung.",
            bn: "দাওয়াতের জন্য ধন্যবাদ জানান।"
          },
          {
            de: "Schreiben Sie: Sie kommen gern. Wann kommen Sie?",
            bn: "লিখুন: আপনি আনন্দের সাথে আসবেন এবং কখন আসবেন।"
          },
          {
            de: "Fragen Sie: Was können Sie zur Party mitbringen?",
            bn: "জিজ্ঞাসা করুন: আপনি পার্টিতে কী নিয়ে আসতে পারবেন?"
          }
        ],
        redemittel: [
          {
            de: "Liebe Anna,",
            bn: "প্রিয় আনা (বন্ধুত্বপূর্ণ সম্বোধন)"
          },
          {
            de: "vielen Dank für deine Einladung!",
            bn: "তোমার দাওয়াতের জন্য অনেক ধন্যবাদ!"
          },
          {
            de: "Ich komme sehr gern zu deiner Party.",
            bn: "আমি খুব আনন্দের সাথে তোমার পার্টিতে আসব।"
          },
          {
            de: "Am Samstag komme ich um 19:00 Uhr.",
            bn: "শনিবার সন্ধ্যা ১৯:০০টায় আমি আসব।"
          },
          {
            de: "Was kann ich mitbringen? Kuchen oder Getränke?",
            bn: "আমি কী নিয়ে আসতে পারি? কেক নাকি পানীয়?"
          },
          {
            de: "Viele Grüße",
            bn: "অনেক শুভেচ্ছা (বন্ধুত্বপূর্ণ বিদায়)"
          }
        ],
        modelDe:
          "Liebe Anna,\n" +
          "vielen Dank für deine Einladung! Ich komme sehr gern zu deiner Party. Am Samstag komme ich um 19:00 Uhr. Was kann ich mitbringen? Kuchen oder Getränke? Schreib mir bitte!\n" +
          "Viele Grüße\n" +
          "Nadia",
        modelBn:
          "প্রিয় আনা,\n" +
          "তোমার দাওয়াতের জন্য অনেক ধন্যবাদ! আমি খুব আনন্দের সাথে তোমার পার্টিতে আসব। শনিবার সন্ধ্যা ১৯:০০টায় আমি আসব। আমি কী নিয়ে আসতে পারি? কেক নাকি পানীয়? দয়া করে আমাকে লিখো!\n" +
          "অনেক শুভেচ্ছা\n" +
          "নাদিয়া",
        grammarMods: [4, 7, 9, 10, 11, 15, 16]
      }
    ]
  };
})();
