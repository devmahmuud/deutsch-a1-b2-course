/* Local offline configuration & multi-level course registry.
   All four CEFR levels — A1, A2, B1, and B2 — are active and 100% unlocked offline. */
window.ESA_CONFIG = {
  offlineMode: true,
  ttsUrl: "",
  courseAccessUrl: ""
};

window.DEUTSCH_LEVELS = {
  defaultLevel: "A1",
  order: ["A1", "A2", "B1", "B2"],
  items: {
    A1: {
      id: "A1",
      title: "Deutsch A1",
      subtitle: "Start · শুরু",
      status: "active",
      script: "courses/a1.js",
      summaryEn: "16 modules · greetings, daily life, grammar, dialogues, quizzes and flashcards.",
      summaryBn: "১৬টি মডিউল · দৈনন্দিন কথোপকথন, ব্যাকরণ, সংলাপ, কুইজ ও ফ্ল্যাশকার্ড।"
    },
    A2: {
      id: "A2",
      title: "Deutsch A2",
      subtitle: "Everyday · দৈনন্দিন",
      status: "active",
      script: "courses/a2.js",
      summaryEn: "12 modules · everyday life in Germany, enriched Goethe A2 vocabulary, grammar, dialogues, quizzes and flashcards.",
      summaryBn: "১২টি মডিউল · জার্মানির দৈনন্দিন জীবন, সমৃদ্ধ Goethe A2 শব্দভাণ্ডার, ব্যাকরণ, সংলাপ, কুইজ ও ফ্ল্যাশকার্ড।"
    },
    B1: {
      id: "B1",
      title: "Deutsch B1",
      subtitle: "Independent · স্বনির্ভর",
      status: "active",
      script: "courses/b1.js",
      summaryEn: "12 modules · independent German for Ausbildung, interviews, opinions, official letters, presentations and Goethe B1 exam training.",
      summaryBn: "১২টি মডিউল · Ausbildung, ইন্টারভিউ, মতামত, আনুষ্ঠানিক চিঠি, প্রেজেন্টেশন ও Goethe B1 পরীক্ষার পূর্ণাঙ্গ প্রস্তুতি।"
    },
    B2: {
      id: "B2",
      title: "Deutsch B2",
      subtitle: "Professional · পেশাদার",
      status: "active",
      script: "courses/b2.js",
      summaryEn: "12 modules · professional and academic German, technical language, Konjunktiv I/II, graph analysis, negotiation, nominal style and Goethe B2 exam training.",
      summaryBn: "১২টি মডিউল · পেশাগত ও একাডেমিক জার্মান, কারিগরি ভাষা, Konjunktiv I/II, গ্রাফ বিশ্লেষণ, বিতর্ক ও সমঝোতা, Nominalstil এবং Goethe B2 পরীক্ষার পূর্ণাঙ্গ প্রস্তুতি।"
    }
  }
};
