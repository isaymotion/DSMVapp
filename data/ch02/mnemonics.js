/* Chapter 2 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch02", "mnemonics", [
  {
    id: "m2-01", short: "2 of 5 for 1 month; at least one of H, D or S", name: "HD-SB Network", dx: "schizophrenia", sec: "s2-scz-criteria",
    "for": "Schizophrenia Criterion A: the five psychotic symptoms",
    letters: [
      ["H", "Hallucinations", "Perception-like experiences without a stimulus, in a clear sensorium"],
      ["D", "Delusions", "Fixed beliefs not changed by conflicting evidence"],
      ["S", "Speech, disorganized", "Frequent derailment or incoherence"],
      ["B", "Behavior, grossly disorganized or catatonic", ""],
      ["N", "Negative symptoms", "The 5 A’s; Criterion A5 names diminished emotional expression or avolition"]
    ],
    caveat: "Two or more for a significant portion of **1 month** (less if successfully treated), and **at least one must be H, D or S**. Disorganized behavior plus negative symptoms alone do not meet Criterion A."
  },
  {
    id: "m2-02", short: "Criterion A5 names diminished expression or avolition", name: "The 5 A’s", dx: "schizophrenia", sec: "s2-negative",
    "for": "Negative symptoms",
    letters: [
      ["A", "Affect, blunted", "Diminished emotional expression: face, eye contact, prosody, gestures"],
      ["A", "Alogia", "Diminished speech output"],
      ["A", "Avolition", "Less self-initiated, purposeful activity"],
      ["A", "Anhedonia", "Decreased ability to experience pleasure; in schizophrenia, pleasurable activity is pursued less often"],
      ["A", "Asociality", "Apparent lack of interest in social interaction"]
    ],
    caveat: "Criterion A5 names only **diminished emotional expression** and **avolition**; all five make up the negative symptom domain. Rule out secondary causes first: depression, medication side effects, demoralization, lack of stimulation (app guidance)."
  },
  {
    id: "m2-03", short: "Delusional disorder ≥1 month; schizoaffective ≥2 weeks of psychosis without mood", name: "1 day, 1 month, 6 months", original: true, dx: "schizophreniform-disorder", sec: "s2-schizophreniform",
    "for": "The psychotic disorder time ladder",
    letters: [
      ["1 d", "Brief psychotic disorder", "At least 1 day but less than 1 month, then a full return to baseline"],
      ["1 mo", "Schizophreniform disorder", "At least 1 month but less than 6 months, including prodromal and residual phases"],
      ["6 mo", "Schizophrenia", "At least 6 months, including at least 1 month of active-phase symptoms"]
    ],
    caveat: "Two more numbers to pair with it: **delusional disorder** needs delusions for **≥1 month** with no upper limit, and **schizoaffective disorder** needs **≥2 weeks** of psychosis without a major mood episode."
  },
  {
    id: "m2-04", short: "Delusions ≥1 month; never schizophrenia A; functioning largely spared", name: "DeluSIONAL", dx: "delusional-disorder", sec: "s2-delusional",
    "for": "Delusional disorder: Criteria A–E",
    letters: [
      ["Delu", "Delusions", "One or more (A)"],
      ["S", "Schizophrenia A not met", "Never met (B)"],
      ["I", "Impairment", "Functioning not markedly impaired apart from the delusion (C)"],
      ["O", "Odd behavior absent", "Behavior not obviously bizarre or odd (C)"],
      ["N", "Not due to a substance", "Or another medical condition (E)"],
      ["A", "Absent or brief mood episodes", "Brief relative to the delusional periods (D)"],
      ["L", "Lasts 1 month", "Or more (A)"]
    ],
    caveat: "Functioning need only be **not markedly impaired**, not unimpaired. **Hallucinations** may occur if not prominent and tied to the delusion; Criterion E also excludes **BDD and OCD**, and bizarre delusions are allowed, recorded with the **with bizarre content** specifier.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m2-05", short: "1 of 4 (one from H, D, speech) for ≥1 day, <1 month", name: "HalDol disorganizes speech and behavior in cat for at least 1 day but less than 1 month", dx: "brief-psychotic-disorder", sec: "s2-brief",
    "for": "Brief psychotic disorder: Criteria A and B",
    letters: [
      ["Hal", "Hallucinations", ""],
      ["Dol", "Delusions", ""],
      ["disorganizes speech", "Disorganized speech", ""],
      ["behavior in cat", "Disorganized or catatonic behavior", ""],
      ["1 day, < 1 month", "Duration", "At least 1 day and less than 1 month"]
    ],
    caveat: "**One** symptom is enough, and it must be one of the first three. The episode must end in a **full return to premorbid functioning**; culturally sanctioned responses do not count, and mood disorder with psychosis, other psychotic disorders, substances and medical causes are excluded. Specify **with or without marked stressor(s)** or **with peripartum onset**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m2-06", short: "2 of 5 (one from H, D, speech) for ≥1 month, <6 months", name: "HalDol disorganizes speech and behaviour in cat negatively for at least 1 month but less than 6 months", dx: "schizophreniform-disorder", sec: "s2-schizophreniform",
    "for": "Schizophreniform disorder: Criteria A and B",
    letters: [
      ["Hal", "Hallucinations", ""],
      ["Dol", "Delusions", ""],
      ["disorganizes speech", "Disorganized speech", ""],
      ["behaviour in cat", "Disorganized or catatonic behavior", ""],
      ["negatively", "Negative symptoms", "Diminished emotional expression or avolition"],
      ["1 month, < 6 months", "Duration", "All phases of the episode, including prodrome and residual"]
    ],
    caveat: "Needs **two of five**, at least one from the first three. **No decline in functioning** is required. Call it **provisional** while the person is still ill, and specify **with or without good prognostic features**; schizoaffective disorder, mood disorders with psychosis, substances and medical causes are excluded.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m2-07", short: "2 of 5 + functional decline; ≥6 months with ≥1 month active", name: "HalDol disorganizes speech & behavior in cat negatively impairing function for 6 months", dx: "schizophrenia", sec: "s2-scz-criteria",
    "for": "Schizophrenia: Criteria A, B and C",
    letters: [
      ["Hal", "Hallucinations", ""],
      ["Dol", "Delusions", ""],
      ["disorganizes speech", "Disorganized speech", ""],
      ["behavior in cat", "Disorganized or catatonic behavior", ""],
      ["negatively", "Negative symptoms", ""],
      ["impairing function", "Functional decline", "Work, relationships or self-care well below the earlier level (B)"],
      ["6 months", "Duration", "Continuous signs for at least 6 months (C)"]
    ],
    caveat: "Criterion A needs **two of five** for a significant part of **1 month** (less if treated), one from the first three; the 6 months must include **≥1 month of active-phase symptoms**. Also exclude schizoaffective and mood disorders, substances and medical causes, and with **autism or a childhood communication disorder** require prominent delusions or hallucinations for ≥1 month.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m2-08", short: "2 of 5 for a month; one must be D, H or speech", name: "Delusions Herald Schizophrenic’s Bad News", dx: "schizophrenia", sec: "s2-scz-criteria",
    "for": "Schizophrenia and schizophreniform disorder: the five Criterion A symptoms",
    letters: [
      ["Delusions", "Delusions", ""],
      ["Herald", "Hallucinations", ""],
      ["Schizophrenic’s", "Speech, disorganized", ""],
      ["Bad", "Behavior, grossly disorganized or catatonic", ""],
      ["News", "Negative symptoms", "Diminished emotional expression or avolition"]
    ],
    caveat: "Lists the symptoms but not the rule: **two or more** for a significant part of **1 month**, at least one being **delusions, hallucinations or disorganized speech**. Duration then separates schizophreniform (**1 to <6 months**) from schizophrenia (**≥6 months**).",
    source: "Stubbe 2007, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m2-09", short: "3 or more of the 12 catatonic signs", name: "G-MAN SWEEPS MineCraft", dx: "catatonia-associated", sec: "s2-catatonia",
    "for": "Catatonia associated with another mental disorder: the 12 signs of Criterion A",
    letters: [
      ["G", "Grimacing", ""],
      ["M", "Mannerism", "Odd caricature of normal actions"],
      ["A", "Agitation", "Not influenced by external stimuli"],
      ["N", "Negativism", "Opposing or not responding to instructions"],
      ["S", "Stupor", "No psychomotor activity, no active relating"],
      ["W", "Waxy flexibility", "Slight, even resistance to being positioned"],
      ["E", "Echolalia", "Mimicking speech"],
      ["E", "Echopraxia", "Mimicking movements"],
      ["P", "Posturing", "Holding a posture against gravity, spontaneously"],
      ["S", "Stereotypy", "Repetitive, non-goal-directed movements"],
      ["M", "Mutism", ""],
      ["C", "Catalepsy", "Passively induced posture held"]
    ],
    caveat: "**Three or more** of the 12 are needed, and there is **no duration** requirement. Code the associated mental disorder **first**, then **F06.1**; the same 12 signs define catatonic disorder due to another medical condition.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m2-10", short: "Bedside screen: 2 or more findings prompt a full exam; DSM needs 3 of 12", name: "A SLIME-posture", dx: "catatonic-due-to-amc", sec: "s2-catatonia",
    "for": "Screening for catatonia in medically ill patients",
    letters: [
      ["A", "Acute onset", "Within days; two or more of the findings below prompt a focused catatonia exam"],
      ["S", "Speech disordered", "Poverty of speech, whispering or mutism"],
      ["L", "Latency of response", "Longer than about 5 seconds"],
      ["I", "Interaction reduced", "Stupor; little relating for over a minute"],
      ["M", "Muscle tone increased", "Waxy flexibility, rigidity or clonus"],
      ["E", "Eyes", "Staring or not tracking for over a minute"],
      ["Posture", "Posture unusual", "Including grimacing, held for over a minute"]
    ],
    caveat: "A proposed, **unvalidated screen**, not the DSM criteria: it flags who needs a full exam. DSM-5-TR needs **3 or more of the 12** signs with no duration rule; **latency**, **staring**, **acute onset**, **rigidity** and **clonus** are not among the 12, and negativism, mannerism, stereotypy and the echo signs have no letter.",
    source: "As reproduced by the ACLP catatonia monograph; attributed to Denysenko et al. 2018 (Ann Clin Psychiatry 30:140–55) in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m2-11", short: "Catatonic signs; DSM needs 3 or more of 12", name: "WIRED ’N MIRED", dx: "catatonia-associated", sec: "s2-catatonia",
    "for": "Catatonia: the excited (wired) and slowed (mired) signs",
    letters: [
      ["W", "Waxy flexibility", "Or catalepsy: a posture held after the examiner places it"],
      ["I", "Immobility", "Stupor: no psychomotor activity, no active relating"],
      ["R", "Refusal to eat or drink", ""],
      ["E", "Excitement", "Agitation not influenced by external stimuli"],
      ["D", "Deadpan staring", ""],
      ["N", "Negativism", "Opposing or not responding to instructions"],
      ["M", "Mutism", ""],
      ["I", "Impulsivity", ""],
      ["R", "Rigidity", ""],
      ["E", "Echolalia", "Or echopraxia: mimicking speech or movements"],
      ["D", "Direct observation", "The signs are seen on examination"]
    ],
    caveat: "Letters as reproduced in a teaching slide deck (Carroll 2005 original not seen); **D – Direct observation** and the middle **N** look doubtful. DSM-5-TR needs **3 or more of 12** signs: **refusal to eat**, **staring**, **impulsivity** and **rigidity** are not among them, and **posturing**, **mannerism**, **stereotypy** and **grimacing** have no letter.",
    source: "As reproduced by UW PACC catatonia slides (2023); attributed to Carroll et al. 2005 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  }
]);
