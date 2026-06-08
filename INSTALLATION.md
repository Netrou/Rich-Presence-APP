# Presence Studio - Installation

Cette appli est une PWA: elle peut s'installer sur iPhone et Android depuis un lien web HTTPS.

## Important

On ne peut pas envoyer un seul fichier qui s'installe directement sur iPhone et Android.

- iPhone: Apple bloque l'installation directe d'un fichier d'application envoye par message. Il faut passer par un lien HTTPS avec "Ajouter a l'ecran d'accueil", TestFlight, ou l'App Store.
- Android: on peut installer un fichier APK, mais il faut generer un APK Android. Le projet actuel est une PWA, pas encore un APK.

## Solution simple recommandee

1. Heberger ce dossier sur un site HTTPS.
2. Envoyer le lien a la personne.
3. Sur iPhone: ouvrir le lien dans Safari, bouton Partage, puis "Ajouter a l'ecran d'accueil".
4. Sur Android: ouvrir le lien dans Chrome, puis "Installer l'application" ou "Ajouter a l'ecran d'accueil".

## Pour tester sur ton PC

Lance le serveur local:

```powershell
& "C:\Users\Netrou\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" server.js
```

Puis ouvre:

```text
http://127.0.0.1:4173
```

## Archive fournie

L'archive `Presence-Studio-PWA.zip` contient les fichiers de l'application.

Tu peux l'envoyer a quelqu'un pour qu'il l'heberge, mais un telephone ne pourra pas l'installer directement comme une app native depuis le zip.

## Si tu veux un vrai fichier Android

Il faut transformer cette PWA en APK. Le fichier pourra ensuite etre envoye a quelqu'un sur Android, mais pas sur iPhone.

Pour iPhone, il faudra une publication via TestFlight/App Store, ou une installation PWA via lien HTTPS.
