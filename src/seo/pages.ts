export interface SeoPage {
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  content: string[];
  related: Array<{ href: string; label: string }>;
  faqs?: Array<{ question: string; answer: string }>;
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://wpmtest.app";

export const seoPages: SeoPage[] = [
  {
    path: "/rhythm/",
    title: "Typing Rhythm Trainer - Practice Steady Keystrokes | WPMTest",
    description: "Practice steady typing with a visual beat and optional audio metronome. Compare early and late keystrokes and adjust your practice tempo.",
    h1: "Typing Rhythm Trainer",
    intro: "Use a steady beat to notice where your typing speeds up, hesitates, or loses its rhythm.",
    content: [
      "Start at 40 or 50 BPM, choose Single Keys or Letter Sequences, and select Start Timing. Type one character per beat. Spaces count as keystrokes too, so include them when practicing words and sentences.",
      "The visual pulse works with audio switched off. If you use sound, headphones can make the beat easier to hear. Browser audio may require selecting Start Timing before it plays.",
      "Average deviation shows how far your keystrokes land from the expected beat. Standard deviation describes how much that timing varies. Review both alongside accuracy. If you repeatedly rush a familiar sequence or pause at a difficult reach, slow the tempo and practice that transition.",
      "A metronome is a focused drill. Natural typing includes pauses at word boundaries and punctuation. Follow rhythm practice with a normal typing test to see whether the exercise helps you keep a comfortable pace."
    ],
    related: [
      { href: "/typing-practice/", label: "Typing practice" },
      { href: "/practice/weak-keys/", label: "Weak-key practice" },
      { href: "/5-minute-typing-test/", label: "Five-minute typing test" }
    ]
  },
  {
    path: "/",
    title: "Free Typing Test: Check Your WPM in 1-10 Minutes",
    description: "Take a free WPM typing test in 1, 3, 5 or 10 minutes. See your speed, accuracy and consistency instantly, with no account needed. Start typing right now.",
    h1: "Free WPM Typing Test",
    intro: "WPMTest times your typing the moment you press the first key and scores three things most typing tools blur together: raw speed, accuracy, and consistency.",
    content: [
      "Pick a 1, 3, 5, or 10 minute test depending on whether you want a quick pulse-check or a stable benchmark — longer tests smooth out the effect of a rough start or a lucky streak, so they're the better choice if you're recording a score for a job application or a class requirement.",
      "Your result includes a character-level breakdown of where mistakes occurred and practice recommendations based on your score. No account or signup is required to test; your progress stays in your browser, and you can create a printable site-generated certificate from a completed result."
    ],
    related: [
      { href: "/average-typing-speed/", label: "Average Typing Speed" },
      { href: "/wpm-calculator/", label: "WPM Calculator" },
      { href: "/typing-practice/", label: "Typing Practice" },
      { href: "/5-minute-typing-test/", label: "5 Minute Typing Test" }
    ]
  },
  {
    path: "/typing-test/",
    title: "Typing Speed Test - Free Online WPM Test | WPMTest",
    description: "Check your typing speed, accuracy and consistency with a free online WPM test. Compare repeat attempts without creating an account.",
    h1: "Free Typing Speed Test",
    intro: "Use this general typing test to measure your current speed and accuracy with standard scoring.",
    content: [
      "The timer begins when you type the first character, not when the page loads.",
      "After the test, WPMTest recommends weak-key practice or rhythm training based on your local result.",
      "WPM is a useful comparison point, but a fast score with frequent mistakes is less useful than a slightly slower score you can repeat. Review accuracy and consistency together before changing your practice routine.",
      "Choose a shorter test for a quick check or a longer test for a steadier sample. Your local history makes it easier to compare like-for-like sessions."
    ],
    related: [
      { href: "/mobile-typing-test/", label: "Mobile Typing Test" },
      { href: "/1-minute-typing-test/", label: "1 Minute Test" },
      { href: "/3-minute-typing-test/", label: "3 Minute Test" },
      { href: "/typing-test-with-numbers/", label: "Numbers Test" },
      { href: "/typing-test-with-punctuation/", label: "Punctuation Test" }
    ]
  },
  {
    path: "/mobile-typing-test/",
    title: "Mobile Typing Test - Test Speed on Phone or Tablet | WPMTest",
    description: "Take a free mobile typing test on your phone or tablet. Measure touchscreen WPM, accuracy, consistency, and errors with no signup required.",
    h1: "Mobile Typing Test — Test Your Speed on a Phone or Tablet",
    intro: "Use your phone or tablet's on-screen keyboard to measure touchscreen typing speed and accuracy. Tap the input below to open your keyboard; the timer begins with your first character.",
    content: [
      "A mobile typing score measures a different skill from typing on a physical keyboard. Autocorrect, predictive text, keyboard size, swipe input, and thumb technique can all change the result, so compare mobile attempts with other mobile attempts made on the same device and keyboard settings.",
      "For touch-typing lessons, job assessments, and traditional WPM benchmarks, a physical keyboard is still the better practice tool because those tasks depend on finger placement and key travel. You can connect a hardware keyboard to many phones and tablets, or return on a computer when you want to measure conventional keyboard speed.",
      "For a useful mobile baseline, turn off swipe typing and avoid accepting predicted words during the test. Keep the same orientation and keyboard settings between sessions, then review both WPM and accuracy rather than chasing speed alone. Your result remains stored locally in this browser."
    ],
    related: [
      { href: "/blog/typing-test-on-phone-vs-keyboard/", label: "Compare Phone and Keyboard Typing" },
      { href: "/typing-practice/", label: "Mobile Typing Practice" },
      { href: "/typing-test/", label: "Standard Typing Test" },
      { href: "/average-typing-speed/", label: "Average Typing Speed" },
      { href: "/typing-test-with-numbers/", label: "Numbers Typing Test" }
    ],
    faqs: [
      { question: "Does mobile WPM equal physical keyboard WPM?", answer: "No. Touchscreen and physical-keyboard scores measure different input methods, so compare each type only with similar tests." },
      { question: "Can I practice typing on a phone?", answer: "Yes. Mobile practice can improve touchscreen accuracy and thumb typing, but it does not replace physical-keyboard practice for touch-typing technique." },
      { question: "Should I disable autocorrect for a mobile typing test?", answer: "Yes when possible. Autocorrect and predictive suggestions can change what reaches the test and make results harder to compare." }
    ]
  },
  {
    path: "/1-minute-typing-test/",
    title: "1 Minute Typing Test - Check Your WPM | WPMTest",
    description: "Take a free 1 minute typing test and instantly see your WPM, accuracy, mistakes, and local progress. No signup required.",
    h1: "1 Minute Typing Test",
    intro: "Use a 60-second test to check your typing between practice sessions. Record your WPM and accuracy together so you can tell whether a faster attempt also stayed accurate.",
    content: [
      "Try three 60-second attempts on the same keyboard with the same passage category. For scores of 46, 49 and 58 WPM, the median is 49 WPM. Save the accuracy from that attempt too, then repeat the three-run check after a week of practice.",
      "In a 60-second test, every five additional correct characters add one WPM. A pause that costs you ten correct characters can move the score by two WPM. A short test makes those small differences easier to notice.",
      "After your three attempts, open the detailed breakdown and look for an error that appeared more than once. Drill that pattern before your next check. For sustained pace, use the five- or ten-minute test. Follow the employer’s stated duration and provider when practicing for an assessment."
    ],
    related: [
      { href: "/5-minute-typing-test/", label: "5 Minute Typing Test" },
      { href: "/10-minute-typing-test/", label: "10 Minute Typing Test" },
      { href: "/3-page-typing-test/", label: "3-Page Typing Test" },
      { href: "/average-typing-speed/", label: "Average Typing Speed" }
    ],
    faqs: [
      { question: "Why did my score jump around between attempts?", answer: "Short tests amplify the effect of a slow start or one missed word — run 3–5 attempts and look at the median, not any single score." },
      { question: "Can I use a 1-minute score for a job application?", answer: "Follow the actual employer’s duration, provider and certificate rules; a one-minute practice score may not meet them." }
    ]
  },
  {
    path: "/3-minute-typing-test/",
    title: "3 Minute Typing Test - Free Typing Speed Test | WPMTest",
    description: "Take a free 3 minute typing test to measure WPM, accuracy, mistakes, and consistency with no account required.",
    h1: "3 Minute Typing Test",
    intro: "Three minutes is the sweet spot between a quick check and a full benchmark — long enough that a rough opening line barely moves your final number, short enough to run a few times in a row without fatigue skewing your accuracy.",
    content: [
      "Worked example: 750 correct characters over 3 minutes gives 50 WPM: correct characters ÷ 5 ÷ elapsed minutes. Corrections remain visible in keystroke accuracy even when final text is correct. Compare the same duration and input method.",
      "Use the three-minute test to check whether a drill transfers to normal typing. Take a baseline, practice one missed key pattern, then retake with a fresh passage in the same category. Compare errors on that pattern first, then compare WPM and accuracy.",
      "If you're tracking improvement over weeks, run the 3-minute test at the same time of day under similar conditions — same keyboard, same posture, minimal distractions — so the number you're comparing against is actually measuring your typing, not your environment. Pair it with the weak-key heatmap on your results page to turn a plateaued score into a specific practice target."
    ],
    related: [
      { href: "/typing-practice/", label: "Typing Practice" },
      { href: "/1-minute-typing-test/", label: "1 Minute Typing Test" },
      { href: "/5-minute-typing-test/", label: "5 Minute Typing Test" }
    ],
    faqs: [
      { question: "Is 3 minutes long enough to be accurate?", answer: "Yes for most purposes — it's long enough to average out a slow start while staying short enough to repeat several times per session." },
      { question: "How does this compare to the 1-minute test?", answer: "A one-minute result is a quick baseline. A three-minute result includes more text and corrections, so compare separate attempts of the same duration to track progress." }
    ]
  },
  {
    path: "/5-minute-typing-test/",
    title: "5 Minute Typing Test - Check WPM & Accuracy | WPMTest",
    description: "Take a free 5 minute typing test to check sustained WPM, accuracy, consistency, and weak keys. No signup required.",
    h1: "5 Minute Typing Test",
    intro: "Five minutes is the standard length used for many professional typing certifications, data-entry screenings, and administrative job requirements.",
    content: [
      "Worked example: 1250 correct characters over 5 minutes gives 50 WPM: correct characters ÷ 5 ÷ elapsed minutes. Corrections remain visible in keystroke accuracy even when final text is correct. Compare the same duration and input method.",
      "Use five minutes for a practice assessment. Silence notifications, choose a passage, and run it without restarting after a mistake. Write down net WPM and accuracy together, then repeat on a different passage. For a job or course, match the stated duration, format, and scoring instructions.",
      "Because the sample is larger, your gross WPM and error-adjusted WPM will typically be closer together than on a 1-minute test — a large gap between the two on a 5-minute run is a sign accuracy, not speed, is your real limiting factor. Use the WPM Calculator to see exactly how errors are affecting your adjusted score, and generate a certificate once you have a result you're happy submitting."
    ],
    related: [
      { href: "/wpm-calculator/", label: "WPM Calculator" },
      { href: "/data-entry-typing-test/", label: "Data Entry Typing Test" },
      { href: "/average-typing-speed/", label: "Average Typing Speed" },
      { href: "/typing-practice/", label: "Typing Practice" }
    ],
    faqs: [
      { question: "Is the 5-minute test what employers usually want?", answer: "It is a commonly requested length for data-entry and administrative roles. Always follow the exact duration and scoring rules in the posting, and see Data Entry Typing Test for a role-specific version." },
      { question: "What's a competitive 5-minute WPM for an office job?", answer: "Use the actual posting’s minimum speed and accuracy. Practice targets are not universal hiring requirements." }
    ]
  },
  {
    path: "/10-minute-typing-test/",
    title: "10 Minute Typing Test - Free WPM Test | WPMTest",
    description: "Take a free 10 minute typing test for typing endurance, sustained WPM, accuracy, and consistency tracking.",
    h1: "10 Minute Typing Test",
    intro: "Use ten minutes to see how your typing pace and accuracy change during a sustained prose test.",
    content: [
      "Set up the ten-minute run with your usual keyboard and choose a passage category you can use again. Begin at a pace you expect to hold through the final minute. If you miss a character, correct it as you normally would and keep going so the result includes the cost of corrections.",
      "If the results show a pace chart, look for repeated dips later in the run. Check keystroke accuracy and recurring mistakes alongside the chart. A drop in speed with steady accuracy suggests a different practice goal from steady speed with more frequent mistakes.",
      "For example, 2,500 correct characters in ten minutes gives 50 WPM. If a second run also shows 50 WPM but has higher accuracy, the two runs had the same measured speed with fewer errors relative to the number of keystrokes on the second run.",
      "Retake the ten-minute test in the same passage category after a break. Record WPM and accuracy together. If errors keep clustering around a particular key or letter combination, practice that pattern before the next endurance check."
    ],
    related: [
      { href: "/5-minute-typing-test/", label: "5 Minute Typing Test" },
      { href: "/typing-practice/", label: "Typing Practice" },
      { href: "/average-typing-speed/", label: "Average Typing Speed" }
    ],
    faqs: [
      { question: "Should I take the 10-minute test every time?", answer: "Not necessary for daily practice — use it periodically, weekly or monthly, as a stamina check alongside shorter daily tests." },
      { question: "My WPM drops in the last few minutes — is that normal?", answer: "Pace can vary with passage difficulty, pauses, and corrections. Compare another ten-minute attempt under similar conditions and review accuracy alongside WPM." }
    ]
  },
  {
    path: "/typing-practice/",
    title: "Typing Practice - Targeted Drills to Improve Weak Keys",
    description: "Practice weak keys, accuracy and rhythm with free typing drills. Choose numbers, punctuation, code-style passages or your own text.",
    h1: "Typing Practice — Targeted Drills to Fix Your Weak Keys",
    intro: "Generic typing practice — just typing random paragraphs repeatedly — improves speed slowly because it treats every key the same, when in reality most typists have three to five specific letter combinations or fingers that are quietly capping their whole score.",
    content: [
      "Take a test first so WPMTest can generate your weak-key heatmap, then use that map to focus practice where it actually moves your number.",
      "How to structure a practice session: 1. Take a baseline test for three or five minutes to establish your current WPM and identify weak keys. 2. Spend 5–10 minutes on targeted drills for your two or three weakest keys specifically — short, repetitive, focused, not a full paragraph. 3. Retest to see if the specific weak-key errors dropped. 4. Repeat three or four times per week rather than one long weekly session — short, frequent practice builds muscle memory faster than infrequent long sessions.",
      "Most plateaus happen because typists keep practicing generally instead of specifically — if your WPM has stalled for a few weeks, it's very likely one or two specific keys are your actual bottleneck, not a general speed ceiling."
    ],
    related: [
      { href: "/", label: "Typing Test" },
      { href: "/average-typing-speed/", label: "Average Typing Speed" },
      { href: "/touch-typing-practice/", label: "Touch Typing Practice" },
      { href: "/typing-test-with-numbers/", label: "Numbers Typing Test" }
    ],
    faqs: [
      { question: "How often should I practice to see improvement?", answer: "Short daily or near-daily sessions of 10–15 minutes outperform infrequent long sessions for building typing muscle memory." },
      { question: "My WPM has plateaued — what should I do?", answer: "Check your weak-key heatmap from your last few tests — a plateau is usually one or two specific keys, not a general limit. See Average Typing Speed for realistic improvement timelines." }
    ]
  },
  {
    path: "/touch-typing-practice/",
    title: "Free Touch Typing Practice | WPMTest",
    description: "Build touch typing technique with keyboard guidance, finger placement, WPM feedback, and accuracy tracking.",
    h1: "Touch Typing Practice",
    intro: "Touch typing practice helps you type without looking at the keyboard by using consistent finger placement.",
    content: [
      "Start with home row control, then gradually add top row, bottom row, capitals, numbers, and punctuation.",
      "Accuracy matters first. Speed improves as correct movement becomes automatic."
    ],
    related: [
      { href: "/learn/home-row/", label: "Home Row Lesson" },
      { href: "/typing-practice/", label: "Typing Practice" },
      { href: "/1-minute-typing-test/", label: "Check WPM" },
      { href: "/rhythm/", label: "Rhythm Trainer" }
    ]
  },
  {
    path: "/typing-test-with-numbers/",
    title: "Typing Test With Numbers - Free Number WPM Test | WPMTest",
    description: "Practice a free typing test with numbers, dates, prices, measurements, and percentages while tracking WPM and accuracy.",
    h1: "Typing Test With Numbers",
    intro: "Number typing tests help with dates, prices, product IDs, measurements, and work that mixes text with digits.",
    content: [
      "Numbers often reduce accuracy because they require longer reaches and more attention than common words.",
      "Practice slowly first, then increase speed once number-row accuracy is stable."
    ],
    related: [
      { href: "/data-entry-typing-test/", label: "Data Entry Test" },
      { href: "/10-key-typing-test/", label: "10-Key Test" },
      { href: "/kph-typing-test/", label: "KPH Test" },
      { href: "/wpm-calculator/", label: "WPM Calculator" }
    ]
  },
  {
    path: "/typing-test-with-punctuation/",
    title: "Typing Test With Punctuation - Free WPM Test | WPMTest",
    description: "Practice punctuation, capitalization, commas, quotes, and sentence patterns while measuring WPM and accuracy.",
    h1: "Typing Test With Punctuation",
    intro: "Punctuation tests show how well your typing holds up when text includes commas, quotes, questions, and capitals.",
    content: [
      "Punctuation-heavy text often reveals technique issues that simple word tests hide.",
      "Use this test when your everyday writing includes email, documents, notes, or formatted text."
    ],
    related: [
      { href: "/typing-practice/", label: "Typing Practice" },
      { href: "/5-minute-typing-test/", label: "5 Minute Test" },
      { href: "/touch-typing-practice/", label: "Touch Typing" },
      { href: "/average-typing-speed/", label: "Speed Guide" }
    ]
  },
  {
    path: "/data-entry-typing-test/",
    title: "Free Data Entry Typing Test - Check Your Speed | WPMTest",
    description: "Practice data-entry style typing with fictional records, numbers, dates, order IDs, and accuracy feedback.",
    h1: "Data Entry Typing Test — Measure Speed for Data-Entry Roles",
    intro: "Data-entry work has different demands than general typing: it's often numeric-heavy, repetitive, and accuracy-critical in a way prose typing isn't.",
    content: [
      "A single transposed digit in a data-entry job can matter far more than a typo in an email. This test is structured around that reality, mixing numeric sequences with structured text rather than pure prose paragraphs, so your result better reflects real data-entry performance than a standard prose-based typing test would.",
      "A posting may specify WPM, accuracy or numeric keypad speed. No single threshold applies to every role. See the KPH Test if a posting asks for that specifically. If you're applying to roles with both requirements, run both tests and report whichever the posting actually asks for."
    ],
    related: [
      { href: "/10-key-typing-test/", label: "10-Key Test" },
      { href: "/numeric-keypad-test/", label: "Numeric Keypad Test" },
      { href: "/kph-typing-test/", label: "KPH Test" },
      { href: "/5-minute-typing-test/", label: "5 Minute Typing Test" }
    ],
    faqs: [
      { question: "What WPM do data entry jobs usually require?", answer: "Requirements differ by employer. Check the actual posting’s provider and scoring rules." },
      { question: "What's the difference between this and the regular typing test?", answer: "This test emphasizes numeric sequences and structured data-entry patterns rather than natural-language prose." },
      { question: "What is KPH and do I need it?", answer: "Keystrokes Per Hour measures 10-key numeric entry speed specifically and is common in accounting and bookkeeping postings. See the KPH Test." }
    ]
  },
  {
    path: "/10-key-typing-test/",
    title: "10 Key Typing Test - Numeric Keypad Speed Test | WPMTest",
    description: "Practice 10-key and numeric keypad typing with realistic number groups, KPM, KPH, accuracy, and errors.",
    h1: "10 Key Typing Test",
    intro: "A 10-key typing test focuses on numeric keypad speed and accuracy for number-heavy work.",
    content: [
      "This one-minute test combines longer identifiers and decimal values. Unlike basic keypad practice, preserve digit order and decimal placement. Treat 63.42 and 634.2 as different values.",
      "Use a physical keypad for a hardware-keyboard assessment. A phone number pad measures another input skill. Practice Currency & Dates for formatting errors before retaking.",
      "Example: 120 remaining entered characters in one minute equals 120 KPM and 7,200 KPH. If 114 match their target positions, accuracy is 95%. Separators, including automatically inserted spaces, count. Backspace removes entries before scoring.",
      "This short sample does not prove hour-long performance. Try the three-minute KPH test to check sustained pace. For whole-record accuracy, take the Data Entry test."
],
    related: [
      { href: "/numeric-keypad-test/", label: "Numeric Keypad Test" },
      { href: "/kph-typing-test/", label: "KPH Test" },
      { href: "/data-entry-typing-test/", label: "Data Entry Test" },
      { href: "/wpm-calculator/", label: "WPM Calculator" }
    ]
  },
  {
    path: "/numeric-keypad-test/",
    title: "Numeric Keypad Test - Free Number Typing Test | WPMTest",
    description: "Practice typing whole-number groups on a numeric keypad. See your accuracy, keystrokes per minute and estimated keystrokes per hour after one minute.",
    h1: "Numeric Keypad Test",
    intro: "Numeric keypad tests are useful for people who enter totals, dates, IDs, prices, and measurements.",
    content: [
      "Start here to learn physical keypad reaches. The one-minute exercise uses short whole-number groups without decimal demands. Rest around the 4, 5 and 6 row; use the tactile marker on 5 to find your position without repeatedly looking down.",
      "Begin slowly with 456, then 123 and 789. Copy each group exactly before raising pace. A touchscreen result measures touchscreen entry, not physical-keypad proficiency.",
      "When whole numbers feel comfortable, use the 10-Key test for longer identifiers and decimals, then the three-minute KPH test for sustained pace. Compare repeated attempts on the same device.",
      "KPM divides remaining entered characters by elapsed minutes. KPH extrapolates that rate to an hour. Automatically inserted group separators count, and backspace removes entries before scoring. Compare tools with the same rules."
],
    related: [
      { href: "/10-key-typing-test/", label: "10-Key Test" },
      { href: "/kph-typing-test/", label: "KPH Test" },
      { href: "/typing-test-with-numbers/", label: "Numbers Test" },
      { href: "/data-entry-typing-test/", label: "Data Entry Test" }
    ]
  },
  {
    path: "/kph-typing-test/",
    title: "KPH Typing Test - Measure 10-Key Numeric Entry Speed",
    description: "Take a KPH typing test to measure keystrokes per hour for 10-key, numeric keypad, accounting, bookkeeping, and data-entry practice.",
    h1: "KPH Typing Test — Measure Your 10-Key Numeric Entry Speed",
    intro: "KPH, or Keystrokes Per Hour, is the standard metric for numeric keypad speed used in accounting, bookkeeping, banking, and high-volume numeric data-entry roles.",
    content: [
      "This three-minute test mixes longer numbers, decimals and leading zeroes. The passage advances as you type, supplying new groups throughout the sample. Use it to check pace beyond a brief burst.",
      "KPH means keystrokes per hour extrapolated from a shorter sample. Entering 300 characters over three minutes gives 100 KPM and 6,000 KPH. That does not prove you can hold the same rate for an hour.",
      "Automatically inserted group separators count as characters. Backspace removes entries before scoring. Accuracy is correct remaining characters divided by all remaining characters. Employer software may count separators and corrections differently.",
      "Check decimal placement and leading zeroes before increasing pace. No universal passing score applies to every job. Follow the actual posting’s speed, accuracy, duration and provider rules."
],
    related: [
      { href: "/data-entry-typing-test/", label: "Data Entry Typing Test" },
      { href: "/10-key-typing-test/", label: "10-Key Typing Test" },
      { href: "/numeric-keypad-test/", label: "Numeric Keypad Test" },
      { href: "/average-typing-speed/", label: "Average Typing Speed" }
    ],
    faqs: [{"question": "What KPH should I aim for?", "answer": "Use the employer’s actual requirement and scoring rules. For practice, build repeatable accuracy before raising pace."}, {"question": "Can I convert KPH to WPM?", "answer": "A character-rate conversion does not make numeric entry and prose interchangeable. They measure different tasks."}]
  },
  {
    path: "/wpm-calculator/",
    title: "WPM Calculator - Calculate Words Per Minute | WPMTest",
    description: "Calculate typing WPM from characters, time, and errors using the standard five-character word convention.",
    h1: "WPM Calculator — Convert Characters and Time to Words Per Minute",
    intro: "Use this calculator when you already have raw typing data — characters typed, time elapsed, and error count — from a source outside WPMTest, like a school assignment, workplace typing log, or transcription timesheet, and need to convert it into a standard WPM figure.",
    content: [
      "The calculation uses the industry-standard convention that five characters, including spaces, equal one “word,” regardless of the actual words in the text — this keeps scores comparable across different pieces of text, since counting real words would unfairly reward short, simple-word passages. Gross WPM counts character inputs. WPMTest’s net WPM subtracts current incorrect characters before dividing by five and elapsed minutes. Other providers may use different penalties.",
      "Worked example: 1,500 total characters typed in 5 minutes = (1,500 ÷ 5) ÷ 5 = 60 gross WPM. With 30 incorrect characters, the calculator reports (1,470 ÷ 5) ÷ 5 = 58.8 WPM and 98% accuracy. The raw score remains 60 WPM.",
      "Choose Characters for a measured character count or Estimated words to use five characters per word. Only the selected input is used. Incorrect characters must not exceed the selected total. Enter elapsed time in seconds, so five minutes is 300. The result shows exactly which character count and duration were used.",
      "For a live, timed measurement instead of a manual calculation, use the typing test directly — it calculates gross and net WPM automatically along with accuracy and a weak-key breakdown."
    ],
    related: [
      { href: "/", label: "Free Typing Test" },
      { href: "/average-typing-speed/", label: "Average Typing Speed" },
      { href: "/5-minute-typing-test/", label: "5 Minute Typing Test" }
    ],
    faqs: [
      { question: "Why 5 characters per word and not real words?", answer: "It standardizes scoring across texts of different difficulty — “cat” and “extraordinary” would otherwise count as equally fast." },
      { question: "What's the difference between gross and net WPM?", answer: "The calculator’s raw WPM uses the character total. Its WPM result uses correct characters. Other tests can apply different error penalties, so check the scoring rules before comparing results." }
    ]
  },
  {
    path: "/average-typing-speed/",
    title: "Average Typing Speed: WPM Benchmarks | WPMTest",
    description: "Compare published physical-keyboard and touchscreen typing benchmarks, then learn how to interpret your WPM, accuracy and test conditions.",
    h1: "Average Typing Speed: What’s a Good WPM?",
    intro: "There's no single “average” typing speed, because the number depends heavily on who's typing and what they're typing.",
    content: [
      "An average needs a defined population and test format. WPMTest does not publish a representative population study, so this site cannot rank your score against all adults or establish universal job benchmarks.",
      "Passage difficulty, duration, language, keyboard layout and correction rules affect results. A short word-list score is not directly comparable with sustained punctuation, numeric entry or touchscreen typing.",
      "Use comparable personal sessions as a baseline. Moving from 40 to 45 WPM with the same passage type and stable accuracy is a useful personal change, not a profession-wide percentile.",
      "For employment, check the actual posting’s speed, accuracy and provider requirements. Review weak-key errors before raising pace. Keep device and duration consistent between attempts."
],
    related: [
      { href: "/", label: "Typing Test" },
      { href: "/wpm-calculator/", label: "WPM Calculator" },
      { href: "/typing-practice/", label: "Typing Practice" },
      { href: "/data-entry-typing-test/", label: "Data Entry Typing Test" }
    ],
    faqs: [{"question": "Is 40 WPM good?", "answer": "It depends on the task and required accuracy. Compare repeatable attempts under the same conditions and follow the employer’s stated requirements."}, {"question": "How can I improve my baseline?", "answer": "Practice the patterns you miss, then repeat the same format. Judge accuracy and speed together."}]
  },
  {
    path: "/typing-certificate/",
    title: "Free Typing Certificate: Printable WPM Result",
    description: "Create a printable WPMTest typing result certificate from your most recent local typing test result.",
    h1: "Free Typing Certificate: Printable WPM Result",
    intro: "After completing a typing test, create a simple printable certificate from your local result.",
    content: [
      "Finish a typing test and open this page in the same browser profile. The tool uses your most recent eligible completed test. Check the test name, duration and results before selecting Get Your Test Certificate, then enter the name you want printed.",
      "Select Print / Save PDF and choose Save as PDF in the browser print dialog, or select Download for an SVG image. A saved file gives you a copy you can keep after clearing browser data or switching devices.",
      "If no result appears, check that you finished the test and opened this page in the same browser profile. Using another device, switching browser profiles or clearing site data can leave the tool without a result. Finish a fresh test here if the original result is unavailable.",
      "The certificate is a self-administered practice record. If you need one for a job or class, check which provider, duration and scoring method the recipient accepts before taking the test.",
      "Use Copy Verification Link only if you want to share your name and results with the recipient. The link checks that the shared fields are consistent. It does not establish identity or verify who typed the test."
    ],
    related: [
      { href: "/5-minute-typing-test/", label: "5 Minute Test" },
      { href: "/10-minute-typing-test/", label: "10 Minute Test" },
      { href: "/typing-test/", label: "Typing Test" },
      { href: "/average-typing-speed/", label: "Speed Guide" }
    ]
  },
  {
    path: "/typing-games/",
    title: "Typing Games - Free Accuracy and Speed Drills | WPMTest",
    description: "Play two free typing games. Survive Word Tide with three difficulty levels, or build combos in Word Rush, a 20-second typing sprint.",
    h1: "Typing Games",
    intro: "Choose a survival game or a short score challenge. Both games work with physical keyboards and touch keyboard input.",
    content: [
      "In Word Tide, clear words before they reach the shore. Choose Calm for more travel time, Classic for the original pace, or Surge for a faster challenge. The matching prefix lights up as you type, and each word shows its time remaining. Waves speed up every eighteen seconds. Three misses end the run. Your best score is saved separately for each difficulty in this browser.",
      "Word Rush is a 20-second typing sprint. Type the highlighted word and press Space to bank it. Each letter in a clean word earns ten points, and every five consecutive clean words raises your multiplier up to four. Correct red letters before Space to keep the streak. The results show clean words, accuracy, WPM, and your best streak, and save to local practice history.",
      "Use Pause or Escape to take a break. Leaving the browser tab or switching games pauses a running game, so you can return and resume. On a phone, select the input after starting to open your keyboard. With reduced motion enabled, Word Tide replaces moving targets with fixed words and countdowns.",
      "For a focused practice session, try one calm survival run followed by one sprint. Notice whether your errors come from choosing a target, finding a key, or rushing the space between words. Use weak-key practice for difficult reaches and a timed typing test to compare your normal prose speed."
    ],
    related: [
      { href: "/typing-practice/", label: "Typing Practice" },
      { href: "/1-minute-typing-test/", label: "1 Minute Test" },
      { href: "/rhythm/", label: "Rhythm Trainer" }
    ]
  }
];

const pageTestDescriptions = {
  1: "A single page is a focused, untimed check of your everyday typing. Finish the passage to see your WPM, accuracy, and mistakes based on the time you actually used.",
  2: "Two pages give you more room to settle into a steady rhythm. The test continues until the passage is complete, making it useful when a short timed attempt feels rushed.",
  3: "Copy about 750 words in this free 3-page typing test. Take as long as you need, then review your WPM and accuracy to see how well you maintained your pace."
} as const;

seoPages.push(...([1, 2, 3] as const).map((pages): SeoPage => ({
  path: `/${pages}-page-typing-test/`,
  title: pages === 3
    ? "3 Page Typing Test: Free, Untimed, ~750 Words | WPMTest"
    : `${pages} Page Typing Test - Untimed WPM & Accuracy | WPMTest`,
  description: pages === 3
    ? "Take the 3 page typing test: type about 750 words at your own pace and get your WPM, accuracy and consistency. No signup, no countdown, free to start."
    : `Take a free ${pages} page typing test. Finish approximately ${pages * 250} words at your own pace and see your WPM, accuracy, and consistency. No signup or time limit.`,
  h1: `${pages} Page Typing Test`,
  intro: pageTestDescriptions[pages],
  content: [
    `This is a passage-length test of approximately ${pages * 250} words. Unlike a timed test, it ends when you reach the last character. The clock starts with your first keystroke and records the actual time taken, so you can pause your hands briefly without an artificial deadline. A longer test gives you more evidence about how consistently you type through ordinary text.`,
    "Words per minute uses the usual five-character convention, including spaces. Accuracy compares the characters you entered with the passage, while consistency looks at changes in your rhythm. The score is calculated locally in your browser and can be compared with other attempts of the same page length.",
    "Choose one page for a manageable baseline, two pages when you want to practice holding your pace, or three pages for endurance. If you need a score under a strict deadline, choose one of the timed tests instead. A physical keyboard is best for comparing desktop typing skill; a phone's on-screen keyboard measures a different input method."
  ],
  related: [
    { href: "/1-page-typing-test/", label: "1 Page Test" },
    { href: "/2-page-typing-test/", label: "2 Page Test" },
    { href: "/3-page-typing-test/", label: "3-Page Typing Test" },
    { href: "/5-minute-typing-test/", label: "5 Minute Timed Test" },
    { href: "/typing-practice/", label: "Typing Practice" }
  ].filter((link) => link.href !== `/${pages}-page-typing-test/`),
  faqs: [
    { question: "Is there a time limit?", answer: "No. The test finishes when you complete the passage. Your actual elapsed time is used to calculate WPM." },
    { question: "How long is one page?", answer: "One page is approximately 250 words. The final sentence is kept whole, so the exact length can differ slightly." },
    { question: "Can I stop and come back later?", answer: "Your progress in the current test is not saved after you leave or reload the page. Finish it in one session for a useful score." }
  ]
})));

export const seoPageMap = new Map(seoPages.map((page) => [page.path.replace(/\/$/, "") || "/", page]));

export function normalizePath(path: string): string {
  return path.replace(/\/$/, "") || "/";
}

export function getSeoPage(path: string): SeoPage | undefined {
  return seoPageMap.get(normalizePath(path));
}
