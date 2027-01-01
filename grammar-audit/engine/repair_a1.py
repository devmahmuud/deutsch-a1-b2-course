#!/usr/bin/env python3
"""
Phase 1 Surgical Repair Script for Deutsch A1 (courses/a1.js).
Reads untouched A1/raw/a1-parsed.json and applies all Zero-Unexplained-Grammar
repairs, full grammar tables, Bengali grammar titles, module guides, targeted
quizzes, and linguistic bug fixes — writing the repaired courses/a1.js.
"""
import json
import os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RAW_A1 = os.path.join(ROOT, "A1", "raw", "a1-parsed.json")
OUT_A1 = os.path.join(ROOT, "courses", "a1.js")

with open(RAW_A1, "r", encoding="utf-8") as f:
    course = json.load(f)

# ---------------------------------------------------------------------------
# 1. Pronunciation guide fix (sounds[0]: Käse has long ä, Äpfel has short ä)
# ---------------------------------------------------------------------------
course["sounds"][0] = [
    "ä",
    "Äpfel / Käse",
    "short “ä” like “e” in bed (Äpfel); long “ä” like “air” without r (Käse)",
    "হ্রস্ব “ä” ইংরেজি bed-এর “এ”-র মতো (Äpfel); দীর্ঘ “ä” লম্বা “এ”-র মতো (Käse)"
]

# ---------------------------------------------------------------------------
# 2. Bengali grammar titles & 2 bilingual study guides for all 16 A1 modules
# ---------------------------------------------------------------------------
BN_GRAMMAR_TITLES = [
    "sein (হওয়া) ক্রিয়া এবং du বনাম Sie",
    "১৩–৯৯ সংখ্যা, A–Z বর্ণমালা ও নিয়মিত ক্রিয়া",
    "আর্টিকেল (der/die/das), haben এবং অধিকারসূচক শব্দ (mein/dein/Ihr)",
    "Akkusativ (den/einen), möchten এবং Akkusativ অব্যয় (für, ohne, gegen, durch)",
    "বিশেষ্যের বহুবচন (Plural) ও nehmen ক্রিয়া",
    "es gibt, kein এবং nicht-এর ব্যবহার",
    "বিচ্ছিন্ন ক্রিয়া (Separable verbs) ও ২য় স্থানে ক্রিয়া",
    "পেশা (আর্টিকেল ছাড়া, -in), arbeiten, Sie-অনুরোধ এবং bei/seit",
    "Dativ অব্যয় (mit, zu, aus, bei, nach, seit, von) ও বহুবচন Dativ -n",
    "Modal ক্রিয়া können ও müssen",
    "gern দিয়ে পছন্দ বলা ও স্বরবর্ণ-পরিবর্তনশীল ক্রিয়া (lesen, fahren, sprechen)",
    "Perfekt – মুখের ভাষার অতীত কাল",
    "Akkusativ ও Dativ সর্বনাম এবং welch- / dies-",
    "war, hatte, wollen এবং দেশ-ভ্রমণের অব্যয় (nach, in, aus)",
    "অনুজ্ঞা (Imperative), dürfen, সর্বনাম man ও sich anmelden",
    "ক্রমবাচক সংখ্যা (Ordinal numbers), তারিখ ও সংযোজক (und, aber, oder, denn)"
]

