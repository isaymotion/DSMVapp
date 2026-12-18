/* Chapter 16 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch16", "mnemonics", [
  {
    id: "m16-01", short: "2 of 11 in 12 months", name: "CSRP", original: true, dx: "alcohol-use", sec: "s16-sud",
    "for": "Substance use disorder: the four groups of criteria",
    letters: [
      ["C", "Control impaired (1–4)", "Larger amounts or longer; can’t cut down; much time; craving"],
      ["S", "Social impairment (5–7)", "Role failure; social problems; activities given up"],
      ["R", "Risky use (8–9)", "Physically hazardous use; use despite physical or psychological problems"],
      ["P", "Pharmacology (10–11)", "Tolerance; withdrawal (not counted for medicines taken as prescribed)"]
    ],
    caveat: "Severity: **mild 2–3, moderate 4–5, severe 6+**. Phencyclidine, other hallucinogen and inhalant use disorders lack the withdrawal criterion (10 items). In remission only **craving** may be present."
  },
  {
    id: "m16-02", short: "2 of 8", name: "HANGOVERS", original: true, dx: "alcohol-withdrawal", sec: "s16-alcohol-iw",
    "for": "Alcohol (and sedative) withdrawal symptoms",
    letters: [
      ["H", "Hand tremor", "Increased"],
      ["A", "Autonomic hyperactivity", "Sweating, pulse over 100"],
      ["N", "Nausea or vomiting", ""],
      ["G", "Grand mal seizures", "Under 3% in alcohol; up to 20%–30% in untreated sedative withdrawal"],
      ["O", "Overactivity", "Psychomotor agitation"],
      ["V", "Visual, tactile or auditory hallucinations", "Transient, or illusions"],
      ["E", "Edginess", "Anxiety"],
      ["R", "Reality testing intact?", "If hallucinations with insight and no delirium: add “with perceptual disturbances”"],
      ["S", "Sleeplessness", "Insomnia"]
    ],
    caveat: "Two or more of the eight symptoms (R is the specifier hint, not a symptom). Alcohol withdrawal begins 4–12 hours after the last drink and **peaks on day 2**."
  },
  {
    id: "m16-03", short: "3 of 9", name: "YAWNS DRIP", original: true, dx: "opioid-withdrawal", sec: "s16-opioid-iw",
    "for": "Opioid withdrawal symptoms",
    letters: [
      ["Y", "Yawning", ""],
      ["A", "Aches", "Muscle aches"],
      ["W", "Watery eyes and nose", "Lacrimation or rhinorrhea"],
      ["N", "Nausea or vomiting", ""],
      ["S", "Sleeplessness", "Insomnia"],
      ["D", "Dysphoric mood", ""],
      ["R", "Runs", "Diarrhea"],
      ["I", "Increased temperature", "Fever"],
      ["P", "Pupils dilated", "Or piloerection or sweating"]
    ],
    caveat: "Three or more, after heavy prolonged use **or an antagonist**. Heroin: onset 6–12 h, peak 1–3 days; methadone onset 2–4 days."
  },
  {
    id: "m16-04", short: "2 within 2 hours", name: "RAD T", original: true, dx: "cannabis-intox", sec: "s16-cannabis-iw",
    "for": "Cannabis intoxication: physical signs",
    letters: [
      ["R", "Red eyes", "Conjunctival injection"],
      ["A", "Appetite increased", ""],
      ["D", "Dry mouth", ""],
      ["T", "Tachycardia", ""]
    ],
    caveat: "Two or more within **2 hours**, with problematic changes (euphoria, anxiety, slowed time, impaired judgment). Alcohol and sedatives **lower** appetite and cause nystagmus."
  },
  {
    id: "m16-05", short: "2 within 1 hour", name: "RAGE NASH", original: true, dx: "pcp-intox", sec: "s16-hallucinogen-intox",
    "for": "Phencyclidine intoxication signs",
    letters: [
      ["R", "Rigidity", "Muscle rigidity"],
      ["A", "Ataxia", ""],
      ["G", "Gets seizures or coma", "Seizures or coma"],
      ["E", "Elevated blood pressure or pulse", ""],
      ["N", "Nystagmus", "Vertical or horizontal"],
      ["A", "Analgesia", "Numbness, diminished pain response"],
      ["S", "Slurred speech", "Dysarthria"],
      ["H", "Hyperacusis", ""]
    ],
    caveat: "Two or more **within 1 hour**, with belligerence, assaultiveness and unpredictability. Nystagmus with bizarre violence is the classic clue."
  },
  {
    id: "m16-06", short: "Dysphoria + 2", name: "FAVIP", original: true, dx: "stimulant-withdrawal", sec: "s16-stimulant-iw",
    "for": "Stimulant withdrawal: the physiological changes",
    letters: [
      ["F", "Fatigue", ""],
      ["A", "Appetite increased", ""],
      ["V", "Vivid, unpleasant dreams", ""],
      ["I", "Insomnia or hypersomnia", ""],
      ["P", "Psychomotor retardation or agitation", ""]
    ],
    caveat: "**Dysphoric mood is required**, plus two of FAVIP. Bradycardia is common; anhedonia and craving are common but not criteria. Watch for suicidal depression."
  },
  {
    id: "m16-07", short: "4 of 9", name: "GAMBLER IS", original: true, dx: "gambling", sec: "s16-gambling",
    "for": "Gambling disorder criteria",
    letters: [
      ["G", "Gets even", "Chasing losses"],
      ["A", "Amounts increase", "To get the same excitement"],
      ["M", "Mood-driven", "Gambles when distressed"],
      ["B", "Bailouts", "Relies on others for money"],
      ["L", "Lies", "To conceal gambling"],
      ["E", "Efforts to stop fail", ""],
      ["R", "Restless or irritable", "When cutting down"],
      ["I", "Interferes", "Jeopardized relationship, job or opportunity"],
      ["S", "Spends time thinking", "Preoccupied with gambling"]
    ],
    caveat: "**Four or more** in 12 months (not two), not better explained by mania. Mild 4–5, moderate 6–7, severe 8–9. **F63.0**."
  },
  {
    id: "m16-08", short: "2 of 11 in 12 months, as a sentence", name: "Haphazard knowledge of or failure to control problems in activities urges excess tolerance with time", dx: "alcohol-use", sec: "s16-sud",
    "for": "Substance use disorder: all 11 Criterion A items, one key word each",
    letters: [
      ["Haphazard", "Hazardous use (8)", "Use in physically dangerous situations"],
      ["knowledge", "Use despite knowing of harm (9)", "Keeps using despite a physical or psychological problem it causes or worsens"],
      ["failure", "Role failure (5)", "Major obligations at work, school or home not met"],
      ["control", "Failed control (2)", "Persistent wish or unsuccessful efforts to cut down"],
      ["problems", "Social problems (6)", "Keeps using despite interpersonal problems it causes or worsens"],
      ["activities", "Activities given up (7)", "Important social, work or leisure activities dropped or reduced"],
      ["urges", "Craving (4)", "Strong desire or urge to use"],
      ["excess", "Larger amounts or longer (1)", "More, or for longer, than intended"],
      ["tolerance", "Tolerance (10)", "Needs more for the same effect, or less effect from the same amount"],
      ["with", "Withdrawal (11)", "The characteristic syndrome, or use to relieve or avoid it"],
      ["time", "Much time (3)", "A great deal of time getting, using or recovering"]
    ],
    caveat: "**≥2 of 11 within 12 months**; severity **mild 2–3, moderate 4–5, severe 6+**. Tolerance and withdrawal from **appropriately taken prescribed medicines are not counted**, and phencyclidine, other hallucinogen and inhalant use disorders **lack the withdrawal item**. Only **craving** may remain in early or sustained remission.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m16-09", short: "2 of 11; R = can't cut down", name: "WITHDRAW THE substance", dx: "alcohol-use", sec: "s16-sud",
    "for": "Substance use disorder: the 11 Criterion A items",
    letters: [
      ["W", "Work, school or home failures (5)", "Major role obligations not met"],
      ["I", "Interpersonal or social consequences (6)", "Keeps using despite social problems it causes or worsens"],
      ["T", "Time (3)", "Much time getting, using or recovering"],
      ["H", "Hazardous use (8)", "Use in physically dangerous situations"],
      ["D", "Desire for the drug (4)", "Craving"],
      ["R", "Reinstatement (2)", "Here means persistent desire or unsuccessful efforts to cut down or control use"],
      ["A", "Activities given up (7)", "Important activities dropped or reduced"],
      ["W", "Withdrawal (11)", "The characteristic syndrome, or use to relieve or avoid it"],
      ["T", "Tolerance (10)", "Diminished effect or need for more"],
      ["H", "Harmful use despite knowledge (9)", "Keeps using despite a physical or psychological problem it causes or worsens"],
      ["E", "Exceeds intended amount or time (1)", "More, or for longer, than intended"]
    ],
    caveat: "**“Reinstatement” does not mean relapse**: it stands for criterion 2, **failed efforts to cut down or control**. Threshold **≥2 of 11 in 12 months**; withdrawal does **not apply** to phencyclidine, other hallucinogens or inhalants, and prescribed-medicine tolerance or withdrawal is **not counted**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m16-10", short: "2 of 11 in 12 months; 4 groups", name: "The Wise Know: Decline Tender Loving Care And Respect Silver Hair", dx: "alcohol-use", sec: "s16-sud",
    "for": "Substance use disorder: all 11 Criterion A items, grouped as physiology, core problem, internal preoccupation and external consequences",
    letters: [
      ["The", "Tolerance (10)", "Physiology: needs more for the same effect, or less effect from the same amount"],
      ["Wise", "Withdrawal (11)", "Physiology: the characteristic syndrome, or use to relieve or avoid it"],
      ["Know", "Knowledge of harm, yet continued use (9)", "Core problem: keeps using despite a physical or psychological problem it causes or worsens"],
      ["Decline", "Desire or efforts to cut down (2)", "Persistent wish or unsuccessful efforts to cut down or control use"],
      ["Tender", "Time spent (3)", "A great deal of time getting, using or recovering"],
      ["Loving", "Larger amounts or longer (1)", "More, or for longer, than intended"],
      ["Care", "Craving (4)", "Strong desire or urge to use"],
      ["And", "Activities given up (7)", "External consequence: important social, work or leisure activities dropped or reduced"],
      ["Respect", "Role obligations neglected (5)", "Major obligations at work, school or home not met"],
      ["Silver", "Social or interpersonal problems (6)", "Keeps using despite interpersonal problems it causes or worsens"],
      ["Hair", "Hazardous use (8)", "Use in physically dangerous situations"]
    ],
    caveat: "Covers **all 11 DSM-5 items**; threshold **≥2 of 11 within 12 months**, severity **mild 2–3, moderate 4–5, severe 6+**. The article lists the grouped criteria and the phrase but **does not pair each word with a criterion**; the pairing here is **by matching initials** (app pairing). Prescribed-medicine tolerance and withdrawal **are not counted**, and PCP, other hallucinogen and inhalant use disorders **lack the withdrawal item**.",
    source: "Levounis 2015, Acad Psychiatry 39:235; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-11", short: "DSM-IV: DRiNK ≥1 of 4 abuse; TWO 6 PACK ≥3 of 7 dependence", name: "DRiNK TWO 6 PACK", dx: "alcohol-use", sec: "s16-sud",
    "for": "DSM-IV substance abuse (DRiNK) and substance dependence (TWO 6 PACK)",
    letters: [
      ["D", "Dangerous driving or machinery use while impaired", "Abuse; now hazardous use (8)"],
      ["Ri", "Role failure", "Abuse; home, school or work obligations not met; now criterion 5"],
      ["N", "No respect for the law", "Abuse; recurrent legal problems; dropped in DSM-5"],
      ["K", "Keeps using despite social problems", "Abuse; interpersonal problems; now criterion 6"],
      ["T", "Tolerance", "Dependence; now criterion 10"],
      ["W", "Withdrawal", "Dependence; now criterion 11"],
      ["O", "Occupational, social or recreational activities given up", "Dependence; now criterion 7"],
      ["6", "Six (numeral)", "Not a criterion; just part of the phrase"],
      ["P", "Persistent desire or unsuccessful efforts to cut down", "Dependence; now criterion 2"],
      ["A", "Amount greater than intended", "Dependence; larger amounts or longer; now criterion 1"],
      ["C", "Continued use despite physical or psychological problems", "Dependence; now criterion 9"],
      ["K", "Keeps spending much time obtaining, using or recovering", "Dependence; now criterion 3"]
    ],
    caveat: "Built for **DSM-IV**, which split abuse (≥1 of 4) from dependence (≥3 of 7). DSM-5-TR **merged them into one use disorder**, **dropped legal problems**, **added craving**, and set the threshold at **≥2 of 11 within 12 months**; the other 10 letters still map onto current items.",
    source: "Mall & Mall 2009, Current Psychiatry 8(5):66; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-12", short: "DSM-IV dependence: 3 of 7; small e is a filler", name: "ADDICTeD", dx: "alcohol-use", sec: "s16-sud",
    "for": "DSM-IV substance dependence: the 7 criteria",
    letters: [
      ["A", "Activities given up or reduced", "Now criterion 7"],
      ["D", "Dependence, physical: tolerance", "Now criterion 10"],
      ["D", "Dependence, physical: withdrawal", "Now criterion 11"],
      ["I", "Intrapersonal (internal) consequences, physical or psychological", "Use despite a physical or psychological problem; now criterion 9"],
      ["C", "Can’t cut down or control use", "Now criterion 2"],
      ["T", "Time-consuming", "Much time getting, using or recovering; now criterion 3"],
      ["e", "(filler)", "Not a criterion"],
      ["D", "Duration or amount of use greater than intended", "Larger amounts or longer; now criterion 1"]
    ],
    caveat: "**DSM-IV dependence** needed **3 of 7 in 12 months**. DSM-5-TR uses **≥2 of 11** and adds **craving** plus the three former abuse items (**role failure, social problems, hazardous use**), none of which are in ADDICTeD.",
    source: "Bogenschutz & Quinn 2001, as reproduced in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; Kadiyala 2020 (General Psychiatry 33:e100109) lists it as ADDICTD under Bogenschutz & Quinn 2001"
  },
  {
    id: "m16-13", short: "DSM-IV abuse: 1 of 4", name: "WILD", dx: "alcohol-use", sec: "s16-sud",
    "for": "DSM-IV substance abuse: the 4 criteria",
    letters: [
      ["W", "Work, school or home role obligation failures", "Now criterion 5"],
      ["I", "Interpersonal or social consequences", "Keeps using despite social problems; now criterion 6"],
      ["L", "Legal problems", "Recurrent substance-related legal problems; dropped in DSM-5"],
      ["D", "Dangerous use", "Use in physically hazardous situations; now criterion 8"]
    ],
    caveat: "**DSM-IV abuse** needed only **1 of 4**. DSM-5-TR **dropped legal problems**, folded the other three into the single **11-item use disorder**, and requires **≥2 of 11 within 12 months**, so WILD alone covers only 3 of the current items.",
    source: "Bogenschutz & Quinn 2001, as reproduced in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; Kadiyala 2020 (General Psychiatry 33:e100109) lists WILD under Krikke 1998"
  },
  {
    id: "m16-14", short: "≥1 of 6 signs; A and M are one item", name: "SAM’S GIN", dx: "alcohol-intox", sec: "s16-alcohol-iw",
    "for": "Alcohol intoxication signs (Criterion C); the same list serves sedative, hypnotic or anxiolytic intoxication",
    letters: [
      ["S", "Speech slurred", "Slurred speech"],
      ["A", "Attention impairment", "Shares one item with M: impaired attention or memory"],
      ["M", "Memory impairment", "Shares one item with A"],
      ["S", "Stupor or coma", "Reduced consciousness"],
      ["G", "Gait unsteady", "Unsteady gait"],
      ["I", "Incoordination", "Poor coordination"],
      ["N", "Nystagmus", "Involuntary eye movements"]
    ],
    caveat: "All **6 DSM-5-TR signs** are there (A and M are **one item**), and **one or more** is enough. The mnemonic omits the rest of the set: **recent use**, **problematic behavioral or psychological changes**, and **not due to another medical condition or better explained by another disorder or substance**; the sedative version lists impaired cognition in place of attention or memory.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-15", short: "≥2 of 8 signs", name: "PAST NITE", dx: "alcohol-withdrawal", sec: "s16-alcohol-iw",
    "for": "Alcohol withdrawal signs (Criterion B); the same list serves sedative, hypnotic or anxiolytic withdrawal",
    letters: [
      ["P", "Psychomotor agitation", "Restless, agitated"],
      ["A", "Anxiety", "Anxiety"],
      ["S", "Seizures (grand mal)", "Generalized tonic-clonic seizures"],
      ["T", "Transient hallucinations or illusions", "Visual, tactile or auditory"],
      ["N", "Nausea or vomiting", "Nausea or vomiting"],
      ["I", "Insomnia", "Insomnia"],
      ["T", "Tremor (hand) increased", "Increased hand tremor"],
      ["E", "Excitability, autonomic", "Autonomic hyperactivity, such as sweating or pulse over 100"]
    ],
    caveat: "All **8 DSM-5-TR signs** are present; the threshold is **two or more**, within hours to a few days. The mnemonic leaves out the **required cessation or reduction** (of **heavy, prolonged** drinking; for sedatives, **prolonged** use), **distress or impairment**, and **not due to another condition or substance**; add **“with perceptual disturbances”** when hallucinations occur with intact reality testing.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-16", short: "≥2 of 4 within 2 hours", name: "MEAT", dx: "cannabis-intox", sec: "s16-cannabis-iw",
    "for": "Cannabis intoxication signs (Criterion C)",
    letters: [
      ["M", "Mouth dry", "Dry mouth"],
      ["E", "Erythematous conjunctiva", "Red eyes (conjunctival injection)"],
      ["A", "Appetite increased", "Increased appetite"],
      ["T", "Tachycardia", "Fast pulse"]
    ],
    caveat: "All **4 signs** are there, but DSM-5-TR needs **two or more within 2 hours** of use. Also required: **recent use**, **problematic behavioral or psychological changes**, and **not due to another condition or substance**; specify **with perceptual disturbances** when present.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-17", short: "≥2 of 8 within 1 hour; two A’s", name: "MAP STAND", dx: "pcp-intox", sec: "s16-hallucinogen-intox",
    "for": "Phencyclidine intoxication signs (Criterion C)",
    letters: [
      ["M", "Muscle rigidity", "Rigid muscles"],
      ["A", "Acute sense of hearing", "Hyperacusis"],
      ["P", "Pain (numbness to pain)", "Numbness or reduced response to pain"],
      ["S", "Seizures (or coma)", "Seizures or coma"],
      ["T", "Tachycardia (or hypertension)", "Fast pulse or raised blood pressure"],
      ["A", "Ataxia", "Unsteady movement"],
      ["N", "Nystagmus (vertical or horizontal)", "Vertical or horizontal nystagmus"],
      ["D", "Dysarthria", "Slurred speech"]
    ],
    caveat: "All **8 DSM-5-TR signs** are present; the threshold is **two or more within 1 hour**. The mnemonic omits **recent PCP (or similar) use**, the required behavioral changes (**belligerence, assaultiveness**, impulsiveness, unpredictability, agitation, impaired judgment), and **not due to another condition or substance**.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-18", short: "≥2 of 7 signs, plus perceptual changes", name: "DISTORT", dx: "hallucinogen-intox", sec: "s16-hallucinogen-intox",
    "for": "Other hallucinogen intoxication: the physical signs (Criterion D)",
    letters: [
      ["D", "Distorted (blurred) vision", "Blurred vision"],
      ["I", "Incoordination", "Poor coordination"],
      ["S", "Sweating", "Sweating"],
      ["T", "Tachycardia", "Fast pulse"],
      ["O", "Opening (dilation) of the pupil", "Pupillary dilation"],
      ["R", "Racing heart (palpitations)", "Palpitations; a separate item from tachycardia"],
      ["T", "Tremor", "Tremors"]
    ],
    caveat: "All **7 signs** are present and **two or more** are needed. DSM-5-TR also requires **recent use**, **psychological changes** (anxiety or depression, ideas of reference, fear of losing one’s mind, paranoia), **perceptual changes in full wakefulness**, and **not due to another condition or substance**; the mnemonic covers **only the physical signs**.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-19", short: "≥2 of 13 signs", name: "DISRUPTS GLOBE", dx: "inhalant-intox", sec: "s16-inhalant",
    "for": "Inhalant intoxication signs (Criterion C)",
    letters: [
      ["D", "Dizziness", "Dizziness"],
      ["I", "Incoordination", "Poor coordination"],
      ["S", "Slurred speech", "Slurred speech"],
      ["R", "Reflexes depressed", "Depressed reflexes"],
      ["U", "Unsteady gait", "Unsteady gait"],
      ["P", "Psychomotor retardation", "Slowed movement and thinking"],
      ["T", "Tremors", "Tremor"],
      ["S", "Stupor (or coma)", "Stupor or coma"],
      ["G", "Generalized motor weakness", "Generalized muscle weakness"],
      ["L", "Lethargy", "Lethargy"],
      ["O", "Ocular (nystagmus)", "Nystagmus"],
      ["B", "Blurred vision (or diplopia)", "Blurred or double vision"],
      ["E", "Euphoria", "Euphoria"]
    ],
    caveat: "All **13 DSM-5-TR signs** are present; **two or more** are needed. The mnemonic omits **recent intended or unintended short-term, high-dose exposure**, **problematic changes** (such as belligerence, apathy, impaired judgment), and **not due to another condition or substance**.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-20", short: "Miosis + ≥1 of 3; SAD lacks the miosis", name: "SAD", dx: "opioid-intox", sec: "s16-opioid-iw",
    "for": "Opioid intoxication: the signs that accompany pupillary constriction (Criterion C)",
    letters: [
      ["S", "Slurred speech", "Slurred speech"],
      ["A", "Attention (or memory) impairment", "Impaired attention or memory"],
      ["D", "Drowsiness (or coma)", "Drowsiness (“on the nod”) or coma"]
    ],
    caveat: "SAD **omits the required sign**: DSM-5-TR needs **pupillary constriction** (or dilation from anoxia in severe overdose) **plus one or more** of these three. Also required: **recent opioid use**, **problematic changes** (euphoria then apathy, dysphoria, psychomotor change, impaired judgment), and **not due to another condition or substance**.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-21", short: "≥3 of 9 signs", name: "ARMY FINDS", dx: "opioid-withdrawal", sec: "s16-opioid-iw",
    "for": "Opioid withdrawal signs (Criterion B)",
    letters: [
      ["A", "Aches (muscular)", "Muscle aches"],
      ["R", "Rhinorrhea (or lacrimation)", "Runny nose or eyes"],
      ["M", "Mood, dysphoric", "Dysphoric mood"],
      ["Y", "Yawning", "Yawning"],
      ["F", "Fever", "Fever"],
      ["I", "Insomnia", "Insomnia"],
      ["N", "Nausea (or vomiting)", "Nausea or vomiting"],
      ["D", "Diarrhea", "Diarrhea"],
      ["S", "Sweating (piloerection, or pupillary dilation)", "Dilated pupils, gooseflesh or sweating: one item"]
    ],
    caveat: "All **9 DSM-5-TR signs** are present; the threshold is **three or more**. The mnemonic omits Criterion A, which can be **stopping or reducing heavy, prolonged use** or an **opioid antagonist given after a period of use**, plus **distress or impairment** and **not due to another condition or disorder**.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-22", short: "≥2 of 9 signs; last E uncertain", name: "A CODE BLUE", dx: "stimulant-intox", sec: "s16-stimulant-iw",
    "for": "Stimulant intoxication signs (Criterion C)",
    letters: [
      ["A", "Agitation or retardation (psychomotor)", "Psychomotor agitation or retardation"],
      ["C", "Cardiac (tachycardia or bradycardia)", "Fast or slow pulse"],
      ["O", "Ocular (pupillary dilation)", "Dilated pupils"],
      ["D", "Diaphoresis (or chills)", "Sweating or chills"],
      ["E", "Encephalopathic-like changes", "Confusion, seizures, dyskinesias, dystonias or coma"],
      ["B", "Blood pressure (elevated or lowered)", "High or low blood pressure"],
      ["L", "Loss of stomach content", "Nausea or vomiting"],
      ["U", "Unstable muscle-associated changes (diaphragmatic, cardiac, skeletal)", "Muscle weakness, respiratory depression, chest pain or arrhythmia"],
      ["E", "Evidence of weight loss", "Weight loss"]
    ],
    caveat: "Written for DSM-IV **amphetamine** intoxication; DSM-5-TR’s single **stimulant** class also covers **cocaine**. The 9 letters match the **9 signs**, **two or more** needed, but the **final E (weight loss) was seen only on a secondary flashcard site**, as the journal preview cuts off. Also required: **recent use**, **problematic changes** (euphoria or blunting, hypervigilance, stereotypies, impaired judgment), and **not due to another condition or substance**.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m16-23", short: "Dysphoria + ≥2 of 5; PANTS lacks the dysphoria", name: "PANTS", dx: "stimulant-withdrawal", sec: "s16-stimulant-iw",
    "for": "Stimulant withdrawal: the physiological changes (Criterion B)",
    letters: [
      ["P", "Psychomotor agitation or retardation", "Psychomotor change"],
      ["A", "Appetite increases", "Increased appetite"],
      ["N", "Nightmares", "Vivid, unpleasant dreams"],
      ["T", "Tiredness", "Fatigue"],
      ["S", "Sleep (hypersomnia or insomnia)", "Insomnia or hypersomnia"]
    ],
    caveat: "PANTS **omits the required core symptom**: DSM-5-TR needs **dysphoric mood plus two or more** of these five. Also required: **stopping or reducing prolonged stimulant use**, **distress or impairment**, and **not due to another condition or disorder**.",
    source: "Pinkofsky & Reeves 1998, Gen Hosp Psychiatry 20:368–70; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  }
]);
