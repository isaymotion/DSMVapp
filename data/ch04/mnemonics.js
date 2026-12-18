/* Chapter 4 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch04", "mnemonics", [
  {
    id: "m4-01", short: "+ depressed mood; 5 of 9 for 2 weeks, including mood or interest", name: "SIGECAPS", dx: "mdd", sec: "s4-mdd-criteria",
    "for": "Major depressive episode: eight of the nine Criterion A symptoms (“prescribe SIG: Energy CAPSules”)",
    letters: [
      ["S", "Sleep", "Insomnia or hypersomnia nearly every day"],
      ["I", "Interest, diminished", "Loss of interest or pleasure (anhedonia): a core symptom"],
      ["G", "Guilt", "Or worthlessness; not merely guilt about being ill"],
      ["E", "Energy, low", "Fatigue nearly every day"],
      ["C", "Concentration, poor", "Or indecisiveness"],
      ["A", "Appetite", "Or weight change: more than 5% in a month; in children, failure to make expected gains"],
      ["P", "Psychomotor change", "Agitation or retardation, observable by others"],
      ["S", "Suicide", "Recurrent thoughts of death or suicidal ideation, or an attempt or specific plan"]
    ],
    caveat: "SIGECAPS leaves out **depressed mood** itself. Criterion A needs **5 of the 9** (depressed mood plus the eight SIGECAPS items) for **2 weeks**, and one of the five must be **depressed mood or loss of interest**.",
    source: "Bost 1997 and Carlat 1998 (credited to Carey Gross), via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m4-02", short: "Depressed mood + 2 of 6; never well >2 months", name: "HE’S 2 SAD", dx: "pdd", sec: "s4-pdd-criteria",
    "for": "Persistent depressive disorder: the time rule and the six Criterion B symptoms",
    letters: [
      ["H", "Hopelessness", ""],
      ["E", "Energy, low", "Or fatigue"],
      ["S", "Self-esteem, low", ""],
      ["2", "2 years", "Depressed mood more days than not; 1 year in children and adolescents"],
      ["S", "Sleep", "Insomnia or hypersomnia"],
      ["A", "Appetite", "Poor appetite or overeating"],
      ["D", "Decisions, difficult", "Or poor concentration"]
    ],
    caveat: "Depressed mood is the core (Criterion A), plus **2 of the 6** symptoms, never symptom-free for more than **2 months**. Anhedonia, guilt, psychomotor change and suicidality are **not** on the PDD list.",
    source: "Christman 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m4-03", short: "Mood reactivity + 2 of 4; not with melancholic features or catatonia", name: "R + HEAL", original: true, dx: "mdd", sec: "s4-spec-melancholic-atypical",
    "for": "With atypical features",
    letters: [
      ["R", "Reactive mood", "Required: mood brightens with actual or potential good news"],
      ["H", "Hypersomnia", "At least 10 hours a day, or 2 hours more than when not depressed"],
      ["E", "Eating more", "Significant weight gain or increased appetite"],
      ["A", "Arms and legs like lead", "Leaden paralysis, usually for an hour or more a day"],
      ["L", "Long-standing rejection sensitivity", "A trait, present when not depressed too, causing impairment"]
    ],
    caveat: "Mood reactivity **plus 2 of the 4** HEAL features. It cannot be used if **melancholic features** or **catatonia** apply to the same episode."
  },
  {
    id: "m4-04", short: "Mixed features needs 3 other manic symptoms", name: "DIP: the three that don’t count", original: true, dx: "mdd", sec: "s4-spec-anxious-mixed",
    "for": "Manic symptoms not counted toward mixed features in a depressive episode",
    letters: [
      ["D", "Distractibility", "Overlaps with depressive poor concentration"],
      ["I", "Irritability", "Common in depression itself"],
      ["P", "Psychomotor agitation", "Also a depressive symptom"]
    ],
    caveat: "Mixed features needs **3** of: elevated mood, grandiosity, talkativeness, racing thoughts, increased energy or activity, risky activities and **decreased need for sleep**, on most days of the episode and observable by others. Full mania or hypomania means bipolar disorder instead. The overlap reasons given for D, I and P are an app explanation; the manual does not state them."
  },
  {
    id: "m4-05", short: "+ irritability between outbursts; never a manic-like period >1 day", name: "3-12-2, 6-18-10", original: true, dx: "dmdd", sec: "s4-dmdd-criteria",
    "for": "Disruptive mood dysregulation disorder: the numbers",
    letters: [
      ["3", "Outbursts a week", "On average three or more"],
      ["12", "Months", "Never 3 consecutive months without symptoms"],
      ["2", "Settings of 3", "Home, school, peers; severe in at least one"],
      ["6–18", "Age at first diagnosis", "Not diagnosed for the first time before 6 or after 18"],
      ["10", "Onset before age 10", ""]
    ],
    caveat: "Plus **persistent irritability between outbursts**, and never a manic-like period lasting **more than 1 day**. DMDD absorbs ODD and intermittent explosive disorder but yields to bipolar disorder."
  },
  {
    id: "m4-06", short: "Five symptoms, one affective, two cycles of daily ratings", name: "5 · 1 · 2", original: true, dx: "pmdd", sec: "s4-pmdd-criteria",
    "for": "Premenstrual dysphoric disorder: the numbers",
    letters: [
      ["5", "Symptoms in total", "In the final week before menses, in most cycles of the past year"],
      ["1", "Affective symptom at least", "Lability, irritability or anger, depressed mood or hopelessness, anxiety or tension"],
      ["2", "Cycles of prospective daily ratings", "Until then, record “provisional”"]
    ],
    caveat: "Symptoms must improve within a few days after menses begin and be **minimal or absent** in the week after. A teaching device, not part of the manual."
  },
  {
    id: "m4-07", short: "2 of 5 on most days; severity by count and agitation", name: "CARLoT", dx: "mdd", sec: "s4-spec-anxious-mixed",
    "for": "With anxious distress: the five symptoms",
    letters: [
      ["C", "Concentration difficulty", "Because of worry"],
      ["A", "Awful", "Fear that something awful may happen"],
      ["R", "Restless", "Unusually restless"],
      ["Lo", "Lose control", "Feeling one might lose control of oneself"],
      ["T", "Tense", "Keyed up or tense"]
    ],
    caveat: "Needs **two or more** on the **majority of days** of the current or most recent major depressive episode or of current persistent depressive disorder. Severity: **2 mild, 3 moderate, 4–5 moderate-severe**, and **severe** when 4–5 come with **motor agitation**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m4-08", short: "Full MDE + 3 of 7 manic symptoms (DIGFAST with M for D)", name: "MIGFAST", dx: "mdd", sec: "s4-spec-anxious-mixed",
    "for": "Depressive episode, with mixed features: the seven manic or hypomanic symptoms",
    letters: [
      ["M", "Mood elevated", "Elevated, expansive mood"],
      ["I", "Indiscretion", "Excessive involvement in risky activities"],
      ["G", "Grandiosity", "Or inflated self-esteem"],
      ["F", "Flight of ideas", "Or racing thoughts"],
      ["A", "Activity increased", "More energy or goal-directed activity"],
      ["S", "Sleep need decreased", "Rested despite less sleep, unlike insomnia"],
      ["T", "Talkative", "Or pressure to keep talking"]
    ],
    caveat: "Needs **three or more** on the **majority of days** of a full major depressive episode, **observable by others**. Distractibility, irritability and psychomotor agitation are **not counted** (see DIP). If full manic or hypomanic criteria are met, the diagnosis becomes **bipolar I or II**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m4-09", short: "1 of 2 (pleasure, reactivity) + 3 of 6", name: "PRe MED GAP", dx: "mdd", sec: "s4-spec-melancholic-atypical",
    "for": "With melancholic features: Criteria A and B",
    letters: [
      ["P", "Pleasure loss", "In all or almost all activities (A)"],
      ["Re", "Reactivity loss", "No real lift when good things happen (A)"],
      ["M", "Morning worsening", "Depression regularly worse in the morning"],
      ["E", "Early-morning awakening", "At least 2 hours before usual"],
      ["D", "Distinct quality of mood", "Profound despondency, despair or emptiness"],
      ["G", "Guilt", "Excessive or inappropriate"],
      ["A", "Anorexia", "Or significant weight loss"],
      ["P", "Psychomotor change", "Marked agitation or retardation"]
    ],
    caveat: "**One** of the two A features at the **most severe** period of the episode, plus **three or more** of the six B features. Pleasure must be **nearly absent**, not just reduced, and a mood that is merely more severe is not a distinct quality.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m4-10", short: "Morning/psychomotor/mood, guilt, reactivity or pleasure, anorexia", name: "MELANcholic", dx: "mdd", sec: "s4-spec-melancholic-atypical",
    "for": "With melancholic features: the eight features packed into five letters",
    letters: [
      ["M", "Morning, psychoMotor, Mood", "Worse in the morning; early-morning awakening; marked psychomotor change; distinct quality of mood"],
      ["E", "Excessive guilt", "Or inappropriate guilt"],
      ["L", "Loss of reactivity or pLeasure", "One of the two is required (A)"],
      ["A", "Anorexia", "Or significant weight loss"],
      ["N", "aNhedonia", "Repeats the loss of pleasure already under L"]
    ],
    caveat: "The **M** carries four B features, and **N** duplicates loss of pleasure, so count carefully: **one** A feature (pleasure or reactivity) plus **three of six** B features. Early-morning awakening means **at least 2 hours** early.",
    source: "Mohammed 2011, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m4-11", short: "Outbursts ≥3/week, irritable between, 12 months, 2 settings, onset <10, diagnose 6–18", name: "SITs 3 times per week, irritate others for 1 year, started before 10 years; Not diagnosed first before 6 or after 18 years, neither BIO nor MDD, exclude mania & others", dx: "dmdd", sec: "s4-dmdd-criteria",
    "for": "Disruptive mood dysregulation disorder: Criteria A–K",
    letters: [
      ["S", "Severe", "Recurrent severe temper outbursts, verbal or physical (A)"],
      ["IT", "Inconsistent Temper outbursts", "Out of proportion and not in keeping with developmental level (A, B)"],
      ["3 times per week", "Frequency", "On average three or more a week (C)"],
      ["irritate", "Irritable mood between", "Most of the day, nearly every day, seen by others (D)"],
      ["others", "Settings", "At least two of home, school, peers; severe in at least one (F)"],
      ["1 year", "Duration", "12 months or more, with no symptom-free stretch of 3 months (E)"],
      ["before 10", "Age of onset", "Before age 10 (H)"],
      ["Not before 6 or after 18", "Age at first diagnosis", "Between ages 6 and 18 (G)"],
      ["neither BIO nor MDD", "Exclusions", "Bipolar, IED, ODD; not only during a major depressive episode (J)"],
      ["exclude mania & others", "No manic-like period", "Never more than 1 day of full manic or hypomanic symptoms (I); not due to other disorders, substances or medical conditions (J, K)"]
    ],
    caveat: "The **ODD** rule runs the other way: DSM-5-TR says that if both are met, diagnose **only DMDD**; DMDD **cannot coexist** with bipolar disorder or IED, but **can coexist** with MDD, ADHD, conduct disorder and substance use disorders.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m4-12", short: "5 symptoms (≥1 affective, ≥1 other), premenstrual week, 2 rated cycles", name: "SAIL Over CASPIAn SEA 5 Times In 2 months", dx: "pmdd", sec: "s4-pmdd-criteria",
    "for": "Premenstrual dysphoric disorder: Criteria A–G",
    letters: [
      ["SAIL", "Affective symptoms (B)", "Sad or hopeless; Anxious or tense; Irritable or angry; Labile"],
      ["Over CASPIAn", "Other symptoms (C)", "Overwhelmed; Concentration; Appetite; Sleep; Physical; Interest decreased; Anergia"],
      ["SEA", "Exclusions", "Not an Exacerbation of another disorder; not Attributable to a substance or medical condition (E, G)"],
      ["5", "Count", "At least five symptoms in total (A)"],
      ["Times", "Timing", "Final week before menses, easing within days, minimal the week after (A)"],
      ["In", "Interference", "With work, school, social life or relationships, or distress (D)"],
      ["2 months", "Confirmation", "Prospective daily ratings over two symptomatic cycles (F)"]
    ],
    caveat: "At least **one** from SAIL and **one more** from Over CASPIAn to total **five**, in **most cycles of the past year**. The “2 months” means **two cycles of prospective daily ratings**; record **provisional** until they are done, and hormones count as a substance cause.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  }
]);
