/* Chapter 9 mnemonics. letters: [letter, word, detail]. `original: true` marks mnemonics written for this app.
   Each mnemonic is also a card in the chapter's Mnemonics deck: keep ids stable. */
SP.add("ch09", "mnemonics", [
  {
    id: "m9-01", short: "One is enough", name: "TAT", original: true, dx: "ssd", sec: "s9-ssd-criteria",
    "for": "Somatic symptom disorder: the three Criterion B options",
    letters: [
      ["T", "Thoughts, disproportionate", "Persistent thoughts about the seriousness of one’s symptoms (B1)"],
      ["A", "Anxiety, persistently high", "About health or symptoms (B2)"],
      ["T", "Time and energy, excessive", "Devoted to the symptoms or health concerns (B3)"]
    ],
    caveat: "**One** of the three meets Criterion B (mild); **two or more** is moderate; two or more with **multiple complaints** (or one very severe) is severe. Distressing symptoms (A) and persistence, typically **>6 months** (C), are also required."
  },
  {
    id: "m9-02", short: "A to F in order", name: "HEALTH", original: true, dx: "iad", sec: "s9-iad-criteria",
    "for": "Illness anxiety disorder: Criteria A–F",
    letters: [
      ["H", "Having or acquiring a serious illness", "Preoccupation (A)"],
      ["E", "Excessive, with no or mild symptoms", "Symptoms absent or mild; if illness or high risk is present, concern is clearly excessive (B)"],
      ["A", "Anxiety high, easily alarmed", "About personal health (C)"],
      ["L", "Looking or leaving", "Excessive checking and reassurance seeking, or maladaptive avoidance of care (D)"],
      ["T", "Time: 6 months", "The specific illness feared may change (E)"],
      ["H", "Hand off to others first", "Not better explained by SSD, panic, GAD, BDD, OCD or delusional disorder (F)"]
    ],
    caveat: "Specify **care-seeking** or **care-avoidant** type. Without the behaviors of Criterion D, or under 6 months, use **other specified (F45.8)**."
  },
  {
    id: "m9-03", short: "Rule it in", name: "HEFTS", original: true, dx: "fnd", sec: "s9-fnd-signs",
    "for": "Functional neurological symptom disorder: positive examination signs",
    letters: [
      ["H", "Hoover’s sign", "Weak hip extension returns with contralateral hip flexion against resistance (also the hip abductor sign)"],
      ["E", "Entrainment", "A functional tremor adopts or stops with a rhythm copied by the other hand"],
      ["F", "Fixed dystonia", "Inverted ankle, clenched fist, sudden onset"],
      ["T", "Tubular field", "Tunnel vision and inconsistent acuity (fogging test)"],
      ["S", "Shut eyes in seizures", "Eye closure, bilateral shaking with preserved awareness, more than 5 minutes"]
    ],
    caveat: "The diagnosis rests on the **overall picture**, not one sign. **La belle indifférence** and **secondary gain** are nonspecific and should not be used."
  },
  {
    id: "m9-04", short: "F44.4 to F44.7", name: "Move, Shake, Sense, Mix", original: true, dx: "fnd", sec: "s9-fnd-criteria",
    "for": "Functional neurological symptom disorder: codes by symptom type",
    letters: [
      ["M", "Move: F44.4", "Weakness or paralysis, abnormal movement, swallowing, speech"],
      ["S", "Shake: F44.5", "Attacks or seizures"],
      ["S", "Sense: F44.6", "Anesthesia or sensory loss, special sensory symptoms"],
      ["M", "Mix: F44.7", "Mixed symptoms"]
    ],
    caveat: "Add **acute episode** (<6 months) or **persistent** (≥6 months), and **with** or **without** psychological stressor."
  },
  {
    id: "m9-05", short: "Ways to falsify", name: "EFSI", original: true, dx: "factitious", sec: "s9-factitious",
    "for": "Factitious disorder: the four methods",
    letters: [
      ["E", "Exaggeration", "Overstating real symptoms"],
      ["F", "Fabrication", "Inventing symptoms or history (false bereavement, falsified records)"],
      ["S", "Simulation", "Producing false signs (blood added to urine)"],
      ["I", "Induction", "Causing disease (insulin, warfarin, injecting contaminants)"]
    ],
    caveat: "The diagnosis rests on **objective** evidence of falsification, evident **without obvious external rewards**. Deception for external reward is **malingering**."
  },
  {
    id: "m9-06", short: "Four severity levels", name: "MMSE", original: true, dx: "pfamc", sec: "s9-pfamc",
    "for": "Psychological factors affecting other medical conditions: severity",
    letters: [
      ["M", "Mild", "Increases medical risk (inconsistent antihypertensive adherence)"],
      ["M", "Moderate", "Aggravates the medical condition (anxiety worsening asthma)"],
      ["S", "Severe", "Leads to hospitalization or an emergency visit"],
      ["E", "Extreme", "Severe, life-threatening risk (ignoring heart attack symptoms)"]
    ],
    caveat: "Not the Mini-Mental State Examination: just a hook. F54 requires a **medical condition** adversely affected by psychological or behavioral factors."
  },
  {
    id: "m9-07", short: "One is enough", name: "TEA", dx: "ssd", sec: "s9-ssd-criteria",
    "for": "Somatic symptom disorder: the three Criterion B options",
    letters: [
      ["T", "Thoughts", "Disproportionate and persistent, about how serious the symptoms are (B1)"],
      ["E", "Emotion", "Persistently high anxiety about health or symptoms (B2)"],
      ["A", "Actions", "Excessive time and energy devoted to symptoms or health (B3)"]
    ],
    caveat: "Criterion B needs **one or more**; distressing symptoms (A) and a symptomatic state typically **>6 months** (C) are also required. Specify **with predominant pain**, **persistent**, and severity (**mild**: one B; **moderate**: two or more).",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m9-08", short: "≥6 months; care-seeking or care-avoidant", name: "Persistent search for any big disease", dx: "iad", sec: "s9-iad-criteria",
    "for": "Illness anxiety disorder: Criteria A–F",
    letters: [
      ["Persistent", "Preoccupation", "With having or getting a serious illness (A)"],
      ["Search", "Somatic symptoms absent or mild", "If a condition or high risk exists, the concern is clearly excessive (B)"],
      ["For", "For at least 6 months", "The feared illness may change (E)"],
      ["Any", "Anxiety about health", "High; easily alarmed about personal health (C)"],
      ["Big", "Behaviors", "Excessive checking and reassurance seeking, or maladaptive avoidance of care (D)"],
      ["Disease", "Disturbance not better explained", "By SSD, panic disorder, GAD, BDD, OCD or delusional disorder, somatic type (F)"]
    ],
    caveat: "Specify **care-seeking** or **care-avoidant** type. When distressing somatic symptoms are present, consider **somatic symptom disorder** instead.",
    source: "Kadiyala 2020, General Psychiatry 33:e100109 (CC BY-NC 4.0)"
  },
  {
    id: "m9-09", short: "DSM-III-R/IV era; DSM-5-TR is a rule-in diagnosis", name: "CONVERSION", dx: "fnd", sec: "s9-fnd-criteria",
    "for": "Conversion disorder: the older (DSM-III-R/DSM-IV) features",
    letters: [
      ["C", "Conscious control lacking", "Not intentionally produced (an older criterion)"],
      ["O", "Organic aetiology unproven", "No medical explanation found"],
      ["N", "Neurological symptoms prevalent", "Altered voluntary motor or sensory function"],
      ["V", "Verisimilitude to physical illness", "Symptoms resemble a neurological or medical condition"],
      ["E", "Etiologically", "Read E, R and S together: “etiologically related to stressor”"],
      ["R", "Related to", ""],
      ["S", "Stressor", "Psychological factors linked to onset (now only a specifier)"],
      ["I", "Indifference may occur", "La belle indifférence"],
      ["O", "Organic sequelae possible", "Physical complications may follow"],
      ["N", "Not culturally sanctioned", "Not a sanctioned behavior or experience (an older criterion)"]
    ],
    caveat: "DSM-5-TR diagnoses FND on **positive clinical findings incompatible** with neurological or medical disease, not on organic causes being unproven; a **stressor is not required** (it is a specifier), feigning need **not** be judged, and **la belle indifférence** is nonspecific. The two **O** lines were read from a poor scan of the original letter, so their wording is uncertain.",
    source: "Wiseman 1993, Br J Psychiatry 162:272; listed in Kadiyala 2020, General Psychiatry 33:e100109"
  }
]);
