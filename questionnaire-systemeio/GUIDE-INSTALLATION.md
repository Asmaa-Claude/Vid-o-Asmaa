# Questionnaire « Quel est mon profil hormonal ? » : installation sur Systeme.io

**Un seul questionnaire, sur une seule page.** La femme répond aux questions (périménopause,
ménopause, SOPK, tout est dedans), donne son prénom et son email, et son résultat
s'affiche **directement à la fin, au même endroit**. Pas d'autre page à créer.

## Le parcours

1. Accueil : « Quel est mon profil hormonal ? », avec la mention « ce n'est pas un diagnostic ».
2. Vérification de sécurité, avec le message d'alerte et le 3114 si besoin.
3. Les 12 questions, une par écran, avec une barre de progression.
4. Prénom, email, case de consentement obligatoire, case newsletter facultative.
5. **Le résultat**, personnalisé selon ses réponses :
   - son profil (périménopause, ménopause, SOPK ou contexte à explorer) ;
   - le mécanisme en 30 secondes ;
   - ses 3 gestes pour la semaine ;
   - son objectif prioritaire ;
   - si besoin : un second profil proche, une ligne « suivi médical », un rappel d'alerte ;
   - un bouton « Réserver mon appel découverte ».

## Les fichiers

| Fichier | Rôle |
|---|---|
| `A-COLLER-SYSTEMEIO.html` | **Le code à coller** : environ 10 lignes seulement |
| `VERSION-COMPLETE-A-COLLER.html` | Version de secours qui contient tout (environ 31 000 caractères) |
| `hormones-en-clair-quiz.js` | Le questionnaire lui-même. La version courte va le chercher en ligne : rien à faire avec ce fichier |

## Installation (5 minutes)

1. Dans Systeme.io, crée un tunnel avec **une seule page** : « Questionnaire ».
2. Dans l'éditeur, mets le fond de la page en crème `#F6F0E6`.
3. Ajoute une section, puis l'élément **« Code HTML »** (Raw HTML).
4. Colle tout le contenu de **`A-COLLER-SYSTEMEIO.html`**.
5. Entre les guillemets, renseigne :
   - `ctaUrl` : l'adresse de ta page de rendez-vous. Le bouton n'apparaît que si elle est remplie ;
   - `instagramUrl` : ton Instagram (facultatif) ;
   - `webhookUrl` : voir l'étape suivante.
6. Enregistre, puis ouvre la page en **aperçu** pour tester. Dans l'éditeur lui-même, le bloc
   peut rester vide : c'est normal.

**Si le questionnaire ne s'affiche pas en aperçu**, remplace le code par celui de
`VERSION-COMPLETE-A-COLLER.html`. C'est exactement le même questionnaire, mais il ne dépend
d'aucun lien externe.

## Recevoir les contacts dans Systeme.io

Le questionnaire envoie prénom, email et profil à une adresse « webhook ». Le plus simple
est de passer par **Make** (offre gratuite suffisante) :

1. Dans Make : nouveau scénario → module **Webhooks › Custom webhook** → copie l'adresse
   qu'il te donne et colle-la dans `webhookUrl`.
2. Fais le questionnaire une fois : Make reconnaît automatiquement les informations reçues
   (`prenom`, `email`, `profil`, `tag`, `newsletter`, `objectif`, `suivi_medical`,
   `petit_dejeuner_sucre`).
3. Ajoute le module Systeme.io (ou un module HTTP vers l'API Systeme.io avec ta clé API,
   créée dans Systeme.io › Paramètres › Clé API publique) pour :
   - **créer le contact** avec le prénom et l'email ;
   - **ajouter le tag** reçu dans `tag` : `profil-perimenopause`, `profil-menopause`,
     `profil-sopk` ou `profil-contexte` ;
   - ajouter le tag `newsletter-ok` seulement si `newsletter` vaut `oui`.
4. Dans Systeme.io, crée une **règle d'automatisation** par tag : « tag ajouté » → inscrire à
   la campagne de bienvenue du profil (7 emails sur 14 jours, comme prévu dans ton document).

Tant que `webhookUrl` est vide, le questionnaire fonctionne quand même, mais **les contacts
ne sont enregistrés nulle part**. Ne le mets pas en lien dans ta bio avant cette étape.

> Les noms exacts des menus de Make et de Systeme.io peuvent varier légèrement.

## Données personnelles

Les réponses détaillées (données de santé) **restent dans le navigateur** de la visiteuse.
Seuls sont envoyés : prénom, email, profil, objectif, suivi médical (oui/non), petit-déjeuner
sucré (oui/non) et choix newsletter.

## Tests réalisés

- Les 4 cas types du document donnent le bon résultat : 47 ans → Périménopause,
  27 ans → SOPK, 56 ans → Ménopause, 33 ans sous pilule → Contexte à explorer.
- Parcours complet sur téléphone : alerte de sécurité, réponses « Aucun » qui décochent les
  autres, prénom et email obligatoires, résultat affiché, envoi des données au webhook.

## Avant de publier

- [ ] Relire les textes (questions, résultats, alertes).
- [ ] Revérifier les numéros 3114 et 15.
- [ ] Ajouter un lien vers ta politique de confidentialité sous le bloc.
- [ ] Faire le questionnaire toi-même 4 fois (un par profil) et vérifier que le contact et
      le bon tag arrivent dans Systeme.io.

## Modifier un texte plus tard

Les textes sont dans `hormones-en-clair-quiz.js` : `QUESTIONS` pour les questions,
`RESULTS` pour les résultats. La version courte pointe vers une version figée du fichier :
après une modification, il faut mettre à jour le lien. Le plus simple est de me demander.
