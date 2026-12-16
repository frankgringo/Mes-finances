# Mettre Mes Finances en ligne avec GitHub (pas à pas, aucune connaissance requise)

Durée : environ 15 minutes. Gratuit. Faisable depuis un téléphone ou un ordinateur.
À la fin, vous aurez une adresse du type `https://votre-nom.github.io/mes-finances/`
et l'appli installée sur votre téléphone.

## Avant de commencer
Téléchargez sur votre téléphone (ou ordinateur) **les 5 fichiers** du dossier `pour-github` :
`index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`.
Ils ne contiennent **aucune** donnée personnelle (seulement l'application vide).

## Étape 1 – Créer le compte (5 min)
1. Ouvrez **github.com/signup** dans Chrome.
2. Tapez votre **e-mail** → *Continue*.
3. Choisissez un **mot de passe** (au moins 15 caractères, ou 8 avec un chiffre et une minuscule) → *Continue*.
4. Choisissez un **nom d'utilisateur** : il apparaîtra dans l'adresse de l'appli (ex. `loic-finances`) → *Continue*.
5. Résolvez le petit jeu de vérification, puis entrez le **code reçu par e-mail**.
6. Si GitHub pose des questions (équipe, centres d'intérêt…), touchez *Skip* / *Continue for free*.

## Étape 2 – Créer le « dépôt » (le dossier en ligne) (2 min)
1. Allez sur **github.com/new**.
2. *Repository name* : tapez `mes-finances`.
3. Laissez **Public** coché (obligatoire pour l'hébergement gratuit). Ne cochez rien d'autre.
4. Touchez le bouton vert **Create repository**.

## Étape 3 – Envoyer les 5 fichiers (3 min)
1. Sur la page qui s'affiche, touchez le lien **uploading an existing file**
   (dans la phrase « …or **uploading an existing file** »).
2. Touchez **choose your files** et sélectionnez les **5 fichiers** (appui long pour en choisir plusieurs).
3. Attendez que les 5 noms apparaissent dans la liste.
4. En bas, touchez le bouton vert **Commit changes**.

## Étape 4 – Allumer le site (2 min)
1. En haut de la page du dépôt, touchez **Settings** (icône ⚙).
   *Sur téléphone, si vous ne le voyez pas : menu ⋮ de Chrome → cochez **Version pour ordinateur**.*
2. Dans le menu de gauche, touchez **Pages**.
3. Sous *Build and deployment* → *Source*, laissez **Deploy from a branch**.
4. Sous *Branch*, choisissez **main**, laissez **/ (root)**, puis touchez **Save**.
5. Attendez 1 à 2 minutes et rechargez la page : un encadré affiche
   **Your site is live at https://votre-nom.github.io/mes-finances/**. C'est votre appli !

## Étape 5 – Installer l'appli sur le téléphone (1 min)
1. Ouvrez cette adresse dans **Chrome** sur le téléphone.
2. Menu ⋮ → **Installer l'application** (ou *Ajouter à l'écran d'accueil*).
3. L'icône **Finances** apparaît sur l'écran d'accueil. Elle marche ensuite **sans internet**.

## Étape 6 – Reprendre vos anciennes données
Au premier lancement, touchez **Reprendre mes données** et choisissez votre fichier `seed.js`.
Puis saisissez le solde réel de chaque compte aujourd'hui.

**Important :** n'envoyez **jamais** `seed.js` ni vos sauvegardes sur GitHub : le dépôt est public.
Vos données restent dans le téléphone uniquement.

## Plus tard : installer une nouvelle version
Si je vous fournis une mise à jour : dans le dépôt, **Add file → Upload files**, envoyez les nouveaux
fichiers (mêmes noms, ils remplacent les anciens) → **Commit changes**. Au prochain lancement,
l'appli propose « Nouvelle version disponible ». Vos données ne sont pas touchées.

## En cas de souci
| Problème | Solution |
|---|---|
| Page « 404 » à l'adresse | Attendez 2–3 minutes de plus ; vérifiez que `index.html` est bien dans la liste des fichiers du dépôt (pas dans un sous-dossier). |
| Pas de bouton *Settings* | Activez « Version pour ordinateur » dans Chrome, ou utilisez un ordinateur. |
| Pas d'option « Installer » | Utilisez Chrome (pas l'appli Facebook/WhatsApp) et l'adresse en `https://`. |
