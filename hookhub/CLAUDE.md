# CLAUDE.md

Ce fichier fournit des instructions à Claude Code (claude.ai/code) pour travailler dans ce dépôt.

## Vue d'ensemble du projet

HookHub est un site statique Next.js 15 (App Router) pour découvrir et partager des hooks Claude Code créés par la communauté. Il n'y a pas de backend, pas d'authentification, pas de base de données — toutes les données des hooks se trouvent dans un fichier JSON statique. Le design visuel suit les directives officielles de la marque Anthropic.

## Commandes essentielles

```bash
npm run dev       # Démarrer le serveur de développement sur http://localhost:3000
npm run build     # Build de production
npm run lint      # ESLint
```

## Structure du projet

```
src/
├── app/
│   ├── layout.tsx          # Layout racine : charge les polices Poppins + Lora, définit les métadonnées
│   ├── page.tsx            # Page d'accueil unique — toute la logique est ici
│   └── globals.css         # Variables CSS, imports Tailwind, classes d'animation
├── components/
│   ├── heroes/
│   │   └── Hero.tsx        # ⚠️ MANQUANT — doit être créé (voir ci-dessous)
│   ├── HookCard.tsx        # Carte affichée pour chaque hook
│   └── Footer.tsx          # Footer 4 colonnes avec attribution Anthropic
├── data/
│   └── hooks.json          # Source de vérité pour tous les hooks (18 hooks actuellement)
└── types/
    └── hook.ts             # Interface Hook, enum HookCategory, enum HookType
```

## Mise en page (src/app/page.tsx)

La page d'accueil se rend dans cet ordre :
1. **Header sticky** — logo HookHub (icône orange `#d97757`), champ de recherche (UI uniquement, non fonctionnel), lien icône GitHub
2. **`<Hero />`** — importé depuis `@/components/heroes/Hero.tsx`
3. **Grille hooks en vedette** — grille responsive 3 colonnes, hooks où `featured: true` (5 actuellement)
4. **Grille tous les hooks** — grille responsive 3 colonnes, hooks où `featured: false` (13 actuellement)
5. **`<Footer />`**

Chargement des données :
```ts
import hooksData from '@/data/hooks.json';
const hooks: Hook[] = hooksData.hooks as Hook[];
const featuredHooks = hooks.filter(hook => hook.featured);
const regularHooks = hooks.filter(hook => !hook.featured);
```

## Composant Hero (src/components/heroes/Hero.tsx)

Section hero complète avec :
- **Badge animé** — indicateur "Community-Powered Automation" avec point orange clignotant
- **Titre h1** — "Supercharge Claude Code with powerful hooks" avec texte gradient animé et soulignement SVG dessiné
- **Description** — paragraphe d'accroche
- **Deux boutons CTA** — "Browse Hooks" (plein orange) et "Submit a Hook" (bordure)
- **Stats** — 3 chiffres (50+ hooks, 1.2k téléchargements, 200+ contributeurs)
- **Illustration droite** — visible uniquement sur `lg:`, anneaux concentriques en rotation avec icône centrale et 3 éléments orbitants
- **Arrière-plan décoratif** — orbes gradient flous, grille CSS, nœuds flottants SVG avec lignes de connexion animées

## Modèle de données (src/types/hook.ts)

```ts
interface Hook {
  id: string;
  name: string;
  category: HookCategory;    // clé d'enum ex. "MONITORING", "SECURITY"
  description: string;
  githubUrl: string;
  author: string;
  stars?: number;
  language: string;          // "Python", "TypeScript", "JavaScript", "PHP", "Go"
  hookTypes: HookType[];     // ex. ["PRE_TOOL_USE", "POST_TOOL_USE"]
  lastUpdated?: Date;
  featured?: boolean;
}
```

**Valeurs HookCategory** : `MONITORING`, `SECURITY`, `WORKFLOW`, `TESTING`, `INTEGRATION`, `UTILITY`, `LEARNING`, `TEAM`

**Valeurs HookType** : `PRE_TOOL_USE`, `POST_TOOL_USE`, `USER_PROMPT_SUBMIT`, `NOTIFICATION`, `STOP`, `SUBAGENT_STOP`, `SUBAGENT_START`, `SUBAGENT_STREAM`

Pour ajouter un hook : modifier `src/data/hooks.json` — utiliser les *clés* des enums (pas les valeurs) pour `category` et `hookTypes`.

## Système de design

### Couleurs de la marque Anthropic (variables CSS dans globals.css)

| Variable | Mode clair | Mode sombre | Usage |
|---|---|---|---|
| `--accent` | `#d97757` | `#d97757` | Orange — tous les éléments interactifs, badges, icônes |
| `--background` | `#faf9f5` | `#141413` | Arrière-plan page/cartes |
| `--foreground` | `#141413` | `#faf9f5` | Texte principal |
| `--light-gray` | `#e8e6dc` | `#2a2a29` | Remplissage boutons, arrière-plans subtils |
| `--mid-gray` | `#b0aea5` | `#4a4a48` | Éléments décoratifs |
| `--border` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.1)` | Toutes les bordures |
| `--slate-light` | `#6b7280` | `#6b7280` | Texte secondaire/atténué |

Toujours utiliser `var(--accent)` pour l'orange, ne jamais coder en dur `#d97757` dans le nouveau code (sauf dans globals.css).

### Typographie

- **Titres (h1–h6)** : `font-family: var(--font-poppins)` — variable CSS définie dans layout.tsx
- **Corps de texte** : `font-family: var(--font-lora)` — serif
- **Éléments UI** (boutons, inputs, header, footer) : Poppins via règle CSS globale

### Classes d'animation (définies dans globals.css)

Animations d'entrée — les éléments démarrent à `opacity: 0` et s'animent :
- `.animate-fade-in-up` + `.stagger-1` à `.stagger-6` — fondu + glissement vers le haut décalé
- `.animate-slide-in-left` — glissement depuis la gauche
- `.animate-fade-in` — fondu simple
- `.animate-slide-up` — glissement vers le haut

Animations continues (à utiliser avec parcimonie) :
- `.animate-float` / `.animate-float-delayed` — mouvement flottant doux
- `.animate-pulse-slow` — pulsation d'opacité lente
- `.animate-spin-slow` / `.animate-reverse-spin` — rotation
- `.animate-bounce-slow` — rebond vertical
- `.animate-pulse-glow` — pulsation de lueur orange

### Couleurs des catégories dans HookCard

Chaque `HookCategory` a une couleur prédéfinie dans `HookCard.tsx`. Les points de langage sont aussi colorés (Python : `#3776ab`, TypeScript : `#3178c6`, JavaScript : `#f7df1e`, etc.).

## Détails techniques clés

- **React 19** + **Next.js 15.5** (versions récentes — utiliser les Server Components par défaut)
- **Tailwind CSS v4** — pas de `tailwind.config.js`, configuré via `@theme inline` dans `globals.css`
- **Alias de chemin** : `@/*` pointe vers `./src/*`
- Le mode sombre est automatique via `@media (prefers-color-scheme: dark)` — pas de bouton de bascule
- La barre de recherche dans le header est **non fonctionnelle** (périmètre MVP)

## Stratégie de tests

- Utiliser Playwright MCP pour les tests UI
- Sauvegarder les captures d'écran dans `/memory/screenshots`