MODULE_GUIDES = [
    [
        ["Learn <b>du</b> (friends/family) vs. <b>Sie</b> (adults/work) from day one — verb endings change with each pronoun.", "প্রথম দিন থেকেই <b>du</b> (বন্ধু/পরিবার) বনাম <b>Sie</b> (বড়/কর্মক্ষেত্র) আলাদা করে শিখুন—প্রতিটি সর্বনামে ক্রিয়ার রূপ বদলায়।"],
        ["Introduce yourself aloud in four short sentences: name, city, country and greeting.", "চারটি ছোট বাক্যে নিজের পরিচয় জোরে বলুন: নাম, শহর, দেশ ও শুভেচ্ছা।"]
    ],
    [
        ["German numbers 21–99 read backwards: <b>einundzwanzig</b> (one-and-twenty). Say your phone number and age aloud.", "২১–৯৯ জার্মানে উল্টোভাবে পড়া হয়: <b>einundzwanzig</b> (এক-এবং-বিশ)। আপনার ফোন নম্বর ও বয়স জোরে বলুন।"],
        ["Practise spelling your full name using the A–Z German alphabet in the Grammar tab.", "ব্যাকরণ ট্যাবের A–Z জার্মান বর্ণমালা দেখে নিজের পুরো নাম বানান করে বলার অনুশীলন করুন।"]
    ],
    [
        ["Always learn every noun with its coloured article (<b>der / die / das</b>) — it controls every future case!", "প্রতিটি বিশেষ্য সবসময় তার রঙিন আর্টিকেলসহ (<b>der / die / das</b>) শিখুন—সামনের সব কারক এর ওপর নির্ভর করে!"],
        ["Describe your family in four sentences using <b>haben</b> and <b>mein / meine</b>.", "<b>haben</b> ও <b>mein / meine</b> ব্যবহার করে চার বাক্যে আপনার পরিবারের বর্ণনা দিন।"]
    ],
    [
        ["Only masculine changes in the Accusative: <b>der → den</b>, <b>ein → einen</b>, <b>mein → meinen</b>, <b>Ihr → Ihren</b>.", "Akkusativ-এ শুধু পুংলিঙ্গ বদলায়: <b>der → den</b>, <b>ein → einen</b>, <b>mein → meinen</b>, <b>Ihr → Ihren</b>।"],
        ["Learn the four Accusative prepositions as a group: <b>für, ohne, gegen, durch</b>.", "চারটি Akkusativ অব্যয় একসাথে মুখস্থ করুন: <b>für, ohne, gegen, durch</b>।"]
    ],
    [
        ["All plural nouns use <b>die</b>. Learn each plural ending with its noun and say German prices with a comma (<b>3,20 €</b>).", "সব বহুবচন বিশেষ্যে <b>die</b> বসে। প্রতিটি শব্দের বহুবচন চিনুন এবং জার্মান দাম কমা দিয়ে বলুন (<b>3,20 €</b>)।"],
        ["Role-play buying three items at a supermarket and asking the price.", "সুপারমার্কেটে তিনটি জিনিস কেনা ও দাম জিজ্ঞেস করার অভিনয় করুন।"]
    ],
    [
        ["Use <b>kein</b> before nouns (<i>kein Balkon</i>) and <b>nicht</b> with adjectives or verbs (<i>nicht groß</i>).", "বিশেষ্যের আগে <b>kein</b> (<i>kein Balkon</i>) এবং বিশেষণ বা ক্রিয়ার সাথে <b>nicht</b> (<i>nicht groß</i>) বসান।"],
        ["Look around your room and say five sentences with <b>Es gibt …</b>", "নিজের ঘরের চারপাশ দেখে <b>Es gibt …</b> দিয়ে পাঁচটি বাক্য বলুন।"]
    ],
    [
        ["In a German main clause, the conjugated verb is ALWAYS in <b>position 2</b> — separable prefixes fly to the very end.", "জার্মান মূল বাক্যে ক্রিয়া সবসময় <b>২য় স্থানে</b> থাকে—আর separable উপসর্গ একদম শেষে চলে যায়।"],
        ["Say your daily routine from morning to evening using at least three separable verbs.", "অন্তত তিনটি separable ক্রিয়া ব্যবহার করে সকাল থেকে সন্ধ্যা পর্যন্ত আপনার দৈনন্দিন রুটিন বলুন।"]
    ],
    [
        ["No article with jobs (<i>Ich bin Koch</i>), add <b>-in</b> for women, and put the verb first for polite <b>Sie</b> requests (<i>Schicken Sie bitte…</i>).", "পেশার আগে আর্টিকেল নেই (<i>Ich bin Koch</i>), নারীর ক্ষেত্রে <b>-in</b> এবং ভদ্র <b>Sie</b> অনুরোধে ক্রিয়া শুরুতে বসে।"],
        ["Practise saying your job, workplace (<b>bei</b>) and years of experience (<b>seit</b>).", "আপনার পেশা, কর্মস্থল (<b>bei</b>) ও অভিজ্ঞতার বছর (<b>seit</b>) জার্মানে বলার অনুশীলন করুন।"]
    ],
    [
        ["In the Dative: <b>der/das → dem</b>, <b>die → der</b>, <b>plural → den + -n</b>. Learn the core Dative prepositions together.", "Dativ-এ: <b>der/das → dem</b>, <b>die → der</b>, <b>বহুবচন → den + -n</b>। মূল Dativ অব্যয়গুলো একসাথে শিখুন।"],
        ["Explain how you travel to work or class using <b>mit dem / mit der</b> and <b>zum / zur</b>.", "<b>mit dem / mit der</b> এবং <b>zum / zur</b> দিয়ে আপনি কীভাবে কাজে বা ক্লাসে যান তা বলুন।"]
    ],
    [
        ["Modal verbs (<b>können, müssen</b>) stand in position 2 and send the second verb to the very end in its infinitive.", "Modal ক্রিয়া (<b>können, müssen</b>) ২য় স্থানে বসে এবং দ্বিতীয় ক্রিয়াকে মূল রূপে একদম শেষে পাঠায়।"],
        ["Practise booking a doctor’s appointment and describing two symptoms aloud.", "ডাক্তারের অ্যাপয়েন্টমেন্ট নেওয়া ও দুটি উপসর্গ জোরে বলার অনুশীলন করুন।"]
    ],
    [
        ["Stem vowel changes (<b>e→i/ie, a→ä</b>) happen ONLY with <b>du</b> and <b>er/sie/es</b> — never with <b>ihr</b>!", "স্বরবর্ণের পরিবর্তন (<b>e→i/ie, a→ä</b>) শুধু <b>du</b> ও <b>er/sie/es</b>-এ হয়—<b>ihr</b>-এ কখনো নয়!"],
        ["Say three things you like doing with <b>gern</b> and two things you do <b>nicht gern</b>.", "<b>gern</b> দিয়ে পছন্দের তিনটি কাজ এবং <b>nicht gern</b> দিয়ে অপছন্দের দুটি কাজ বলুন।"]
    ],
    [
        ["Spoken past (<b>Perfekt</b>) = <b>haben / sein</b> in position 2 + <b>Partizip II</b> at the end. Movement verbs take <b>sein</b>.", "কথ্য অতীত (<b>Perfekt</b>) = ২য় স্থানে <b>haben / sein</b> + শেষে <b>Partizip II</b>। গতির ক্রিয়ায় <b>sein</b> বসে।"],
        ["Say five sentences about what you did yesterday using the Perfekt.", "Perfekt ব্যবহার করে গতকাল আপনি কী করেছেন তা পাঁচ বাক্যে বলুন।"]
    ],
    [
        ["Learn Accusative vs. Dative pronouns side by side, and remember <b>welch-</b> and <b>dies-</b> copy the endings of <b>der/die/das</b>!", "Akkusativ ও Dativ সর্বনাম পাশাপাশি শিখুন, এবং মনে রাখুন <b>welch-</b> ও <b>dies-</b> হুবহু <b>der/die/das</b>-এর প্রত্যয় নেয়!"],
        ["Point to three items of clothing and say whether you like them using <b>gefallen + Dative</b>.", "তিনটি পোশাক দেখিয়ে <b>gefallen + Dativ</b> দিয়ে সেগুলো আপনার কেমন লেগেছে বলুন।"]
    ],
    [
        ["For <b>sein</b> and <b>haben</b> in the past, Germans almost always use <b>war</b> and <b>hatte</b> rather than Perfekt.", "অতীতে <b>sein</b> ও <b>haben</b>-এর জন্য জার্মানরা প্রায় সবসময় Perfekt-এর বদলে <b>war</b> ও <b>hatte</b> ব্যবহার করে।"],
        ["Say where you were last year and which country you want to visit with <b>wollen</b>.", "গত বছর কোথায় ছিলেন এবং <b>wollen</b> দিয়ে কোন দেশে যেতে চান তা বলুন।"]
    ],
    [
        ["Use <b>dürfen</b> for permission and rules, and <b>man + 3rd-person singular</b> for general signs (<i>Hier darf man nicht rauchen</i>).", "অনুমতি ও নিয়মের জন্য <b>dürfen</b> এবং সাধারণ সাইনবোর্ডে <b>man + একবচন ক্রিয়া</b> ব্যবহার করুন।"],
        ["Write a 30-word Goethe A1 cancellation message following the model in Grammar Tip 5.", "ব্যাকরণ টিপ ৫-এর নমুনা অনুসরণ করে ৩০ শব্দের একটি Goethe A1 বার্তা লিখুন।"]
    ],
    [
        ["Dates with <b>am</b> always add <b>-en</b> to the ordinal: <b>am ersten Mai</b>, <b>am zwanzigsten April</b>. Watch the 4 irregulars!", "<b>am</b>-সহ তারিখে ক্রমবাচক সংখ্যার শেষে সবসময় <b>-en</b> বসে: <b>am ersten Mai</b>। ৪টি অনিয়মিত রূপ খেয়াল রাখুন!"],
        ["Say your birthday and two public holidays aloud, then take the 25-question <b>Abschlusstest</b>!", "আপনার জন্মদিন ও দুটি ছুটির দিন জার্মানে বলুন, তারপর ২৫ প্রশ্নের <b>Abschlusstest</b> দিন!"]
    ]
]

