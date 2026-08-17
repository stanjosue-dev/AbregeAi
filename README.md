<div align="center">

<img src="icon128.png" alt="AbregeAi Logo" width="80"/>

# AbregeAi

**Résumez vos emails Gmail en un clic, en français ou en anglais, directement depuis votre navigateur.**

![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Disponible-4285F4?style=flat-square&logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?style=flat-square&logo=googlechrome&logoColor=white)
![Gemini](https://img.shields.io/badge/Powered%20by-Gemini%202.5%20Flash-8E44AD?style=flat-square&logo=google&logoColor=white)
![Licence MIT](https://img.shields.io/badge/Licence-MIT-brightgreen?style=flat-square)

**[📥 Installer AbregeAi depuis le Chrome Web Store](https://chromewebstore.google.com/detail/AbregeAi/okhmcjapmhjcjakpjlkdoahhjmeoflmi)**

*Extension Chrome open source — projet de portfolio.*

</div>

---

## 🎬 Démonstration

<!-- Espace réservé pour la démo -->
![](demo.gif)

---

## 🎯 À propos

**AbregeAi** s'intègre directement dans Gmail pour générer, en un clic, un résumé clair et structuré de l'email que vous consultez — grâce au modèle **Gemini 2.5 Flash** de Google.

Le projet repose sur deux composants :
- **L'extension Chrome** (Manifest V3) — lit le texte de l'email ouvert et l'envoie pour traitement.
- **Un serveur proxy Node.js/Express**, déployé sur [Render](https://render.com), qui relaie la demande vers l'API Gemini sans jamais exposer la clé API dans le navigateur.

> Projet développé dans le cadre d'un portfolio. Non affilié à Google.

---

## ✨ Fonctionnalités

- **Résumé en un clic** — cliquez sur « Abréger le mail ! » pour un résumé immédiat de l'email ouvert
- **Choix de la langue** — résumé généré en français ou en anglais, selon votre préférence
- **Extraction sans risque** — le texte est lu directement dans la page Gmail, sans accès à votre compte Google
- **Clé API protégée** — tous les appels à Gemini se font côté serveur, jamais depuis le navigateur
- **Quota gratuit** — 3 résumés par jour, avec suivi visible directement dans la popup

---

## 📥 Installation

1. Ouvrez la page de l'extension sur le **[Chrome Web Store](https://chromewebstore.google.com/detail/AbregeAi/okhmcjapmhjcjakpjlkdoahhjmeoflmi)**
2. Cliquez sur **« Ajouter à Chrome »**
3. Ouvrez un email dans [Gmail](https://mail.google.com), cliquez sur l'icône 🧠 AbregeAi, choisissez votre langue, et lancez le résumé

C'est tout — aucune configuration, aucune clé API à fournir de votre côté.

---

## 🏗️ Stack technique

| Composant | Technologie |
|---|---|
| Extension | JavaScript (Manifest V3) |
| Serveur proxy | Node.js, Express 5 |
| Modèle IA | Google Gemini 2.5 Flash |
| Déploiement serveur | Render |

---

## 🔒 Confidentialité

AbregeAi ne stocke aucun contenu d'email et ne collecte aucune métadonnée (expéditeur, objet, date). Le texte de l'email transite uniquement le temps de générer le résumé, via une connexion HTTPS protégée par CORS.

**[Politique de confidentilaité](https://chrome-extensions-privacy-policies.vercel.app/#abregeai)**

---

## ❤️ Soutenir le projet

Si AbregeAi vous fait gagner du temps, un petit coup de pouce est toujours apprécié :

**[☕ Soutenir sur Ko-fi](https://ko-fi.com/stanjsoue)**

---

## 🤝 Contribuer

Le code source complet (extension + serveur) est disponible dans ce dépôt. Les issues et pull requests sont les bienvenues.

```bash
git checkout -b feature/ma-fonctionnalite
git commit -m "feat: description claire"
git push origin feature/ma-fonctionnalite
```

---

<div align="center">

❤️ — projet open source · *Non affilié à Google.*

</div>
