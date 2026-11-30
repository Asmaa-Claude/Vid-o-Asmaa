# Questionnaire « Quel est mon profil hormonal ? » — installation sur Systeme.io

Des blocs de code à coller dans Systeme.io, aux couleurs de la charte Hormones en Clair
(crème, sauge profond, boutons terracotta profond, Fraunces + DM Sans).

| Fichier | Où le coller |
|---|---|
| `1-questionnaire.html` | Page « Questionnaire » (accueil, sécurité, 12 questions, consentement, aperçu du profil) |
| `2-resultat-perimenopause.html` | Page « Résultat – Périménopause » |
| `2-resultat-menopause.html` | Page « Résultat – Ménopause » |
| `2-resultat-sopk.html` | Page « Résultat – SOPK » |
| `2-resultat-contexte.html` | Page « Résultat – Contexte » |

Chaque bloc de résultat fait moins de 4 000 caractères : il se colle sans problème dans
l'élément « Code HTML ». Le texte s'affiche même si le JavaScript est bloqué ; le petit
script en bas ajoute seulement les lignes personnalisées (objectif prioritaire, second
profil, suivi médical).

## Comment ça marche

```
Instagram (lien en bio)
   ↓
Page Questionnaire ── calcule le profil (tout se passe dans le navigateur)
   ↓ redirige selon le profil
Page d'inscription du profil (formulaire Systeme.io : prénom + email)
   ↓ étape suivante du tunnel   → règle : tag du profil + séquence d'emails
Page Résultat du profil (explication + 3 gestes)
```

Les réponses détaillées (données de santé) **ne quittent jamais le navigateur** : seul le
profil obtenu arrive dans Systeme.io, sous forme de tag.

## Étape 1 : créer le tunnel (l'ordre des étapes compte)

Dans Systeme.io : **Tunnels → Créer** (objectif « Construire ta liste d'audience »).
Crée les étapes **dans cet ordre**, pour que chaque inscription mène à son propre résultat :

1. Questionnaire
2. Inscription – Périménopause → 3. Résultat – Périménopause
4. Inscription – Ménopause → 5. Résultat – Ménopause
6. Inscription – SOPK → 7. Résultat – SOPK
8. Inscription – Contexte → 9. Résultat – Contexte

Astuce : construis la paire Périménopause (inscription + résultat), puis duplique-la 3 fois
et change seulement le texte.

## Étape 2 : coller le questionnaire

1. Ouvre l'éditeur de la page **Questionnaire**.
2. Ajoute une section, puis un élément **« Code HTML »** (Raw HTML).
3. Colle **tout** le contenu de `1-questionnaire.html`.
4. Dans le code, cherche `CONFIG` et remplace les 4 adresses `optinUrls` par les URL de tes
   4 pages **d'inscription** (bouton « Copier l'URL » de chaque étape).
5. Mets le fond de la page en crème `#F6F0E6` pour que le bloc se fonde dans la page.

## Étape 3 : les 4 pages d'inscription

Sur chaque page de capture :

- **Titre** : « Ton résultat détaillé est prêt » (sauge profond `#3F5A4A`, police Fraunces).
- **Texte** : « Indique ton prénom et ton email : je t'envoie ton explication et tes 3 gestes
  pour cette semaine. »
- **Formulaire** : champs Prénom + Email, champs sur fond sable clair, bouton terracotta
  profond `#A0502F` avec texte crème : « Voir mon résultat ».
- **Case à cocher (facultative, jamais pré-cochée)** : « Je souhaite recevoir la newsletter
  Hormones en Clair et pouvoir m'en désinscrire à tout moment. »
- **Mention sous le formulaire** : « Ce questionnaire est une orientation, pas un diagnostic.
  Tes données ne sont jamais revendues ni partagées. » + lien vers ta politique de confidentialité.