for idx, m in enumerate(course["M"]):
    m["grammar"]["title"][1] = BN_GRAMMAR_TITLES[idx]
    m["guide"] = MODULE_GUIDES[idx]

# ---------------------------------------------------------------------------
# 3. Module-by-module surgical grammar, table, vocab, quiz & linguistic fixes
# ---------------------------------------------------------------------------

# --- M01: Hallo! ---
m1 = course["M"][0]
# Fix Bengali calque for Bitte ("You're welcome" != স্বাগতম)
m1["vocab"][12] = "Bitte|Please / You’re welcome|দয়া করে / কোনো ব্যাপার না"
# Micro-note for ich komme / du kommst / Sie kommen (explaining M01 vocab[10], dlg[3-4], Q6)
m1["grammar"]["tips"].append([
    "Micro-note (<b>kommen</b>): ich komm<b>e</b> · du komm<b>st</b> · wir / Sie komm<b>en</b> (full regular verb rule in Stop 2).",
    "মাইক্রো-নোট (<b>kommen</b>): ich komme (আমি আসি) · du kommst · wir / Sie kommen (পূর্ণ নিয়ম ধাপ ২-এ)।"
])
m1["grammar"]["tips"].append([
    "Fixed greeting phrase: <b>Freut mich!</b> (Pleased to meet you! — literally “pleases me”; pronouns are taught in Stop 13).",
    "স্থির শুভেচ্ছা বাক্যাংশ: <b>Freut mich!</b> (আপনার সাথে পরিচিত হয়ে ভালো লাগল—সর্বনামের পূর্ণ নিয়ম ধাপ ১৩-এ)।"
])
# Eliminate premature possessive "mein" in M01 Q3 while testing exact same "du bist"
m1["quiz"][2] = {
    "q": ["Du ___ in Dhaka.", "তুমি ঢাকায় আছ।"],
    "o": ["bist", "bin", "ist", "sind"],
    "a": 0
}

# --- M02: Zahlen und Alphabet ---
m2 = course["M"][1]
m2["grammar"]["tips"].append([
    "Numbers check: 11 <b>elf</b> · 15 <b>fünfzehn</b> · 19 <b>neunzehn</b> · 40 vierzig · 60 sechzig · 70 siebzig · 1000 <b>tausend</b>.",
    "গুরুত্বপূর্ণ সংখ্যা: ১১ elf · ১৫ fünfzehn · ১৯ neunzehn · ৪০ vierzig · ৬০ sechzig · ৭০ siebzig · ১০০০ tausend।"
])
m2["grammar"]["tips"].append([
    "Full German Alphabet (26 + 4): <b>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z + Ä Ö Ü ß</b>.",
    "পূর্ণ জার্মান বর্ণমালা (২৬ + ৪): A B C D E F G H I J K L M N O P Q R S T U V W X Y Z এবং বিশেষ ৪টি: Ä, Ö, Ü, ß।"
])

