/* Chapter 12 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch12", "mnemonics", [
  {
    id: "m12-01", short: "Insomnia 3-3-3", name: "Three ways, three nights, three months", original: true, dx: "insomnia", sec: "s12-insomnia-criteria",
    "for": "Insomnia disorder: core symptom, frequency and duration (Criteria A, C, D)",
    letters: [
      ["3", "Three ways to sleep badly (A)", "Trouble falling asleep, trouble staying asleep, or waking too early and unable to get back to sleep"],
      ["3", "Three nights a week (C)", "At least 3 nights per week"],
      ["3", "Three months (D)", "At least 3 months; also needs adequate opportunity for sleep (E) and distress or impairment (B)"]
    ],
    caveat: "DSM check: under 3 months but otherwise met = **other specified insomnia disorder** (short-term), G47.09. Code **F51.01**, then list any comorbid mental, medical or sleep disorder after it; no causal link has to be proven."
  },
  {
    id: "m12-02", short: "Hypersomnolence 7 and 9", name: "Slept 7, still sleepy; over 9, still tired", original: true, dx: "hypersomnolence", sec: "s12-hypersomnolence",
    "for": "Hypersomnolence disorder: Criterion A and the frequency rule",
    letters: [
      ["7", "At least 7 hours slept", "Excessive sleepiness despite a main sleep period of at least 7 hours"],
      ["L", "Lapses into sleep", "Repeated sleep periods or lapses within the same day (A1)"],
      ["9", "Over 9 hours, unrefreshing", "A main sleep of more than 9 hours a day that is nonrestorative (A2)"],
      ["I", "Inertia", "Hard to become fully awake after abrupt waking (A3); sleep inertia occurs in about 40%"],
      ["3×3", "3 times a week, 3 months", "Criterion B"]
    ],
    caveat: "DSM check: rule out **insufficient sleep** first (under 7 hours a night, weekend catch-up): try **10–14 days of sleep extension**. Cataplexy **never** occurs in hypersomnolence disorder."
  },
  {
    id: "m12-03", short: "Narcolepsy B criteria", name: "C-H-P: Cataplexy, Hypocretin, PSG", original: true, dx: "narcolepsy", sec: "s12-narcolepsy-criteria",
    "for": "Narcolepsy: Criterion A plus at least one of B1–B3, and how they set the type",
    letters: [
      ["A", "Attacks 3×/week for 3 months", "Irrepressible need to sleep, lapsing into sleep or napping within the same day"],
      ["C", "Cataplexy (B1)", "A few times a month: brief bilateral tone loss with laughter or joking; in children or within 6 months of onset, grimacing, jaw opening, tongue thrusting or global hypotonia"],
      ["H", "Hypocretin low (B2)", "CSF hypocretin-1 ≤ 110 pg/mL or ≤ one-third of normal, not during acute brain injury, inflammation or infection"],
      ["P", "PSG or MSLT (B3)", "Nocturnal REM latency ≤ 15 minutes, or MSLT mean sleep latency ≤ 8 minutes with ≥ 2 SOREMPs"]
    ],
    caveat: "DSM check: **C or H = type 1 (G47.411)**; **P alone** with no cataplexy and hypocretin normal or unmeasured = **type 2 (G47.419)**. Due to a medical condition (G47.421/G47.429): code the **medical condition first**."
  },
  {
    id: "m12-04", short: "MSLT numbers", name: "8 and 2 by day, 15 by night", original: true, dx: "narcolepsy", sec: "s12-narcolepsy-features",
    "for": "Cut-offs for a positive sleep study in narcolepsy",
    letters: [
      ["8", "Mean sleep latency ≤ 8 minutes", "Averaged over a 4- or 5-nap MSLT"],
      ["2", "Two or more SOREMPs", "REM sleep in at least two naps"],
      ["15", "Nocturnal REM latency ≤ 15 minutes", "A nocturnal SOREMP on overnight PSG; very specific (95%–97%) but only about half as sensitive (54%–57%) for type 1"]
    ],
    caveat: "DSM check: stop psychotropics and confirm adequate sleep (ideally **2 weeks** of diary or actigraphy) first. **Shift work, circadian disorders, severe OSA, drugs and insufficient sleep** can give false-positive SOREMPs, and MSLT test-retest reliability is poor for **type 2**."
  },
  {
    id: "m12-05", short: "OSA thresholds", name: "5 with symptoms, 15 without; 15–30 cut-offs", original: true, dx: "osa", sec: "s12-osa-criteria",
    "for": "Obstructive sleep apnea hypopnea: diagnosis and severity by apnea hypopnea index",
    letters: [
      ["5", "AHI ≥ 5 plus a symptom (A1)", "Snoring, snorting or gasping, breathing pauses; or daytime sleepiness, fatigue or unrefreshing sleep not explained otherwise"],
      ["15", "AHI ≥ 15 with or without symptoms (A2)", "No symptoms needed"],
      ["<15", "Mild", "AHI under 15"],
      ["15–30", "Moderate", "AHI 15 to 30"],
      [">30", "Severe", "AHI over 30"]
    ],
    caveat: "DSM check: severity rises regardless of AHI with **> 10% of sleep below 90% saturation**, **arousal index > 30** or **N3 < 5%**. Children: an obstructive AHI of **≥ 1** is abnormal. Code **G47.33**."
  },
  {
    id: "m12-06", short: "Central sleep apnea subtypes", name: "I-C-O: Idiopathic, Cheyne-Stokes, Opioid", original: true, dx: "csa", sec: "s12-csa",
    "for": "Central sleep apnea: the three coded subtypes (all need ≥ 5 central apneas per hour)",
    letters: [
      ["I", "Idiopathic (G47.31)", "Variable breathing effort with no airway obstruction; high loop gain"],
      ["C", "Cheyne-Stokes breathing (R06.3)", "Crescendo-decrescendo tidal volume, cycle about 60 seconds; heart failure, stroke, renal failure"],
      ["O", "Opioid use (G47.37)", "Opioid effects on medullary rhythm generators; awake pCO2 may be raised"]
    ],
    caveat: "DSM check: central events must be **> 50%** of all respiratory events to call it central. For G47.37, code **F11.10 or F11.20 first** only if an opioid use disorder is present; otherwise G47.37 alone."
  },
  {
    id: "m12-07", short: "Circadian types and codes", name: "D-A-I-N-S: 21, 22, 23, 24, 26", original: true, dx: "circadian-delayed", sec: "s12-circadian-criteria",
    "for": "The five named circadian rhythm sleep-wake disorder types, in code order",
    letters: [
      ["D", "Delayed sleep phase (G47.21)", "Late sleep and wake, usually by more than 2 hours; adolescents and young adults; familial specifier"],
      ["A", "Advanced sleep phase (G47.22)", "Early sleep and wake; older adults; familial form autosomal dominant (PER2)"],
      ["I", "Irregular sleep-wake (G47.23)", "No main sleep period; at least 3 sleep bouts a day; neurocognitive and neurodevelopmental disorders"],
      ["N", "Non-24-hour (G47.24)", "Daily drift, usually later; about half of blind people"],
      ["S", "Shift work (G47.26)", "Regular work outside 8 a.m.–6 p.m.; sleepy at work and poor sleep at home"]
    ],
    caveat: "DSM check: all types need a circadian cause (A), **insomnia and/or sleepiness** (B) and distress or impairment (C). Unspecified type is **G47.20**. **Jet lag** is in ICSD-3, not DSM-5-TR."
  },
  {
    id: "m12-08", short: "NREM vs REM parasomnias", name: "Terror early and forgotten; nightmare late and remembered", original: true, dx: "sleep-terrors", sec: "s12-nrem-features",
    "for": "Telling sleep terrors and sleepwalking (NREM) from nightmares and RBD (REM)",
    letters: [
      ["Timing", "NREM: first third; REM: second half", "NREM arousals come out of slow-wave sleep early; REM periods lengthen toward morning"],
      ["Recall", "NREM: amnesia; REM: vivid story", "NREM: no dream or a single image; nightmares and RBD: detailed dream recall"],
      ["Waking", "NREM: confused; REM: alert", "Sleep terrors resist comfort; nightmare and RBD sufferers orient quickly"],
      ["Autonomic", "NREM: sudden surge; REM: mild build-up", "Heart rate can double or triple in sleep terrors; nightmares show a rise before waking"],
      ["Eyes", "NREM: open; RBD: closed", "Eyes typically open in NREM arousals, closed during RBD episodes"]
    ],
    caveat: "DSM check: NREM arousal disorders are coded by type: **sleepwalking F51.3** (with sleep-related eating or sexsomnia) and **sleep terrors F51.4**. Adult-onset sleepwalking should prompt a search for **OSA, seizures or medication**."
  },
  {
    id: "m12-09", short: "RBD criteria", name: "DREAM", original: true, dx: "rbd", sec: "s12-rbd",
    "for": "REM sleep behavior disorder: Criteria A–D and the prognosis",
    letters: [
      ["D", "Dream enactment", "Repeated arousals with vocalizing and/or complex movement (A)"],
      ["R", "REM timing", "Usually more than 90 minutes after sleep onset, later in the night, rarely in naps (B)"],
      ["E", "Easily, fully alert", "Wakes completely alert and oriented, not confused (C)"],
      ["A", "Atonia lost on PSG", "REM sleep without atonia (D1), or a suggestive history plus an established synucleinopathy (D2)"],
      ["M", "Monitor neurologically", "About 75% develop a neurodegenerative disease (usually a synucleinopathy) within 10–15 years"]
    ],
    caveat: "DSM check: code **G47.52**. Without PSG and without a synucleinopathy, use **other specified sleep-wake disorder**. In young women, consider **narcolepsy, medication, a brainstem lesion or autoimmune encephalopathy**; antidepressant-related cases are **medication-induced, parasomnia type**."
  },
  {
    id: "m12-10", short: "RLS criteria", name: "URGE", dx: "rls", sec: "s12-rls",
    "for": "Restless legs syndrome: the urge to move and its three features (Criterion A)",
    letters: [
      ["U", "Urge to move the legs", "Usually with unpleasant creeping, crawling, tingling or burning sensations"],
      ["R", "Rest makes it start or worsen", "Sitting or lying still (A1)"],
      ["G", "Gets better with movement", "Partial or full relief while moving (A2)"],
      ["E", "Evening and night worse", "Or present only in the evening or at night (A3)"]
    ],
    caveat: "DSM check: also **≥ 3 times a week for ≥ 3 months** (B), distress or impairment (C), and not cramps, edema, arthritis or positional discomfort (D) or **akathisia** (E). Children must describe the urge in **their own words**. Code **G25.81**.",
    source: "Niazi 2015, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m12-11", short: "Substance-induced sleep disorder coding", name: "1-2-9, plus caffeine and tobacco exceptions", original: true, dx: "substance-induced-sleep", sec: "s12-coding",
    "for": "The 4th character of substance/medication-induced sleep disorder codes",
    letters: [
      ["1", "Mild use disorder", "e.g., F10.182 alcohol"],
      ["2", "Moderate or severe use disorder", "e.g., F10.282 alcohol, F13.282 sedative"],
      ["9", "No use disorder", "e.g., F10.982 alcohol; F19.982 for a drug in no listed class, such as fluoxetine"],
      ["C", "Caffeine", "One code only: F15.982"],
      ["T", "Tobacco", "One code only: F17.208"]
    ],
    caveat: "DSM check: cannabis ends in **8** (F12.188/288/988). Do not code the use disorder separately. Specify type (**insomnia, daytime sleepiness, parasomnia, mixed**) and onset (**intoxication, withdrawal, after medication use**)."
  },
  {
    id: "m12-12", short: "Insomnia criteria in five letters", name: "SLEEP", dx: "insomnia", sec: "s12-insomnia-criteria",
    "for": "Insomnia disorder: complaint, frequency, duration and exclusions (Criteria A–H)",
    letters: [
      ["S", "Sleep dissatisfaction (A)", "Unhappy with sleep amount or quality, with trouble falling asleep, staying asleep or getting back to sleep after early waking"],
      ["L", "Lasting (B–E)", "At least 3 nights a week for at least 3 months, despite enough chance to sleep, with distress or impairment"],
      ["E", "Exclude another sleep-wake disorder (F)", "Not better explained by, or limited to the course of, narcolepsy, breathing-related, circadian or parasomnia disorders"],
      ["E", "Exclude coexisting conditions as the explanation (H)", "Mental or medical disorders present do not adequately account for the complaint"],
      ["P", "Physiological effects of a substance (G)", "Not caused by a drug of abuse or a medication"]
    ],
    caveat: "Coexisting mental, medical or sleep disorders are **allowed** and recorded with specifiers after **F51.01**; they only must not **adequately explain** the insomnia. Under 3 months = **other specified insomnia disorder** (G47.09); in children, needing a caregiver to fall or return to sleep counts toward A.",
    source: "Kadiyala 2020 (modified from Rosenberg 2007), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m12-13", short: "Hypersomnolence: SLEEP + LOT", name: "SLEEP LOT", dx: "hypersomnolence", sec: "s12-hypersomnolence",
    "for": "Hypersomnolence disorder: Criteria A–F, with LOT for the three Criterion A features",
    letters: [
      ["S", "Sleepiness despite 7 hours (A)", "Excessive sleepiness even though the main sleep period lasts at least 7 hours"],
      ["L", "Lasting (B, C)", "At least 3 times a week for at least 3 months, with distress or impairment"],
      ["E", "Exclude another sleep disorder (D)", "Not better explained by, or limited to, narcolepsy, breathing-related, circadian or parasomnia disorders"],
      ["E", "Exclude coexisting conditions as the explanation (F)", "Mental or medical disorders present do not adequately account for the sleepiness"],
      ["P", "Physiological effects of a substance (E)", "Not caused by a drug of abuse or a medication"],
      ["L", "Lapses into sleep (A1)", "Repeated periods of sleep or dozing off within the same day"],
      ["O", "Overcoming sleepiness is hard (A3)", "Difficulty becoming fully awake after being woken abruptly (sleep inertia)"],
      ["T", "Time in main sleep over 9 hours (A2)", "A main sleep episode longer than 9 hours a day that is not restorative"]
    ],
    caveat: "Criterion A needs **at least one** of L, O or T on top of the 7-hour rule. Rule out **insufficient sleep** first; specify comorbidity, duration (**acute, subacute, persistent**) and severity (**mild 1–2, moderate 3–4, severe 5–7 days a week**). Code **F51.11**.",
    source: "Kadiyala 2020 (modified from Rosenberg 2007), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m12-14", short: "Narcolepsy: sleep attacks + C, H or E", name: "CHES", dx: "narcolepsy", sec: "s12-narcolepsy-criteria",
    "for": "Narcolepsy: Criterion A plus the three B options",
    letters: [
      ["C", "Cataplexy (B1)", "Brief loss of muscle tone on both sides, usually set off by laughter or joking, with awareness kept"],
      ["H", "Hypocretin deficiency (B2)", "Low CSF hypocretin-1"],
      ["E", "Evidence on sleep studies (B3)", "Short REM latency on overnight PSG, or a short mean sleep latency with sleep-onset REM periods on the MSLT"],
      ["S", "Sleep attacks (A)", "Recurrent irresistible need to sleep, falling asleep or napping within the same day"]
    ],
    caveat: "A must occur **at least 3 times a week over the past 3 months**, plus **one** B item. Cut-offs: hypocretin-1 **≤110 pg/mL** (or ≤ one-third of normal); nocturnal REM latency **≤15 min**, or MSLT mean latency **≤8 min with ≥2 SOREMPs**. **C or H = type 1 (G47.411)**; E alone = type 2 (G47.419).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m12-15", short: "OSA screening questionnaire, not criteria", name: "STOP-BANG", dx: "osa", sec: "s12-osa-criteria",
    "for": "A validated screening questionnaire for obstructive sleep apnea (four symptoms, four demographic items)",
    letters: [
      ["S", "Snoring", "Loud snoring"],
      ["T", "Tiredness", "Daytime tiredness or sleepiness"],
      ["O", "Observed apnea", "Someone has seen breathing stop during sleep"],
      ["P", "Pressure", "Treated or untreated high blood pressure"],
      ["B", "BMI", "High body mass index"],
      ["A", "Age", "Older age"],
      ["N", "Neck", "Large neck circumference"],
      ["G", "Gender", "Male sex"]
    ],
    caveat: "A **screening questionnaire, not DSM criteria**: a positive screen only calls for a sleep study. DSM-5-TR OSA needs **polysomnography**: an AHI of **≥5 with nocturnal breathing symptoms or daytime sleepiness/fatigue**, or **≥15 regardless of symptoms**; code **G47.33**.",
    source: "Chung 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m12-16", short: "NREM arousal: amnesia, little recall, first third", name: "Forgets or recalls little of incomplete awakening happened while walking or shouting during the first third of sleep", dx: "sleepwalking", sec: "s12-nrem-criteria",
    "for": "Non-rapid eye movement sleep arousal disorders: Criteria A–C for sleepwalking and sleep terror types",
    letters: [
      ["Forgets", "Amnesia (C)", "No memory of the episode afterward"],
      ["Recalls little", "Little dream imagery (B)", "None, or at most a single visual scene"],
      ["Incomplete awakening", "Partial arousal (A)", "Recurrent episodes of incomplete waking from sleep"],
      ["Walking", "Sleepwalking type (A)", "Gets up and walks while asleep, blank stare, barely responsive and very hard to wake"],
      ["Shouting", "Sleep terror type (A)", "Sudden terrified arousal, often opening with a panicky scream, with marked autonomic arousal and poor response to comfort"],
      ["First third of sleep", "Timing (A)", "Usually during the first third of the main sleep period"]
    ],
    caveat: "The sentence leaves out **distress or impairment** (D), **not due to a substance** (E) and **not explained by coexisting mental or medical disorders** (F). Code by type: **sleepwalking F51.3** (specify sleep-related eating or sexsomnia) and **sleep terrors F51.4**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  }
]);