- **Action après envoi** : laisse le réglage par défaut, « aller à l'étape suivante »
  (c'est la page Résultat du même profil, grâce à l'ordre de l'étape 1).

## Étape 4 : les 4 pages Résultat

1. Ouvre la page **Résultat – Périménopause** → ajoute un élément **« Code HTML »**.
2. Colle le contenu de `2-resultat-perimenopause.html`. Même chose pour les 3 autres pages,
   avec le fichier du profil correspondant.
3. Sous le bloc, ajoute un **bouton Systeme.io classique** (terracotta profond `#A0502F`,
   texte crème) : « Réserver mon appel découverte », vers ta page de rendez-vous ou de
   consultation. Tu peux ajouter un lien Instagram ou, plus tard, la liste d'attente du programme.
4. Mets le fond de la page en crème `#F6F0E6`.

Dans l'éditeur, le bloc s'affiche sans les lignes personnalisées : c'est normal, elles
apparaissent seulement pour une visiteuse qui vient de faire le questionnaire.

## Étape 5 : automatisations (tags + emails)

Dans **Automatisations → Règles**, crée 4 règles (une par page d'inscription) :

| Déclencheur : inscription au formulaire de… | Actions |
|---|---|
| Profil – Périménopause | Ajouter le tag `profil-perimenopause` + s'abonner à la campagne « Bienvenue – Périménopause » |
| Profil – Ménopause | Tag `profil-menopause` + campagne « Bienvenue – Ménopause » |
| Profil – SOPK | Tag `profil-sopk` + campagne « Bienvenue – SOPK » |
| Profil – Contexte | Tag `profil-contexte` + campagne « Bienvenue – Contexte » |

Chaque campagne suit le plan du document (7 emails sur 14 jours : résultat détaillé J0,
mécanisme J1, mythe J3, assiette J5, histoire de patiente J8, erreurs fréquentes J11,
programme et liste d'attente J14).

> Les intitulés exacts des menus Systeme.io peuvent varier légèrement selon la version.

## Personnaliser les textes

- Textes des 4 résultats : directement dans chaque fichier `2-resultat-….html` (texte lisible, sans code à toucher).
- Questions et réponses : `SAFETY` et `QUESTIONS` dans `1-questionnaire.html`.
- Barème : fonction `computeScores` dans `1-questionnaire.html` (chaque ligne = une ligne
  du tableau de la section 3 du document).
- Numéros d'urgence : `numeroPrevention` (3114) et `numeroUrgence` (15) dans `CONFIG`.

## Tests faits

Barème vérifié avec les 4 cas types du document :

| Cas | Score obtenu | Résultat |
|---|---|---|
| 47 ans, règles changées, bouffées, réveils 3 h | Péri 9 · Méno 3 · SOPK 0 | Périménopause ✓ |
| 27 ans, irrégulières, SOPK diagnostiqué, acné, poils | SOPK 14 | SOPK ✓ |
| 56 ans, plus de règles, bouffées, sécheresse | Méno 11 · Péri 2 | Ménopause ✓ |
| 33 ans sous pilule, aucun signe | tous sous 5 | Contexte à explorer ✓ |

Plus : grossesse → Contexte ; alerte de sécurité et ligne 3114 ; réponses « Aucun » qui
décochent les autres ; parcours complet sur mobile.

## À vérifier avant publication

- [ ] Relire les textes des résultats et des alertes.
- [ ] Revérifier les numéros 3114 et 15.
- [ ] Politique de confidentialité (données de santé : durée de conservation, droit
      d'effacement) et lien sous chaque formulaire.
- [ ] Newsletter hebdomadaire : ne l'envoyer qu'aux personnes qui ont coché la case
      (par exemple avec une règle qui ajoute un tag `newsletter-ok` si la case est cochée,
      selon ce que permet ton offre Systeme.io).
- [ ] Faire le questionnaire toi-même avec chacun des 4 profils, sur téléphone, avant
      de mettre le lien en bio.
