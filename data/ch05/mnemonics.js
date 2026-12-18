/* Chapter 5 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch05", "mnemonics", [
  {
    id: "m5-01", short: "3 of 8; ≥4 weeks under 18, typically ≥6 months in adults", name: "SEPARATE", original: true, dx: "separation-anxiety", sec: "s5-sad-criteria",
    "for": "Separation anxiety disorder: the eight Criterion A symptoms",
    letters: [
      ["S", "Sleeping away refused", "Or going to sleep without an attachment figure nearby (A6)"],
      ["E", "Excessive distress at separation", "When separation is anticipated or happens (A1)"],
      ["P", "Physical complaints", "Headaches, stomachaches, nausea, vomiting at separation (A8)"],
      ["A", "Alone, afraid to be", "At home or elsewhere without attachment figures; “shadowing” (A5)"],
      ["R", "Refuses to go out", "To school, work or elsewhere, for fear of separation (A4)"],
      ["A", "Accident to me", "Worry that an untoward event (getting lost, kidnapped, ill) will separate them (A3)"],
      ["T", "Terrible dreams", "Repeated nightmares about separation (A7)"],
      ["E", "Endangered loved ones", "Worry about losing attachment figures or harm befalling them (A2)"]
    ],
    caveat: "**Three** of the eight are needed, for at least **4 weeks** in youth under 18 and **typically 6 months** in adults. Adults can have the disorder with no childhood history."
  },
  {
    id: "m5-02", short: "4 of 13, peaking within minutes", name: "STUDENTS FEAR the 3 C’s", dx: "panic-attack", sec: "s5-panic-attack",
    "for": "Panic attack: all 13 symptoms",
    letters: [
      ["S", "Sweating", ""],
      ["T", "Trembling", "Or shaking"],
      ["U", "Unsteadiness", "Dizziness, light-headedness or faintness"],
      ["D", "Depersonalization", "Or derealization"],
      ["E", "Elevated heart rate", "Palpitations or pounding heart"],
      ["N", "Nausea", "Or abdominal distress"],
      ["T", "Tingling", "Paresthesias (numbness or tingling)"],
      ["S", "Shortness of breath", "Or smothering"],
      ["FEAR", "FEARs of dying and of losing control", "Fear of dying; fear of losing control or “going crazy” (the two cognitive symptoms)"],
      ["C", "Chest pain", "Or discomfort"],
      ["C", "Chills", "Or heat sensations"],
      ["C", "Choking", "Feelings of choking"]
    ],
    caveat: "A panic attack needs **4 of 13**, with an abrupt surge that **peaks within minutes**. Culture-specific symptoms (tinnitus, neck soreness, headache, uncontrollable screaming or crying) **do not count**. Fewer than four = limited-symptom attack.",
    source: "Beck 2011, via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-03", short: "2 of 5; feared because escape or help may be unavailable", name: "COAST", original: true, dx: "agoraphobia", sec: "s5-agora-criteria",
    "for": "Agoraphobia: the five situations",
    letters: [
      ["C", "Crowds or lines", "Standing in line or being in a crowd"],
      ["O", "Open spaces", "Parking lots, marketplaces, bridges"],
      ["A", "Alone outside the home", "The most common feared situation in children"],
      ["S", "Shut-in places", "Enclosed places: shops, theaters, cinemas"],
      ["T", "Transport", "Public transportation: cars, buses, trains, ships, planes"]
    ],
    caveat: "Fear of **2 of 5**, because **escape might be difficult or help unavailable** if panic-like, incapacitating or embarrassing symptoms occur. With fear of only one situation, specific phobia, situational type, may be diagnosed. Diagnosed **irrespective of panic disorder**."
  },
  {
    id: "m5-04", short: "+ hard-to-control worry ≥6 months; 3 of 6 (1 in children)", name: "C-FIRST", original: true, dx: "gad", sec: "s5-gad-criteria",
    "for": "Generalized anxiety disorder: the six Criterion C symptoms (“worry comes first”)",
    letters: [
      ["C", "Concentration, poor", "Or mind going blank"],
      ["F", "Fatigue", "Easily fatigued"],
      ["I", "Irritability", ""],
      ["R", "Restlessness", "Or feeling keyed up or on edge"],
      ["S", "Sleep disturbance", "Trouble falling or staying asleep, or restless, unsatisfying sleep"],
      ["T", "Tension, muscle", ""]
    ],
    caveat: "Criterion C needs **3 of the 6** in adults and **only 1** in children, alongside excessive worry about **a number of** things, **more days than not** for **at least 6 months**, that is **difficult to control**."
  },
  {
    id: "m5-05", short: "Code every type present", name: "Big Animals Naturally Scare Others", original: true, dx: "specific-phobia", sec: "s5-phobia-criteria",
    "for": "Specific phobia: the five stimulus types and their codes",
    letters: [
      ["B", "Blood-injection-injury", "F40.230 blood · F40.231 injections and transfusions · F40.232 other medical care · F40.233 injury"],
      ["A", "Animal", "F40.218: spiders, insects, dogs"],
      ["N", "Natural environment", "F40.228: heights, storms, water"],
      ["S", "Situational", "F40.248: airplanes, elevators, enclosed places"],
      ["O", "Other", "F40.298: choking or vomiting; in children, loud sounds or costumed characters"]
    ],
    caveat: "About **75%** of people with specific phobia fear more than one stimulus. Give a separate code for **each** type: snakes and flying = F40.218 + F40.248."
  },
  {
    id: "m5-06", short: "Everything else in the chapter: typically 6 months", name: "4 · 1 · 1 · 6", original: true, dx: "separation-anxiety", sec: "s5-cognition",
    "for": "Chapter 5 time rules",
    letters: [
      ["4", "Weeks: separation anxiety in youth", "At least 4 weeks under 18 (typically 6 months in adults)"],
      ["1", "Month: selective mutism", "Not limited to the first month of school"],
      ["1", "Month: panic disorder Criterion B", "Worry or behavior change after an attack (also ≈1 month of persistence suggests an independent disorder after a substance)"],
      ["6", "Months: everything else", "Specific phobia, social anxiety, agoraphobia (typically); GAD (at least, more days than not)"]
    ],
    caveat: "Only GAD says “**at least** 6 months.” For the phobias, social anxiety, agoraphobia and adult separation anxiety, 6 months is “**typically**”: a guide applied with some flexibility."
  },
  {
    id: "m5-07", short: "3 of 8; ≥4 weeks under 18, typically ≥6 months in adults", name: "HUG PANDaS", dx: "separation-anxiety", sec: "s5-sad-criteria",
    "for": "Separation anxiety disorder: the eight Criterion A symptoms",
    letters: [
      ["H", "Harm or loss", "Worry about losing attachment figures or harm coming to them (A2)"],
      ["U", "Untoward event", "Worry that something (getting lost, kidnapped, ill) will separate them (A3)"],
      ["G", "Going out refused", "Reluctance to leave home for school, work or elsewhere (A4)"],
      ["P", "Physical symptoms", "Headaches, stomachaches, nausea when separation looms (A8)"],
      ["A", "Alone, afraid to be", "At home or elsewhere without attachment figures (A5)"],
      ["N", "Nightmares", "Repeated dreams on the theme of separation (A7)"],
      ["D", "Distress at separation", "Excessive, when it happens or is anticipated (A1)"],
      ["S", "Sleeping away refused", "Or going to sleep without an attachment figure nearby (A6)"]
    ],
    caveat: "The letters cover Criterion A only (**3 of 8**). The paper gives a flat 6 months for adults; DSM-5-TR says **typically ≥6 months** (**≥4 weeks** under 18), and also requires distress or impairment (C) and the exclusions in D (autism, psychosis, agoraphobia, GAD, illness anxiety disorder).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-08", short: "Typically ≥6 months; rule out other anxiety disorders", name: "PHOBIA", dx: "specific-phobia", sec: "s5-phobia-criteria",
    "for": "Specific phobia: Criteria A–F",
    letters: [
      ["P", "Persistent", "Typically 6 months or more (E)"],
      ["H", "Handicapping", "Clinically significant distress or impairment (F)"],
      ["O", "Out of proportion", "To the actual danger and the sociocultural context (D)"],
      ["B", "Beginning immediately, almost always", "Contact with the object or situation provokes fear right away nearly every time (B)"],
      ["I", "Intense fear", "Marked fear or anxiety about a specific object or situation (A)"],
      ["A", "Avoidance", "Actively avoided, or endured with intense fear (C)"]
    ],
    caveat: "DSM-5-TR says **typically** 6 months, a flexible guide rather than a strict cutoff. PHOBIA omits **Criterion G**: not better explained by agoraphobia, OCD, PTSD, separation anxiety or social anxiety disorder. Children may show the fear by crying, tantrums, freezing or clinging.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-09", short: "Typically ≥6 months; the clinician judges proportion", name: "FEARED", dx: "social-anxiety", sec: "s5-social-criteria",
    "for": "Social anxiety disorder: Criteria A–J",
    letters: [
      ["F", "Fear of scrutiny and of negative evaluation", "Social situations where one may be watched; fear of acting or showing anxiety in a way others will judge (A–B)"],
      ["E", "Exposure provokes fear", "Almost always (C)"],
      ["A", "Avoidance", "Or endured with intense fear (D)"],
      ["R", "Recognizes it is out of proportion", "Read as: out of proportion to the actual threat (E)"],
      ["E", "Exclusions and excess", "Not a substance, medical condition or another disorder (panic, BDD, autism); with a medical condition, fear unrelated or excessive (H–J)"],
      ["D", "Distress and duration", "Distress or impairment; typically ≥6 months (F–G)"]
    ],
    caveat: "**R** is a DSM-IV leftover: since DSM-5 the person **need not recognize** the fear as excessive; the **clinician** judges proportion in cultural context. Duration is **typically** 6 months, and in children the fear must occur with **peers**, not only with adults.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-10", short: "Same criteria as FEARED, in another order", name: "ANTI-FEAR", dx: "social-anxiety", sec: "s5-social-criteria",
    "for": "Social anxiety disorder: Criteria A–J",
    letters: [
      ["A", "Almost always provoked", "Social situations nearly always bring on fear or anxiety (C)"],
      ["N", "Negative evaluation feared", "Of one’s actions or visible anxiety symptoms (B)"],
      ["T", "Timing", "Typically 6 months or more (F)"],
      ["I", "Impairment", "Or clinically significant distress (G)"],
      ["F", "Fear of social situations", "Possible scrutiny: interacting, being observed, performing (A)"],
      ["E", "Excessive or excluded", "With a medical condition, fear unrelated or excessive; not a substance, medical or other mental disorder (H–J)"],
      ["A", "Avoidance", "Or endured with intense fear (D)"],
      ["R", "Recognizes out of proportion", "Read as: out of proportion, as judged by the clinician (E)"]
    ],
    caveat: "As with FEARED, **R** reflects DSM-IV: DSM-5-TR does not require the person to see the fear as excessive. Specify **performance only** when the fear is limited to speaking or performing in public.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-11", short: "Recurrent unexpected attacks + ≥1 month of B or C", name: "ABCD", dx: "panic-disorder", sec: "s5-panic-criteria",
    "for": "Panic disorder: what must follow the attacks (Criteria B–D)",
    letters: [
      ["A", "At least one attack", "Followed by ≥1 month of B, C or both (B)"],
      ["B", "Behavior change", "Maladaptive, to avoid attacks, such as avoiding exercise or unfamiliar situations (B2)"],
      ["C", "Concern", "Persistent worry about further attacks or their consequences: losing control, a heart attack, “going crazy” (B1)"],
      ["D", "Disturbance otherwise unexplained", "Not a substance or medical condition (C); not better explained by another mental disorder (D)"]
    ],
    caveat: "ABCD starts after Criterion A, which needs **recurrent unexpected** panic attacks (**4 of 13**, peaking within minutes; see STUDENTS FEAR). Attacks only with social situations, phobic objects, obsessions, trauma reminders or separation point to another disorder.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-12", short: "Fear of 2 of the 5 situations", name: "COOPE", dx: "agoraphobia", sec: "s5-agora-criteria",
    "for": "Agoraphobia: the five Criterion A situations",
    letters: [
      ["C", "Crowded areas", "Standing in line or being in a crowd"],
      ["O", "Open spaces", "Parking lots, marketplaces, bridges"],
      ["O", "Outside the home alone", ""],
      ["P", "Public transport", "Cars, buses, trains, ships, planes"],
      ["E", "Enclosed spaces", "Shops, theaters, cinemas"]
    ],
    caveat: "Fear of **2 of 5**, because escape might be difficult or help unavailable if panic-like, incapacitating or embarrassing symptoms occur (B). The remaining criteria are in PHOBIA (agoraphobia).",
    source: "Knowmedge (online, accessed 2019), via Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-13", short: "Typically ≥6 months; irrespective of panic disorder", name: "PHOBIA (agoraphobia)", dx: "agoraphobia", sec: "s5-agora-criteria",
    "for": "Agoraphobia: Criteria B–G",
    letters: [
      ["P", "Persistent", "Typically 6 months or more (F)"],
      ["H", "Handicapping", "Distress or impairment (G)"],
      ["O", "Out of proportion", "To the real danger and the sociocultural context (E)"],
      ["B", "Because escape or help may fail", "Feared because getting out or getting help could be hard if panic-like, incapacitating or embarrassing symptoms strike (B)"],
      ["I", "Intense fear, almost always", "The situations nearly always provoke fear or anxiety (C)"],
      ["A", "Avoidance", "Avoided, endured with intense fear, or needs a companion (D)"]
    ],
    caveat: "DSM-5-TR says **typically** 6 months. PHOBIA omits **H–I**: with a medical condition the fear is clearly excessive, and it is not better explained by another disorder. Agoraphobia is diagnosed **irrespective of panic disorder**.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-14", short: "+ 3 of 6 symptoms (1 in children), more days than not", name: "WATCHER", dx: "gad", sec: "s5-gad-criteria",
    "for": "Generalized anxiety disorder: Criteria A, B and D–F",
    letters: [
      ["W", "Worry", "Excessive, about a number of events or activities (A)"],
      ["A", "Anxiety", "More days than not (A)"],
      ["T", "Time", "At least 6 months (A)"],
      ["C", "Controlling it is difficult", "(B)"],
      ["H", "Handicapping", "Distress or impairment (D)"],
      ["E", "Exclude another mental disorder", "The worry is not better explained by another disorder’s focus (F)"],
      ["R", "Rule out substances and medical causes", "(E)"]
    ],
    caveat: "WATCHER leaves out **Criterion C**: **3 of 6** associated symptoms (restlessness, fatigue, poor concentration, irritability, muscle tension, sleep disturbance), **only 1** in children; see C-FIRST.",
    source: "Kadiyala 2020 (modified from Berber 2000), General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m5-15", short: "+ hard-to-control worry ≥6 months; 3 of 6 (1 in children)", name: "Worry WARTS", dx: "gad", sec: "s5-gad-criteria",
    "for": "Generalized anxiety disorder: the worry plus the associated symptoms",
    letters: [
      ["W", "Wound up", "Keyed up, tense"],
      ["W", "Worn-out", "Easily fatigued"],
      ["A", "Absentminded", "Poor concentration, mind going blank"],
      ["R", "Restless", "Restlessness or feeling on edge"],
      ["T", "Touchy", "Irritability"],
      ["S", "Sleepless", "Trouble falling or staying asleep, or restless, unsatisfying sleep"]
    ],
    caveat: "Six letters for the six Criterion C symptoms, but **Wound up** and **Restless** both sit near the restlessness item, so **muscle tension** is only implied. The letters also leave out the core: excessive worry, **more days than not** for **at least 6 months**, **difficult to control**, with **3 of 6** symptoms in adults (**1** in children) and the exclusions.",
    source: "Coupland 2002, Can J Psychiatry 47:197, as reproduced in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m5-16", short: "+ ≥6 months, hard to control; 3 of 6 (1 in children)", name: "WATCHERS", dx: "gad", sec: "s5-gad-criteria",
    "for": "Generalized anxiety disorder: worry, anxiety and the six associated symptoms",
    letters: [
      ["W", "Worry", "Excessive, about a number of events or activities"],
      ["A", "Anxiety", "Apprehensive expectation alongside the worry"],
      ["T", "Tension in muscles", "Muscle tension"],
      ["C", "Concentration difficulty", "Or mind going blank"],
      ["H", "Hyperarousal", "Or irritability"],
      ["E", "Energy loss", "Easily fatigued"],
      ["R", "Restlessness", "Or feeling keyed up or on edge"],
      ["S", "Sleep disturbance", "Trouble falling or staying asleep, or restless, unsatisfying sleep"]
    ],
    caveat: "All six Criterion C symptoms are here (H stands for **irritability**), but not the **duration** (at least **6 months**, more days than not), the **difficulty controlling** the worry, the count (**3 of 6**, **1** in children), distress or impairment, or the exclusions. The app’s **WATCHER** (m5-14) is Kadiyala’s criteria-level rework of this mnemonic.",
    source: "Berber 2000, J Clin Psychiatry 61:447, as reproduced in Caplan & Stern 2008, Current Psychiatry 7(10):27–33; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m5-17", short: "“Does Mr Fisc worry excessively?” 3 of 6 (1 in children)", name: "MR FISC", dx: "gad", sec: "s5-gad-criteria",
    "for": "Generalized anxiety disorder: the six Criterion C symptoms",
    letters: [
      ["M", "Muscle tension", ""],
      ["R", "Restlessness", "Or feeling keyed up or on edge"],
      ["F", "Fatigue", "Easily fatigued"],
      ["I", "Irritability", ""],
      ["S", "Sleep difficulty", "Trouble falling or staying asleep, or restless, unsatisfying sleep"],
      ["C", "Concentration difficulty", "Or mind going blank"]
    ],
    caveat: "A DSM-IV-era aid whose six letters still match the six DSM-5-TR associated symptoms. The worry itself sits only in the cue sentence; remember it must be excessive, **hard to control**, present **more days than not** for **at least 6 months**, with **3 of 6** symptoms in adults (**1** in children).",
    source: "Bohn 2000, Am J Psychiatry 157:837; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  },
  {
    id: "m5-18", short: "3 of 6 (1 in children), with ≥6 months of worry", name: "Macbeth Frets Constantly Regarding Illicit Sins", dx: "gad", sec: "s5-gad-criteria",
    "for": "Generalized anxiety disorder: the six Criterion C symptoms",
    letters: [
      ["M", "Muscle tension", ""],
      ["F", "Fatigue", "Easily fatigued"],
      ["C", "Concentration difficulty", "Or mind going blank"],
      ["R", "Restlessness", "Or feeling keyed up or on edge"],
      ["I", "Irritability", ""],
      ["S", "Sleep disturbance", "Trouble falling or staying asleep, or restless, unsatisfying sleep"]
    ],
    caveat: "The six initials match the six DSM-5-TR associated symptoms; “Frets” stands in for the worry, which must be excessive, **hard to control** and present **more days than not** for **at least 6 months**. Adults need **3 of 6**, children **1**, plus distress or impairment and the exclusions.",
    source: "As reproduced by The Carlat Report (“The psychiatric review of symptoms”); attributed to Carlat 2005 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m5-19", short: "3 of 6 (1 in children), with ≥6 months of worry", name: "BE SKIM", dx: "gad", sec: "s5-gad-criteria",
    "for": "Generalized anxiety disorder: the six Criterion C symptoms",
    letters: [
      ["B", "Blank mind", "Difficulty concentrating"],
      ["E", "Easily fatigued", ""],
      ["S", "Sleep disturbance", "Trouble falling or staying asleep, or restless, unsatisfying sleep"],
      ["K", "Keyed up", "Restless or on edge"],
      ["I", "Irritability", ""],
      ["M", "Muscle tension", ""]
    ],
    caveat: "All six Criterion C symptoms, but none of the rest: excessive worry about **a number of** things, **more days than not** for **at least 6 months**, **difficult to control**, with **3 of 6** in adults (**1** in children), distress or impairment, and the exclusions.",
    source: "As reproduced by PsychDB; attributed to Arnold & Dash 2013 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m5-20", short: "3 of 8; ≥4 weeks under 18, typically ≥6 months in adults", name: "PUSH or NAGS", dx: "separation-anxiety", sec: "s5-sad-criteria",
    "for": "Separation anxiety disorder: the eight Criterion A symptoms",
    letters: [
      ["P", "Physical symptoms", "Headaches, stomachaches, nausea when separation happens or looms (A8)"],
      ["U", "Untoward event", "Worry that something (getting lost, kidnapped, ill) will separate them (A3)"],
      ["S", "Sleep", "Reluctance to sleep away from home or without an attachment figure nearby (A6)"],
      ["H", "Harm to attachment figures", "Worry about losing them or harm coming to them (A2)"],
      ["N", "Nightmares", "Repeated dreams on the theme of separation (A7)"],
      ["A", "Alone", "Fear of being alone, at home or elsewhere, without attachment figures (A5)"],
      ["G", "Going out", "Reluctance to go to school, work or elsewhere for fear of separation (A4)"],
      ["S", "Separation distress", "Excessive, when it happens or is anticipated (A1)"]
    ],
    caveat: "The eight letters cover Criterion A (**3 of 8**). DSM-IV also required onset **before 18**; DSM-5-TR allows adult onset, with **at least 4 weeks** under 18 and **typically 6 months** in adults, plus distress or impairment and the exclusions in D (autism, psychosis, agoraphobia, GAD, illness anxiety disorder).",
    source: "As reproduced by Knowmedge; attributed to Stubbe 2007 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m5-21", short: "3 + 5 + 5 = 13; 4 needed", name: "355", dx: "panic-attack", sec: "s5-panic-attack",
    "for": "Panic attack: the 13 symptoms in three clusters",
    letters: [
      ["3", "Heart cluster", "Palpitations or pounding heart; chest pain or discomfort; nausea or abdominal distress"],
      ["5", "Breathlessness cluster", "Shortness of breath or smothering; choking; dizziness or light-headedness; paresthesias; chills or heat sensations"],
      ["5", "Fear cluster", "Fear of dying; fear of losing control or “going crazy”; trembling or shaking; sweating; derealization or depersonalization"]
    ],
    caveat: "The clusters are a memory device, not DSM groupings; the count still runs over all **13** symptoms, and an attack needs **4 or more**, with an abrupt surge that **peaks within minutes**. Culture-specific symptoms (tinnitus, neck soreness, headache, uncontrollable screaming or crying) **do not count** toward the four.",
    source: "As reproduced by the SESLHD psychiatric mnemonics summary; attributed to Carlat 2005 in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  },
  {
    id: "m5-22", short: "4 of 13, peaking within minutes", name: "PANICS", dx: "panic-attack", sec: "s5-panic-attack",
    "for": "Panic attack: the 13 symptoms",
    letters: [
      ["P", "Palpitations, Paresthesias", "Pounding or racing heart; numbness or tingling"],
      ["A", "Abdominal distress", ""],
      ["N", "Nausea", ""],
      ["I", "Intense fear of dying or losing control; lightheaded", "The two fears (dying; losing control or “going crazy”), plus dizziness or faintness"],
      ["C", "Chest pain, Chills, Choking, disConnectedness", "Chills or heat sensations; derealization or depersonalization"],
      ["S", "Sweating, Shaking, Shortness of breath", "Shaking = trembling; shortness of breath or smothering"]
    ],
    caveat: "Versions differ between sites (a First Aid–style deck has **D-PANICS**); this is the Knowmedge form. **A** and **N** are **one** DSM item (nausea or abdominal distress), so the letters still cover the 13 symptoms, of which **4** are needed, peaking **within minutes**. Panic disorder further needs **recurrent unexpected** attacks and **≥1 month** of worry or behavior change.",
    source: "As reproduced by Knowmedge; attributed to First Aid for the USMLE Step 1 2015 (Le & Bhushan) in Kadiyala 2020, General Psychiatry 33:e100109 (original not seen)"
  }
]);