# --- M03: Meine Familie ---
m3 = course["M"][2]
# Mark plural-only nouns with (Pl.)
m3["vocab"] = [
    "die Eltern (Pl.)|parents|মা-বাবা" if v.startswith("die Eltern|") else
    "die Geschwister (Pl.)|siblings|ভাই-বোন" if v.startswith("die Geschwister|") else v
    for v in m3["vocab"]
]
# Complete possessive table with feminine/plural forms & euer -> eure
m3["grammar"]["rows"] = [
    ["ich", "habe", "mein / meine (my)"],
    ["du", "hast", "dein / deine (your)"],
    ["er / es · sie", "hat", "sein / seine (his) · ihr / ihre (her)"],
    ["wir", "haben", "unser / unsere (our)"],
    ["ihr", "habt", "euer / <b>eure</b> (your pl.)"],
    ["sie / Sie", "haben", "ihr / ihre (their) · Ihr / Ihre (your formal)"]
]
# Explicit micro-notes for haben + einen (Accusative preview) and Plural preview (used in M03 dlg/tip/Q5)
m3["grammar"]["tips"].append([
    "Watch <b>euer</b>: before die/plural it drops the -e- → <b>eure</b> Mutter / <b>eure</b> Kinder.",
    "<b>euer</b>-এর নিয়ম: স্ত্রীলিঙ্গ বা বহুবচনের আগে -e- বাদ গিয়ে <b>eure</b> হয় (eure Mutter / eure Kinder)।"
])
m3["grammar"]["tips"].append([
    "Micro-note (<b>haben + einen</b>): After <b>haben</b>, masculine <b>ein</b> becomes <b>einen</b> (<i>Ich habe <b>einen</b> Bruder / <b>einen</b> Sohn</i>). Feminine/neuter stay <b>eine / ein</b> (full Accusative in Stop 4).",
    "মাইক্রো-নোট (<b>haben + einen</b>): <b>haben</b>-এর পরে পুংলিঙ্গ <b>ein</b> বদলে <b>einen</b> হয় (<i>einen Bruder / einen Sohn</i>); স্ত্রীলিঙ্গ ও ক্লীবলিঙ্গ <b>eine / ein</b> থাকে (পূর্ণ Akkusativ ধাপ ৪-এ)।"
])
m3["grammar"]["tips"].append([
    "Micro-note (<b>Plural</b>): All plural nouns take the article <b>die</b> (<i>die Eltern, die Kinder, die Schwestern</i>; full plural rules in Stop 5).",
    "মাইক্রো-নোট (<b>বহুবচন</b>): সব বহুবচন বিশেষ্যের আর্টিকেল <b>die</b> (<i>die Eltern, die Kinder, die Schwestern</i>; পূর্ণ বহুবচন ধাপ ৫-এ)।"
])
# Add targeted quizzes for M03 micro-grammar (haben + einen & Plural article die)
m3["quiz"].append({
    "q": ["Ich habe ___ Bruder.", "আমার একজন ভাই আছে।"],
    "o": ["einen", "ein", "eine", "der"],
    "a": 0
})
m3["quiz"].append({
    "q": ["___ Eltern wohnen in Dhaka. (Plural)", "মা-বাবা ঢাকায় থাকেন। (বহুবচন)"],
    "o": ["Die", "Der", "Das", "Ein"],
    "a": 0
})

# --- M04: Essen und Trinken ---
# Teaches: Accusative (der->den, ein->einen, mein->meinen, Ihr->Ihren), möchten,
# AND Bridge G-M-01 (Accusative prepositions: für, ohne, gegen, durch) + fixes uncountable "eine Milch" bug!
m4 = course["M"][3]
m4["grammar"]["title"][0] = "Accusative, möchten and Accusative prepositions"
m4["grammar"]["intro"] = [
    "After most verbs (<b>haben, möchten, essen, trinken, kaufen</b>) and after the four Accusative prepositions (<b>für, ohne, gegen, durch</b>), ONLY masculine changes: <b>der → den</b>, <b>ein → einen</b>, <b>mein → meinen</b>, <b>Ihr → Ihren</b>.",
    "বেশিরভাগ ক্রিয়ার পরে (<b>haben, möchten, essen, trinken, kaufen</b>) এবং চারটি Akkusativ অব্যয়ের (<b>für, ohne, gegen, durch</b>) পরে শুধু পুংলিঙ্গ বদলায়: <b>der → den</b>, <b>ein → einen</b>, <b>mein → meinen</b>, <b>Ihr → Ihren</b>।"
]
# Fix uncountable "eine Milch" -> "eine Suppe" + add Possessive Akkusativ & Akkusativ Prepositions rows
m4["grammar"]["rows"] = [
    ["masculine (der)", "der / ein / mein / Ihr Kaffee", "<b>den / einen / meinen / Ihren</b> Kaffee"],
    ["feminine (die)", "die / eine / meine / Ihre Suppe", "die / eine / meine / Ihre Suppe"],
    ["neuter (das)", "das / ein / mein / Ihr Brot", "das / ein / mein / Ihr Brot"],
    ["plural (die)", "die / meine Kinder", "die / meine Kinder"],
    ["Akk. prepositions", "<b>für · ohne · gegen · durch</b>", "für <b>den</b> Chef · für <b>Ihren</b> Arbeitgeber · ohne Zucker"]
]
m4["grammar"]["tips"].append([
    "Uncountable liquids & foods (<b>Milch, Wasser, Reis</b>) do NOT take <i>ein/eine</i>: say <b>Ich möchte Milch</b> or <b>ein Glas Milch</b> (NOT *eine Milch*!).",
    "অগণনীয় তরল ও খাবারে (<b>Milch, Wasser, Reis</b>) <i>ein/eine</i> বসে না: বলুন <b>Ich möchte Milch</b> বা <b>ein Glas Milch</b>।"
])
m4["grammar"]["tips"].append([
    "Possessives follow the exact same rule as <b>ein</b>: <b>mein → meinen</b>, <b>dein → deinen</b>, <b>Ihr → Ihren</b> (masculine Accusative).",
    "অধিকারসূচক শব্দ হুবহু <b>ein</b>-এর নিয়ম মানে: পুংলিঙ্গ Akkusativ-এ <b>meinen, deinen, Ihren</b> হয়।"
])
# Add 4 Accusative prepositions + Suppe to vocab (so learners get Flashcards for für/ohne/gegen/durch!)
m4["vocab"].extend([
    "die Suppe|soup|স্যুপ",
    "für|for (+ Accusative)|জন্য (+ Akk.)",
    "ohne|without (+ Accusative)|ছাড়া (+ Akk.)",
    "gegen|against (+ Accusative)|বিরুদ্ধে (+ Akk.)",
    "durch|through (+ Accusative)|মধ্য দিয়ে (+ Akk.)"
])
# Fix M04 Q7 ("eine Milch" bug -> "eine Suppe") and add quizzes for G-M-01 (für/ohne) & G-M-03 (meinen/Ihren)
m4["quiz"][6] = {
    "q": ["Ich möchte ___ Suppe. (die Suppe)", "আমি একটি স্যুপ চাই।"],
    "o": ["eine", "einen", "ein", "der"],
    "a": 0
}
m4["quiz"].extend([
    {
        "q": ["Der Kaffee ist ___ den Chef. (for)", "কফিটি বসের জন্য।"],
        "o": ["für", "mit", "aus", "zu"],
        "a": 0
    },
    {
        "q": ["Ich trinke Tee ___ Zucker. (without)", "আমি চিনি ছাড়া চা খাই।"],
        "o": ["ohne", "für", "durch", "gegen"],
        "a": 0
    },
    {
        "q": ["Ich suche ___ Schlüssel. (der Schlüssel, mein)", "আমি আমার চাবি খুঁজছি।"],
        "o": ["meinen", "mein", "meine", "meinem"],
        "a": 0
    }
])

