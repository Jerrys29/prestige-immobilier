# 🏛️ Prestige Immobilier

<div align="center">

![Prestige Immobilier Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

**Une plateforme immobilière de luxe moderne et élégante**

[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

[Démo en ligne](https://ai.studio/apps/drive/1jVj9c6xyytM7gv08DD2gfBF4DvceSBuP) • [Documentation](#documentation) • [Installation](#installation)

</div>

---

## 📋 Table des Matières

- [À Propos](#à-propos)
- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Installation](#installation)
- [Structure du Projet](#structure-du-projet)
- [Design System](#design-system)
- [Pages Disponibles](#pages-disponibles)
- [Composants](#composants)
- [Développement](#développement)
- [Déploiement](#déploiement)
- [Roadmap](#roadmap)
- [Contribuer](#contribuer)

---

## 🎯 À Propos

**Prestige Immobilier** est une application web moderne dédiée à l'immobilier de luxe sur la Côte d'Azur. Elle offre une expérience utilisateur premium pour la recherche, la vente et la location de biens d'exception.

### 🌟 Points Forts

- **Design Premium** : Interface élégante avec effets glassmorphism et animations fluides
- **Expérience Utilisateur** : Navigation intuitive et responsive sur tous les appareils
- **Performance** : Optimisé avec Vite pour des temps de chargement ultra-rapides
- **Type-Safe** : Développé en TypeScript pour une meilleure maintenabilité
- **SEO Ready** : Structure optimisée pour le référencement naturel

---

## ✨ Fonctionnalités

### 🏠 Gestion Immobilière

- ✅ **Recherche Avancée** : Filtres par localisation, type de bien, budget
- ✅ **Fiches Détaillées** : Informations complètes avec galerie photos, carte interactive
- ✅ **Estimation Gratuite** : Formulaire d'estimation en ligne en 2 minutes
- ✅ **Favoris** : Système de sauvegarde des biens préférés
- ✅ **Comparateur** : Comparaison de plusieurs propriétés

### 💬 Interaction Client

- ✅ **Chat Widget** : Assistance en temps réel avec les agents
- ✅ **Formulaires de Contact** : Prise de rendez-vous et demandes d'information
- ✅ **Alertes Email** : Notifications pour les nouveaux biens
- ✅ **Espace Client** : Gestion du compte et des favoris

### 🎨 Design & UX

- ✅ **Animations Personnalisées** : Transitions fluides et micro-interactions
- ✅ **Mode Responsive** : Adapté mobile, tablette et desktop
- ✅ **Accessibilité** : Conforme aux standards WCAG
- ✅ **Cookies RGPD** : Bannière de consentement conforme

---

## 🛠️ Technologies

### Frontend

| Technologie | Version | Usage |
|------------|---------|-------|
| **React** | 19.2.4 | Framework UI |
| **TypeScript** | 5.8.2 | Typage statique |
| **Vite** | 6.2.0 | Build tool & dev server |
| **Tailwind CSS** | 3.x | Framework CSS |
| **Lucide React** | 0.563.0 | Icônes |
| **React Router** | 7.13.0 | Routing |

### Outils de Développement

- **PostCSS** : Traitement CSS
- **Autoprefixer** : Compatibilité navigateurs
- **ESLint** : Linting JavaScript/TypeScript
- **Prettier** : Formatage du code

---

## 🚀 Installation

### Prérequis

- **Node.js** : Version 18.x ou supérieure
- **npm** ou **yarn** : Gestionnaire de paquets

### Étapes d'Installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/votre-username/prestige-immobilier.git
   cd prestige-immobilier
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   ```bash
   cp .env.example .env.local
   ```
   
   Éditer `.env.local` et ajouter votre clé API Gemini :
   ```env
   GEMINI_API_KEY=votre_cle_api_ici
   ```

4. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

5. **Ouvrir dans le navigateur**
   ```
   http://localhost:5173
   ```

---

## 📁 Structure du Projet

```
prestige-immobilier/
├── components/           # Composants réutilisables
│   ├── Navbar.tsx       # Barre de navigation
│   ├── Footer.tsx       # Pied de page
│   ├── PropertyCard.tsx # Carte de propriété
│   ├── ChatWidget.tsx   # Widget de chat
│   └── CookieBanner.tsx # Bannière cookies
├── pages/               # Pages de l'application
│   ├── Home.tsx         # Page d'accueil
│   ├── PropertyDetail.tsx # Détail d'un bien
│   ├── Sell.tsx         # Page vendre
│   ├── Rent.tsx         # Page louer
│   ├── Estimate.tsx     # Estimation
│   ├── Agency.tsx       # À propos de l'agence
│   ├── Contact.tsx      # Contact
│   ├── Blog.tsx         # Blog immobilier
│   ├── FAQ.tsx          # Questions fréquentes
│   ├── Account.tsx      # Espace client
│   ├── Legal.tsx        # Mentions légales
│   └── Careers.tsx      # Recrutement
├── App.tsx              # Composant principal
├── index.tsx            # Point d'entrée
├── index.html           # Template HTML
├── index.css            # Styles globaux
├── constants.ts         # Données mock
├── types.ts             # Types TypeScript
├── vite.config.ts       # Configuration Vite
├── tailwind.config.js   # Configuration Tailwind
├── postcss.config.js    # Configuration PostCSS
├── tsconfig.json        # Configuration TypeScript
└── package.json         # Dépendances
```

---

## 🎨 Design System

### Palette de Couleurs

```css
--primary: #2C3E50    /* Bleu marine élégant */
--accent: #C9A962     /* Or raffiné */
--bg-dark: #1A1A2E    /* Fond sombre */
```

### Typographie

- **Titres** : Playfair Display (Serif élégant)
- **Corps** : Inter (Sans-serif moderne)

### Animations Personnalisées

- `animate-fade-in-up` : Apparition avec translation verticale
- `animate-slide-in-left/right` : Glissement latéral
- `animate-scale-in` : Zoom progressif
- `animate-floating` : Effet flottant
- `animate-shimmer` : Effet brillant

### Effets Visuels

- **Glassmorphism** : Effet verre dépoli avec `backdrop-filter`
- **Hover Effects** : Transformations au survol
- **Smooth Transitions** : Transitions fluides avec cubic-bezier
- **Custom Scrollbar** : Barre de défilement personnalisée

---

## 📄 Pages Disponibles

| Route | Page | Description |
|-------|------|-------------|
| `#/` | Home | Page d'accueil avec recherche et biens vedettes |
| `#/property/:id` | PropertyDetail | Détails complets d'une propriété |
| `#/sell` | Sell | Formulaire pour vendre un bien |
| `#/rent` | Rent | Recherche de biens en location |
| `#/estimate` | Estimate | Estimation gratuite en ligne |
| `#/agency` | Agency | Présentation de l'agence |
| `#/contact` | Contact | Formulaire de contact |
| `#/blog` | Blog | Articles immobiliers |
| `#/faq` | FAQ | Questions fréquentes |
| `#/account` | Account | Espace client personnel |
| `#/legal` | Legal | Mentions légales et CGU |
| `#/careers` | Careers | Offres d'emploi |

---

## 🧩 Composants

### Navbar
Navigation principale avec :
- Logo animé
- Menu responsive
- Icônes d'action (favoris, compte)
- Bouton d'appel direct
- Effet de transparence au scroll

### PropertyCard
Carte de propriété affichant :
- Image principale avec badges (Exclusif, Nouveau)
- Prix et localisation
- Caractéristiques (surface, pièces)
- Bouton d'action
- Effet hover élégant

### ChatWidget
Widget de chat flottant avec :
- Indicateur de présence
- Interface de messagerie
- Animation d'ouverture/fermeture
- Badge de notification

### CookieBanner
Bannière RGPD avec :
- Message personnalisé
- Boutons Accepter/Refuser
- Stockage localStorage
- Animation d'apparition

### Footer
Pied de page complet avec :
- Liens de navigation
- Informations de contact
- Réseaux sociaux
- Newsletter
- Mentions légales

---

## 💻 Développement

### Scripts Disponibles

```bash
# Démarrer le serveur de développement
npm run dev

# Compiler pour la production
npm run build

# Prévisualiser le build de production
npm run preview

# Linter le code
npm run lint

# Formater le code
npm run format
```

### Bonnes Pratiques

1. **Composants** : Créer des composants réutilisables et modulaires
2. **Types** : Toujours typer les props et les états
3. **CSS** : Utiliser les classes Tailwind et les animations personnalisées
4. **Performance** : Lazy loading des images et code splitting
5. **Accessibilité** : Ajouter les attributs ARIA appropriés

### Ajouter une Nouvelle Page

1. Créer le fichier dans `/pages/NomPage.tsx`
2. Ajouter la route dans `App.tsx`
3. Mettre à jour la navigation dans `Navbar.tsx`
4. Ajouter le lien dans `Footer.tsx` si nécessaire

---

## 🌐 Déploiement

### Build de Production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

### Déploiement sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Déploiement sur Netlify

```bash
# Installer Netlify CLI
npm i -g netlify-cli

# Déployer
netlify deploy --prod
```

### Variables d'Environnement

Configurer les variables suivantes sur votre plateforme de déploiement :

- `GEMINI_API_KEY` : Clé API pour l'intégration Gemini
- `VITE_API_URL` : URL de l'API backend (si applicable)

---

## 🗺️ Roadmap

### Phase 1 : Améliorations Visuelles ✅
- [x] Créer `index.css` avec animations personnalisées
- [x] Configurer Tailwind localement
- [x] Optimiser les transitions et effets

### Phase 2 : Fonctionnalités Avancées 🚧
- [ ] Intégration Google Maps réelle
- [ ] Système de filtres avancés
- [ ] Comparateur de biens
- [ ] Visite virtuelle 360°
- [ ] Mode sombre

### Phase 3 : Backend & API 📅
- [ ] API REST pour les propriétés
- [ ] Authentification utilisateur (JWT)
- [ ] Base de données (PostgreSQL)
- [ ] Upload d'images
- [ ] Système de favoris persistant

### Phase 4 : Optimisations 📅
- [ ] SEO avancé avec React Router
- [ ] PWA (Progressive Web App)
- [ ] Optimisation des images (WebP, lazy loading)
- [ ] Tests unitaires et E2E
- [ ] Analytics et tracking

---

## 🤝 Contribuer

Les contributions sont les bienvenues ! Voici comment participer :

1. **Fork** le projet
2. **Créer** une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. **Commit** vos changements (`git commit -m 'Add some AmazingFeature'`)
4. **Push** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrir** une Pull Request

### Guidelines

- Respecter la structure du projet
- Suivre les conventions de nommage
- Ajouter des tests si applicable
- Documenter les nouvelles fonctionnalités

---

## 📝 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👥 Auteurs

- **Équipe Prestige Immobilier** - *Développement initial*

---

## 📞 Contact

- **Email** : contact@prestige-immobilier.fr
- **Téléphone** : 01 23 45 67 89
- **Adresse** : 123 Promenade des Anglais, 06000 Nice

---

## 🙏 Remerciements

- [React](https://reactjs.org/) pour le framework
- [Tailwind CSS](https://tailwindcss.com/) pour le système de design
- [Lucide](https://lucide.dev/) pour les icônes
- [Vite](https://vitejs.dev/) pour l'outil de build
- [Picsum](https://picsum.photos/) pour les images placeholder

---

<div align="center">

**Fait avec ❤️ par l'équipe Prestige Immobilier**

[⬆ Retour en haut](#-prestige-immobilier)

</div>
