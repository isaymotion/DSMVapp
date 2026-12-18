/* Chapter 7 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch07", "mnemonics", [
  {
    id: "m7-01", short: "1 intrusion, 1 avoidance, 2 cognition/mood, 2 arousal; >1 month", name: "TRAUMA", dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD: the criteria in order",
    letters: [
      ["T", "Traumatic event", "Actual or threatened death, serious injury or sexual violence (A)"],
      ["R", "Reexperiencing", "Intrusive memories, dreams, flashbacks, cue reactivity (B, ≥1)"],
      ["A", "Avoidance", "Of memories and feelings, or of reminders (C, ≥1)"],
      ["U", "Unable to function", "Distress or impairment (G)"],
      ["M", "More than a month", "Duration more than 1 month (F)"],
      ["A", "Arousal and negative mood", "Cognitions and mood (D, ≥2) and arousal (E, ≥2)"]
    ],
    caveat: "TRAUMA squeezes two clusters into one letter. Criterion D (negative cognitions and mood, **≥2 of 7**) and Criterion E (arousal, **≥2 of 6**) are separate. Children 6 and younger have their own criteria.",
    source: "Khouzam 2001; Caplan 2008; Napoli 2009, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-02", short: "At least 2 of the 6 in Criterion E", name: "HIRSCH", original: true, dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD Criterion E: arousal and reactivity",
    letters: [
      ["H", "Hypervigilance", ""],
      ["I", "Irritability", "Angry outbursts with little or no provocation"],
      ["R", "Reckless behavior", "Or self-destructive behavior"],
      ["S", "Startle, exaggerated", "Reflexive, to any stimulus"],
      ["C", "Concentration problems", ""],
      ["H", "Hours of sleep lost", "Sleep disturbance"]
    ],
    caveat: "Adults need **2 of 6**. In children 6 and younger, reckless behavior is not listed (2 of 5)."
  },
  {
    id: "m7-03", short: "At least 2 of the 7 in Criterion D", name: "BAD MOOD", original: true, dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD Criterion D: negative cognitions and mood",
    letters: [
      ["B", "Blame", "Distorted cognitions about cause or consequences, blaming self or others"],
      ["A", "Amnesia", "For an important aspect, dissociative"],
      ["D", "Detachment", "From others"],
      ["M", "Mood negative", "Persistent fear, horror, anger, guilt or shame"],
      ["O", "Outlook negative", "Exaggerated negative beliefs about self, others, world"],
      ["O", "Out of interest", "Markedly diminished interest or participation"],
      ["D", "Deficit of positive emotion", "Inability to feel happiness, satisfaction, love"]
    ],
    caveat: "Criterion D needs **2 of 7**, beginning or worsening after the trauma."
  },
  {
    id: "m7-04", short: "12 · 6 · 1 · 1 · 3: ≥12 months (6 in youth); last month; yearning or preoccupation + 3 of 8", name: "I’D ALWAYS (miss him)", original: true, dx: "pgd", sec: "s7-pgd-criteria",
    "for": "Prolonged grief disorder: the eight Criterion C symptoms",
    letters: [
      ["I", "Identity disruption", "Part of oneself has died"],
      ["D", "Disbelief", "Marked disbelief about the death"],
      ["A", "Avoidance", "Of reminders that the person is dead"],
      ["L", "Loneliness", "Intense loneliness since the death"],
      ["W", "Woe", "Intense emotional pain: anger, bitterness, sorrow"],
      ["A", "Absent emotions", "Emotional numbness"],
      ["Y", "Yields no meaning", "Life feels meaningless"],
      ["S", "Social reintegration difficult", "Trouble resuming relationships, interests, plans"]
    ],
    caveat: "First the core (**B**): intense **yearning** or **preoccupation**. Then **3 of these 8**, most days and nearly every day for the last month, at least **12 months** after the death (6 in youth), beyond cultural norms."
  },
  {
    id: "m7-05", short: "3 days to 1 month; 9 of 14 from any category", name: "IN DAA", original: true, dx: "acute-stress", sec: "s7-asd-criteria",
    "for": "Acute stress disorder: the five symptom categories (with how many items each)",
    letters: [
      ["I", "Intrusion", "4 items"],
      ["N", "Negative mood", "1 item"],
      ["D", "Dissociation", "2 items"],
      ["A", "Avoidance", "2 items"],
      ["A", "Arousal", "5 items"]
    ],
    caveat: "Nine of the 14 from **any** category: there are no category minimums, unlike PTSD."
  },
  {
    id: "m7-06", short: "Onset within 3 months; gone within 6 months of the stressor’s end", name: "3 in, 6 out", original: true, dx: "adjustment", sec: "s7-adjust",
    "for": "Adjustment disorders: the time rules",
    letters: [
      ["3", "Months to start", "Symptoms begin within 3 months of the stressor"],
      ["6", "Months to stop", "Symptoms end within 6 months after the stressor or its consequences end"]
    ],
    caveat: "With a chronic stressor the disorder can last longer (**persistent/chronic** specifier). Later onset or longer duration without an ongoing stressor = other specified."
  },
  {
    id: "m7-07", short: "2 of 3 in B; evident before 5; developmental age ≥9 months", name: "LACK In EMPATHY", dx: "rad", sec: "s7-rad",
    "for": "Reactive attachment disorder: Criteria A–G",
    letters: [
      ["L·A·C", "Limited, Absent or Changing", "Extremes of insufficient care: neglect, repeated changes of caregiver, institutional rearing (C)"],
      ["K", "(K)aregivers", "Such care leaves little chance to form stable, selective attachments (C)"],
      ["In", "Induce", "The insufficient care is presumed to have caused the behavior (D)"],
      ["E", "Emotionally withdrawn", "Rarely seeks or responds to comfort when distressed (A)"],
      ["M", "Minimal responsiveness", "Social and emotional (B)"],
      ["P", "Positive affect limited", "(B)"],
      ["A", "Appearance of unexplained moods", "Irritability, sadness or fearfulness even in nonthreatening interactions (B)"],
      ["T", "To exclude autism", "Autism spectrum disorder criteria not met (E)"],
      ["H·Y", "Has developmental age ≥9 months, before 5 Years", "Evident before age 5 (F); developmental age at least 9 months (G)"]
    ],
    caveat: "Criterion B needs **2 of 3** (M, P, A). Specify **persistent** (>12 months) and **severe**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-08", short: "2 of 4 in A; developmental age ≥9 months", name: "LACK In WARING", dx: "dsed", sec: "s7-dsed",
    "for": "Disinhibited social engagement disorder: Criteria A–E",
    letters: [
      ["L·A·C", "Limited, Absent or Changing", "Extremes of insufficient care: neglect, repeated changes of caregiver, institutional rearing (C)"],
      ["K", "(K)aregivers", "Such care leaves little chance to form stable, selective attachments (C)"],
      ["In", "Induce", "The insufficient care is presumed to have caused the behavior (D)"],
      ["W", "Willingness to go off", "With an unfamiliar adult, with little or no hesitation (A)"],
      ["A", "Absent checking back", "Little or no checking back with the caregiver after venturing away (A)"],
      ["R", "Reduced reticence", "In approaching and interacting with unfamiliar adults (A)"],
      ["I", "Inappropriately familiar", "Overly familiar verbal or physical behavior (A)"],
      ["N", "Not limited to impulsivity", "As in ADHD (B)"],
      ["G", "Got developmental age ≥9 months", "(E)"]
    ],
    caveat: "Criterion A needs **2 of 4** (W, A, R, I). Specify **persistent** (>12 months) and **severe**. Unlike RAD, there is **no before-age-5 criterion** and no autism exclusion.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-09", short: "B ≥1, C ≥1, D ≥2, E ≥2; more than 1 month", name: "TRAAUMA", dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD: Criteria A–H",
    letters: [
      ["T", "Traumatic event", "Actual or threatened death, serious injury or sexual violence: directly, witnessed, learned about, or repeated work exposure to details (A)"],
      ["R", "Reexperiencing", "≥1 of 5 intrusion symptoms (B)"],
      ["A", "Avoidance", "≥1 of 2: internal or external reminders (C)"],
      ["A", "Alterations in cognition and mood", "≥2 of 7 (D)"],
      ["U", "Unable to function; Unattributed", "Distress or impairment (G); not a substance or medical condition (H)"],
      ["M", "Month", "Duration more than 1 month (F)"],
      ["A", "Arousal", "≥2 of 6 (E)"]
    ],
    caveat: "A close person’s death counts only if **violent or accidental**. Specify **with dissociative symptoms** and **with delayed expression** (full criteria ≥6 months after the event); children **6 and younger** have separate criteria.",
    source: "Kadiyala 2020 (modified from Khouzam 2001; Caplan 2008; Napoli 2009), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-10", short: "At least 1 of the 5 intrusion symptoms", name: "R3D2", dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD Criterion B: intrusion symptoms (think Star Wars)",
    letters: [
      ["R", "Recollections", "Recurrent, involuntary, intrusive distressing memories (B1)"],
      ["R", "Recurring flashbacks", "Dissociative reactions, as if the event were happening again (B3)"],
      ["R", "Reactivity", "Marked physiological reactions to cues (B5)"],
      ["D", "Dreams", "Distressing dreams linked to the event (B2)"],
      ["D", "Distress", "Intense psychological distress at cues (B4)"]
    ],
    caveat: "Only **1 of 5** is needed. Intrusions are **involuntary**, not deliberate brooding; young children may reexperience through **play** with trauma themes.",
    source: "Napoli 2009, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-11", short: "C: ≥1 of 2; D: ≥2 of 7", name: "AFRAID", dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD Criteria C (avoidance) and D (negative cognitions and mood)",
    letters: [
      ["A", "Avoid", "Internal (memories, thoughts, feelings) or external reminders (C)"],
      ["F", "False cognitions", "Distorted blame of self or others; exaggerated negative beliefs (D2–D3)"],
      ["R", "Recall difficulty", "Amnesia for an important aspect (D1)"],
      ["A", "Affect", "Persistent negative emotional state; inability to feel positive emotions (D4, D7)"],
      ["I", "Interest diminished", "In significant activities (D5)"],
      ["D", "Detachment", "From others (D6)"]
    ],
    caveat: "The first A is Criterion C (**≥1 of 2**); the other five letters compress the seven Criterion D items (**≥2 of 7**), so F and the second A each hold two. The amnesia must be **dissociative**, not from head injury, alcohol or drugs.",
    source: "Kadiyala 2020 (modified from Napoli 2009), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-12", short: "At least 2 of the 6 in Criterion E", name: "SCARE", dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD Criterion E: arousal and reactivity",
    letters: [
      ["S", "Sleep disturbance", "(E6)"],
      ["C", "Concentration difficulty", "(E5)"],
      ["A", "Anger", "Irritable behavior or angry outbursts (E1)"],
      ["R", "Really vigilant; Reckless", "Hypervigilance (E3); reckless or self-destructive behavior (E2)"],
      ["E", "Exaggerated startle", "(E4)"]
    ],
    caveat: "Five letters for **six** items: R holds both hypervigilance and reckless behavior. Adults need **2 of 6**; reckless behavior is not listed for children 6 and younger.",
    source: "Kadiyala 2020 (modified from Napoli 2009), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-13", short: "9 of 14 from any category; 3 days to 1 month", name: "R3D2 AFRAID SCARE", dx: "acute-stress", sec: "s7-asd-criteria",
    "for": "Acute stress disorder: the 14 Criterion B symptoms, reusing the PTSD mnemonics",
    letters: [
      ["R3D2", "Intrusion (4)", "Memories, dreams, flashbacks; distress and physiological reactions to cues count as one"],
      ["A", "Avoid (2)", "Internal and external reminders, counted separately"],
      ["R", "Recall difficulty", "Dissociative: amnesia for part of the event"],
      ["A", "Affect", "Negative mood: inability to feel positive emotions"],
      ["D", "Detachment", "Dissociative: altered sense of reality of self or surroundings (dazed, time slowing)"],
      ["SCARE", "Arousal (5)", "Sleep, concentration, anger, hypervigilance, startle; reckless behavior is not included"]
    ],
    caveat: "**9 of 14** from any category, with **no category minimums**, from **3 days to 1 month** after a Criterion A trauma. AFRAID’s F and I are dropped, and **D** here means the dissociative altered sense of reality, not detachment from others as in PTSD.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-14", short: "Onset ≤3 months; ends ≤6 months after the stressor", name: "EMOTES", dx: "adjustment", sec: "s7-adjust",
    "for": "Adjustment disorders: Criteria A–E",
    letters: [
      ["E", "Emotional or behavioral symptoms", "Within 3 months of an identifiable stressor (A)"],
      ["M", "Marked distress", "Out of proportion to the stressor (B)"],
      ["O", "Occupational or social impairment", "Significant impairment in important areas (B)"],
      ["T", "Termination", "Within 6 months after the stressor or its consequences end (E)"],
      ["E", "Exclusion", "Not another mental disorder, nor an exacerbation of a preexisting one (C)"],
      ["S", "Sorrow excluded", "Not normal bereavement (D)"]
    ],
    caveat: "B is distress **and/or** impairment. DSM-5-TR also excludes **prolonged grief disorder** in D. Specify the **subtype** (six, with codes) and **acute** (<6 months) or **persistent/chronic**.",
    source: "Kadiyala 2020 (modified from Rosenberg 2002), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m7-15", short: "B ≥1, C ≥1, D ≥2, E ≥2; more than 1 month", name: "FIGHT", dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD: the trauma and the four symptom clusters",
    letters: [
      ["F", "Flight", "Avoidance of trauma memories or external reminders (C)"],
      ["I", "Intrusive symptoms", "Memories, nightmares, flashbacks, distress or bodily reactions at cues (B)"],
      ["G", "Gloomy cognitions", "Negative changes in thinking and mood after the trauma (D)"],
      ["H", "Hypervigilance", "Stands for the arousal cluster: irritability or outbursts, recklessness, hypervigilance, startle, poor concentration, sleep trouble (E)"],
      ["T", "Trauma", "Exposure to actual or threatened death, serious injury or sexual violence (A)"]
    ],
    caveat: "Written for DSM-5, FIGHT names Criteria A–E but not the counts (**≥1** intrusion, **≥1** avoidance, **≥2** cognition/mood, **≥2** arousal), the duration (**more than 1 month**, F), distress or impairment (G) or the substance/medical exclusion (H). Children **6 and younger** have separate criteria.",
    source: "Bernadino & Nelson 2017, Current Psychiatry 16(8):17; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m7-16", short: "DSM-III-R era; more than 1 month", name: "DREAMS", dx: "ptsd", sec: "s7-ptsd-criteria",
    "for": "PTSD: the core features (DSM-III-R version)",
    letters: [
      ["D", "Disinterest in usual activities", "Markedly reduced interest or participation (one D item)"],
      ["R", "Re-experience", "Intrusive memories, nightmares, flashbacks (B)"],
      ["E", "Event preceding symptoms", "The traumatic event (A)"],
      ["A", "Avoidance", "Of trauma memories or reminders (C)"],
      ["M", "Month or more of symptoms", "DSM-5-TR: more than 1 month (F)"],
      ["S", "Sympathetic arousal", "Increased arousal and reactivity (E)"]
    ],
    caveat: "A **DSM-III-R** aid. DSM-5-TR narrows the event to **actual or threatened death, serious injury or sexual violence**, and adds a full **negative cognitions and mood** cluster (**≥2 of 7**), of which disinterest is only one item; arousal is behavioral as well as physiological (irritability, **reckless behavior**). Distress or impairment and the exclusion are also missing.",
    source: "Short et al. 1992, Hosp Community Psychiatry 43:642–4, as reproduced in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  }
]);
