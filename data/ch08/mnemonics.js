/* Chapter 8 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch08", "mnemonics", [
  {
    id: "m8-01", short: "No duration criterion", name: "SPLITS", original: true, dx: "did", sec: "s8-did-criteria",
    "for": "Dissociative identity disorder: the criteria",
    letters: [
      ["S", "States, two or more", "Distinct personality states with discontinuity of self and agency (A)"],
      ["P", "Possession counts", "Some cultures describe the identities as possession (A)"],
      ["L", "Lost time", "Recurrent gaps in recall of everyday events, personal information or trauma (B)"],
      ["I", "Impairment", "Clinically significant distress or impairment (C)"],
      ["T", "Tradition and toys excluded", "Not accepted cultural or religious practice; in children, not imaginary playmates (D)"],
      ["S", "Substances and seizures excluded", "Not alcohol blackouts or complex partial seizures (E)"]
    ],
    caveat: "Both **identity states (A)** and **recurrent amnesia (B)** are required. Identity alterations or possession **without amnesia** are other specified dissociative disorder."
  },
  {
    id: "m8-02", short: "Most common: localized and selective", name: "Let Some Stuff Go, Continuously", original: true, dx: "dissociative-amnesia", sec: "s8-amnesia-criteria",
    "for": "Dissociative amnesia: the five forms",
    letters: [
      ["L", "Localized", "A circumscribed period of time"],
      ["S", "Selective", "Some, but not all, events in a period"],
      ["S", "Systematized", "A category of information (a person, a place)"],
      ["G", "Generalized", "Most or all of life history, often identity; rare, acute, often with fugue"],
      ["C", "Continuous", "Anterograde: forgetting each new event"]
    ],
    caveat: "Code **F44.0**, or **F44.1** with dissociative fugue. Not diagnosed if due to substances, seizures, transient global amnesia or TBI, or better explained by DID, PTSD, acute stress disorder, somatic symptom disorder or a neurocognitive disorder."
  },
  {
    id: "m8-03", short: "Persistent or recurrent; distress or impairment", name: "DREAM", original: true, dx: "dpdr", sec: "s8-dpdr-criteria",
    "for": "Depersonalization/derealization disorder: the core experience",
    letters: [
      ["D", "Detached from self", "Depersonalization: outside observer of one’s thoughts, body or actions"],
      ["R", "Reality testing intact", "“It feels as if,” never conviction (Criterion B)"],
      ["E", "Emotional numbing", "Hypoemotionality: “I know I have feelings but don’t feel them”"],
      ["A", "Altered time and perception", "Time too fast or slow; macropsia, micropsia, flatness, muted sounds"],
      ["M", "Misty world", "Derealization: in a fog, dream or bubble, behind a glass wall"]
    ],
    caveat: "Not diagnosed if symptoms occur only during panic attacks, depression, PTSD, schizophrenia, another dissociative disorder or intoxication. Onset after **40** calls for a medical workup."
  },
  {
    id: "m8-04", short: "F44.89, with the reason recorded", name: "M-CAT", original: true, dx: "other-specified-dissociative", sec: "s8-other",
    "for": "Other specified dissociative disorder: the four named examples",
    letters: [
      ["M", "Mixed dissociative syndromes", "Identity disturbance or possession without dissociative amnesia"],
      ["C", "Coercive persuasion", "Identity change after brainwashing, cults, captivity or torture"],
      ["A", "Acute dissociative reactions", "To stressful events, typically less than 1 month, with micro-amnesias"],
      ["T", "Trance", "Profound unresponsiveness outside accepted cultural or religious practice"]
    ],
    caveat: "Use **unspecified dissociative disorder (F44.9)** when the reason is not given or information is insufficient."
  },
  {
    id: "m8-05", short: "Identity states + amnesia; no duration criterion", name: "DID", dx: "did", sec: "s8-did-criteria",
    "for": "Dissociative identity disorder: Criteria A–C",
    letters: [
      ["D", "Disruption of identity", "Two or more distinct personality states (or possession), with discontinuity of self and agency (A)"],
      ["I", "Inability to recall", "Recurrent gaps for everyday events, personal information or trauma, beyond ordinary forgetting (B)"],
      ["D", "Distress", "Or impairment (C)"]
    ],
    caveat: "The letters stop at C. DSM-5-TR also excludes accepted **cultural or religious practice** and, in children, **imaginary playmates** (D), and **substances or medical conditions** such as blackouts or complex partial seizures (E).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m8-06", short: "Persistent or recurrent; reality testing intact", name: "DREAM (criteria version)", dx: "dpdr", sec: "s8-dpdr-criteria",
    "for": "Depersonalization/derealization disorder: Criteria A–E",
    letters: [
      ["D", "Detachment experiences", "Persistent or recurrent depersonalization, derealization or both (A)"],
      ["R", "Reality testing intact", "(B)"],
      ["E", "Exclude other mental disorders", "Schizophrenia, panic disorder, MDD, acute stress disorder, PTSD, another dissociative disorder (E)"],
      ["A", "Attributable not to a substance", "Or a medical condition such as seizures (D)"],
      ["M", "Marked distress", "Or impairment (C)"]
    ],
    caveat: "Detachment covers both depersonalization (from self) and **derealization** (from surroundings); either alone is enough. Criterion C accepts distress **or impairment**, not distress alone.",
    source: "Kadiyala 2020 (modified from Keshavan 2010), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  }
]);
