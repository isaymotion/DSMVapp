/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Point at .ch-head, not .modes, on the study guide: scrolling down to .modes slides the jump bar over the tabs.
   Case tools hold patient details: tours only point at them, never fill, save, open or clear a case. */
window.HOWTO = {
  prefix: 'dsm:v1:',
  restore: ['last', 'recentPages', 'teachPrefs', 'dxFilter'],   // tours open Chapter 1, the Disorder library and Teaching mode; put the reader's own place and choices back afterwards
  quick: ['around', 'chapters', 'review', 'library', 'display', 'backup'],
  topics: [
    {
      id: 'chapters', title: 'Study a chapter', summary: 'Study guide, high yield, cards and questions',
      body: [
        'Tap **Chapters** and pick one. Each chapter has a row of tabs at the top:',
        { list: ['**Study guide**: the whole chapter, explained.', '**High yield**: the must-know facts, with a PDF you can print.', '**Criteria**, **Differential** and **Specifiers & course**: flashcards.', '**Board questions** and **Vignettes**: practice questions with explanations.'] },
        'Slide the row sideways to see all the tabs. In the study guide, **Jump to a section** takes you straight to one part, and dotted words show their definition when you tap them.',
        'Select a sentence to highlight it, or tap the pencil beside a section title to add a note.'
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar [data-tab="chapters"]', { sel: ['#sidenav .nav-chapters'], title: 'Pick a chapter', text: 'All the chapters are listed in the menu. Click one to open it.' }], title: 'Pick a chapter', text: 'All 26 chapters are here, in the order of the DSM-5-TR, with your progress in each one.' },
        { quick: true, at: '#/c/ch01/guide', target: '.ch-head', title: 'Everything for one chapter', text: 'The tabs under the title hold the study guide, high yield, cards and board questions. Slide them sideways for more.' },
        { at: '#/c/ch01/guide', target: ['.toc-mobile summary', '.toc-mobile', '.toc'], title: 'Jump to a section', text: 'Go straight to the part you need instead of scrolling.' },
        { at: '#/c/ch01/high-yield', target: '.modes .is-active', title: 'High yield', text: 'The must-know facts of the chapter. You can also save them as a PDF from this page.' }
      ]
    },
    {
      id: 'listen', title: 'Listen to a chapter', summary: 'Hear study guides and high-yield pages',
      body: [
        'Tap **Listen** at the top of any study guide or high-yield page. A small player opens at the bottom, and keeps going while you look at other pages.',
        'In the player you can pause, go back a little, or skip to the next section. Tap the section name to choose another section. Tables and charts are not read out; the voice tells you to look at the screen.',
        'To change the voice or speed, tap **Voice** in the player, or open the menu and tap **Read-aloud voice**. **Device voice** works offline. **Isabella** sounds more natural but needs internet, about 0.5 MB for each section.',
        { note: 'Isabella is ready for Chapter 8 only for now. Everywhere else, the device voice reads instead.' }
      ],
      tour: [
        { optional: true, at: '#/c/ch08/guide', target: '.listen-btn', title: 'Listen to the chapter', text: 'Reads this study guide aloud, section by section. High-yield pages have the same button.' }
      ]
    },
    {
      id: 'review', title: 'Review with flashcards', summary: 'A few cards a day, spaced for you',
      body: [
        'Tap **Review** for today’s cards. Cards that are due come first, then new ones.',
        { steps: ['Read the question and answer it in your head.', 'If you like, say how sure you are: **Guess**, **Unsure** or **Sure**.', 'Tap the card, or **Flip card**, to see the answer.', 'Rate yourself honestly: **Again**, **Hard**, **Good** or **Easy**.'] },
        '**Again** brings the card back in a few cards. The others push it further into the future. You can change how many new cards you get each day at the top of the page.',
        'Short on time? **Today’s 10 minutes** on Home has due cards, board questions and a time-rule drill.'
      ],
      tour: [
        { quick: true, at: '#/review', target: ['#fc', '#flip'], title: 'Today’s cards', text: 'Answer in your head first, then check.', act: 'Tap the card to flip it.', try: true },
        { quick: true, at: '#/review', target: ['.rate', '#fc'], title: 'Rate how well you knew it', text: 'Again brings the card back soon. Good and Easy save it for later, so you spend time on what you don’t know yet.' },
        { at: '#/review', target: '#rv-new', title: 'Set your pace', text: 'Choose how many new cards you get each day.' },
        { home: true, target: 'main a[href="#/today"]', title: 'Only ten minutes?', text: 'This gives you a short set: due cards, board questions and a time-rule drill.' }
      ]
    },
    {
      id: 'library', title: 'Look up a diagnosis', summary: 'Criteria in brief, codes, time rules and look-alikes',
      body: [
        'Tap **Library** to look things up instead of studying in order. The **Disorder library** has a page for each diagnosis: its code, the criteria in brief, time rules, specifiers and differential.',
        { list: ['**Diagnostic helpers**: answer a few questions to tell look-alike diagnoses apart.', '**Start from the complaint**: pick what the patient presents with and see what to consider.', '**Compare disorders**: two or three diagnoses side by side.', '**Time criteria**, **ICD-10-CM codes** and **Mnemonics**: quick lookups.'] },
        { note: 'The criteria here are in brief. Check the DSM-5-TR itself before you make a diagnosis. Anything from outside the manual is boxed and labeled.' }
      ],
      tour: [
        { quick: true, at: '#/library', target: 'main a[href="#/dx"]', title: 'Look up a diagnosis', text: 'Each one has its code, criteria in brief, time rules and differential.' },
        { at: '#/dx', target: '#dq', title: 'Find it fast', text: 'Type a name, a code or a feature to shorten the list.' },
        { at: '#/library', target: 'main a[href="#/helpers"]', title: 'Which disorder is it?', text: 'Step-by-step questions that tell look-alike diagnoses apart, with the reasoning shown.' },
        { at: '#/library', target: 'main a[href="#/compare"]', title: 'Compare disorders', text: 'Put two or three diagnoses side by side.' }
      ]
    },
    {
      id: 'exam', title: 'Practice for boards', summary: 'Timed exams, your mistakes and weak spots',
      body: [
        'Open **Board-style exam** from Home or the menu and choose your chapters. Timed exams give you 90 seconds per question.',
        'Questions you miss are collected under **Mistakes**. **My progress** shows your weak spots by chapter and topic.'
      ],
      tour: [
        { at: '#/exam', target: 'main h1', title: 'Build your exam', text: 'Choose your chapters, then set the other options below them.' },
        { at: '#/mistakes', target: 'main h1', title: 'Your mistakes', text: 'Questions you miss are kept here until you are ready to try them again.' },
        { at: '#/progress', target: 'main h1', title: 'Find your weak spots', text: 'See how you are doing by chapter and topic, so you know what to study next.' }
      ]
    },
    {
      id: 'case', title: 'Prepare a case', summary: 'Assessments, rating scales and a presentation',
      body: [
        'Open **Library**, then **Case tools**. It has a substance use assessment, a schizophrenia assessment, rating scales and a **Case presentation builder**. They share one case, so what you find in one goes into the presentation.',
        'The case stays on this device. **Save case file** keeps a copy, and **Clear the case** starts over.',
        { note: 'Use de-identified details only. Never type a name, initials or hospital number.' }
      ],
      tour: [
        { at: '#/assess', target: 'main a[href="#/assess/substance"]', title: 'Assess step by step', text: 'Each tool walks you through the criteria. Use de-identified details only.' },
        { at: '#/assess', target: 'main a[href="#/assess/case"]', title: 'Build the presentation', text: 'Your findings from the other tools are carried into the case presentation here.' }
      ]
    },
    {
      id: 'teach', title: 'Teach with it', summary: 'Slides, teaching mode and summaries',
      body: ['**Present**, near the top of every study guide, turns the chapter into slides. Choose the length and the parts to include on the first slide. You can also save it there as a PowerPoint file.', '**Teaching mode**, in the menu under For educators, shows high-yield points, cards and questions full screen for a group. It does not change anyone’s review schedule or mistakes.', 'Every chapter’s high-yield page can be saved as a PDF. **All high-yield (PDF)** in the same part of the menu covers several chapters in one file.'],
      tour: [{ at: '#/c/ch01/guide', target: '.g-tools a[href$="/present"]', title: 'Present a chapter', text: 'Turns this chapter into slides. Choose Short, Standard or Full on the first slide.' },
        { at: '#/teach', target: 'main h1', title: 'Teaching mode', text: 'Choose the chapters and what to include, then present it on a big screen.' }]
    }
  ]
};