# --- M05: Einkaufen ---
# Fix German currency typography €3,20 -> 3,20 €
m5 = course["M"][4]
m5["grammar"]["tips"][1] = [
    "3,20 € = drei Euro zwanzig (Germany writes a comma, not a dot, and puts € after the number)",
    "3,20 € = drei Euro zwanzig (জার্মানিতে দশমিকের বদলে কমা বসে এবং সংখ্যার পরে € লেখা হয়)"
]
m5["quiz"][3]["q"] = ["How do you say 3,20 €?", "3,20 € কীভাবে বলবেন?"]
m5["quiz"][3]["q"][1] = "3,20 € কীভাবে বলবেন?"

# --- M08: Arbeit und Beruf ---
# Complete arbeiten table (add row 6: sie / Sie arbeiten),
# Bridge G-M-02 (bei / seit + Dative & Dative plural -n) & G-A1-15a (Polite Sie-Imperative) & uns/Ihren note!
m8 = course["M"][7]
m8["grammar"]["rows"].append(["der Ingenieur", "die Ingenieur<b>in</b>", "sie / Sie arbeiten"])
m8["grammar"]["tips"].extend([
    [
        "Micro-note (<b>bei & seit + Dative</b>): <b>bei</b> = at/for a company (<i>bei der Firma, bei Siemens</i>); <b>seit</b> = since/for a time period + Dative (Plural adds <b>-n</b>: <i>seit sechs Jahr<b>en</b>, seit zwei Tag<b>en</b></i>). Full Dative prepositions in Stop 9!",
        "মাইক্রো-নোট (<b>bei ও seit + Dativ</b>): <b>bei</b> = প্রতিষ্ঠানে; <b>seit</b> = কত সময় ধরে + Dativ (বহুবচনে <b>-n</b> যোগ হয়: <i>seit sechs Jahren, seit zwei Tagen</i>)। পূর্ণ Dativ অব্যয় ধাপ ৯-এ!"
    ],
    [
        "Polite <b>Sie</b> request (Imperative): put the verb first + <b>Sie</b> + <b>bitte</b>! (<i><b>Schicken Sie</b> bitte Ihren Lebenslauf!</i> — <b>uns</b> = to us; full imperative in Stop 15, pronouns in Stop 13).",
        "ভদ্র <b>Sie</b> অনুরোধ: ক্রিয়া প্রথমে + <b>Sie</b> + <b>bitte</b>! (<i>Schicken Sie bitte Ihren Lebenslauf!</i> — <b>uns</b> = আমাদেরকে; পূর্ণ অনুজ্ঞা ধাপ ১৫-এ ও সর্বনাম ধাপ ১৩-এ)।"
    ]
])
m8["vocab"].extend([
    "bei|at / with (+ Dative)|কাছে / প্রতিষ্ঠানে (+ Dat.)",
    "seit|since / for (+ Dative)|থেকে / ধরে (+ Dat.)"
])
m8["quiz"].extend([
    {
        "q": ["Ich arbeite ___ sechs Jahren in Dhaka.", "আমি ছয় বছর ধরে ঢাকায় কাজ করছি।"],
        "o": ["seit", "für", "ohne", "durch"],
        "a": 0
    },
    {
        "q": ["___ Sie bitte Ihren Lebenslauf! (polite request)", "দয়া করে আপনার সিভি পাঠান! (ভদ্র অনুরোধ)"],
        "o": ["Schicken", "Schickt", "Schickst", "Geschickt"],
        "a": 0
    },
    {
        "q": ["Schicken Sie bitte ___ Lebenslauf! (der Lebenslauf, Ihr)", "দয়া করে আপনার সিভি পাঠান!"],
        "o": ["Ihren", "Ihr", "Ihre", "Ihrem"],
        "a": 0
    }
])

