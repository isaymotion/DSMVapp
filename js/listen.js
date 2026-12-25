/* Read aloud for study guides and high-yield pages. This file only turns this app's content into plain text;
   the player itself is the shared one at https://isaymotion.github.io/isabella-voice/voice.js (same for every app).
   Isabella's clips for this app live in their own repo, isabella-voice-dsm.
   After changing guide or high-yield wording (or tidy() below), re-record those sections with the isabella-voice
   repo's tools/extract_dsm.py and tools/make_audio.py. Until then the app reads a changed section with the
   device voice, so listeners never hear old text. */
(function () {
  'use strict';
  var SP = window.SP, A = SP && SP._app;
  if (!A) return;
  var BOX = { pearl: 'Clinical pearl', exam: 'Exam tip', caution: 'Watch for', analogy: 'Think of it this way', mnemonic: 'Memory hook', key: 'Take-home point', culture: 'Culture check', tr: 'New in DSM-5-TR' };

  /* ---------- DSM wording a voice would trip over: page references, ICD-10-CM codes, symbols, short units ---------- */
  var CODE = '(?:[A-Z]\\d\\d\\.[0-9A-Zx]{1,5}|[FGNRTZ]\\d\\d|B20|F1x(?:\\.[0-9x]{1,3})?)(?![0-9A-Za-z])';
  function sayCode(c) {   // F31.81 → "F 31 point 8 1"; F06.1 → "F 0 6 point 1"
    var p = c.split('.'), n = p[0].slice(1);
    return p[0][0] + ' ' + (/^0|x/.test(n) ? n.split('').join(' ') : n).toUpperCase() + (p[1] ? ' point ' + p[1].toUpperCase().split('').join(' ') : '');
  }
  var UNITS = { mo: 'month', wk: 'week', yr: 'year', y: 'year', d: 'day', h: 'hour', min: 'minute', s: 'second', km: 'kilometer', kg: 'kilogram', g: 'gram', lb: 'pound', cm: 'centimeter' };
  var PAGES = '\\bpp?\\.\\s?\\d+(?:[–-]\\d+)?(?:(?:,? and |, )\\d+(?:[–-]\\d+)?)*';
  function tidy(s) {
    s = A.plain(s)
      .replace(new RegExp('\\s*DSM check: ' + PAGES + '\\.?', 'g'), '')
      .replace(/\([^()]*\)/g, function (m) {   // "(p. 142)" goes; "(p. 123; app guidance)" keeps its words
        if (!/\bpp?\.\s?\d/.test(m)) return m;
        m = m.slice(1, -1).replace(new RegExp('[,;:]?\\s*' + PAGES, 'g'), '').replace(/^[\s,;:]+|[\s,;:]+$/g, '');
        return m ? '(' + m + ')' : '';
      })
      .replace(/\bpp\.\s?(?=\d)/g, 'pages ').replace(/\bp\.\s?(?=\d)/g, 'page ').replace(/\bChs? (?=\d)/g, 'Chapter ')
      .replace(new RegExp('(' + CODE + ')\\s*[–-]\\s*(?=' + CODE + ')', 'g'), '$1 to ')
      .replace(new RegExp('(' + CODE + ')\\s*/\\s*(?=' + CODE + ')', 'g'), '$1 or ')
      .replace(new RegExp('\\b' + CODE, 'g'), sayCode).replace(/\b([A-E])(\d\d)\b/g, '$1 $2').replace(/\bx(\d+)\b/g, 'X $1').replace(/\bX([AD])\/XD\b/g, 'X $1 or X D').replace(/\bD\/S\b/g, 'D or S').replace(/\bXD\b/g, 'X D')
      .replace(/www\.psychiatry\.org\/dsm5/g, 'the psychiatry.org website').replace(/\bFY(?=20\d\d)/g, 'fiscal year ')
      .replace(/(\s*[/,]?\s*)(^|[^\d\w])\.([0-9x]{2,3})\b/g, function (m, sep, b, d) { return (/[/,]/.test(sep + b) ? ', ' : ' ') + 'point ' + d.toUpperCase().split('').join(' '); })
      .replace(/DSM-IV-TR/g, 'DSM-4-TR').replace(/-(?=(?:TR|CM)\b)/g, ' ').replace(/DSM-IV\b/g, 'DSM-4').replace(/DSM-III\b/g, 'DSM-3').replace(/\b(Section|[Bb]ipolar|[Tt]ype) I\b/g, '$1 1').replace(/\b(Rome |Schedule |Axis |SNAP-)IV\b/g, '$14').replace(/\b(Schedule|Axis) V\b/g, '$1 5').replace(/\bIII\b/g, '3').replace(/\bII\b/g, '2')
      .replace(/₂/g, '2').replace(/\bpCO2/g, 'p CO2').replace(/\bSpO2/g, 'oxygen saturation')
      .replace(/(\d)%\s*[–-]\s*(?=\d)/g, '$1 to ').replace(/(\d+(?:\.\d+)?):1\b/g, '$1 to 1').replace(/(\d)\/(?=\d)/g, '$1 over ')
      .replace(/(\d)½/g, '$1 and a half').replace(/½/g, 'half').replace(/¾/g, 'three quarters')
      .replace(/kg\/m²/g, 'kilograms per square meter').replace(/\bmg\/dL/g, 'milligrams per deciliter').replace(/\bmmHg\b/g, 'millimeters of mercury').replace(/\bpg\/mL/g, 'picograms per milliliter').replace(/\bng\/mL/g, 'nanograms per milliliter').replace(/\bmmol\/L/g, 'millimoles per liter').replace(/\bkm\/h\b/g, 'kilometers an hour').replace(/\bevents\/h\b/g, 'events an hour')
      .replace(/\bm²/g, 'meters squared').replace(/ε/g, 'epsilon ')
      .replace(/ ?°F/g, ' degrees Fahrenheit').replace(/ ?°C/g, ' degrees Celsius').replace(/ Hz\b/g, ' hertz')
      .replace(/(^|[^\d.–-])1 SD\b/g, '$11 standard deviation').replace(/\bSDs?\b(?= (?:below|above|of|or)|[.,;)]|$)/g, 'standard deviations')
      .replace(/(\d|half) (mo|wk|yr|y|d|h|min|s|km|kg|g|lb|cm)\b(?!\/)/g, function (m, n, u, at, all) { return n + ' ' + UNITS[u] + (n === '1' && !/[\d.–-]$/.test(all.slice(0, at)) ? '' : 's'); })
      .replace(/\b(weekly|daily) × /g, '$1 for ').replace(/(\d) × (?=\d)/g, '$1 times ').replace(/(\d)×/g, '$1 times').replace(/×(?=\d)/g, 'times ').replace(/\s*÷\s*/g, ' divided by ').replace(/−\s*(?=\d)/g, 'minus ')
      .replace(/\/(week|month|day|hour|year|night)\b/g, ' a $1')
      .replace(/[~≈]\s*/g, 'about ').replace(/\s*<\s*/g, ' less than ').replace(/\s*>\s*/g, ' more than ')
      .replace(/(deficit|interest|pain|depersonalization)\/(?=hyperactivity|arousal|penetration|derealization)/gi, '$1 ').replace(/(substance|medication)\/(?=medication|substance)/gi, '$1 or ')
      .replace(/\s+\/\s+/g, ' or ').replace(/([A-Za-z]{2}\d?)\/(?=[A-Z][A-Za-z])|([A-Z]{2})\/(?=[a-z]{2})/g, '$1$2 or ').replace(/(\d)\+(?!\d)/g, '$1 or more').replace(/\+\s?(?=[A-Za-z0-9])/g, ' plus ').replace(/\s*…\s*/g, ' ').replace(/[[\]]/g, '')
      .replace(/\b(mild|months|[A-Z]\d?)–(?=moderate|years|[A-Z][\dIVX]*\b)/g, '$1 to ').replace(/([a-z])–(?=[A-Za-z])/g, '$1 ')
      .replace(/\b([A-Z])-(?=[A-Z]\b)/g, '$1, ').replace(/\s*·\s*/g, '; ').replace(/^\s*→\s*/, 'Leads to ').replace(/\s*→\s*/g, ': ')
      .replace(/\s+/g, ' ').replace(/ ([,.;:!?)])/g, '$1').replace(/\( /g, '(').replace(/([(:.]) ?[,;] /g, '$1 ').replace(/[;,]$/, '.');
    return s.trim();
  }
  function dot(s) { s = tidy(s); return !s || /[.!?:…][”’\"')]*$/.test(s) ? s : s + '.'; }
  function label(l) { return /^[A-Z]\d?$/.test(l) ? 'Criterion ' + l : /^[A-Z][–-][A-Z]$/.test(l) ? 'Criteria ' + l : l; }
  function blockItems(b) {
    var out = [], add = function (s) { s = dot(s); if (s) out.push(s); }, title = function () { if (b.title) add(b.title); };
    switch (b.type) {
      case 'p': case 'h': add(b.text); break;
      case 'list': title(); b.items.forEach(add); break;
      case 'defs': title(); b.items.forEach(function (d) { add(d[0] + ': ' + d[1]); }); break;
      case 'callout': add(b.title || BOX[b.kind]); add(b.text); break;
      case 'update':
        if (b.kind === 'tr') { add('Changed from DSM-5 to DSM-5-TR'); title(); add(b.text); break; }
        add('Post-publication update' + (b.year ? ', ' + b.year : '') + '. This is not from the 2022 manual'); title(); add(b.text); add('Confirm against the current DSM and ICD-10-CM updates'); break;
      case 'criteria':
        title();
        if (b.code && new RegExp('^' + CODE + '$').test(b.code)) add('Code ' + b.code);
        b.items.forEach(function (it) {
          if (typeof it === 'string') return add(it);
          add((it[0] ? label(it[0]) + ': ' : '') + it[1]); (it[2] || []).forEach(add); if (it[3]) add(it[3]);
        });
        if (b.specifiers && b.specifiers.length) { add('Specifiers'); b.specifiers.forEach(function (x) { add(x[0] + ': ' + x[1]); }); }
        if (b.note) add(b.note);
        break;
      case 'steps': case 'flow': title(); (b.items || b.steps).forEach(function (s) { add(dot(s[0]) + ' ' + (s[1] || '')); }); if (b.note) add(b.note); break;
      case 'compare': title(); b.items.forEach(function (it) { add(it.title); it.points.forEach(add); }); if (b.note) add(b.note); break;
      case 'case': title(); add(b.text); if (b.point) add('Teaching point: ' + b.point); break;
      case 'table': add('There is a table here to read on the screen' + (b.caption ? ': ' + b.caption : '')); break;
      case 'timeline': case 'ladder': add('There is a chart here to look at on the screen' + (b.title ? ': ' + b.title : '')); break;
    }
    return out;
  }
  function track(ch, kind) {
    var t;
    if (kind === 'guide') {
      t = { key: ch.id + '/guide', title: 'Chapter ' + ch.number + ' study guide', sections: [{ id: 'intro', title: 'Introduction', items: [dot('Chapter ' + ch.number + ': ' + ch.title), dot(ch.guide.intro)].concat(ch.guide.objectives ? ['By the end of this chapter you should be able to:'].concat(ch.guide.objectives.map(dot)) : []) }] };
      ch.guide.parts.forEach(function (p) { p.sections.forEach(function (s) { t.sections.push({ id: s.id, title: A.plain(s.title), items: s.blocks.reduce(function (a, b) { return a.concat(blockItems(b)); }, []) }); }); });
    } else {
      t = { key: ch.id + '/high-yield', title: 'Chapter ' + ch.number + ' high yield', sections: ch.highYield.map(function (h) { return { id: h.id, title: A.plain(h.topic), items: h.items.map(dot) }; }) };
    }
    return t;
  }
  /* The player is loaded from here, not from index.html, so a slow or missing player never holds up the app.
     Offline on a first visit it never arrives, and nothing below runs. */
  if (window.IsabellaVoice) return start(window.IsabellaVoice);
  var tag = document.createElement('script');
  tag.src = 'https://isaymotion.github.io/isabella-voice/voice.js';
  tag.onload = function () { if (window.IsabellaVoice) start(window.IsabellaVoice); };
  document.head.appendChild(tag);

  function start(V) {
  var cur = {};
  A.voiceTrack = track;   // for the recording tools, which wait for it: set only once the player is in
  V.init({ app: 'dsm', get: A.store.get, set: A.store.set, tabbar: '.tabbar', audioBase: 'https://isaymotion.github.io/isabella-voice-dsm/' });
  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.600 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/></svg>';
  function btnLabel(key) { return cur.key !== key ? 'Listen' : cur.playing ? 'Pause' : 'Resume'; }
  A.listenBtn = function (ch, kind) {
    var key = ch.id + '/' + kind;
    return '<button type="button" class="btn listen-btn" data-listen="' + key + '">' + ICON + '<span>' + btnLabel(key) + '</span></button>';
  };
  document.addEventListener('isabellavoice', function (e) {
    cur = e.detail;
    document.querySelectorAll('.listen-btn').forEach(function (b) { var l = btnLabel(b.getAttribute('data-listen')), s = b.querySelector('span'); if (s.textContent !== l) s.textContent = l; });
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.listen-btn');
    if (b) { var k = b.getAttribute('data-listen').split('/'); V.toggle(track(A.chapter(k[0]), k[1])); }
    if (e.target.closest('[data-more="voice"]')) setTimeout(V.settings, 0);
  });
  /* The page and the menu may have been drawn before the player arrived. If not, the app adds both itself,
     and A.chapter() must not be called yet: it would keep an empty copy of every chapter. */
  if (!A.ready) return;
  A.buildNav();
  var m = /^#\/c\/([^\/]+)\/(guide|high-yield)/.exec(location.hash), ch = m && A.chapter(m[1]), at = null;
  if (ch) ({ guide: ['.g-tools [data-listen]', '.g-tools a'], 'high-yield': ['.hy-tools [data-listen]', '#hy-teach'] })[m[2]].forEach(function (q) { at = at || document.querySelector('main ' + q); });
  if (at && !document.querySelector('main .listen-btn')) { if (at.hasAttribute('data-listen')) at.outerHTML = A.listenBtn(ch, m[2]); else at.insertAdjacentHTML('afterend', A.listenBtn(ch, m[2])); }
  }
})();
