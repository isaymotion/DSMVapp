/* Chapter 3 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch03", "mnemonics", [
  {
    id: "m3-01", short: "Elevated/irritable mood + energy, then 3 (4 if only irritable); mania ≥1 week, hypomania ≥4 days", name: "DIGFAST", dx: "bipolar-i", sec: "s3-manic",
    "for": "Manic and hypomanic episodes: the seven Criterion B symptoms",
    letters: [
      ["D", "Distractibility", "Attention drawn too easily to unimportant stimuli"],
      ["I", "Indiscretion", "Excessive involvement in risky activities: spending sprees, sexual indiscretions, foolish investments"],
      ["G", "Grandiosity", "Inflated self-esteem"],
      ["F", "Flight of ideas", "Or the subjective feeling that thoughts are racing"],
      ["A", "Activity increase", "More goal-directed activity, or psychomotor agitation"],
      ["S", "Sleep, decreased need", "Feels rested after little sleep (not insomnia)"],
      ["T", "Talkativeness", "More talkative than usual, or pressure to keep talking"]
    ],
    caveat: "DIGFAST lists only the B symptoms. First you need a distinct period of **abnormally elevated, expansive or irritable mood and increased energy or activity**, then **3** B symptoms (**4** if the mood is only irritable). Mania lasts **≥1 week** (any duration if hospitalized); hypomania **≥4 consecutive days**.",
    source: "Ghaemi 2000 (credited to William Falk), via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m3-02", short: "Depression ≥2 weeks; cyclothymia 2 years (1 in youth)", name: "Hypo 4, Mania 7", original: true, dx: "bipolar-ii", sec: "s3-hypomanic",
    "for": "Episode time rules in the bipolar chapter",
    letters: [
      ["4", "Hypomanic episode", "At least 4 consecutive days, most of the day, nearly every day"],
      ["7", "Manic episode", "At least 1 week, or any duration if hospitalization is needed"],
      ["2–3", "Short-duration hypomania", "Episodes of 2–3 days with a past major depressive episode: other specified bipolar disorder"]
    ],
    caveat: "The depressive side of bipolar disorder uses the major depressive episode rule: **≥2 weeks**. Cyclothymic disorder needs **2 years** (1 in children and adolescents)."
  },
  {
    id: "m3-03", short: "Any one = mania; hypomania has none", name: "PHI makes it mania", original: true, dx: "bipolar-i", sec: "s3-manic",
    "for": "Telling mania from hypomania by severity",
    letters: [
      ["P", "Psychotic features", "Any delusions or hallucinations during the episode"],
      ["H", "Hospitalization", "Needed to prevent harm to self or others"],
      ["I", "Impairment, marked", "In social or occupational functioning"]
    ],
    caveat: "Any one of the three makes the episode **manic**, whatever its length. A hypomanic episode is a clear, observable change in functioning but has **none** of them."
  },
  {
    id: "m3-04", short: "Five of nine for 2 weeks, with depressed mood or loss of interest", name: "SIG E CAPS", dx: "bipolar-ii", sec: "s3-mde",
    "for": "Major depressive episode: the eight symptoms besides depressed mood",
    letters: [
      ["S", "Sleep", "Insomnia or hypersomnia"],
      ["I", "Interest", "Markedly diminished interest or pleasure"],
      ["G", "Guilt", "Worthlessness or excessive or inappropriate guilt"],
      ["E", "Energy", "Fatigue or loss of energy"],
      ["C", "Concentration", "Poor concentration or indecisiveness"],
      ["A", "Appetite", "Weight or appetite change"],
      ["P", "Psychomotor", "Agitation or retardation observable by others"],
      ["S", "Suicidality", "Recurrent thoughts of death, suicidal ideation, a plan or an attempt"]
    ],
    caveat: "A common teaching mnemonic, not part of the manual. Add **depressed mood** to make nine; **five** are needed for **2 weeks**, and one must be depressed mood or loss of interest or pleasure.",
    source: "Bost 1997 and Carlat 1998 (credited to Carey Gross), via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m3-05", short: "Full mania or hypomania + 3 of 6 depressive symptoms", name: "SIG E DR", dx: "bipolar-i", sec: "s3-spec-anxious-mixed",
    "for": "Manic or hypomanic episode, with mixed features: the six depressive symptoms",
    letters: [
      ["S", "Suicidal thoughts", "Recurrent thoughts of death or suicidal ideation, plan or attempt"],
      ["I", "Interest decreased", "Diminished interest or pleasure"],
      ["G", "Guilt", "Or feelings of worthlessness"],
      ["E", "Energy decreased", "Fatigue or loss of energy"],
      ["D", "Depressed", "Prominent dysphoria or depressed mood"],
      ["R", "Retarded", "Psychomotor retardation"]
    ],
    caveat: "Needs **three or more** on the **majority of days** of a full manic or hypomanic episode, **observable by others** and a change from usual. Insomnia, agitation, poor concentration and appetite change are **not** counted; if full mania and depression coexist, diagnose a **manic episode with mixed features**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m3-06", short: "Elevated/irritable mood + energy, then 3 (4 if only irritable) for ≥1 week; the small e’s are fillers", name: "DeTeR the HIGH", dx: "bipolar-i", sec: "s3-manic",
    "for": "Manic episode: the Criterion B symptoms",
    letters: [
      ["D", "Distractibility", "Attention drawn too easily to unimportant stimuli"],
      ["T", "Talkativeness", "More talkative than usual, or pressure to keep talking"],
      ["R", "Reckless behavior", "Risky activities with painful consequences: spending sprees, foolish investments"],
      ["H", "Hyposomnia", "Decreased need for sleep: feels rested after little sleep"],
      ["I", "Ideas that race", "Flight of ideas or the feeling that thoughts are racing"],
      ["G", "Grandiosity", "Inflated self-esteem"],
      ["H", "Hypersexuality", "Sexual indiscretions or increased sexual activity"]
    ],
    caveat: "Lists only B symptoms: first comes a distinct period of **abnormally elevated, expansive or irritable mood and increased energy or activity**. **Increased goal-directed activity or psychomotor agitation** has no letter of its own; hypersexuality covers only part of it and of the risky-activity item. Hyposomnia means **decreased need for sleep**, not insomnia; mania lasts **≥1 week** (any duration if hospitalized).",
    source: "Carey Gross, in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m3-07", short: "Elevated/irritable mood + energy, then 3 (4 if only irritable) for ≥4 days", name: "TAD HIGH", dx: "bipolar-ii", sec: "s3-hypomanic",
    "for": "Hypomanic episode: the seven Criterion B symptoms",
    letters: [
      ["T", "Talkative", "More talkative than usual, or pressure to keep talking"],
      ["A", "Attention deficit", "Distractibility"],
      ["D", "Decreased need for sleep", "Feels rested after little sleep (not insomnia)"],
      ["H", "High self-esteem", "Or grandiosity"],
      ["I", "Ideas that race", "Flight of ideas or racing thoughts"],
      ["G", "Goal-directed activity increased", "Socially, at work or school, or sexually; or psychomotor agitation"],
      ["H", "High-risk activity", "Spending sprees, sexual indiscretions, foolish investments"]
    ],
    caveat: "All **seven** B symptoms are here, but not the core **elevated, expansive or irritable mood with increased energy**. Hypomania needs **3** (**4** if only irritable) for **≥4 consecutive days**, a change observable by others, and **no** marked impairment, hospitalization or psychosis (any of those makes it mania).",
    source: "Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m3-08", short: "Elevated/irritable mood + energy, then 3 (4 if only irritable) for ≥4 days", name: "FLIGHTY", dx: "bipolar-ii", sec: "s3-hypomanic",
    "for": "Hypomanic episode: the seven Criterion B symptoms",
    letters: [
      ["F", "Flight of ideas", "Or the feeling that thoughts are racing"],
      ["L", "Lacking attention", "Distractible"],
      ["I", "Insomnia", "Meaning decreased need for sleep"],
      ["G", "Grandiosity", "Inflated self-esteem"],
      ["H", "Hyperactive", "Increased goal-directed activity or psychomotor agitation"],
      ["T", "Talkative", "Or pressured speech"],
      ["Y", "Yearnings", "Excessive pleasurable activities with risky consequences"]
    ],
    caveat: "All **seven** B symptoms are covered, but not the core **elevated, expansive or irritable mood with increased energy**. “Insomnia” must be **decreased need for sleep** (rested after little sleep), not sleeplessness with fatigue. Hypomania needs **3** (**4** if only irritable) for **≥4 consecutive days**, without marked impairment, hospitalization or psychosis.",
    source: "Wagner 2007, Current Psychiatry 6:116; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  }
]);
