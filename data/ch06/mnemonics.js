/* Chapter 6 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch06", "mnemonics", [
  {
    id: "m6-01", short: "Most people have symptoms in more than one", name: "CHeST", original: true, dx: "ocd", sec: "s6-ocd-features",
    "for": "OCD: the four common symptom dimensions",
    letters: [
      ["C", "Cleaning", "Contamination obsessions → washing and cleaning compulsions"],
      ["H", "Harm", "Fear of harming self or others (fire, accidents) → checking"],
      ["S", "Symmetry", "Need for exactness, “just right” → ordering, repeating, counting"],
      ["T", "Taboo thoughts", "Forbidden aggressive, sexual or religious obsessions → mental rituals, reassurance, avoidance"]
    ],
    caveat: "These dimensions are common across cultures but are **not** criteria. OCD needs obsessions and/or compulsions that are **time-consuming (e.g., >1 hour a day) or cause distress or impairment**."
  },
  {
    id: "m6-02", short: "Plus distress or impairment; not weight concerns in an eating disorder", name: "CAMERA", original: true, dx: "bdd", sec: "s6-bdd-criteria",
    "for": "Body dysmorphic disorder: common repetitive behaviors and mental acts (Criterion B)",
    letters: [
      ["C", "Comparing", "Comparing one’s appearance with others’: a mental act"],
      ["A", "Asking for reassurance", "“Does my nose look crooked?”"],
      ["M", "Mirror checking", "Also windows and phone screens, and excessive selfies"],
      ["E", "Excessive grooming or exercise", "Combing, plucking, makeup, weight lifting (muscle dysmorphia)"],
      ["R", "Remodeling attempts", "Cosmetic procedures, dermatology, even self-surgery; usually unhelpful"],
      ["A", "Appearance camouflage", "Hats, makeup, clothing, hair arranged to hide the “flaw”; skin picking to fix it"]
    ],
    caveat: "BDD needs a preoccupation with flaws **not observable or slight** to others plus repetitive behaviors or mental acts **at some point**. Without any repetitive behaviors, it is other specified OCRD (BDD-like without repetitive behaviors)."
  },
  {
    id: "m6-03", short: "Specify excessive acquisition and insight", name: "SAVED", original: true, dx: "hoarding", sec: "s6-hoard-criteria",
    "for": "Hoarding disorder: the criteria",
    letters: [
      ["S", "Saving need", "A perceived need to save items, with distress at discarding them (B)"],
      ["A", "Active living areas cluttered", "Use compromised; or clear only because third parties intervened (C)"],
      ["V", "Value regardless", "Difficulty discarding, whatever the items’ actual value (A)"],
      ["E", "Excluded causes", "Not a medical condition (brain injury, Prader-Willi) or another disorder (OCD, MDD, psychosis, dementia, autism) (E–F)"],
      ["D", "Distress or danger", "Distress or impairment, including keeping a safe environment (D)"]
    ],
    caveat: "Excessive acquisition (80%–90%) is a **specifier**, not a requirement. Hoarding driven by obsessions, or of bizarre items, points to OCD."
  },
  {
    id: "m6-04", short: "Same blueprint for trichotillomania and excoriation", name: "LASER", original: true, dx: "trichotillomania", sec: "s6-skin-ddx",
    "for": "Trichotillomania and excoriation disorder: the five criteria",
    letters: [
      ["L", "Loss or lesions", "Recurrent pulling with hair loss, or picking with skin lesions (A)"],
      ["A", "Attempts to stop", "Repeated attempts to decrease or stop (B)"],
      ["S", "Suffering", "Distress (shame, loss of control) or impairment (C)"],
      ["E", "Exclude medical causes", "Dermatological conditions; for picking, also substances such as cocaine and conditions such as scabies (D)"],
      ["R", "Rule out other disorders", "BDD (appearance), psychosis (parasites), stereotypies, OCD, nonsuicidal self-injury (E)"]
    ],
    caveat: "Tension before and relief after are **associated features, not criteria**: many people pull or pick automatically, without full awareness."
  },
  {
    id: "m6-05", short: "F42.8, with the reason recorded", name: "BBB-OOKS (“books”)", original: true, dx: "other-specified-ocrd", sec: "s6-other",
    "for": "Other specified OCRD: the seven named examples",
    letters: [
      ["B", "BDD-like with actual flaws", "Flaws clearly observable, preoccupation excessive"],
      ["B", "BDD-like without behaviors", "Never any repetitive behaviors or mental acts"],
      ["B", "BFRB, other", "Nail biting, lip biting, cheek chewing, with attempts to stop"],
      ["O", "Obsessional jealousy", "Nondelusional preoccupation with a partner’s infidelity"],
      ["O", "Olfactory reference disorder", "Belief one emits a foul body odor (jikoshu-kyofu)"],
      ["K", "Koro", "Fear the genitals will retract into the body, possibly causing death"],
      ["S", "Shubo-kyofu", "Taijin kyofusho variant: fear of having a bodily deformity"]
    ],
    caveat: "These are **examples**: any presentation that does not meet a specific OCRD can be recorded as other specified with its reason, or as unspecified (F42.9)."
  },
  {
    id: "m6-06", short: "Obsessions and/or compulsions + time or impairment", name: "Thoughts RIDE TIME, Acts Reduce TIME", dx: "ocd", sec: "s6-ocd-criteria",
    "for": "OCD: Criteria A–D",
    letters: [
      ["Thoughts", "Obsessions", "Thoughts, urges or images (A1)"],
      ["R", "Recurrent", "And persistent"],
      ["I", "Intrusive", "Experienced as intrusive and unwanted"],
      ["D", "Distressing", "Marked anxiety or distress in most people"],
      ["E", "Effaced", "The person tries to ignore, suppress or neutralize them"],
      ["Acts", "Compulsions", "Repetitive behaviors or mental acts driven by an obsession or rigid rules (A2)"],
      ["Reduce", "Their aim", "To lower distress or prevent a feared event"],
      ["T", "Time-consuming", "For example, more than 1 hour a day (B)"],
      ["IM", "Impairment", "Or clinically significant distress (B)"],
      ["E", "Exclude substances and medical causes", "(C)"],
      ["E", "Exclude other mental disorders", "GAD worries, BDD, hoarding, eating disorders, psychosis, depressive rumination and others (D)"]
    ],
    caveat: "DSM-5-TR adds that compulsions are **not realistically connected** to what they aim to prevent, or are **clearly excessive**. Specify **insight** (good or fair, poor, absent/delusional) and **tic-related**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m6-07", short: "Obsessions REORIENT, compulsions PATIENT", name: "REORIENT PATIENT", dx: "ocd", sec: "s6-ocd-criteria",
    "for": "OCD: obsessions (REORIENT) and compulsions (PATIENT), each with Criteria B–D",
    letters: [
      ["R", "Recurrent", "Persistent thoughts, urges or images"],
      ["E", "Experienced as intrusive", "And unwanted"],
      ["O", "Often distressing", "Marked anxiety or distress"],
      ["R", "Resisted", "Attempts to ignore, suppress or neutralize them"],
      ["I", "Impairing", "Social, occupational or other functioning (B)"],
      ["E", "Exclude", "Substance or medical cause (C)"],
      ["N", "Not another disorder", "(D)"],
      ["T", "Time-consuming", "(B)"],
      ["P", "Performed in response", "To an obsession or rigid rules"],
      ["A", "Acts repeated", "Behaviors or mental acts"],
      ["T", "To prevent or reduce", "Anxiety, distress or a dreaded event"],
      ["I", "Impairing", "(B)"],
      ["E", "Exclude", "Substance or medical cause (C)"],
      ["N", "Not another disorder", "(D)"],
      ["T", "Time-consuming", "(B)"]
    ],
    caveat: "Obsessions **or** compulsions suffice, and Criterion B is time-consuming **or** distress/impairment. The letters miss that compulsions are **not realistically connected** to the feared event or are **clearly excessive**, and the **insight** and **tic-related** specifiers.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m6-08", short: "Flaws not observable or slight to others", name: "PAIN", dx: "bdd", sec: "s6-bdd-criteria",
    "for": "Body dysmorphic disorder: Criteria A–D",
    letters: [
      ["P", "Preoccupation", "With perceived appearance flaws that others cannot see or find slight (A)"],
      ["A", "Acts", "Repetitive behaviors (mirror checking, grooming, reassurance seeking) or mental acts (comparing), at some point (B)"],
      ["I", "Impairment", "Or clinically significant distress (C)"],
      ["N", "Not an eating disorder", "Not better explained by fat or weight concerns in someone meeting eating disorder criteria (D)"]
    ],
    caveat: "The flaw must be **not observable or slight** to others, and repetitive acts need only occur **at some point**. Specify **with muscle dysmorphia** and the **insight** level (good or fair, poor, absent/delusional).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m6-09", short: "Specify excessive acquisition and insight", name: "PILED", dx: "hoarding", sec: "s6-hoard-criteria",
    "for": "Hoarding disorder: Criteria A–F",
    letters: [
      ["P", "Perceived need to save", "With distress at the thought of discarding (B)"],
      ["I", "Inability to discard", "Persistent, whatever the items’ actual value (A)"],
      ["L", "Litter of possessions", "Clutter congests active living areas and compromises their use (C)"],
      ["E", "Exclude other causes", "Not a medical condition or another disorder (OCD, MDD, psychosis, neurocognitive disorder, autism) (E–F)"],
      ["D", "Distress or dysfunction", "Including keeping a safe environment (D)"]
    ],
    caveat: "L misses that living areas may be clear **only because third parties intervened**. Specify **with excessive acquisition** and the **insight** level.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m6-10", short: "No minimum duration", name: "HAIR", dx: "trichotillomania", sec: "s6-trich",
    "for": "Trichotillomania: Criteria A–E",
    letters: [
      ["H", "Hair loss", "From recurrent pulling out of one’s hair (A)"],
      ["A", "Attempts to stop", "Repeated tries to decrease or stop (B)"],
      ["I", "Impairment", "Or clinically significant distress (C)"],
      ["R", "Rule out", "Not a dermatological or other medical condition (D); not better explained by another disorder such as BDD (E)"]
    ],
    caveat: "R folds two criteria (D and E) into one. Tension before pulling and relief after are **associated features, not criteria**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m6-11", short: "No minimum duration", name: "SKIN", dx: "excoriation", sec: "s6-skin",
    "for": "Excoriation (skin-picking) disorder: Criteria A–E",
    letters: [
      ["S", "Skin picking", "Recurrent, causing skin lesions (A)"],
      ["K", "Keen to stop", "Repeated attempts to decrease or stop (B)"],
      ["I", "Impairment", "Or clinically significant distress (C)"],
      ["N", "Not otherwise explained", "Not a substance (cocaine) or medical condition (scabies) (D); not psychosis, BDD, stereotypies or nonsuicidal self-injury (E)"]
    ],
    caveat: "N folds two criteria (D and E) together. Picking to fix a perceived appearance flaw is **BDD**; picking with intent to injure oneself is **nonsuicidal self-injury**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  }
]);
