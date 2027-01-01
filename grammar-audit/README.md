# Grammar Audit & Zero-Unexplained-Grammar System (`grammar-audit/`)

এই ফোল্ডারটি পুরো **`Deutsch A1–B2`** প্রজেক্টের **ব্যাকরণ শুদ্ধতা, সিকোয়েন্স অডিট, ধাপে ধাপে রিপেয়ার প্ল্যানিং এবং দীর্ঘমেয়াদি লিভিং ফিডব্যাক (Living Feedback) আর্কিটেকচার**।

---

## মূল নীতিমালা (The Golden Rules)

1. **ভোকাবুলারি রুল:** সংলাপ বা কুইজে আগে না শেখানো নতুন শব্দ এলে তা সমস্যা নয় (শিক্ষার্থী আলাদাভাবে ভোকাবুলারি হ্যান্ডেল করবে)।
2. **গোল্ডেন গ্রামার রুল (Zero Unexplained Grammar):**
   - কোনো ব্যাকরণ, প্রিপজিশন, সর্বনাম বা গঠন `A1`, `A2`, `B1`, বা `B2`—যেকোনো লেভেলেরই হোক না কেন, তা কোনো মডিউলে ব্যবহার হতে পারবে **কেবল তখনই**, যখন সেটি **ওই মডিউলে অথবা তার আগের কোনো মডিউলে স্পষ্টভাবে ব্যাখ্যা করা (Explanation/Table/Tip) এবং অনুশীলন (Quiz + প্রয়োজনীয় Vocab/Flashcard)** দেওয়া হয়েছে।
   - ব্যাখ্যা ও কুইজ ছাড়া কোনো ব্যাকরণ—তা এমনকি `A1` লেভেলের ক্ষুদ্র পয়েন্ট হলেও—**গ্রহণযোগ্য নয় (VIOLATION)**।
3. **রিপেয়ার ক্রম (Cumulative Pyramid):** সবসময় **`A1 → A2 → B1 → B2`** ক্রমে কাজ হবে, কারণ আগের লেভেলে যে ব্যাকরণ নিখুঁতভাবে শেখানো হবে তা পরের সব লেভেলের জন্য “পরিচিত ব্যাকরণ” হিসেবে গণ্য হবে।

---

## ফোল্ডার কাঠামো

```text
grammar-audit/
├── README.md                       # সিস্টেম ওভারভিউ ও কমান্ড গাইড
├── MASTER-PLAN.md                  # A1 → A2 → B1 → B2 পূর্ণাঙ্গ রিপেয়ার রোডম্যাপ ও কোয়ালিটি গেট
├── LIVING-FEEDBACK-PROTOCOL.md     # ১–২ মাস পর নতুন ক্ষুদ্র ব্যাকরণ ধরা পড়লে হ্যান্ডেল করার প্রোটোকল
├── registry/
│   ├── grammar-registry.json       # সব ম্যাক্রো ও মাইক্রো ব্যাকরণের মাস্টার রেজিস্ট্রি (Single Source of Truth)
│   └── student-discoveries.jsonl   # পড়াশোনা চলাকালীন শিক্ষার্থীর চোখে ধরা পড়া নতুন পয়েন্টের লগ
├── levels/
│   ├── audit-summary.json          # পাইথন ইঞ্জিনের সর্বশেষ A1–B2 গাণিতিক সামারি
│   ├── A1/
│   │   ├── audit-findings.md       # A1-এর অটো-জেনারেটেড মডিউল-বাই-মডিউল অডিট রিপোর্ট
│   │   └── repair-plan.md          # A1 রিপেয়ারের সুনির্দিষ্ট অ্যাকশন প্ল্যান
│   ├── A2/audit-findings.md        # A2-এর অটো-জেনারেটেড অডিট রিপোর্ট
│   ├── B1/audit-findings.md        # B1-এর অটো-জেনারেটেড অডিট রিপোর্ট
│   └── B2/audit-findings.md        # B2-এর অটো-জেনারেটেড অডিট রিপোর্ট
└── engine/
    ├── audit_grammar.py            # হাইব্রিড পাইথন গ্রামার অডিট ইঞ্জিন (A1–B2 ক্রমসঞ্চিত স্ক্যানার)
    ├── log_discovery.py            # নতুন মাইক্রো-গ্রামার ডিসকভারি লগ করার CLI টুল
    └── build_bundle.py             # courses/*.js + assets/* থেকে একক index.html রিবিল্ডার
```

---

## দ্রুত ব্যবহারের কমান্ড

```bash
# ১. পুরো A1–B2 ক্রমসঞ্চিত গ্রামার অডিট চালানো ও রিপোর্ট আপডেট করা
python3 "grammar-audit/engine/audit_grammar.py"

# ২. পড়াশোনার সময় নতুন কোনো অশেখানো ক্ষুদ্র ব্যাকরণ চোখে পড়লে লগ করা
python3 "grammar-audit/engine/log_discovery.py" \
  --level A1 --module 8 --location "dialogue[7]" \
  --snippet "Schicken Sie uns bitte Ihren Lebenslauf." \
  --topic "Possessive Accusative (Ihren)" --tier 2

# ৩. courses/*.js বা assets/* আপডেটের পর একক অফলাইন index.html রিবিল্ড করা
python3 "grammar-audit/engine/build_bundle.py"
```
