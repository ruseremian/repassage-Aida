# Repassage Aïda

Site vitrine de **Repassage Aïda**, service local de repassage à domicile à Ittenheim et dans les environs. Le site présente le service, les tarifs, la zone d’intervention et permet de prendre contact directement par SMS.

## Stack technique

- Next.js 16 avec App Router
- React 19 et TypeScript
- Tailwind CSS 4
- ESLint
- Icônes Lucide React
- Déploiement prévu sur Vercel

Le site est statique, sans base de données, cookies, outil de suivi ou variable d’environnement obligatoire.

## Développement local

Prérequis : Node.js 20.9 ou version ultérieure et npm.

```bash
git clone https://github.com/ruseremian/repassage-Aida.git
cd repassage-Aida
git switch preprod
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

Les informations métier modifiables — numéro de téléphone, prix et zone de service — sont centralisées dans `src/data/business.ts`.

## Vérifications et build de production

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Structure du projet

```text
src/
├── app/          # Route principale, metadata, sitemap et robots
├── components/   # Composants d’interface réutilisables
├── data/         # Informations métier centralisées
├── lib/          # Configuration partagée du site
└── sections/     # Sections de la page d’accueil
public/           # Ressources statiques et visuel Open Graph
```

## Stratégie de branches

- `main` : branche de production. Chaque push déclenche le déploiement Production sur Vercel.
- `preprod` : branche de développement et de pré-production. Chaque push crée un déploiement Preview Vercel.

Le développement courant se fait sur `preprod`. Après validation du déploiement Preview, la branche est fusionnée dans `main` :

```bash
git switch preprod
git pull origin preprod
# développement, vérifications, commit et push
git push origin preprod

git switch main
git merge --ff-only preprod
git push origin main
```

Pour les évolutions importantes, créer une branche courte depuis `preprod`, puis ouvrir une pull request vers `preprod`.

## Déploiement sur Vercel

1. Se connecter à [Vercel](https://vercel.com/new).
2. Importer le dépôt GitHub `ruseremian/repassage-Aida`.
3. Conserver le framework détecté **Next.js** et les réglages de build par défaut.
4. Déployer le projet sans variable d’environnement.
5. Dans **Settings → Git**, vérifier que la branche de production est `main`.

Vercel créera automatiquement :

- un déploiement Production pour `main` ;
- un déploiement Preview pour chaque push sur `preprod`.

La variable facultative `NEXT_PUBLIC_SITE_URL` peut être définie plus tard si un nom de domaine personnalisé est ajouté. Sans elle, le site utilise automatiquement l’URL de production Vercel.

## Contenu et confidentialité

Le site ne contient aucun formulaire serveur, outil d’analyse, cookie publicitaire ou script de suivi. Les liens de contact ouvrent directement l’application SMS ou le téléphone de l’appareil.