# --- M09: In der Stadt ---
# Expand Dative table to include ALL core Dative prepositions (mit, zu, aus, bei, nach, seit, von, ab),
# indefinite (einem/einer), possessive (meinem/meiner/Ihrem), and plural (-n)!
# Fix Bengali calque in M09 dialogue[6] ("Bitte schön!" -> "কোনো ব্যাপার না!").
# Fix M09 Q5 ("Sie fährt" early vowel-change leak -> "Wir fahren").
# Add micro-note for "die zweite Straße" (ordinals preview).
m9 = course["M"][8]
m9["grammar"]["title"][0] = "Dative prepositions (mit, zu, aus, bei, nach, seit, von)"
m9["grammar"]["intro"] = [
    "Seven core prepositions ALWAYS take the <b>Dative</b>: <b>mit, zu, aus, bei, nach, seit, von</b> (plus <b>ab</b>). In the Dative: <b>der/das → dem (einem)</b>, <b>die → der (einer)</b>, and <b>plural → den + -n</b> on the noun.",
    "সাতটি মূল অব্যয় সবসময় <b>Dativ</b> নেয়: <b>mit, zu, aus, bei, nach, seit, von</b> (এবং <b>ab</b>)। Dativ-এ: <b>der/das → dem (einem)</b>, <b>die → der (einer)</b> এবং <b>বহুবচনে → den + বিশেষ্যের শেষে -n</b> বসে।"
]
m9["grammar"]["head"] = ["Gender", "Nominative", "Dative (def. / indef.)", "Example"]
m9["grammar"]["rows"] = [
    ["masculine", "der / ein Bus", "<b>dem / einem / meinem</b>", "mit <b>dem</b> Bus · <b>zum</b> Bahnhof · von <b>meinem</b> Chef"],
    ["feminine", "die / eine U-Bahn", "<b>der / einer / meiner</b>", "mit <b>der</b> U-Bahn · <b>zur</b> Post · bei <b>einer</b> Firma"],
    ["neuter", "das / ein Auto", "<b>dem / einem / meinem</b>", "mit <b>dem</b> Auto · <b>zum</b> Hotel · aus <b>dem</b> Haus"],
    ["plural", "die Jahre / Tage", "<b>den + -n</b>", "seit sechs Jahr<b>en</b> · mit <b>den</b> Kinder<b>n</b>"]
]
m9["grammar"]["tips"].extend([
    [
        "Useful Dative contractions: zu + dem = <b>zum</b> · zu + der = <b>zur</b> · bei + dem = <b>beim</b> · von + dem = <b>vom</b>.",
        "Dativ-এর প্রচলিত সংক্ষিপ্ত রূপ: zu + dem = <b>zum</b> · zu + der = <b>zur</b> · bei + dem = <b>beim</b> · von + dem = <b>vom</b>।"
    ],
    [
        "Micro-note (directions): <b>erste</b> = first, <b>zweite</b> = second, <b>dritte</b> = third (<i>die zweite Straße links</i> — full ordinals in Stop 16).",
        "মাইক্রো-নোট (পথনির্দেশ): <b>erste</b> = প্রথম, <b>zweite</b> = দ্বিতীয়, <b>dritte</b> = তৃতীয় (পূর্ণ ক্রমবাচক সংখ্যা ধাপ ১৬-এ)।"
    ]
])
m9["vocab"].extend([
    "von|from / of (+ Dative)|থেকে / এর (+ Dat.)",
    "ab|from / starting at (+ Dative)|থেকে শুরু করে (+ Dat.)"
])
m9["dialogue"][5] = ["B", "Bitte schön!", "You’re welcome!", "কোনো ব্যাপার না!"]
m9["quiz"][4]["q"] = ["Wir fahren mit ___ U-Bahn.", "আমরা মেট্রোতে যাই।"]
m9["quiz"].append({
    "q": ["Ich komme gerade ___ einem Freund. (from, Dative)", "আমি এইমাত্র এক বন্ধুর কাছ থেকে এলাম।"],
    "o": ["von", "für", "ohne", "durch"],
    "a": 0
})

# --- M10: Gesundheit ---
# Mark plural-only noun "die Schmerzen (Pl.)" and add micro-note explaining formal Dative "Ihnen" (Was fehlt Ihnen?)
m10 = course["M"][9]
m10["vocab"] = [
    "die Schmerzen (Pl.)|pain|ব্যথা" if v.startswith("die Schmerzen|") else v
    for v in m10["vocab"]
]
m10["grammar"]["tips"].append([
    "Micro-note (<b>Ihnen</b>): <b>Ihnen</b> is the formal Dative of <b>Sie</b> (“to you”): <i>Was fehlt <b>Ihnen</b>?</i> (What is wrong with you?) — full pronoun table in Stop 13.",
    "মাইক্রো-নোট (<b>Ihnen</b>): <b>Ihnen</b> হলো <b>Sie</b>-এর Dativ রূপ (“আপনার / আপনাকে”): <i>Was fehlt Ihnen?</i> — পূর্ণ সর্বনাম টেবিল ধাপ ১৩-এ।"
])
m10["quiz"].append({
    "q": ["Der Arzt fragt höflich: „Was fehlt ___?“ (formal Sie, Dative)", "ডাক্তার ভদ্রভাবে জিজ্ঞেস করেন: “আপনার কী হয়েছে?”"],
    "o": ["Ihnen", "Sie", "Ihr", "Ihren"],
    "a": 0
})

# --- M11: Freizeit und Wetter ---
# Complete vowel-change verb table with 'ihr' (no vowel change!) and 'sie / Sie'
m11 = course["M"][10]
m11["grammar"]["rows"].extend([
    ["ihr (no change!)", "lest", "fahrt", "sprecht"],
    ["sie / Sie", "lesen", "fahren", "sprechen"]
])
m11["grammar"]["tips"].append([
    "Important: Vowel changes (<b>e→ie/i, a→ä</b>) NEVER happen with <b>ihr</b> (<i>ihr lest, ihr fahrt, ihr sprecht</i>)!",
    "গুরুত্বপূর্ণ: <b>ihr</b>-এর ক্ষেত্রে কখনো স্বরবর্ণ বদলায় না (<i>ihr lest, ihr fahrt, ihr sprecht</i>)!"
])

