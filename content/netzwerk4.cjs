// Link-Map, Teil 4 (Artikel 21.12.2026 bis 15.01.2027). Regeln wie netzwerk.cjs. Links auf cogether.de erhalten im Generator automatisch UTM-Parameter.
const W = s => ['CoGether Wissen', 'https://cogether.de/wissen/' + s + '/'];
const O = s => ['Guidance Observatory', 'https://guidanceobservatory.com/analyses/' + s + '/'];
const Z = s => ['Ziele umsetzen', 'https://zieleumsetzen.de/artikel/' + s + '/'];
const G = s => ['Podcast Gedankenkotze', 'https://gedankenkotze.de/thema/' + s + '/'];
const P = ['Podcast Border Allein', 'https://borderallein.de/podcast/'];
const L = (src, t) => ({ p: src[0], t, u: src[1] });
const wiss = {
  wirksam: L(W('was-ist-systemisches-coaching'), 'Was ist systemisches Coaching?'),
  grenze: L(W('coaching-oder-therapie-unterschied-und-grenzen'), 'Coaching oder Therapie: Unterschied und Grenzen'),
  coach: L(W('wie-finde-ich-den-richtigen-coach-worauf-du-achten-kannst'), 'Wie finde ich den richtigen Coach?'),
  einzel: L(W('einzelcoaching-oder-gruppencoaching-was-passt-zu-mir'), 'Einzelcoaching oder Gruppencoaching: Was passt zu mir?'),
  gruppe: L(W('gruppencoaching-ablauf-fuer-wen-worauf-achten'), 'Gruppencoaching: Ablauf, für wen, worauf achten'),
  burnout: L(W('burnout-erkennen-anzeichen-ursachen-und-wie-du-wieder-zu-kraeften-kommst'), 'Burnout erkennen: Anzeichen, Ursachen und Wege zurück zu Kräften'),
  phasen: L(W('burnout-phasen-und-test-wo-stehe-ich-und-was-ist-der-naechste-schritt'), 'Burnout-Phasen und Test: Wo stehe ich?'),
  gew: L(W('gewohnheiten-aendern-warum-21-tage-nicht-reichen-und-was-wirklich-hilft'), 'Gewohnheiten ändern: Was wirklich hilft'),
  mot: L(W('du-brauchst-nicht-mehr-motivation-du-brauchst-mehr-selbstfuehrung'), 'Du brauchst nicht mehr Motivation, Du brauchst mehr Selbstführung'),
  sf: L(W('selbstfuehrung-lernen-was-es-bedeutet-und-wie-du-anfaengst'), 'Selbstführung lernen: Was es bedeutet und wie Du anfängst'),
  ori: L(W('orientierungslos-sinnkrise-lebenskrise-was-dahintersteckt-und-wie-du-wieder-richtung-findest'), 'Orientierungslos und Sinnkrise: Was dahintersteckt'),
  verst: L(W('du-verstehst-dich-laengst-warum-veraendert-sich-trotzdem-so-wenig'), 'Du verstehst Dich längst: Warum sich trotzdem so wenig verändert'),
  alt: L(W('alte-muster-durchbrechen-warum-verstehen-allein-nicht-reicht'), 'Alte Muster durchbrechen: Warum Verstehen allein nicht reicht'),
  ei: L(W('emotionale-intelligenz-in-der-beziehung-konflikte-naehe-und-gespraeche'), 'Emotionale Intelligenz in der Beziehung: Konflikte, Nähe und Gespräche'),
  grenzen: L(W('angehoerige-und-eigene-grenzen-wenn-helfen-zur-dauerlast-wird'), 'Angehörige und eigene Grenzen: Wenn Helfen zur Dauerlast wird'),
  keinhilfe: L(W('mein-partner-will-keine-hilfe-was-angehoerige-tun-koennen'), 'Mein Partner will keine Hilfe: Was Angehörige tun können')
};
const pod = L(P, 'Podcast Border Allein: Gespräche über alte Muster, Beziehungen und Selbstführung');
const gk = (t, s) => L(G(s), 'Gedankenkotze: Folgen zum Thema ' + t);
module.exports = {
  'wirkt-coaching-was-meta-analysen-zeigen': { links: [L(O('was-wirkt-im-coaching-meta-analysen'), 'Was wirkt im Coaching? Meta-Analysen im Überblick'), wiss.wirksam, wiss.grenze, wiss.coach] },
  'die-beziehung-zum-coach-arbeitsbeziehung-wirkfaktor': { links: [L(O('arbeitsbeziehung-als-wirkfaktor'), 'Die Arbeitsbeziehung als Wirkfaktor'), wiss.coach, wiss.einzel, pod] },
  'mitgefuehlsmuedigkeit-erkennen-und-vorbeugen': { links: [L(O('mitgefuehlsmuedigkeit-was-interventionen-bei-helfenden-berufen-zeigen'), 'Mitgefühlsmüdigkeit: Was Interventionen bei Helfenden zeigen'), wiss.grenzen, wiss.burnout, gk('Erschöpfung', 'erschoepfung')] },
  'neujahrsvorsaetze-passende-ziele-finden': { links: [L(O('selbstkonkordante-ziele-warum-passende-ziele-wohlbefinden-staerken'), 'Selbstkonkordante Ziele: Warum passende Ziele Wohlbefinden stärken'), wiss.gew, wiss.mot, L(Z('passende-ziele-finden-selbstkonkordanz'), 'Passende Ziele finden: Selbstkonkordanz')] },
  'verteiltes-lernen-abstaende-beim-ueben': { links: [L(O('verteiltes-lernen-abstaende-zwischen-uebungen'), 'Verteiltes Lernen: Abstände zwischen Übungen'), L(O('abrufuebungen-was-die-meta-analyse-zum-testeffekt-zeigt'), 'Abrufübungen: Was die Meta-Analyse zum Testeffekt zeigt'), wiss.gew, L(Z('routinen-entwerfen-anker-mindestversion'), 'Routinen entwerfen: Anker und Mindestversion')] },
  'motivierende-gespraechsfuehrung-was-meta-analyse-zeigt': { links: [L(O('motivierende-gespraechsfuehrung-meta-analyse'), 'Motivierende Gesprächsführung: Meta-Analyse'), wiss.keinhilfe, wiss.ei, gk('Beziehungen', 'beziehungen')] },
  'burnout-vorbeugen-anforderungen-und-ressourcen': { links: [L(O('anforderungen-und-ressourcen-bei-der-arbeit'), 'Anforderungen und Ressourcen bei der Arbeit'), wiss.phasen, wiss.burnout, gk('Erschöpfung', 'erschoepfung')] },
  'lerntransfer-vom-seminar-in-den-alltag': { links: [L(O('lerntransfer-was-89-studien-ueber-den-weg-in-den-alltag-zeigen'), 'Lerntransfer: Was 89 Studien über den Weg in den Alltag zeigen'), wiss.verst, wiss.alt, L(Z('wenn-dann-plan-schreiben-anleitung'), 'Wenn-dann-Plan schreiben: Anleitung')] },
  'bewusstes-ueben-deliberate-practice-wie-wichtig': { links: [L(O('bewusstes-ueben-wie-viel-erklaert-es-von-leistung'), 'Bewusstes Üben: Wie viel erklärt es von Leistung?'), L(O('verteiltes-lernen-abstaende-zwischen-uebungen'), 'Verteiltes Lernen: Abstände zwischen Übungen'), wiss.sf, L(Z('routinen-entwerfen-anker-mindestversion'), 'Routinen entwerfen: Anker und Mindestversion')] },
  'gruppencoaching-wirkung-einzel-gruppe-selbst': { links: [L(O('peer-und-gruppenformate-in-der-begleitung'), 'Peer- und Gruppenformate in der Begleitung'), wiss.gruppe, wiss.einzel, pod] },
  'innere-motivation-und-belohnung': { links: [L(O('belohnungen-und-eigenmotivation'), 'Belohnungen und Eigenmotivation'), wiss.mot, wiss.ori, L(Z('verbindlichkeit-rechenschaft-fortschritt-teilen'), 'Verbindlichkeit und Rechenschaft: Fortschritt teilen')] },
  'wie-lange-dauert-coaching-was-studien-sagen': { links: [L(O('format-und-dauer-von-begleitung'), 'Format und Dauer von Begleitung'), wiss.coach, wiss.wirksam, wiss.einzel] }
};
