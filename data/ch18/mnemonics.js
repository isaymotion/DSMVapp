/* Chapter 18 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app;
   SUSPECT, DISTANT, ME PECULIAR, CORRUPT, IMPULSIVE, PRAISE ME, SPECIAL ME, CRINGES, RELIANCE and PERFECTS are
   widely taught teaching mnemonics, adapted here. Each mnemonic is also a card in the Mnemonics deck: keep ids stable. */
SP.add("ch18", "mnemonics", [
  {
    id: "m18-01", short: "Three clusters", name: "Weird, Wild, Worried", original: true, dx: "general-pd", sec: "s18-map",
    "for": "Personality disorder clusters",
    letters: [
      ["W", "Weird: Cluster A", "Paranoid, schizoid, schizotypal (odd, eccentric)"],
      ["W", "Wild: Cluster B", "Antisocial, borderline, histrionic, narcissistic (dramatic, emotional, erratic)"],
      ["W", "Worried: Cluster C", "Avoidant, dependent, obsessive-compulsive (anxious, fearful)"]
    ],
    caveat: "The clusters are a teaching device with **serious limitations**; disorders across clusters often co-occur, and all that are met can be diagnosed."
  },
  {
    id: "m18-02", short: "4 of 7", name: "SUSPECT", dx: "paranoid-pd", sec: "s18-paranoid",
    "for": "Paranoid personality disorder",
    letters: [
      ["S", "Spouse’s fidelity suspected", "Recurrent unjustified suspicions about the partner (A7)"],
      ["U", "Unforgiving", "Bears grudges (A5)"],
      ["S", "Suspects exploitation", "Others are exploiting, harming or deceiving (A1)"],
      ["P", "Perceives attacks", "On character or reputation; counterattacks (A6)"],
      ["E", "Enemy or friend?", "Doubts the loyalty of friends and associates (A2)"],
      ["C", "Confiding is avoided", "Fear information will be used against them (A3)"],
      ["T", "Threats in benign remarks", "Reads hidden demeaning meanings (A4)"]
    ],
    caveat: "Four or more. Not only during psychosis; add “(premorbid)” if it preceded schizophrenia. **F60.0**.",
    source: "Pinkofsky 1997 and Caplan 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-03", short: "4 of 7", name: "DISTANT", dx: "schizoid-pd", sec: "s18-schizoid",
    "for": "Schizoid personality disorder",
    letters: [
      ["D", "Detached, flat affect", "Emotional coldness or flattened affectivity (A7)"],
      ["I", "Indifferent to praise or criticism", "(A6)"],
      ["S", "Sexual interest minimal", "Little interest in sexual experiences (A3)"],
      ["T", "Tasks done alone", "Almost always chooses solitary activities (A2)"],
      ["A", "Absence of close friends", "Other than first-degree relatives (A5)"],
      ["N", "No desire for relationships", "Neither desires nor enjoys close relationships (A1)"],
      ["T", "Takes pleasure in few activities", "(A4)"]
    ],
    caveat: "Four or more. No cognitive-perceptual distortions (schizotypal) or suspiciousness (paranoid); no wish for closeness (unlike avoidant). **F60.1**.",
    source: "Pinkofsky 1997 and Caplan 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-04", short: "5 of 9", name: "ME PECULIAR", dx: "schizotypal-pd", sec: "s18-schizotypal",
    "for": "Schizotypal personality disorder",
    letters: [
      ["M", "Magical thinking", "Odd beliefs inconsistent with subcultural norms (A2)"],
      ["E", "Experiences unusual perceptions", "Including bodily illusions (A3)"],
      ["P", "Paranoid ideation", "Suspiciousness (A5)"],
      ["E", "Eccentric behavior or appearance", "(A7)"],
      ["C", "Constricted or inappropriate affect", "(A6)"],
      ["U", "Unusual thinking and speech", "Vague, circumstantial, metaphorical (A4)"],
      ["L", "Lacks close friends", "Other than first-degree relatives (A8)"],
      ["I", "Ideas of reference", "Not delusions of reference (A1)"],
      ["A", "Anxiety in social situations", "Does not lessen with familiarity; paranoid fears (A9)"],
      ["R", "Rule out psychosis and autism", "Not only during a psychotic disorder or ASD (B)"]
    ],
    caveat: "Five or more of the nine A items. Code **F21**, also listed with the schizophrenia spectrum disorders (Ch 2, p. 104).",
    source: "Pinkofsky 1997 and Caplan 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-05", short: "3 of 7 + ages", name: "CORRUPT", dx: "antisocial-pd", sec: "s18-antisocial",
    "for": "Antisocial personality disorder: the A criteria",
    letters: [
      ["C", "Cannot conform to the law", "Repeated acts that are grounds for arrest (A1)"],
      ["O", "Obligations ignored", "Consistent irresponsibility in work or finances (A6)"],
      ["R", "Reckless disregard for safety", "Of self or others (A5)"],
      ["R", "Remorseless", "Indifferent to or rationalizes harm (A7)"],
      ["U", "Underhanded", "Deceitful: lying, aliases, conning (A2)"],
      ["P", "Planning fails", "Impulsivity (A3)"],
      ["T", "Temper", "Irritability and aggressiveness, fights (A4)"]
    ],
    caveat: "Three or more **since age 15**, plus age **≥18** (B), **conduct disorder before 15** (C), and not only during schizophrenia or bipolar disorder (D). **F60.2**.",
    source: "Pinkofsky 1997 and Caplan 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-06", short: "5 of 9", name: "IMPULSIVE", dx: "borderline-pd", sec: "s18-borderline",
    "for": "Borderline personality disorder",
    letters: [
      ["I", "Identity disturbance", "Unstable self-image (3)"],
      ["M", "Mood instability", "Reactive, lasting hours (6)"],
      ["P", "Paranoia or dissociation under stress", "Transient (9)"],
      ["U", "Unstable relationships", "Idealization and devaluation (2)"],
      ["L", "Lonely and empty", "Chronic emptiness (7)"],
      ["S", "Suicidal behavior or self-harm", "Recurrent (5)"],
      ["I", "Impulsivity in two areas", "Spending, sex, substances, driving, bingeing (4)"],
      ["V", "Very angry", "Intense, inappropriate anger (8)"],
      ["E", "Efforts to avoid abandonment", "Frantic, real or imagined (1)"]
    ],
    caveat: "Five or more. Self-harm counts **only** under criterion 5. Do not diagnose from a cross-section during a mood episode. **F60.3**.",
    source: "Senger 1997, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-07", short: "5 of 8", name: "PRAISE ME", dx: "histrionic-pd", sec: "s18-histrionic",
    "for": "Histrionic personality disorder",
    letters: [
      ["P", "Provocative or seductive", "(2)"],
      ["R", "Relationships seen as closer than they are", "(8)"],
      ["A", "Attention: must be the center", "(1)"],
      ["I", "Influenced easily", "Suggestible (7)"],
      ["S", "Speech impressionistic", "Lacking detail (5)"],
      ["E", "Emotions shallow and shifting", "(3)"],
      ["M", "Makes a show", "Theatrical, exaggerated (6)"],
      ["E", "Eye-catching appearance", "Uses looks to draw attention (4)"]
    ],
    caveat: "Five or more. Wants **any** attention, even as fragile; narcissistic wants **admiration**. **F60.4**.",
    source: "Pinkofsky 1997 and Caplan 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-08", short: "5 of 9", name: "SPECIAL ME", dx: "narcissistic-pd", sec: "s18-narcissistic",
    "for": "Narcissistic personality disorder",
    letters: [
      ["S", "Special and unique", "Associates only with high-status people (3)"],
      ["P", "Preoccupied with fantasies", "Of success, power, brilliance, beauty, ideal love (2)"],
      ["E", "Entitled", "(5)"],
      ["C", "Can’t empathize", "(7)"],
      ["I", "Interpersonally exploitative", "(6)"],
      ["A", "Arrogant", "Haughty (9)"],
      ["L", "Looks for admiration", "Excessive (4)"],
      ["M", "My importance is grandiose", "(1)"],
      ["E", "Envious", "Or believes others envy them (8)"]
    ],
    caveat: "Five or more. Beneath grandiosity is **fragile** self-esteem. **F60.81**."
  },
  {
    id: "m18-09", short: "4 of 7", name: "CRINGES", dx: "avoidant-pd", sec: "s18-avoidant",
    "for": "Avoidant personality disorder",
    letters: [
      ["C", "Certain of being liked first", "Unwilling to get involved otherwise (2)"],
      ["R", "Rejection or criticism preoccupies", "(4)"],
      ["I", "Inhibited in new situations", "From feeling inadequate (5)"],
      ["N", "New activities and risks avoided", "Might be embarrassing (7)"],
      ["G", "Gets restrained in intimacy", "Fear of shame or ridicule (3)"],
      ["E", "Employment with contact avoided", "(1)"],
      ["S", "Self seen as inferior", "Inept, unappealing (6)"]
    ],
    caveat: "Four or more. **Wants** relationships (unlike schizoid). **F60.6**.",
    source: "Pinkofsky 1997 and Caplan 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-10", short: "5 of 8", name: "RELIANCE", dx: "dependent-pd", sec: "s18-dependent",
    "for": "Dependent personality disorder",
    letters: [
      ["R", "Reassurance for everyday decisions", "(1)"],
      ["E", "Expressing disagreement is hard", "Not realistic fear of retribution (3)"],
      ["L", "Life responsibilities handed over", "(2)"],
      ["I", "Initiating projects is hard", "Lack of self-confidence (4)"],
      ["A", "Alone feels helpless", "(6)"],
      ["N", "Nurturance sought at any cost", "Even volunteering for unpleasant tasks (5)"],
      ["C", "Can’t be without a relationship", "Urgently seeks a replacement (7)"],
      ["E", "Excessive fear of being left alone", "To care for oneself (8)"]
    ],
    caveat: "Five or more. Reacts to abandonment with **appeasement**, unlike borderline’s rage. **F60.7**.",
    source: "Pinkofsky 1997 and Caplan 2008, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-11", short: "4 of 8", name: "PERFECTS", dx: "ocpd", sec: "s18-ocpd",
    "for": "Obsessive-compulsive personality disorder",
    letters: [
      ["P", "Preoccupied with details", "Rules, lists, order; the point is lost (1)"],
      ["E", "Ethically rigid", "Overconscientious, scrupulous (4)"],
      ["R", "Reluctant to delegate", "(6)"],
      ["F", "Finishing blocked by perfectionism", "(2)"],
      ["E", "Economical to a fault", "Miserly toward self and others (7)"],
      ["C", "Can’t discard", "Worn-out, worthless objects (5)"],
      ["T", "Tied to work", "Excluding leisure and friends (3)"],
      ["S", "Stubborn", "Rigidity (8)"]
    ],
    caveat: "Four or more. No true obsessions or compulsions (that is **OCD**, which can coexist). **F60.5**."
  },
  {
    id: "m18-12", short: "F07.0 subtypes", name: "LAD APe", original: true, dx: "personality-change-amc", sec: "s18-change-amc",
    "for": "Personality change due to another medical condition: subtypes",
    letters: [
      ["L", "Labile", "Affective lability predominates"],
      ["A", "Aggressive", "Aggressive behavior"],
      ["D", "Disinhibited", "Poor impulse control, sexual indiscretions"],
      ["A", "Apathetic", "Marked apathy and indifference"],
      ["P", "Paranoid", "Suspiciousness or paranoid ideation"]
    ],
    caveat: "Also **other**, **combined** and **unspecified** types. Code the medical condition first, then **F07.0**."
  },
  {
    id: "m18-13", short: "Criterion A areas", name: "CAPI", original: true, dx: "general-pd", sec: "s18-general",
    "for": "General personality disorder: the four areas of Criterion A",
    letters: [
      ["C", "Cognition", "Ways of perceiving and interpreting self, others and events"],
      ["A", "Affectivity", "Range, intensity, lability and appropriateness of emotion"],
      ["P", "People", "Interpersonal functioning"],
      ["I", "Impulse control", ""]
    ],
    caveat: "Two or more of the four areas are required (Criterion A)."
  },
  {
    id: "m18-14", short: "General PD: 2 of 4 areas + pervasive + early onset + distress", name: "AIM COIN As Per Distance", dx: "general-pd", sec: "s18-general",
    "for": "General personality disorder: Criteria A–D",
    letters: [
      ["A", "Affectivity (A)", "Range, intensity, lability and fit of emotional responses"],
      ["IM", "Impulse control (A)", ""],
      ["CO", "Cognition (A)", "How self, others and events are perceived and interpreted"],
      ["IN", "Interpersonal functioning (A)", ""],
      ["A", "Adolescence or early adulthood onset (D)", "Stable and long-standing, traced back at least that far"],
      ["P", "Pervasive and inflexible (B)", "Across a broad range of personal and social situations"],
      ["D", "Distress or impairment (C)", "Social, occupational or other important areas"]
    ],
    caveat: "The pattern must deviate from the person’s **culture** in **two or more** of the four areas. The mnemonic omits **E** (not better explained by another mental disorder) and **F** (not due to a substance or medical condition). Under 18, traits must last **at least 1 year**, and antisocial PD is **never** diagnosed before 18.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m18-15", short: "4 of 7", name: "SIR SAFE", dx: "schizoid-pd", sec: "s18-schizoid",
    "for": "Schizoid personality disorder",
    letters: [
      ["S", "Solitary", "Almost always chooses solitary activities (A2)"],
      ["I", "Indifferent to praise or criticism", "(A6)"],
      ["R", "Relationships: no interest", "Neither desires nor enjoys close relationships, including family (A1)"],
      ["S", "Sexual experiences: little interest", "(A3)"],
      ["A", "Activities: few give pleasure", "(A4)"],
      ["F", "Friends: none close", "Other than first-degree relatives (A5)"],
      ["E", "Emotionally cold", "Detachment or flattened affect (A7)"]
    ],
    caveat: "All seven A items; **four or more** are needed. SIR SAFE omits **Criterion B**: not only during schizophrenia, a mood disorder with psychotic features, another psychotic disorder or **autism**, and not due to a medical condition. **F60.1**.",
    source: "As reproduced by Brainscape; attributed to Robinson 2001 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m18-16", short: "5 of 9", name: "DESPAIRER", dx: "borderline-pd", sec: "s18-borderline",
    "for": "Borderline personality disorder",
    letters: [
      ["D", "Disturbance of identity", "Unstable self-image or sense of self (3)"],
      ["E", "Emotionally labile", "Reactive mood swings lasting hours (6)"],
      ["S", "Suicidal behavior", "Recurrent suicidal behavior, gestures, threats or self-harm (5)"],
      ["P", "Paranoia or dissociation", "Transient, stress-related (9)"],
      ["A", "Abandonment (fear of)", "Frantic efforts to avoid real or imagined abandonment (1)"],
      ["I", "Impulsive", "In at least two self-damaging areas (4)"],
      ["R", "Relationships unstable", "Intense, swinging between idealization and devaluation (2)"],
      ["E", "Emptiness", "Chronic (7)"],
      ["R", "Rage (inappropriate)", "Intense anger or difficulty controlling it (8)"]
    ],
    caveat: "One letter per criterion, all nine; **five or more** are needed. Impulsivity must be in **two or more** areas and does **not** include the suicidal or self-harm behavior, which counts only under criterion 5. **F60.3**.",
    source: "Caplan, in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m18-17", short: "5 of 9", name: "I DESPAIRR", dx: "borderline-pd", sec: "s18-borderline",
    "for": "Borderline personality disorder",
    letters: [
      ["I", "Identity disturbance", "Unstable self-image or sense of self (3)"],
      ["D", "Disordered mood", "Affective instability, reactive (6)"],
      ["E", "Emptiness", "Chronic (7)"],
      ["S", "Suicidality or self-harm", "Recurrent (5)"],
      ["P", "Paranoia or dissociation under stress", "Transient (9)"],
      ["A", "Abandonment fears", "Frantic efforts to avoid it, real or imagined (1)"],
      ["I", "Impulsivity", "In at least two self-damaging areas (4)"],
      ["R", "Rage", "Intense, inappropriate anger (8)"],
      ["R", "Relationship instability", "Idealization and devaluation (2)"]
    ],
    caveat: "Nine letters for the nine criteria; **five or more** are needed. The paranoia or dissociation must be **transient and stress-related**. **F60.3**.",
    source: "As reproduced by The Carlat Report (2017 IDESPAIRR table); attributed to Carlat 1998, Am Fam Physician 58:1617–24, in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m18-18", short: "Recognition cue, not the 5 of 9", name: "DARE", dx: "borderline-pd", sec: "s18-borderline",
    "for": "Borderline personality disorder: spotting the clinical picture",
    letters: [
      ["D", "Depression, Destruction, Denial", "Low mood; self-destructive acts; denial of problems"],
      ["A", "Anger, Abandonment, Abuse", "Intense anger; fear of abandonment; history of abuse"],
      ["R", "Relationships, Regrets, Repetition", "Unstable relationships; regret after impulsive acts; repeated patterns"],
      ["E", "Extremes, Emergencies, Ennui", "All-or-nothing swings; repeated crises; chronic emptiness"]
    ],
    caveat: "DARE is a **recognition aid**, not the criteria list: **depression**, **denial**, **abuse history**, regrets and repetition are not DSM-5-TR criteria, and identity disturbance and stress-related paranoia or dissociation are missing. Diagnosis still needs **five of the nine** criteria. **F60.3**.",
    source: "Roth 2007, Current Psychiatry 6:112; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m18-19", short: "5 of 9", name: "AM SUICIDE", dx: "borderline-pd", sec: "s18-borderline",
    "for": "Borderline personality disorder",
    letters: [
      ["A", "Abandonment fears", "Frantic efforts to avoid real or imagined abandonment (1)"],
      ["M", "Mood instability", "Reactive, lasting hours (6)"],
      ["S", "Suicidal or self-mutilating behavior", "Recurrent (5)"],
      ["U", "Unstable, intense relationships", "Idealization and devaluation (2)"],
      ["I", "Impulsivity", "In at least two self-damaging areas (4)"],
      ["C", "Control of anger lacking", "Intense, inappropriate anger (8)"],
      ["I", "Identity disturbance", "Unstable self-image (3)"],
      ["D", "Dissociative or paranoid symptoms", "Transient, stress-related (9)"],
      ["E", "Emptiness", "Chronic (7)"]
    ],
    caveat: "All nine criteria; **five or more** are needed. The wording is DSM-IV era but the nine items are unchanged in DSM-5-TR. **F60.3**.",
    source: "As reproduced by Knowmedge; attributed to Pinkofsky 1997 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m18-20", short: "6 letters, 9 criteria; 5 needed", name: "PRAISE", dx: "borderline-pd", sec: "s18-borderline",
    "for": "Borderline personality disorder",
    letters: [
      ["P", "Paranoid ideas", "Transient, stress-related; or severe dissociation (9)"],
      ["R", "Relationship instability", "Idealization and devaluation (2)"],
      ["A", "Anger, affective instability, abandonment fears", "Three criteria in one letter (8, 6, 1)"],
      ["I", "Impulsivity or identity disturbance", "Two criteria in one letter (4, 3)"],
      ["S", "Suicidal behavior", "Recurrent, including self-harm (5)"],
      ["E", "Emptiness", "Chronic (7)"]
    ],
    caveat: "Six letters hold all **nine** criteria, so count **criteria, not letters**: **five or more** are needed. P should include **dissociative** symptoms as well as paranoid ideas. Not to be confused with the histrionic **PRAISE ME**. **F60.3**.",
    source: "As reproduced by WikiDoc; attributed to Mahari 2006 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m18-21", short: "5 of 8", name: "ACTRESSS", dx: "histrionic-pd", sec: "s18-histrionic",
    "for": "Histrionic personality disorder",
    letters: [
      ["A", "Appearance focused", "Uses physical appearance to draw attention (4)"],
      ["C", "Center of attention", "Uncomfortable when not (1)"],
      ["T", "Theatrical", "Exaggerated emotional expression (6)"],
      ["R", "Relationships believed more intimate than they are", "(8)"],
      ["E", "Easily influenced", "Suggestible (7)"],
      ["S", "Seductive behavior", "Inappropriately seductive or provocative (2)"],
      ["S", "Shallow emotions", "Rapidly shifting (3)"],
      ["S", "Speech impressionistic and vague", "Lacking detail (5)"]
    ],
    caveat: "One letter per criterion, all eight; **five or more** are needed. Seeks **any** attention, whereas narcissistic PD seeks **admiration**. **F60.4**.",
    source: "Caplan, in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109 (which cites a different paper)"
  },
  {
    id: "m18-22", short: "5 of 9", name: "SPE3CIAL", dx: "narcissistic-pd", sec: "s18-narcissistic",
    "for": "Narcissistic personality disorder",
    letters: [
      ["S", "Special", "Believes they are unique; associates only with high-status people (3)"],
      ["P", "Preoccupied with fantasies", "Of success, power, brilliance, beauty, ideal love (2)"],
      ["E", "Envious", "Or believes others envy them (8)"],
      ["E", "Entitlement", "(5)"],
      ["E", "Excessive admiration required", "(4)"],
      ["C", "Conceited", "Grandiose sense of self-importance (1)"],
      ["I", "Interpersonal exploitation", "(6)"],
      ["A", "Arrogant", "Haughty (9)"],
      ["L", "Lacks empathy", "(7)"]
    ],
    caveat: "Written for DSM-IV, but the nine items still match DSM-5-TR one to one; **five or more** are needed. Same nine items as the app’s **SPECIAL ME** (m18-08), with three E’s in place of the “ME”. **F60.81**.",
    source: "As reproduced by an Illinois State University course page; attributed to Pinkofsky 1997, Psychiatr Serv 48:1197–8, in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m18-23", short: "5 of 9", name: "GRANDIOSE", dx: "narcissistic-pd", sec: "s18-narcissistic",
    "for": "Narcissistic personality disorder",
    letters: [
      ["G", "Grandiose", "Sense of self-importance (1)"],
      ["R", "Requires attention", "Read as: requires excessive admiration (4)"],
      ["A", "Arrogant", "Haughty (9)"],
      ["N", "Need to be special", "Unique; associates with high-status people (3)"],
      ["D", "Dreams of success and power", "Fantasies of brilliance, beauty, ideal love (2)"],
      ["I", "Interpersonally exploitative", "(6)"],
      ["O", "Others (unable to recognize feelings or needs of)", "Lacks empathy (7)"],
      ["S", "Sense of entitlement", "(5)"],
      ["E", "Envious", "Or believes others envy them (8)"]
    ],
    caveat: "All nine criteria; **five or more** are needed. **R** is better read as **admiration**: needing mere attention points toward **histrionic** PD. **F60.81**.",
    source: "Kim, Swanson & Caplan 2007, Underground Clinical Vignettes Step 2: Psychiatry, as reproduced in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m18-24", short: "4 of 8", name: "LAW FIRMS", dx: "ocpd", sec: "s18-ocpd",
    "for": "Obsessive-compulsive personality disorder",
    letters: [
      ["L", "Loses the point of the activity", "Preoccupied with details, rules, lists, order (1)"],
      ["A", "Ability to complete tasks compromised", "By perfectionism (2)"],
      ["W", "Worthless objects kept", "Cannot discard worn-out items without sentimental value (5)"],
      ["F", "Friendships and leisure excluded", "By devotion to work, not explained by economic need (3)"],
      ["I", "Inflexible", "Overconscientious about morality, ethics or values (4)"],
      ["R", "Reluctant to delegate", "Unless others do it their way (6)"],
      ["M", "Miserly", "Toward self and others; hoards money (7)"],
      ["S", "Stubbornness", "And rigidity (8)"]
    ],
    caveat: "All eight criteria; **four or more** are needed. DSM-5-TR qualifies two: devotion to work is **not explained by economic necessity**, and moral rigidity is **not explained by cultural or religious identification**. True obsessions or compulsions point to **OCD**, which can coexist. **F60.5**.",
    source: "As reproduced by an Illinois State University course page; attributed there to Pinkofsky 1997, Psychiatr Serv 48:1197–8; listed in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m18-25", short: "4 of 8", name: "SCRIMPER", dx: "ocpd", sec: "s18-ocpd",
    "for": "Obsessive-compulsive personality disorder",
    letters: [
      ["S", "Stubborn", "Rigidity (8)"],
      ["C", "Cannot discard worthless objects", "Even without sentimental value (5)"],
      ["R", "Rule obsessed", "Preoccupied with details, rules, lists, order; the point is lost (1)"],
      ["I", "Inflexible", "Overconscientious about morality, ethics or values (4)"],
      ["M", "Miserly", "Toward self and others (7)"],
      ["P", "Perfectionistic", "Interferes with finishing tasks (2)"],
      ["E", "Excludes leisure due to devotion to work", "Not explained by economic need (3)"],
      ["R", "Reluctant to delegate", "Unless others do it their way (6)"]
    ],
    caveat: "One letter per criterion, all eight; **four or more** are needed. “Inflexible” here means the **moral** rigidity of criterion 4; general rigidity is criterion 8 (S). No true obsessions or compulsions (that is **OCD**, which can coexist). **F60.5**.",
    source: "Caplan, in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  }
]);