# --- M12: Termine und Vergangenheit ---
# Add Perfekt non-ge- & separable participle tip; remove premature "am ersten Mai" ordinal date declension
# (keep "im Juni" for months, full ordinal dates are formally taught in M16!).
m12 = course["M"][11]
m12["grammar"]["tips"][1] = [
    "Months use <b>im</b>: <b>im</b> Januar, <b>im</b> Juni, <b>im</b> Dezember (exact dates with ordinal numbers are taught in Stop 16).",
    "মাসের আগে <b>im</b> বসে: <b>im</b> Januar, <b>im</b> Juni, <b>im</b> Dezember (তারিখের ক্রমবাচক নিয়ম ধাপ ১৬-এ)।"
]
m12["grammar"]["tips"].append([
    "Watch special participles: verbs starting with <b>be-/ver-</b> or ending in <b>-ieren</b> take NO <b>ge-</b> (<i>bezahlt, bekommen, telefoniert</i>); separable verbs put <b>-ge-</b> in the middle (<i>auf<b>ge</b>standen, ein<b>ge</b>kauft</i>).",
    "বিশেষ Partizip II: <b>be-/ver-</b> বা <b>-ieren</b> ক্রিয়ায় <b>ge-</b> বসে না (<i>bezahlt, bekommen</i>); separable ক্রিয়ায় <b>-ge-</b> মাঝখানে বসে (<i>aufgestanden, eingekauft</i>)।"
])

# --- M13: Kleidung und Farben ---
# Complete Accusative & Dative pronoun table (add 'ihr -> euch/euch' and plural 'sie -> sie/ihnen'),
# mark plural-only "die Schuhe (Pl.)",
# AND Bridge G-M-05 (welch-) + G-M-06 (dies-) with table/tips, vocab flashcards & 2 quizzes!
m13 = course["M"][12]
m13["vocab"] = [
    "die Schuhe (Pl.)|shoes|জুতা" if v.startswith("die Schuhe|") else v
    for v in m13["vocab"]
]
m13["vocab"].extend([
    "welcher / welche / welches|which|কোনটি",
    "dieser / diese / dieses|this|এইটি"
])
m13["grammar"]["title"][0] = "Pronouns (accusative & dative), welch- and dies-"
m13["grammar"]["rows"] = [
    ["ich", "mich", "mir"],
    ["du", "dich", "dir"],
    ["er", "ihn", "ihm"],
    ["sie (she)", "sie", "ihr"],
    ["es", "es", "ihm"],
    ["wir", "uns", "uns"],
    ["ihr (you pl.)", "<b>euch</b>", "<b>euch</b>"],
    ["sie (they)", "<b>sie</b>", "<b>ihnen</b>"],
    ["Sie (formal)", "Sie", "Ihnen"]
]
m13["grammar"]["tips"].extend([
    [
        "<b>welch-</b> (which) and <b>dies-</b> (this) take the EXACT endings of <b>der / die / das / den / dem</b>: <b>welcher / dieser</b> Pullover (m.), <b>welche / diese</b> Größe (f.), <b>welches / dieses</b> Kleid (n.), Akk. m. <b>welchen / diesen</b>, Dat. m./n. <b>welchem / diesem</b>, Dat. f. <b>welcher / dieser</b>.",
        "<b>welch-</b> (কোনটি) ও <b>dies-</b> (এইটি) হুবহু <b>der / die / das / den / dem</b>-এর প্রত্যয় নেয়: welcher/dieser (পুং), welche/diese (স্ত্রী/বহু), welches/dieses (ক্লীব), Akk. পুং welchen/diesen, Dat. welchem/diesem বা welcher/dieser।"
    ],
    [
        "Example: <b>Welche</b> Größe haben Sie? – Ich nehme <b>diese</b> Jacke und <b>diesen</b> Pullover.",
        "উদাহরণ: আপনার সাইজ কত (কোনটি)? – আমি এই জ্যাকেটটি ও এই সোয়েটারটি নিচ্ছি।"
    ]
])
m13["quiz"].extend([
    {
        "q": ["___ Größe haben Sie? (die Größe)", "আপনার সাইজ কত? (die Größe)"],
        "o": ["Welche", "Welcher", "Welches", "Welchen"],
        "a": 0
    },
    {
        "q": ["Ich kaufe ___ Pullover. (der Pullover, Accusative)", "আমি এই সোয়েটারটি কিনছি।"],
        "o": ["diesen", "dieser", "diese", "dieses"],
        "a": 0
    }
])

