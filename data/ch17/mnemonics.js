/* Chapter 17 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch17", "mnemonics", [
  {
    id: "m17-01", short: "Delirium criteria", name: "A-B-C-D-E", original: true, dx: "delirium", sec: "s17-delirium-criteria",
    "for": "Delirium: Criteria A–E",
    letters: [
      ["A", "Attention and awareness", "Disturbed attention with reduced awareness of the environment (A)"],
      ["B", "Brief, baseline change, bobbing", "Develops over hours to days, a change from baseline, fluctuating through the day (B)"],
      ["C", "Cognition also", "An additional cognitive disturbance: memory, orientation, language, visuospatial, perception (C)"],
      ["D", "Don’t if NCD or coma", "Not better explained by an NCD; not in severely reduced arousal (D)"],
      ["E", "Evidence of a cause", "Medical condition, substance, medication, toxin or several (E)"]
    ],
    caveat: "DSM check: the letters happen to match the criteria letters. Specify **acute or persistent** and **hyperactive, hypoactive or mixed**."
  },
  {
    id: "m17-02", short: "Major NCD severity", name: "I-B-D", original: true, dx: "major-ncd", sec: "s17-ncd-criteria",
    "for": "Severity specifiers of major NCD",
    letters: [
      ["I", "IADLs (mild)", "Difficulty with instrumental activities: housework, money, medications"],
      ["B", "Basic ADLs (moderate)", "Difficulty with feeding, dressing, bathing"],
      ["D", "Dependent (severe)", "Fully dependent on others"]
    ],
    caveat: "DSM check: these rate **major** NCD. A person who keeps IADLs with effort has **mild NCD**, not major NCD of mild severity. Coded as **A, B, C** in the 4th character."
  },
  {
    id: "m17-03", short: "Disturbance codes", name: "0 · 11 · 18 · 2 · 3 · 4", original: true, dx: "major-ncd", sec: "s17-coding",
    "for": "5th–6th characters of F01/F02/F03 (since October 2022)",
    letters: [
      ["0", "None", "Without behavioral or psychological disturbance"],
      ["11", "Agitation", "Aggression, combativeness, violent behavior"],
      ["18", "Other behavior", "Sleep disturbance, social or sexual disinhibition"],
      ["2", "Psychosis", "Hallucinations, delusions, paranoia"],
      ["3", "Mood", "Depression, apathy, anhedonia"],
      ["4", "Anxiety", "Anxiety symptoms"]
    ],
    caveat: "DSM check: think **“1 for agitation, 2 for psychosis, 3 for mood, 4 for anxiety”** with agitation split into 11 and other behavior 18. Code **each** disturbance present."
  },
  {
    id: "m17-04", short: "Behavioral-variant FTD", name: "DASH-P", original: true, dx: "ncd-frontotemporal", sec: "s17-ftd",
    "for": "Frontotemporal NCD, behavioral variant: the five symptoms (need three)",
    letters: [
      ["D", "Disinhibition", "Socially inappropriate behavior, impulsivity"],
      ["A", "Apathy or inertia", "Loss of interest, drive and self-care"],
      ["S", "Sympathy lost", "Loss of sympathy or empathy"],
      ["H", "Hyperorality", "Dietary change, overeating, sweets"],
      ["P", "Perseveration", "Perseverative, stereotyped or compulsive/ritualistic behavior"]
    ],
    caveat: "DSM check: **three or more**, plus prominent decline in **social cognition and/or executive** ability, with memory and perceptual-motor function **relatively spared**."
  },
  {
    id: "m17-05", short: "Lewy body features", name: "F-V-P + R-N", original: true, dx: "ncd-lewy", sec: "s17-lewy",
    "for": "NCD with Lewy bodies: three core and two suggestive features",
    letters: [
      ["F", "Fluctuations", "Core: pronounced variation in attention and alertness"],
      ["V", "Visual hallucinations", "Core: recurrent, well formed and detailed"],
      ["P", "Parkinsonism", "Core: spontaneous, beginning after cognitive decline"],
      ["R", "REM sleep behavior disorder", "Suggestive"],
      ["N", "Neuroleptic sensitivity", "Suggestive: severe"]
    ],
    caveat: "DSM check: **probable** = 2 core, or 1 suggestive + at least 1 core. **Possible** = 1 core alone, or suggestive features alone."
  },
  {
    id: "m17-06", short: "Alzheimer’s genes", name: "21-14-1", original: true, dx: "ncd-alzheimers", sec: "s17-alzheimers-clinical",
    "for": "Chromosomes of autosomal dominant Alzheimer’s disease",
    letters: [
      ["21", "APP", "Amyloid precursor protein; extra copy in Down syndrome (outside the DSM)"],
      ["14", "PSEN1", "Presenilin 1; the most common causative gene (outside the DSM)"],
      ["1", "PSEN2", "Presenilin 2"]
    ],
    caveat: "DSM check: a causative mutation makes Alzheimer’s disease **probable** at both major and mild levels. **APOE ε4** (chromosome 19) is a risk factor, not a cause. The DSM lists the genes and chromosomes 1, 14 and 21 separately; the pairing and chromosome 19 are outside the DSM."
  },
  {
    id: "m17-07", short: "TBI severity cut-offs", name: "30 minutes, 1 day, 13", original: true, dx: "ncd-tbi", sec: "s17-tbi",
    "for": "Upper limits of mild TBI (Table 2)",
    letters: [
      ["30", "Loss of consciousness", "30 minutes or less (severe: 24 hours or more)"],
      ["1", "Posttraumatic amnesia", "1 day or less (severe: 7 days or more)"],
      ["13", "Glasgow Coma Scale", "13–15 at 30 minutes (moderate 9–12; severe 3–8)"]
    ],
    caveat: "DSM check: abnormal CT or MRI turns mild into **complicated mild** TBI. Rate the severity of the **NCD** separately by daily function."
  },
  {
    id: "m17-08", short: "Prion disease", name: "Rapid, jerky, wobbly", original: true, dx: "ncd-prion", sec: "s17-prion",
    "for": "Clues to NCD due to prion disease",
    letters: [
      ["R", "Rapid", "Progression to major NCD in as little as 6 months"],
      ["J", "Jerky", "Myoclonus and exaggerated startle"],
      ["W", "Wobbly", "Ataxia and gait disturbance"]
    ],
    caveat: "DSM check: Criterion C needs **motor features or biomarker** evidence. Tests: MRI DWI (most sensitive), **RT-QuIC** (most specific), 14-3-3, periodic EEG complexes."
  },
  {
    id: "m17-09", short: "Huntington’s repeat lengths", name: "36 maybe, 40 always", original: true, dx: "ncd-huntingtons", sec: "s17-huntingtons",
    "for": "CAG repeat length in HTT",
    letters: [
      ["36–39", "Maybe", "Partially penetrant; if disease occurs, more often late (after 70)"],
      ["40+", "Always", "Fully penetrant; longer repeats, earlier onset"]
    ],
    caveat: "DSM check: the **gene alone** is not Huntington’s disease, which needs motor signs; but the NCD can be diagnosed with **risk** from family history or testing."
  },
  {
    id: "m17-10", short: "Probable vs possible codes", name: "Probable gets a partner", original: true, dx: "ncd-alzheimers", sec: "s17-coding",
    "for": "How certainty changes the major NCD code",
    letters: [
      ["Probable", "Disease code + F02", "G30.9 / G31.09 / G31.83 / G20.C, then F02.xx"],
      ["Vascular", "F01 alone", "Probably due to vascular disease: F01.xx, no partner code"],
      ["Possible", "F03 alone", "No disease code; F03.xx"]
    ],
    caveat: "DSM check: for **mild** NCD, probable = disease code + **F06.70/71** (vascular: **I67.9** + F06.7x); possible or unknown = **G31.84**."
  },
  {
    id: "m17-11", short: "Cortical vs subcortical", name: "The A’s versus speed", original: true, dx: "major-ncd", sec: "s17-compare",
    "for": "Cortical versus subcortical NCD patterns (teaching frame, not DSM text)",
    letters: [
      ["A", "Cortical: the A’s", "Alzheimer’s, frontotemporal: amnesia, aphasia, apraxia, agnosia, with speed relatively kept"],
      ["S", "Subcortical: speed", "Small vessel vascular, Parkinson’s, Huntington’s, HIV: slowed thinking, poor retrieval helped by cues, apathy, depression, motor signs"]
    ],
    caveat: "DSM check: a classic teaching frame, not DSM text; many people have features of both."
  },
  {
    id: "m17-12", short: "Delirium: four As, three Cs", name: "4A and 3C", dx: "delirium", sec: "s17-delirium-criteria",
    "for": "Delirium: Criteria A–E",
    letters: [
      ["A", "Attention disturbed (A)", "Reduced ability to direct, focus, sustain and shift attention"],
      ["A", "Awareness reduced (A)", "Less oriented to the environment"],
      ["A", "Abrupt or acute onset (B)", "Develops over hours to a few days, a change from baseline"],
      ["A", "Altering in severity (B)", "Fluctuates during the course of the day"],
      ["C", "Cognitive disturbance (C)", "An extra deficit: memory, orientation, language, visuospatial ability or perception"],
      ["C", "Consequence of a cause (E)", "Evidence of a medical condition, substance intoxication or withdrawal, medication, toxin, or several"],
      ["C", "Can’t be explained by another NCD; not Coma (D)", "Not better accounted for by a pre-existing or evolving NCD, and not in severely reduced arousal"]
    ],
    caveat: "E also covers **medication, toxin exposure and multiple etiologies**, not only medical illness or substances. Specify **acute or persistent** and **hyperactive, hypoactive or mixed**; code by cause (**F05** when due to a medical condition).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m17-13", short: "The six cognitive domains", name: "SAMPLE", dx: "major-ncd", sec: "s17-domains",
    "for": "Neurocognitive disorders: the six domains used in every NCD criterion",
    letters: [
      ["S", "Social cognition", "Recognizing emotions, theory of mind"],
      ["A", "Attention (complex)", "Sustained, divided and selective attention; processing speed"],
      ["M", "Memory and learning", "Immediate span, recent memory, cued recall and recognition"],
      ["P", "Perceptual-motor", "Visual perception, visuoconstruction, praxis, gnosis"],
      ["L", "Language", "Naming, word finding, fluency, grammar, comprehension"],
      ["E", "Executive function", "Planning, decisions, working memory, inhibition, flexibility"]
    ],
    caveat: "The manual’s term is **complex attention**. **One** impaired domain is enough for major or mild NCD (some etiologies ask for more, e.g., major NCD due to Alzheimer’s needs **two**).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m17-14", short: "Major NCD: Criteria A–D", name: "DIRE", dx: "major-ncd", sec: "s17-ncd-criteria",
    "for": "Major neurocognitive disorder: Criteria A–D",
    letters: [
      ["D", "Decline (A)", "Significant drop from a previous level in one or more domains"],
      ["I", "Interferes with independence (B)", "Needs help at least with complex daily tasks such as bills or medicines"],
      ["R", "Rule out delirium (C)", "Not only during a delirium"],
      ["E", "Exclude another mental disorder (D)", "Not better explained by, e.g., major depression or schizophrenia"]
    ],
    caveat: "The decline needs **both** a **concern** (person, informant or clinician) **and substantial objective impairment**, ideally on standardized testing. A **modest** decline with independence preserved is **mild NCD**. Specify **etiology**, **behavioral disturbance** and severity (**mild, moderate, severe**).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m17-15", short: "A medical cause + Fluctuating, Recent onset, Attention, Thinking", name: "Medical FRAT", dx: "delirium", sec: "s17-delirium-criteria",
    "for": "Delirium: the core criteria",
    letters: [
      ["Medical", "Medical cause", "Evidence that a medical condition, substance, medication or toxin causes it"],
      ["F", "Fluctuating course", "Severity varies during the day"],
      ["R", "Recent onset", "Develops over hours to a few days, a change from baseline"],
      ["A", "Attention impaired", "Trouble directing, focusing, sustaining and shifting attention"],
      ["T", "Thinking disturbance", "An added cognitive deficit: memory, orientation, language, visuospatial ability or perception"]
    ],
    caveat: "A DSM-IV-era list. DSM-5-TR pairs attention with reduced **awareness** (A), and the cause criterion (E) covers **substances, medication, toxins and multiple causes**, not only medical illness. No letter for **D**: not better explained by another **neurocognitive disorder** and not in **coma** or severely reduced arousal.",
    source: "As reproduced by the SESLHD psychiatric mnemonics summary; attributed to Carlat 2005 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  }
]);
