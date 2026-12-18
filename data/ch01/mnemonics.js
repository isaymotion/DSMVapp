/* Chapter 1 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch01", "mnemonics", [
  {
    id: "m1-01", short: "IDD adaptive domains", name: "CSP: Conceptual, Social, Practical", original: true, dx: "idd", sec: "s1-idd-criteria",
    "for": "The three adaptive domains that set IDD severity",
    letters: [
      ["C", "Conceptual", "Memory, language, reading, writing, math reasoning, judgment in new situations"],
      ["S", "Social", "Empathy, awareness of others, communication, friendships, social judgment"],
      ["P", "Practical", "Personal care, money, job duties, recreation, organizing tasks"]
    ],
    caveat: "DSM check: severity comes from **adaptive functioning**, not IQ; Criterion B needs at least **one** domain needing ongoing support."
  },
  {
    id: "m1-02", short: "ASD criteria A and B", name: "RNR + SIRS (3 of 3, 2 of 4)", original: true, dx: "asd", sec: "s1-asd-criteria",
    "for": "Autism spectrum disorder: all three A deficits and two of four B features",
    letters: [
      ["R", "Reciprocity (A1)", "Social-emotional back-and-forth"],
      ["N", "Nonverbal (A2)", "Eye contact, gestures, facial expression, integration"],
      ["R", "Relationships (A3)", "Developing, maintaining, understanding them"],
      ["S", "Stereotyped (B1)", "Movements, object use, speech (echolalia)"],
      ["I", "Insistence on sameness (B2)", "Routines, rituals, distress at change"],
      ["R", "Restricted interests (B3)", "Abnormal in intensity or focus"],
      ["S", "Sensory (B4)", "Hyper- or hyporeactivity, unusual sensory interests"]
    ],
    caveat: "DSM check: A needs **all three**, B needs **two of four**; both can be met **by history**, but impairment must be **current**."
  },
  {
    id: "m1-03", short: "ADHD numbers", name: "6-6-12-2 (5 at 17)", original: true, dx: "adhd", sec: "s1-adhd-criteria",
    "for": "The core ADHD thresholds",
    letters: [
      ["6", "Six symptoms", "In inattention and/or hyperactivity-impulsivity"],
      ["6", "Six months", "Minimum duration"],
      ["12", "Before age 12", "Several symptoms"],
      ["2", "Two settings", "Several symptoms in two or more"],
      ["5", "Five from 17", "Adolescents 17 and older and adults need five"]
    ],
    caveat: "DSM check: the presentation (F90.0, F90.1, F90.2) is based on the **past 6 months**; symptoms must not be **solely** oppositional."
  },
  {
    id: "m1-04", short: "ASD specifiers", name: "SILAC", original: true, dx: "asd", sec: "s1-asd-criteria",
    "for": "The specifiers recorded with autism spectrum disorder",
    letters: [
      ["S", "Severity", "Levels 1–3, separately for social communication and repetitive behavior"],
      ["I", "Intellectual impairment", "With or without"],
      ["L", "Language impairment", "With or without; record the current verbal level"],
      ["A", "Associated with…", "A genetic, medical or environmental factor, or a neurodevelopmental, mental or behavioral problem"],
      ["C", "Catatonia", "Add F06.1"]
    ],
    caveat: "DSM check: “associated with” records **clinical relevance**, not cause; code the associated medical condition too."
  },
  {
    id: "m1-05", short: "Social (pragmatic) communication deficits", name: "PACT", original: true, dx: "spcd", sec: "s1-spcd",
    "for": "The four Criterion A deficits of social (pragmatic) communication disorder",
    letters: [
      ["P", "Purpose", "Using communication for social purposes (greeting, sharing)"],
      ["A", "Adapt", "Changing style to context and listener"],
      ["C", "Conversation rules", "Turn-taking, rephrasing, storytelling"],
      ["T", "Take the hint", "Understanding inference, idioms, humor, metaphor"]
    ],
    caveat: "DSM check: **all four** are required, and any current or past restricted, repetitive behavior means **ASD** instead."
  },
  {
    id: "m1-06", short: "Language disorder components", name: "VSD: Vocabulary, Sentences, Discourse", original: true, dx: "language-disorder", sec: "s1-language",
    "for": "The three deficits in language disorder Criterion A",
    letters: [
      ["V", "Vocabulary", "Reduced word knowledge and use"],
      ["S", "Sentence structure", "Grammar and word endings"],
      ["D", "Discourse", "Connecting sentences to explain, narrate or converse"]
    ],
    caveat: "DSM check: exclude **hearing loss** first; a verbal–nonverbal discrepancy is **not** required."
  },
  {
    id: "m1-07", short: "Specific learning disorder numbers", name: "6 · 1.5 · 17", original: true, dx: "sld", sec: "s1-sld-criteria",
    "for": "The key thresholds for specific learning disorder",
    letters: [
      ["6", "Six months", "Persisting despite targeted intervention"],
      ["1.5", "1.5 SD", "Below the mean (standard score ≤78) for greatest certainty"],
      ["17", "Age 17", "A documented history can replace standardized testing"]
    ],
    caveat: "DSM check: 1.0 SD may be used with **converging evidence**; code each impaired domain separately (**F81.0, F81.81, F81.2**)."
  },
  {
    id: "m1-08", short: "Stereotypies versus tics", name: "Stereotypies are EaRly, Rhythmic, Fixed, Fun", original: true, dx: "stereotypic-movement", sec: "s1-stereotypic",
    "for": "Telling motor stereotypies from tics",
    letters: [
      ["E", "Early", "Usually before age 3 (tics 4–6)"],
      ["R", "Rhythmic", "And prolonged; tics are brief and random"],
      ["F", "Fixed", "Same pattern; tics change over time"],
      ["F", "Fun", "Ego-syntonic and no premonitory urge; tics are usually unwelcome and preceded by an urge"]
    ],
    caveat: "DSM check: **both** stereotypies and tics are reduced by distraction, so distraction does not separate them."
  },
  {
    id: "m1-09", short: "Tic disorders", name: "Tourette’s = Two kinds, Twelve months, Teens", original: true, dx: "tourette", sec: "s1-tic-criteria",
    "for": "Tourette’s disorder criteria and the tic hierarchy",
    letters: [
      ["Two kinds", "Motor and vocal", "Multiple motor plus at least one vocal, not necessarily together"],
      ["Twelve months", "More than 1 year", "Since the first tic, through tic-free gaps"],
      ["Teens", "Onset before 18", "Later onset: other specified tic disorder"]
    ],
    caveat: "DSM check: hierarchy **Tourette’s → persistent → provisional**; once higher criteria are met, a lower diagnosis is never given."
  },
  {
    id: "m1-10", short: "Ages that matter", name: "3 · 5 · 12 · 17 · 18", original: true, dx: "adhd", sec: "s1-synthesis",
    "for": "The age rules across the chapter",
    letters: [
      ["3", "Stereotypies", "Usually begin before 3"],
      ["5", "Global delay vs unspecified IDD", "Under 5: global developmental delay; over 5: unspecified IDD. DCD is rarely diagnosed before 5"],
      ["12", "ADHD", "Several symptoms before 12"],
      ["17", "ADHD and SLD", "Five symptoms suffice; history may replace testing"],
      ["18", "Tics", "Onset before 18"]
    ],
    caveat: "DSM check: autism is usually recognized at **12–24 months** and stuttering begins by **6** in 80%–90%."
  },
  {
    id: "m1-11", short: "Developmental onset + intellectual + adaptive deficits; severity by adaptive domain", name: "During development Intellects adapt by conceptual, social and practical support", dx: "idd", sec: "s1-idd-criteria",
    "for": "Intellectual developmental disorder: Criteria A–C and how severity is graded",
    letters: [
      ["During development", "Onset", "Deficits begin in the developmental period (C)"],
      ["Intellects", "Intellectual functions", "Reasoning, problem solving, abstract thinking, learning (A)"],
      ["adapt", "Adaptive functioning", "Falls short of community standards for independence and responsibility (B)"],
      ["conceptual, social, practical", "Three domains", "Severity is rated on adaptive functioning in each domain"],
      ["support", "Supports needed", "Severity reflects how much support the person requires"]
    ],
    caveat: "DSM-5-TR renames the disorder **intellectual developmental disorder (intellectual disability)**. Deficits must be confirmed by **both clinical assessment and individualized standardized testing**, and severity rests on **adaptive functioning, not IQ**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-12", short: "Expression or comprehension: words, sentences, discourse; below age; early onset", name: "Express or Comprehend words, sentences, discourses expected for age during development", dx: "language-disorder", sec: "s1-language",
    "for": "Language disorder: Criteria A–C",
    letters: [
      ["Express or Comprehend", "Production or understanding", "Deficits on either side of language, in any modality (A)"],
      ["words", "Vocabulary", "Reduced word knowledge and use"],
      ["sentences", "Sentence structure", "Limited grammar and morphology"],
      ["discourses", "Discourse", "Trouble linking sentences to explain or tell a story"],
      ["expected for age", "Below age", "Abilities substantially and measurably below age, with functional limits (B)"],
      ["during development", "Onset", "Begins in the early developmental period (C)"]
    ],
    caveat: "Leaves out Criterion D: not due to **hearing or other sensory impairment, motor dysfunction or a medical or neurological condition**, and not better explained by **IDD or global developmental delay**. Language covers spoken, written and sign.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-13", short: "Sound production problem that limits communication, from early development", name: "Sound limits communication during development", dx: "speech-sound-disorder", sec: "s1-speech-sound",
    "for": "Speech sound disorder: Criteria A–C",
    letters: [
      ["Sound", "Speech sound production", "Persistent difficulty that hurts intelligibility (A)"],
      ["limits communication", "Functional limits", "Restricts effective communication, participation, achievement or work (B)"],
      ["during development", "Onset", "Begins in the early developmental period (C)"]
    ],
    caveat: "Add Criterion D: not due to **cerebral palsy, cleft palate, hearing loss, traumatic brain injury** or another medical or neurological condition.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-14", short: "Repetitions, prolongations, circumlocutions, broken words, blocks, whole-word repeats, tension", name: "Repeat or prolong or substitute the pauses or block repetitive tensions during development", dx: "stuttering", sec: "s1-stuttering",
    "for": "Childhood-onset fluency disorder (stuttering): the Criterion A features and onset",
    letters: [
      ["Repeat", "Sound and syllable repetitions", ""],
      ["prolong", "Prolongations", "Of consonants and vowels"],
      ["substitute", "Circumlocutions", "Swapping in other words to avoid a feared one"],
      ["pauses", "Broken words", "Pauses within a word"],
      ["block", "Blocking", "Audible or silent"],
      ["repetitive", "Monosyllabic whole-word repetitions", ""],
      ["tensions", "Physically tense words", "Words produced with excess tension"],
      ["during development", "Onset", "Early developmental period (C)"]
    ],
    caveat: "Missing Criteria B and D: **anxiety about speaking or limits on communication or performance**, and not due to a speech-motor or sensory deficit, neurological insult or medical condition. Onset after the developmental period is coded **F98.5** (adult-onset fluency disorder).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-15", short: "All four pragmatic deficits, early onset; not ASD", name: "Understand social and contextual rules of conversation during development", dx: "spcd", sec: "s1-spcd",
    "for": "Social (pragmatic) communication disorder: the four Criterion A deficits and onset",
    letters: [
      ["Understand", "Nonliteral meaning", "Misses what is implied, idioms, humor, metaphor"],
      ["social", "Social purposes", "Trouble greeting and sharing information in a socially fitting way"],
      ["contextual", "Adapting to context", "Cannot shift style for the setting or listener"],
      ["rules of conversation", "Conversation and storytelling", "Turn-taking, rephrasing, using cues"],
      ["during development", "Onset", "Early, though it may show only when social demands rise"]
    ],
    caveat: "All **four** deficits are required. Onset is **Criterion C** (the paper labels it B); the mnemonic also omits **functional limits** (B) and Criterion D: not better explained by **ASD** (any restricted, repetitive behavior now or in the past means ASD), IDD or low structural language ability.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-16", short: "All three social items + 2 of 4 restricted/repetitive; early onset", name: "Reciprocate, relate and communicate in social interactions; Restrict repetitive, rigid and unusual reactive behavior during developmental period", dx: "asd", sec: "s1-asd-criteria",
    "for": "Autism spectrum disorder: Criteria A, B and C",
    letters: [
      ["Reciprocate", "Social-emotional reciprocity", "A1"],
      ["relate", "Relationships", "Developing, keeping and understanding them (A3)"],
      ["communicate", "Nonverbal communication", "Eye contact, gestures, facial expression (A2)"],
      ["Restrict", "Restricted, fixated interests", "Abnormal in intensity or focus (B3)"],
      ["repetitive", "Stereotyped or repetitive", "Movements, object use or speech (B1)"],
      ["rigid", "Insistence on sameness", "Inflexible routines and rituals (B2)"],
      ["unusual reactive", "Sensory hyper- or hyporeactivity", "Or unusual sensory interests (B4)"],
      ["during developmental period", "Onset", "Present early, though it may emerge or be masked later (C)"]
    ],
    caveat: "DSM-5-TR says Criterion A needs **all three**; Criterion B needs **two of four**. Also required: **impairment in current functioning** (D) and not better explained by **IDD or global developmental delay** (E).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-17", short: "Restricted/repetitive, social, onset, impairment and the IDD rule", name: "AUTISTICS", dx: "asd", sec: "s1-asd-criteria",
    "for": "Autism spectrum disorder: Criteria A–E in one word",
    letters: [
      ["A", "Again and again", "Repetitive movements, object use or speech (B1)"],
      ["U", "Unusual sensory reactivity", "Hyper- or hyporeactivity (B4)"],
      ["T", "Toddlers", "Onset in early development (C)"],
      ["I", "Insistence and interests", "Sameness and rituals (B2); restricted, intense interests (B3)"],
      ["S", "Socioemotional reciprocity", "Deficits (A1)"],
      ["T", "To relate", "Difficulty with relationships (A3)"],
      ["I", "Impairment", "In current social, occupational or other functioning (D)"],
      ["C", "Communication, nonverbal", "Poor for social interaction (A2)"],
      ["S", "Social communication below level", "Lower than expected for general development, so not just IDD (E)"]
    ],
    caveat: "Gives the content but not the counts: **all three** A deficits and **two of four** B features. Record severity separately for each domain and the specifiers, including **with catatonia**.",
    source: "Kadiyala 2020 (modified from Akunjee 2009), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-18", short: "Social, communication, activities, reactivity, early onset", name: "SCARE", dx: "asd", sec: "s1-asd-criteria",
    "for": "Autism spectrum disorder: a short version of Criteria A–C",
    letters: [
      ["S", "Social relationships and reciprocity", "Deficits (A1, A3)"],
      ["C", "Communication", "Poor nonverbal communication for social interaction (A2)"],
      ["A", "Activities", "Restricted, rigid and repetitive (B1–B3)"],
      ["R", "Reactivity", "Sensory hyper- or hyporeactivity (B4)"],
      ["E", "Early onset", "Early developmental period (C)"]
    ],
    caveat: "Omits **impairment in current functioning** (D) and the **IDD/global developmental delay** exclusion (E). Counts still apply: **all three** A deficits, **two of four** B features.",
    source: "Kadiyala 2020 (modified from Haroon 2006), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-19", short: "Nine inattention symptoms: 6 (5 from age 17) for 6 months", name: "ATTENTION", dx: "adhd", sec: "s1-adhd-criteria",
    "for": "ADHD: the nine inattention symptoms (Criterion A1)",
    letters: [
      ["A", "Attention difficulty", "Trouble sustaining attention in tasks or play"],
      ["T", "Trouble listening", "Seems not to listen when spoken to directly"],
      ["T", "Tasks needing sustained effort", "Avoids or dislikes them"],
      ["E", "Easily distracted", "By outside stimuli (or unrelated thoughts in adults)"],
      ["N", "Necessary things lost", "Keys, books, phone, tools"],
      ["T", "To finish is difficult", "Does not follow through on instructions or duties"],
      ["I", "Is forgetful", "In daily activities"],
      ["O", "Organization poor", "Trouble organizing tasks and activities"],
      ["N", "Not careful", "Overlooks details, careless mistakes"]
    ],
    caveat: "Need **six** (**five** from age 17) for **6 months**, with several symptoms **before age 12**, in **two or more settings**, and clear interference with functioning; not better explained by another disorder.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-20", short: "Nine hyperactive-impulsive symptoms: 6 (5 from age 17) for 6 months", name: "RUN FIDGET", dx: "adhd", sec: "s1-adhd-criteria",
    "for": "ADHD: the nine hyperactivity-impulsivity symptoms (Criterion A2)",
    letters: [
      ["R", "Runs or climbs", "Where it is inappropriate; in adolescents and adults, feeling restless"],
      ["U", "Uninhibited in conversation", "Blurts out answers before the question is finished"],
      ["N", "Not able to play quietly", "Or do leisure activities quietly"],
      ["F", "Fidgets", "Taps, squirms in the seat"],
      ["I", "Interrupts or intrudes", "On others’ conversations or activities"],
      ["D", "Difficulty waiting", "For a turn"],
      ["G", "Get going", "Always on the go, as if driven by a motor"],
      ["E", "Evacuates seat", "Leaves the seat when expected to stay"],
      ["T", "Talks excessively", ""]
    ],
    caveat: "Same rules as inattention: **six** (**five** from age 17) for **6 months**, several **before 12**, in **two or more settings**, with interference. The presentation (combined, inattentive, hyperactive/impulsive) depends on which lists are met.",
    source: "Kadiyala 2020 (modified from Stubbe 2007), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m1-21", short: "Nine inattention symptoms: 6 (5 from age 17) for 6 months", name: "CALL FOR FrEd", dx: "adhd", sec: "s1-adhd-criteria",
    "for": "ADHD: the nine inattention symptoms (Criterion A1)",
    letters: [
      ["C", "Careless mistakes", "Overlooks or misses details in schoolwork, work or other activities"],
      ["A", "Attention difficulty", "Trouble sustaining attention in tasks or play"],
      ["L", "Listening problems", "Seems not to listen when spoken to directly"],
      ["L", "Loses things", "Things needed for tasks: keys, books, phone, tools"],
      ["F", "Fails to finish", "Does not follow through on instructions, schoolwork or duties"],
      ["O", "Organization lacking", "Trouble organizing tasks and activities"],
      ["R", "Reluctant", "Avoids or dislikes tasks that need sustained mental effort"],
      ["Fr", "Forgetful", "In daily activities"],
      ["Ed", "Easily distracted", "By outside stimuli (or unrelated thoughts in adults)"]
    ],
    caveat: "All **nine** inattention items are here. Still need **six** (**five** from age 17) for **6 months**, several **before age 12**, in **two or more settings**, with clear interference and not better explained by another disorder.",
    source: "As reproduced by PsychDB; attributed to Stubbe 2007 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m1-22", short: "Nine hyperactive-impulsive symptoms: 6 (5 from age 17) for 6 months", name: "RUNS FASTT", dx: "adhd", sec: "s1-adhd-criteria",
    "for": "ADHD: the nine hyperactivity-impulsivity symptoms (Criterion A2)",
    letters: [
      ["R", "Runs (restless)", "Runs or climbs where it is inappropriate; in adolescents and adults, feeling restless"],
      ["U", "Unable to wait turn", ""],
      ["N", "Not able to play quietly", "Or do leisure activities quietly"],
      ["S", "“On the go”", "Acts as if driven by a motor"],
      ["F", "Fidgets", "Taps, squirms in the seat"],
      ["A", "Answers blurted out", "Before the question is finished"],
      ["S", "Stays seated with difficulty", "Leaves the seat when expected to stay"],
      ["T", "Talks excessively", ""],
      ["T", "Tends to interrupt", "Interrupts or intrudes on others’ conversations or activities"]
    ],
    caveat: "All **nine** hyperactive-impulsive items are here; the first S (“on the go”) has no S-word in the version seen. Same rules as inattention: **six** (**five** from age 17) for **6 months**, several **before 12**, in **two or more settings**, with interference.",
    source: "As reproduced by PsychDB; attributed to Stubbe 2007 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m1-23", short: "Four domains, not the 18 items; 6 of 9 (5 from 17) in either list", name: "MOAT", dx: "adhd", sec: "s1-adhd-criteria",
    "for": "ADHD: the broad symptom domains (“you’ll need a MOAT around the classroom”)",
    letters: [
      ["M", "Movement excess", "Hyperactivity: fidgeting, leaving the seat, running or climbing, on the go"],
      ["O", "Organisational problems", "Inattention: disorganized, loses things, forgetful, does not finish"],
      ["A", "Attention problems", "Inattention: hard to sustain attention, distracted, careless mistakes"],
      ["T", "Talking impulsively", "Impulsivity: talks excessively, blurts out answers, interrupts"]
    ],
    caveat: "MOAT names **domains**, not the **18** criterion items, and has no letter for **waiting one’s turn**. The rule is **six of nine** (**five** from age 17) in the inattention list, the hyperactive-impulsive list, or both, for **6 months**, several **before 12**, in **two or more settings**.",
    source: "Carlat 2005, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  }
]);
