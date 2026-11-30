/* =====================================================================
   HORMONES EN CLAIR — Questionnaire « Quel est mon profil hormonal ? »
   Version tout-en-un : questions + prénom/email + résultat sur la même page.

   Ne pas modifier ici : les réglages se font dans le petit code collé
   dans Systeme.io (window.HEC_CONFIG). Voir GUIDE-INSTALLATION.md.
   ===================================================================== */
(function () {
  'use strict';

  var CONFIG = Object.assign({
    webhookUrl: '',            // adresse Make / Zapier qui envoie le contact vers Systeme.io
    ctaUrl: '',                // page de rendez-vous (appel découverte)
    ctaText: 'Réserver mon appel découverte',
    instagramUrl: '',
    numeroPrevention: '3114',
    numeroUrgence: '15'
  }, window.HEC_CONFIG || {});

  /* ---------------- Polices et styles ---------------- */
  function injectHead() {
    if (document.getElementById('hec-style')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600&family=Fraunces:opsz,wght@9..144,600&display=swap';
    document.head.appendChild(l);
    var s = document.createElement('style');
    s.id = 'hec-style';
    s.textContent = [
      '.hec{--creme:#F6F0E6;--sauge:#8FA68E;--sp:#3F5A4A;--terra:#C4704F;--tp:#A0502F;--sable:#E8D9C4;--sc:#F1E7D9;--brume:#DCE5DA;--encre:#5F6F63;box-sizing:border-box;position:relative;overflow:hidden;max-width:680px;margin:0 auto;padding:40px 24px 32px;background:var(--creme);color:var(--sp);font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:16px;line-height:1.55;text-align:left;border-radius:16px}',
      '.hec *,.hec *::before,.hec *::after{box-sizing:border-box}',
      '.hec .deco{position:absolute;pointer-events:none;border-radius:50%}',
      '.hec .d1{width:180px;height:180px;background:var(--brume);top:-90px;right:-60px}',
      '.hec .d2{width:44px;height:44px;background:var(--terra);top:28px;right:34px}',
      '.hec .inner{position:relative}',
      '.hec .brand{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:18px;line-height:1.1;margin:0 0 28px;color:var(--sp)}',
      '.hec .brand small{display:block;font-family:"DM Sans",sans-serif;font-weight:400;font-size:12px;color:var(--encre);margin-top:4px}',
      '.hec h1,.hec h2,.hec h3{font-family:Fraunces,Georgia,serif;font-weight:600;color:var(--sp);margin:0 0 16px;letter-spacing:-.01em}',
      '.hec h1{font-size:clamp(28px,6.5vw,42px);line-height:1.12}',
      '.hec h2{font-size:clamp(21px,5vw,27px);line-height:1.22}',
      '.hec h3{font-size:clamp(20px,4.6vw,24px);line-height:1.25;margin-top:30px}',
      '.hec p{margin:0 0 14px}',
      '.hec .accent{color:var(--tp)}',
      '.hec .lead{font-size:18px}',
      '.hec .muted{color:var(--encre);font-size:14px}',
      '.hec .label{display:inline-block;font-weight:600;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--encre);margin-bottom:10px}',
      '.hec .box{background:var(--sable);border-radius:16px;padding:16px 18px;margin:16px 0}',
      '.hec .box p:last-child{margin:0}',
      '.hec .alert{background:var(--sable);border-left:6px solid var(--tp);border-radius:16px;padding:18px 20px;margin:0 0 16px}',
      '.hec .alert strong{color:var(--tp)}',
      '.hec .progress{height:8px;background:var(--brume);border-radius:99px;margin:0 0 8px;overflow:hidden}',
      '.hec .progress span{display:block;height:100%;background:var(--sauge);border-radius:99px;transition:width .3s ease}',
      '.hec .meta{display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:var(--encre);margin-bottom:22px;letter-spacing:.04em;text-transform:uppercase}',
      '.hec fieldset{border:0;margin:0;padding:0;min-width:0}',
      '.hec legend{padding:0;margin:0 0 6px;width:100%}',
      '.hec .hint{font-size:14px;color:var(--encre);margin:0 0 18px}',
      '.hec .options{display:grid;gap:10px;margin:0 0 24px}',
      '.hec .opt{position:relative;display:flex;align-items:flex-start;gap:12px;background:var(--sc);border:2px solid transparent;border-radius:16px;padding:14px 16px;cursor:pointer;transition:background .15s,border-color .15s;font-size:16px;line-height:1.4;color:var(--sp);margin:0}',
      '.hec .opt:hover{background:var(--sable)}',
      '.hec .opt input{position:absolute;opacity:0;width:1px;height:1px;margin:0}',
      '.hec .opt .mark{flex:0 0 22px;width:22px;height:22px;margin-top:1px;border:2px solid var(--sp);border-radius:50%;background:var(--creme);display:flex;align-items:center;justify-content:center}',
      '.hec .opt.multi .mark{border-radius:7px}',
      '.hec .opt input:checked+.mark{background:var(--sp)}',
      '.hec .opt input:checked+.mark::after{content:"";width:8px;height:8px;border-radius:50%;background:var(--creme)}',
      '.hec .opt.multi input:checked+.mark::after{width:10px;height:6px;border-radius:0;background:none;border-left:2px solid var(--creme);border-bottom:2px solid var(--creme);transform:rotate(-45deg) translate(1px,-1px)}',
      '.hec .opt.on{background:var(--brume);border-color:var(--sp)}',
      '.hec .opt:has(input:focus-visible){outline:3px solid var(--tp);outline-offset:2px}',
      '.hec .field{display:block;margin:0 0 16px}',
      '.hec .field span{display:block;font-weight:600;font-size:14px;margin-bottom:6px}',
      '.hec .field input{width:100%;min-height:50px;padding:12px 16px;border:2px solid var(--sable);border-radius:16px;background:var(--sc);color:var(--sp);font:16px "DM Sans",sans-serif}',
      '.hec .field input:focus{outline:none;border-color:var(--sp)}',
      '.hec .nav{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}',
      '.hec .btn{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:12px 28px;border:0;border-radius:999px;background:var(--tp);color:var(--creme)!important;font:600 16px/1.2 "DM Sans",sans-serif;cursor:pointer;text-decoration:none!important;transition:transform .15s,opacity .15s}',
      '.hec .btn:hover{transform:translateY(-1px)}',
      '.hec .btn:focus-visible,.hec .link:focus-visible{outline:3px solid var(--sp);outline-offset:3px}',
      '.hec .btn[disabled]{opacity:.45;cursor:not-allowed;transform:none}',
      '.hec .link{appearance:none;background:none;border:0;padding:8px 4px;font:600 15px "DM Sans",sans-serif;color:var(--sp);text-decoration:underline;text-underline-offset:3px;cursor:pointer}',
      '.hec .err{color:var(--tp);font-weight:600;font-size:14px;margin:0 0 14px;min-height:1px}',
      '.hec .chip{display:inline-block;background:var(--brume);font-weight:600;font-size:14px;padding:6px 14px;border-radius:999px;margin-bottom:14px}',
      '.hec .card{background:var(--brume);border-radius:16px;padding:16px}',
      '.hec ol.gestes{list-style:none;margin:0;padding:0;display:grid;gap:12px}',
      '.hec ol.gestes li{display:flex;gap:12px;background:var(--sc);border-radius:16px;padding:14px 16px}',
      '.hec ol.gestes li b{flex:0 0 32px;height:32px;border-radius:50%;background:var(--tp);color:var(--creme);text-align:center;line-height:32px}',
      '.hec .cta{margin-top:30px;background:var(--sc);border-radius:16px;padding:22px 20px;text-align:center}',
      '.hec .cta h3{margin-top:0}',
      '.hec .footnote{margin-top:28px;padding-top:16px;border-top:2px solid var(--sable);font-size:13px;color:var(--encre)}',
      '@media (max-width:480px){.hec{padding:32px 16px 24px;border-radius:0}.hec .nav .btn,.hec .cta .btn{flex:1 1 auto;width:100%}}',
      '@media (prefers-reduced-motion:reduce){.hec *{transition:none!important}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ---------------- Questions (document « Quel est mon profil hormonal ? ») ---------------- */
  var SAFETY = {
    id: 'S0', multi: true, exclusive: 'F',
    title: 'Avant de commencer, as-tu vécu l’un de ces signes récemment ?',
    hint: 'Plusieurs réponses possibles. C’est une simple vérification de sécurité.',
    options: [
      ['A', 'Saignements après 12 mois sans règles'],
      ['B', 'Règles très abondantes (changer de protection toutes les heures) ou saignements entre les règles'],
      ['C', 'Perte de poids importante sans explication'],
      ['D', 'Douleur dans la poitrine, palpitations ou essoufflement inhabituels'],
      ['E', 'Idées noires ou sentiment de ne plus en pouvoir'],
      ['F', 'Aucun de ces signes']]
  };
  var SECTIONS = { 1: 'Ta situation', 2: 'Ton corps', 3: 'Ton quotidien' };
  var QUESTIONS = [
    { id: 'Q1', section: 1, title: 'Quel âge as-tu ?', options: [['A', 'Moins de 30 ans'], ['B', '30 à 34 ans'], ['C', '35 à 39 ans'], ['D', '40 à 44 ans'], ['E', '45 à 49 ans'], ['F', '50 à 54 ans'], ['G', '55 ans et plus']] },
    { id: 'Q2', section: 1, title: 'Comment sont tes règles ?', options: [
      ['A', 'Régulières (tous les 21 à 35 jours)'],
      ['B', 'Irrégulières depuis toujours (cycles de plus de 35 jours ou moins de 8 règles par an)'],
      ['C', 'Elles ont changé ces 1 à 2 dernières années (plus courtes, plus longues, plus abondantes, sautées)'],
      ['D', 'Absentes depuis 12 mois ou plus'],
      ['E', 'Je n’en ai pas ou je ne peux pas les interpréter (contraception hormonale, stérilet hormonal, opération)'],
      ['F', 'Je suis enceinte, j’allaite ou je viens d’accoucher']] },
    { id: 'Q3', section: 1, multi: true, exclusive: 'E', title: 'Un diagnostic t’a-t-il déjà été donné ?', options: [['A', 'SOPK (syndrome des ovaires polykystiques)'], ['B', 'Un problème de thyroïde'], ['C', 'Un diabète ou un prédiabète'], ['D', 'Une endométriose'], ['E', 'Aucun']] },
    { id: 'Q4', section: 2, multi: true, exclusive: 'H', title: 'Quels signes reconnais-tu ?', options: [['A', 'Bouffées de chaleur ou sueurs nocturnes'], ['B', 'Sécheresse vaginale'], ['C', 'Acné ou peau grasse'], ['D', 'Poils plus nombreux ou plus foncés (menton, ventre)'], ['E', 'Chute de cheveux'], ['F', 'Syndrome prémenstruel marqué'], ['G', 'Seins douloureux avant les règles'], ['H', 'Aucun de ces signes']] },
    { id: 'Q5', section: 2, title: 'Et ton poids ?', options: [['A', 'Stable'], ['B', 'Prise récente, surtout au ventre'], ['C', 'Prise ancienne, difficile à perdre malgré mes efforts']] },
    { id: 'Q6', section: 2, title: 'Les fringales de sucre ?', options: [['A', 'Rarement'], ['B', 'Souvent, surtout l’après-midi ou le soir']] },
    { id: 'Q7', section: 2, multi: true, exclusive: 'D', title: 'Ton sommeil ?', options: [['A', 'Je m’endors difficilement'], ['B', 'Je me réveille vers 3 ou 4 h'], ['C', 'Je me réveille en sueur'], ['D', 'Plutôt bon']] },
    { id: 'Q8', section: 3, title: 'Ton énergie ?', options: [['A', 'Coup de barre en milieu d’après-midi'], ['B', 'Fatigue constante'], ['C', 'Plutôt bonne']] },
    { id: 'Q9', section: 3, multi: true, exclusive: 'D', title: 'Ton humeur ?', options: [['A', 'Irritabilité'], ['B', 'Anxiété'], ['C', 'Moral en baisse'], ['D', 'Plutôt stable']] },
    { id: 'Q10', section: 3, multi: true, exclusive: 'C', title: 'Ta digestion ?', options: [['A', 'Ballonnements'], ['B', 'Constipation'], ['C', 'Plutôt tranquille']] },
    { id: 'Q11', section: 3, title: 'Ton petit-déjeuner habituel ?', options: [['A', 'Sucré (céréales, tartines, jus, viennoiserie)'], ['B', 'Salé ou riche en protéines (œufs, fromage blanc, jambon)'], ['C', 'Café seul ou rien']] },
    { id: 'Q12', section: 3, title: 'Ce que tu veux améliorer en premier ?', options: [['A', 'Mon énergie'], ['B', 'Mon sommeil'], ['C', 'Mon poids'], ['D', 'Mes cycles'], ['E', 'Mes bouffées de chaleur'], ['F', 'Comprendre ce qui m’arrive']] }
  ];

  /* ---------------- Textes des résultats (section 4 du document) ---------------- */
  var RESULTS = {
    perimenopause: { name: 'Profil périménopause', short: 'la périménopause',
      quote: 'Ton corps n’est pas en panne : il traverse une période de transition.',
      text: 'Avant la ménopause, les hormones ne baissent pas d’un coup : elles fluctuent, parfois fortement, pendant plusieurs années. C’est ce qui explique des règles qui changent, un sommeil plus léger, une humeur plus fragile ou des bouffées. Ce n’est ni dans ta tête, ni un manque de volonté.',
      gestes: ['Mets 25 à 30 g de protéines au petit-déjeuner (œufs, skyr, fromage blanc, tofu, jambon) pour stabiliser l’énergie.',
        'Arrête le café après 14 h et limite l’alcool le soir : tous deux perturbent le sommeil et les bouffées.',
        'Marche 10 minutes après le déjeuner, un geste simple pour l’énergie et la glycémie.'] },
    menopause: { name: 'Profil ménopause', short: 'la ménopause',
      quote: 'Ton corps a trouvé un nouvel équilibre hormonal, et tu peux l’accompagner.',
      text: 'Après la ménopause, les œstrogènes restent durablement bas. Cela influence les os, les muscles, le sommeil, la sécheresse des muqueuses et la façon dont le corps stocke la graisse, surtout au ventre. Des solutions existent, dont certaines relèvent d’un avis médical : parles-en avec ton médecin ou ta sage-femme.',
      gestes: ['Mets des protéines à chaque repas pour protéger tes muscles.',
        'Pense calcium au quotidien : produits laitiers, sardines, amandes, légumes verts, eaux riches en calcium.',
        'Fais 2 séances de renforcement musculaire par semaine, même courtes, avec des charges légères.'] },
    sopk: { name: 'Profil SOPK', short: 'un SOPK',
      quote: 'Ce n’est pas ta faute : ton métabolisme a ses propres règles, et on peut les apprivoiser.',
      text: 'Dans le SOPK, l’ovulation est irrégulière et l’insuline est souvent plus difficile à réguler, ce qui peut favoriser fringales, prise de poids, acné et cycles longs. L’alimentation et l’activité physique sont des leviers majeurs, en complément du suivi médical. Si ton SOPK n’est pas diagnostiqué, parles-en à ton médecin ou à ta gynécologue.',
      gestes: ['Remplace le petit-déjeuner sucré par un petit-déjeuner salé ou riche en protéines.',
        'Commence le repas par les légumes ou les crudités, puis les protéines, et garde le pain ou les féculents pour la fin.',
        'Marche 10 minutes après le repas le plus copieux de la journée.'] },
    contexte: { name: 'Contexte à explorer', short: '',
      quote: 'Ton profil ne rentre pas dans une case, et c’est normal : on regarde plus finement.',
      text: 'Tes réponses ne dessinent pas un profil net, ou ta situation (grossesse, allaitement, contraception hormonale, absence de règles) rend l’analyse trop incertaine par questionnaire. Un échange avec un professionnel de santé sera plus utile qu’une étiquette.',
      gestes: ['Note pendant 2 semaines tes règles, ton sommeil, ton énergie et ton humeur : ce journal aide beaucoup en consultation.',
        'Construis tes repas avec une source de protéines, des légumes et un féculent.',
        'Prends rendez-vous avec ton médecin si un symptôme t’inquiète ou dure.'] }
  };
  var PRIORITIES = { A: 'ton énergie', B: 'ton sommeil', C: 'ton poids', D: 'tes cycles', E: 'tes bouffées de chaleur', F: 'comprendre ce qui t’arrive' };

  /* ---------------- Score (section 3 du document) ---------------- */
  function has(a, id, l) { var v = a[id]; return Array.isArray(v) ? v.indexOf(l) !== -1 : v === l; }

  function computeScores(a) {
    var s = { perimenopause: 0, menopause: 0, sopk: 0 };
    function add(p, m, k) { s.perimenopause += p; s.menopause += m; s.sopk += k; }
    if (has(a, 'Q1', 'A') || has(a, 'Q1', 'B')) add(0, 0, 1);
    if (has(a, 'Q1', 'C')) add(1, 0, 1);
    if (has(a, 'Q1', 'D') || has(a, 'Q1', 'E')) add(2, 0, 0);
    if (has(a, 'Q1', 'F')) add(1, 2, 0);
    if (has(a, 'Q1', 'G')) add(0, 2, 0);
    if (has(a, 'Q2', 'B')) add(0, 0, 4);
    if (has(a, 'Q2', 'C')) add(4, 0, 0);
    if (has(a, 'Q2', 'D')) add(0, 5, 0);
    if (has(a, 'Q3', 'A')) add(0, 0, 5);
    if (has(a, 'Q4', 'A')) add(2, 2, 0);
    if (has(a, 'Q4', 'B')) add(0, 2, 0);
    if (has(a, 'Q4', 'C')) add(0, 0, 2);
    if (has(a, 'Q4', 'D')) add(0, 0, 2);
    if (has(a, 'Q4', 'E')) add(0, 0, 1);
    if (has(a, 'Q4', 'F')) add(1, 0, 0);
    if (has(a, 'Q4', 'G')) add(1, 0, 0);
    if (has(a, 'Q5', 'B')) add(1, 1, 0);
    if (has(a, 'Q5', 'C')) add(0, 0, 1);
    if (has(a, 'Q6', 'B')) add(0, 0, 1);
    if (has(a, 'Q7', 'B')) add(1, 1, 0);
    if (has(a, 'Q7', 'C')) add(1, 1, 0);
    if (has(a, 'Q9', 'A') || has(a, 'Q9', 'B')) add(1, 0, 0);
    return s;
  }

  function computeResult(a) {
    var scores = computeScores(a);
    var order = ['perimenopause', 'menopause', 'sopk'];
    var ranked = order.slice().sort(function (x, y) { return (scores[y] - scores[x]) || (order.indexOf(x) - order.indexOf(y)); });
    var top = ranked[0], second = ranked[1];
    var threshold = has(a, 'Q2', 'E') ? 5 : 6;
    var profile, secondary = '';
    if (has(a, 'Q2', 'F') || scores[top] < threshold) profile = 'contexte';
    else {
      profile = top;
      if (scores[second] > 0 && scores[top] - scores[second] < 2) secondary = second;
    }
    return {
      profile: profile, secondary: secondary, scores: scores,
      medical: has(a, 'Q3', 'B') || has(a, 'Q3', 'C') || has(a, 'Q3', 'D'),
      priority: a.Q12 || '', sweetBreakfast: has(a, 'Q11', 'A'),
      alert: (a.S0 || []).some(function (x) { return x !== 'F'; })
    };
  }

  /* ---------------- Interface ---------------- */
  var root, view, answers = {}, step = -1, alertShown = false, onAlert = false, contact = {};
  var LAST = QUESTIONS.length + 1; // écran prénom + email

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function render(html) {
    view.innerHTML = html;
    var r = root.getBoundingClientRect();
    if (r.top < 0) window.scrollTo({ top: window.pageYOffset + r.top - 16, behavior: 'smooth' });
    var h = view.querySelector('h1,h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  function meta(label, n) {
    var total = QUESTIONS.length, pct = Math.round(n / (total + 1) * 100);
    return '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="meta"><span>' + esc(label) + '</span><span>' + (n > 0 && n <= total ? n + ' / ' + total : '') + '</span></div>';
  }

  function current() { return step === 0 ? SAFETY : QUESTIONS[step - 1]; }
  function answered(q) { var v = answers[q.id]; return q.multi ? !!(v && v.length) : !!v; }

  function renderIntro() {
    render('<span class="label">Questionnaire · 3 minutes</span>' +
      '<h1>Quel est mon <span class="accent">profil hormonal</span> ?</h1>' +
      '<p class="lead">Fatigue, sommeil, cycles, poids… Tu sens que quelque chose a changé ? Périménopause, ménopause, SOPK : réponds à 12 questions simples pour comprendre ce qui se passe dans ton corps, et reçois 3 gestes à mettre en place dès cette semaine.</p>' +
      '<div class="box"><p class="muted">Ce questionnaire est un outil d’auto-évaluation et d’information. Il ne pose pas de diagnostic et ne remplace pas une consultation médicale.</p></div>' +
      '<div class="nav"><button type="button" class="btn" data-act="start">Je commence →</button></div>');
  }

  function renderStep() {
    onAlert = false;
    if (step === -1) return renderIntro();
    if (step === LAST) return renderContact();
    var q = current(), cur = answers[q.id], type = q.multi ? 'checkbox' : 'radio';
    var opts = q.options.map(function (o) {
      var on = q.multi ? (cur || []).indexOf(o[0]) !== -1 : cur === o[0];
      return '<label class="opt' + (q.multi ? ' multi' : '') + (on ? ' on' : '') + '"><input type="' + type + '" name="' + q.id + '" value="' + o[0] + '"' + (on ? ' checked' : '') + '>' +
        '<span class="mark" aria-hidden="true"></span><span>' + esc(o[1]) + '</span></label>';
    }).join('');
    render(meta(step === 0 ? 'Vérification de sécurité' : SECTIONS[q.section], step) +
      '<form novalidate data-q="' + q.id + '"><fieldset><legend><h2>' + esc(q.title) + '</h2></legend>' +
      '<p class="hint">' + esc(q.hint || (q.multi ? 'Plusieurs réponses possibles.' : 'Une seule réponse.')) + '</p>' +
      '<div class="options">' + opts + '</div></fieldset><p class="err" role="alert"></p>' +
      '<div class="nav"><button type="button" class="link" data-act="back">← Retour</button>' +
      '<button type="submit" class="btn"' + (answered(q) ? '' : ' disabled') + '>Suivant →</button></div></form>');
  }

  function renderAlert() {
    var dark = (answers.S0 || []).indexOf('E') !== -1
      ? '<div class="alert"><p style="margin:0"><strong>Si tu te sens en danger ou que c’est trop lourd</strong>, appelle le <strong>' + esc(CONFIG.numeroPrevention) + '</strong> (numéro national de prévention du suicide, gratuit, 24 h/24) ou le <strong>' + esc(CONFIG.numeroUrgence) + '</strong> en cas d’urgence.</p></div>' : '';
    render(meta('Vérification de sécurité', 0) + '<h2>Merci d’avoir répondu avec franchise.</h2>' + dark +
      '<div class="alert"><p style="margin:0">Certains des signes que tu as cochés méritent l’avis d’un professionnel de santé avant tout conseil alimentaire. Je te recommande d’en parler <strong>rapidement</strong> à ton médecin ou à ta sage-femme. Tu peux ensuite continuer le questionnaire, mais il ne remplace pas cet avis.</p></div>' +
      '<div class="nav"><button type="button" class="link" data-act="back">← Modifier ma réponse</button><button type="button" class="btn" data-act="continue">J’ai compris, je continue →</button></div>');
    onAlert = true;
  }

  function renderContact() {
    render(meta('Dernière étape', LAST) +
      '<h2>Ton résultat est prêt !</h2>' +
      '<p>Indique ton prénom et ton email : ton résultat s’affiche juste après, et je te l’envoie aussi pour que tu le gardes.</p>' +
      '<form novalidate data-contact="1">' +
      '<label class="field"><span>Ton prénom</span><input type="text" name="prenom" autocomplete="given-name" required value="' + esc(contact.prenom || '') + '"></label>' +
      '<label class="field"><span>Ton email</span><input type="email" name="email" autocomplete="email" inputmode="email" required value="' + esc(contact.email || '') + '"></label>' +
      '<div class="options" style="margin-bottom:12px">' +
      '<label class="opt multi"><input type="checkbox" name="consent" value="1"><span class="mark" aria-hidden="true"></span><span>J’accepte que mes réponses soient utilisées pour générer mon résultat. <em>(obligatoire)</em></span></label>' +
      '<label class="opt multi"><input type="checkbox" name="newsletter" value="1"><span class="mark" aria-hidden="true"></span><span>Je souhaite recevoir la newsletter Hormones en Clair et pouvoir m’en désinscrire à tout moment. <em>(facultatif)</em></span></label>' +
      '</div><p class="err" role="alert"></p>' +
      '<p class="muted">Tes réponses détaillées restent sur ton appareil : seuls ton prénom, ton email et ton profil sont enregistrés. Ils ne sont jamais revendus ni partagés.</p>' +
      '<div class="nav"><button type="button" class="link" data-act="back">← Retour</button><button type="submit" class="btn">Voir mon résultat →</button></div></form>');
  }

  function renderResult(res) {
    var r = RESULTS[res.profile];
    var h = '<span class="label">Ton résultat' + (contact.prenom ? ', ' + esc(contact.prenom) : '') + '</span>' +
      '<div><span class="chip">' + esc(r.name) + '</span></div><h1>' + esc(r.quote) + '</h1>';
    if (PRIORITIES[res.priority]) h += '<p>Tu m’as dit vouloir améliorer en priorité <strong>' + esc(PRIORITIES[res.priority]) + '</strong>. Voici par où commencer.</p>';
    h += '<h3>Le mécanisme en 30 secondes</h3><p>' + esc(r.text) + '</p>';
    if (res.secondary) h += '<div class="box"><p>Tu présentes aussi des signes de <strong>' + esc(RESULTS[res.secondary].short) + '</strong> : les deux profils sont proches, et les gestes ci-dessous restent un très bon point de départ.</p></div>';
    if (res.medical) h += '<div class="box"><p>Tu as indiqué une thyroïde, un diabète (ou prédiabète) ou une endométriose. Ces situations méritent un suivi médical : les conseils ci-dessous viennent en <strong>complément</strong>, jamais à la place.</p></div>';
    if (res.alert) h += '<div class="box"><p>Pense aussi à parler à ton médecin ou à ta sage-femme des signes cochés au début du questionnaire.</p></div>';
    h += '<h3>Tes 3 gestes <span class="accent">dès cette semaine</span></h3><div class="card"><ol class="gestes">' +
      r.gestes.map(function (g, i) { return '<li><b>' + (i + 1) + '</b><span>' + esc(g) + '</span></li>'; }).join('') + '</ol></div>' +
      '<p style="margin-top:16px">Un geste à la fois : choisis celui qui te paraît le plus simple et commence demain.</p>';
    h += '<div class="cta"><h3>Envie d’aller plus loin ?</h3><p>On fait le point ensemble sur ton profil, tes habitudes et ce par quoi commencer. Sans jargon et sans promesse miracle.</p>' +
      (CONFIG.ctaUrl ? '<a class="btn" href="' + esc(CONFIG.ctaUrl) + '">' + esc(CONFIG.ctaText) + '</a>' : '') +
      (CONFIG.instagramUrl ? '<p style="margin:14px 0 0"><a class="link" href="' + esc(CONFIG.instagramUrl) + '">Chaque semaine sur Instagram : un mécanisme, un geste, une assiette</a></p>' : '') + '</div>';
    h += '<p class="footnote">Ce résultat est une orientation, pas un diagnostic. Si un symptôme t’inquiète, dure ou s’aggrave, consulte ton médecin. Ne modifie jamais un traitement sans avis médical.</p>';
    render(h);
  }

  function sendContact(res) {
    if (!CONFIG.webhookUrl) return;
    var d = new URLSearchParams();
    d.append('prenom', contact.prenom); d.append('email', contact.email);
    d.append('profil', res.profile); d.append('tag', 'profil-' + res.profile);
    d.append('profil_secondaire', res.secondary); d.append('suivi_medical', res.medical ? 'oui' : 'non');
    d.append('objectif', PRIORITIES[res.priority] || ''); d.append('petit_dejeuner_sucre', res.sweetBreakfast ? 'oui' : 'non');
    d.append('newsletter', contact.newsletter ? 'oui' : 'non'); d.append('date', new Date().toISOString());
    try { fetch(CONFIG.webhookUrl, { method: 'POST', mode: 'no-cors', body: d, keepalive: true }); } catch (e) { /* le résultat s'affiche quand même */ }
  }

  function next() {
    if (step === 0 && !alertShown && (answers.S0 || []).some(function (x) { return x !== 'F'; })) { renderAlert(); return; }
    step += 1; renderStep();
  }
  function back() {
    if (onAlert) { renderStep(); return; }
    if (step === 1 && alertShown) { alertShown = false; step = 0; renderStep(); return; }
    step -= 1; renderStep();
  }

  function bind() {
    view.addEventListener('change', function (e) {
      var input = e.target, form = input.form;
      if (!form) return;
      if (input.type === 'checkbox' || input.type === 'radio') {
        var labels = form.querySelectorAll('input[name="' + input.name + '"]');
        if (form.getAttribute('data-q')) {
          var q = current();
          if (q.multi) {
            if (input.checked && q.exclusive) Array.prototype.forEach.call(labels, function (b) { if (input.value === q.exclusive ? b !== input : b.value === q.exclusive) b.checked = false; });
            answers[q.id] = Array.prototype.filter.call(labels, function (b) { return b.checked; }).map(function (b) { return b.value; });
          } else answers[q.id] = input.value;
          form.querySelector('button[type=submit]').disabled = !answered(q);
          if (!q.multi) { var at = step; setTimeout(function () { if (step === at && !onAlert && view.contains(form)) next(); }, 260); }
        }
        Array.prototype.forEach.call(form.querySelectorAll('.opt'), function (l) { l.classList.toggle('on', l.querySelector('input').checked); });
      }
    });
    view.addEventListener('input', function (e) {
      var err = e.target.form && e.target.form.querySelector('.err');
      if (err) err.textContent = '';
    });
    view.addEventListener('submit', function (e) {
      e.preventDefault();
      var form = e.target, err = form.querySelector('.err');
      if (form.getAttribute('data-contact')) {
        contact.prenom = form.prenom.value.trim();
        contact.email = form.email.value.trim();
        contact.newsletter = form.newsletter.checked;
        if (!contact.prenom) { err.textContent = 'Indique ton prénom.'; form.prenom.focus(); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact.email)) { err.textContent = 'Vérifie ton adresse email.'; form.email.focus(); return; }
        if (!form.consent.checked) { err.textContent = 'Merci de cocher la case obligatoire pour voir ton résultat.'; return; }
        var res = computeResult(answers);
        sendContact(res);
        step = LAST + 1;
        renderResult(res);
        return;
      }
      if (!answered(current())) { err.textContent = 'Choisis au moins une réponse pour continuer.'; return; }
      next();
    });
    view.addEventListener('click', function (e) {
      var t = e.target.closest('[data-act]');
      if (!t) return;
      var a = t.getAttribute('data-act');
      if (a === 'start') { step = 0; renderStep(); }
      else if (a === 'back') back();
      else if (a === 'continue') { alertShown = true; step = 1; renderStep(); }
    });
  }

  function init() {
    root = document.getElementById('hec-quiz');
    if (!root || root.getAttribute('data-ready')) return;
    root.setAttribute('data-ready', '1');
    root.className = 'hec';
    root.innerHTML = '<span class="deco d1" aria-hidden="true"></span><span class="deco d2" aria-hidden="true"></span><div class="inner"><p class="brand">Hormones en Clair<small>par Asmaa</small></p><div id="hec-view" aria-live="polite"></div></div>';
    view = root.querySelector('#hec-view');
    injectHead();
    bind();
    renderIntro();
  }

  window.HEC_QUIZ = { computeScores: computeScores, computeResult: computeResult };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  // Systeme.io peut afficher le bloc après le chargement : on réessaie quelques secondes
  var tries = 0, timer = setInterval(function () { init(); if (++tries > 20 || (root && root.getAttribute('data-ready'))) clearInterval(timer); }, 250);
})();