# --- M15: Ämter und Formulare ---
# Complete dürfen table (add ihr dürft), add ihr-imperative & du-imperative stem-change notes,
# Bridge G-M-04 (indefinite pronoun 'man') + A1 M15 reflexive micro-grammar ('sich anmelden'),
# fix Bengali omission of 'leider' in Tip 4!
m15 = course["M"][14]
m15["grammar"]["title"][0] = "Imperative, dürfen, man and sich anmelden"
m15["grammar"]["rows"] = [
    ["ausfüllen", "Füllen Sie das Formular aus!", "Füll das Formular aus!", "ich darf"],
    ["unterschreiben", "Unterschreiben Sie hier!", "Unterschreib hier!", "du darfst"],
    ["warten", "Warten Sie bitte!", "Wart<b>e</b> bitte! (-t/-d stem)", "er / sie / es darf"],
    ["nehmen", "Nehmen Sie Platz!", "N<b>i</b>mm Platz! (e→i)", "wir dürfen"],
    ["kommen", "Kommen Sie mit!", "Komm mit! · <b>ihr:</b> Kommt mit!", "<b>ihr dürft</b>"],
    ["sein", "Seien Sie pünktlich!", "Sei pünktlich!", "sie / Sie dürfen"]
]
m15["grammar"]["tips"][3] = [
    "Exam writing task – a message of about 30 words: <i>Liebe Frau Weber, ich kann am Montag leider nicht kommen. Ich bin krank. Kann ich am Mittwoch kommen? Viele Grüße, Rahim</i>",
    "পরীক্ষায় লেখা – প্রায় ৩০ শব্দের বার্তা: প্রিয় ফ্রাউ ওয়েবার, দুঃখিত, আমি সোমবার আসতে পারব না। আমি অসুস্থ। আমি কি বুধবার আসতে পারি? শুভেচ্ছান্তে, রহিম"
]
m15["grammar"]["tips"].extend([
    [
        "Pronoun <b>man</b> (= “one / people / you in general”): ALWAYS takes the <b>er/sie/es</b> verb form! (<i>Hier <b>darf man</b> nicht rauchen. · Wie <b>schreibt man</b> das?</i>)",
        "সর্বনাম <b>man</b> (= মানুষ / সাধারণত কেউ): এর সাথে সবসময় <b>er/sie/es</b>-এর মতো একবচন ক্রিয়া বসে! (<i>Hier darf man nicht rauchen · Wie schreibt man das?</i>)"
    ],
    [
        "Reflexive verb <b>sich anmelden</b> (to register oneself): with <b>ich</b> use <b>mich</b> (<i>Ich möchte <b>mich</b> anmelden</i>). Full reflexive verbs are taught in A2 Stop 4!",
        "আত্মবাচক ক্রিয়া <b>sich anmelden</b> (নিবন্ধন করা): <b>ich</b>-এর সাথে <b>mich</b> বসে (<i>Ich möchte mich anmelden</i>)। পূর্ণ আত্মবাচক ক্রিয়া A2 ধাপ ৪-এ!"
    ],
    [
        "<b>ihr</b>-Imperative (to several friends): simply use the <b>ihr</b> verb form without <i>ihr</i>! (<i>Wartet bitte! Nehmt Platz!</i>)",
        "<b>ihr</b>-অনুজ্ঞা (একাধিক বন্ধুকে): শুধু <i>ihr</i> বাদ দিয়ে ক্রিয়াটি বলুন! (<i>Wartet bitte! Nehmt Platz!</i>)"
    ]
])
m15["vocab"].extend([
    "man|one / people (general subject)|মানুষ / সাধারণত কেউ",
    "sich anmelden|to register (oneself)|নিবন্ধন করা"
])
m15["quiz"].extend([
    {
        "q": ["Wie ___ man Ihren Nachnamen?", "আপনার পদবি কীভাবে লেখা হয়?"],
        "o": ["schreibt", "schreiben", "schreibst", "geschrieben"],
        "a": 0
    },
    {
        "q": ["Ich möchte ___ beim Bürgeramt anmelden.", "আমি নাগরিক নিবন্ধন অফিসে নাম নিবন্ধন করতে চাই।"],
        "o": ["mich", "mir", "dich", "ihn"],
        "a": 0
    }
])

# --- M16: Feste und Kalender ---
# Add note on all 4 irregular ordinals (erste, dritte, siebte, achte) so learners don't write *achtte
m16 = course["M"][15]
m16["grammar"]["tips"].append([
    "Watch the 4 irregular ordinals: 1. <b>erste</b>, 3. <b>dritte</b>, 7. <b>siebte</b>, 8. <b>achte</b> (only one <b>t</b>, not *achtte*!).",
    "৪টি অনিয়মিত ক্রমবাচক সংখ্যা মনে রাখুন: ১. <b>erste</b>, ৩. <b>dritte</b>, ৭. <b>siebte</b>, ৮. <b>achte</b> (একটিই <b>t</b>)।"
])

# ---------------------------------------------------------------------------
# 4. Strict QA assertions before writing courses/a1.js
# ---------------------------------------------------------------------------
assert len(course["M"]) == 16 and course["free"] == 16
seen_vocab = {}
tot_v = tot_d = tot_q = 0
for i, m in enumerate(course["M"], 1):
    assert m["grammar"]["title"][1].strip(), f"M{i} empty BN grammar title"
    assert len(m["guide"]) == 2, f"M{i} guide count != 2"
    ncols = len(m["grammar"]["head"])
    for r in m["grammar"]["rows"]:
        assert len(r) == ncols, f"M{i} row length {len(r)} != {ncols}: {r}"
    for v in m["vocab"]:
        parts = v.split("|")
        assert len(parts) == 3 and all(p.strip() for p in parts), f"M{i} bad vocab: {v}"
        k = parts[0].strip().lower()
        assert k not in seen_vocab, f"Duplicate vocab '{parts[0]}' in M{i} (already M{seen_vocab[k]})"
        seen_vocab[k] = i
    for q in m["quiz"]:
        assert len(q["q"]) == 2 and all(x.strip() for x in q["q"]), f"M{i} bad quiz: {q}"
        if q.get("t") != "type":
            assert q["a"] == 0 and len(q["o"]) in (3, 4) and len(set(q["o"])) == len(q["o"]), f"M{i} bad MCQ: {q}"
    tot_v += len(m["vocab"])
    tot_d += len(m["dialogue"])
    tot_q += len(m["quiz"])

payload = "window.DEUTSCH_COURSE=" + json.dumps(course, ensure_ascii=False, separators=(",", ":")) + ";\n"
with open(OUT_A1, "w", encoding="utf-8") as f:
    f.write(payload)

print(f"SUCCESS! Repaired {OUT_A1} ({len(payload):,} bytes)")
print(f"A1 Totals: 16 modules, {tot_v} unique vocab, {tot_d} dialogue lines, {tot_q} quizzes, 32 guides, 16 sounds")
