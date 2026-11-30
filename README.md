# Dev'Oc

Monorepo du collectif **Dev-OC** : le site vitrine, le back-office de prospection, l'espace clients, l'atelier de templates d'emails, les démos prospects et les packages TypeScript partagés. Géré avec **Bun** (workspaces + catalogs) et **Turborepo**.

## Structure

```
dev-oc/
├── apps/
│   ├── web/                    # Site vitrine Next.js
│   ├── admin/                  # Back-office Next.js (prospection, crawls, audits)
│   ├── clients/                # Espace clients Next.js (template vierge)
│   ├── email/                  # Atelier de templates React Email
│   └── demos/                  # Démos présentées aux prospects
│       ├── cagnolhes/          # Landing Next.js
│       └── saveurs-aude/       # E-commerce Next.js + Payload CMS
├── packages/
│   ├── auth/                   # @dev-oc/auth — authentification better-auth partagée
│   ├── crawler/                # @dev-oc/crawler — crawler Playwright + Wapalyzer
│   ├── data/                   # @dev-oc/data — schéma Drizzle, client et migrations
│   └── utils/                  # @dev-oc/utils — helpers URL et dates
├── tooling/
│   └── typescript-config/      # tsconfig partagés (base.json, next.json)
├── .github/workflows/          # CI (ci.yml) et migrations de prod (migrate.yml)
├── package.json                # Workspaces, catalogs de versions, outils racine
├── turbo.json                  # Tâches du monorepo
├── biome.jsonc                 # Lint + format + assist
├── knip.json                   # Audit de code mort
├── lefthook.yml                # Hooks Git
├── commitlint.config.js        # Convention de messages de commit
├── .envrc                      # Environnement de dev (direnv)
└── Justfile                    # Raccourcis de commandes
```

Chaque app et package a son propre `readme.md` avec le détail de ses scripts.

## Applications et packages

| Workspace         | Chemin                    | Rôle                                                                                                                                |
| ----------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `web`             | `apps/web`                | Next.js 16 (App Router, Turbopack). Vitrine publique : animations GSAP / Motion / Three.js, pages packs et pages légales. Port 3000 |
| `admin`           | `apps/admin`              | Next.js 16 (App Router, Turbopack). Back-office : better-auth, Postgres/Neon via Drizzle ORM, files Inngest, Vercel Blob. Port 3001 |
| `clients`         | `apps/clients`            | Next.js 16 (App Router, Turbopack). Espace clients, template vierge. Port 3002                                                      |
| `email`           | `apps/email`              | Templates transactionnels React Email, avec preview live dans le navigateur                                                         |
| `cagnolhes`       | `apps/demos/cagnolhes`    | Démo prospect : landing Next.js 16, shadcn/ui, Base UI. Port 3000                                                                   |
| `saveurs-aude`    | `apps/demos/saveurs-aude` | Démo prospect : e-commerce Next.js 16 + Payload CMS (Postgres, Stripe, Resend). Port 3000                                           |
| `@dev-oc/auth`    | `packages/auth`           | Authentification better-auth (serveur, route, proxy, hooks client). Consommé par `admin` et `clients`                               |
| `@dev-oc/data`    | `packages/data`           | Schéma Drizzle, client Neon et migrations de la base partagée. Consommé par `admin`                                                 |
| `@dev-oc/crawler` | `packages/crawler`        | Crawl de pages, extraction de métadonnées et détection de technologies. Consommé par `admin`                                        |
| `@dev-oc/utils`   | `packages/utils`          | Helpers sans dépendances, exportés en sous-chemins (`/url`, `/dates`)                                                               |

`tooling/typescript-config` n'est pas un package npm : c'est un dossier de `tsconfig` que les workspaces étendent par chemin relatif.

## Prérequis

| Outil                                 | Requis                                                            | Installation                   |
| ------------------------------------- | ----------------------------------------------------------------- | ------------------------------ |
| [Bun](https://bun.sh)                 | oui — runtime et gestionnaire de paquets                          | `brew install oven-sh/bun/bun` |
| [Git](https://git-scm.com/)           | oui                                                               | `brew install git`             |
| [Node.js](https://nodejs.org/)        | oui — `.envrc` s'arrête sans lui, et certains outils s'y appuient | `brew install node`            |
| [direnv](https://direnv.net/)         | oui — prépare l'environnement automatiquement                     | `brew install direnv`          |
| [just](https://github.com/casey/just) | optionnel — raccourcis du `Justfile`                              | `brew install just`            |

La version de Bun utilisée par le repo est épinglée dans le champ `packageManager` du `package.json` racine ; la CI s'en sert pour installer la même.

Pour direnv, activez le hook dans votre shell (zsh ici) puis rechargez :

```bash
echo 'eval "$(direnv hook zsh)"' >> ~/.zshrc && source ~/.zshrc
```

Extensions d'éditeur recommandées : [Biome](https://biomejs.dev/guides/editors/first-party-extensions/) (format et lint à la sauvegarde) et Tailwind CSS IntelliSense.

## Démarrage

```bash
git clone https://github.com/devoc-admin/devoc.git
cd devoc
direnv allow      # première fois — voir ci-dessous
just dev          # ou: bun x turbo dev --filter=web — http://localhost:3000
just dev admin    # back-office — http://localhost:3001
just dev clients  # espace clients — http://localhost:3002
```

`direnv allow` déclenche le `.envrc`, qui vérifie la présence de git/bun/node, ajoute les binaires locaux au `PATH`, installe les dépendances (`bun install`), installe les hooks Git (`lefthook install`), désactive la télémétrie Next et Turbo, charge `.env`/`.env.local` s'ils existent et définit des placeholders sûrs pour les variables référencées par `turbo.json`.

## Commandes

Les tâches passent par Turborepo, qui met en cache les résultats et ne relance que ce qui a changé.

```bash
bun x turbo dev --filter=web        # ou: just dev
bun x turbo dev --filter=admin      # ou: just dev admin
bun x turbo dev --filter=clients    # ou: just dev clients
bun x turbo build --filter=web      # ou: just build
bun x turbo typecheck               # tout le monorepo
bun x turbo ci                      # lint + format + assist, sans écriture
bun x turbo boundaries              # vérifie les frontières entre workspaces
```

| Tâche       | Ce qu'elle fait                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------ |
| `dev`       | Serveur de développement (persistante, non mise en cache)                                                    |
| `build`     | Build de production. Toutes les apps Next en ont un (`web`, `admin`, `clients`, `cagnolhes`, `saveurs-aude`) |
| `ci`        | `biome ci` : lint + format + assist en une passe, sans écriture — ce que lance la CI                         |
| `lint`      | `ultracite check` (Biome)                                                                                    |
| `typecheck` | `tsc --noEmit`                                                                                               |

Ce sont les tâches du `turbo.json` racine (plus `format`). `saveurs-aude` déclare en plus, dans son propre `turbo.json`, `gen:types` et `gen:map` (lancées avant son `build`), `gen:check`, `db:deploy` et `db:migration:check`. `lint:fix` et `format:fix` existent en scripts de workspace uniquement : lancez-les avec `bun run --filter <app> lint:fix`.

`--filter` cible un workspace par le champ `name` de son `package.json` (`web`, `admin`, `clients`, `email`, `@dev-oc/crawler`…). Ajoutez `--affected` pour ne traiter que les workspaces touchés depuis la branche de base.

Sans `--filter`, `turbo dev` démarre tous les serveurs de dev en parallèle. `web`, `email` et les deux démos écoutent tous sur le port 3000, donc lancez-les séparément ; `admin` (3001) et `clients` (3002) cohabitent sans conflit.

Le `Justfile` racine expose les mêmes raccourcis (`just install`, `just dev [app]`, `just build [app]`, `just lint [app]`, `just typecheck [app]`, `just clean`, `just versions`, `just help`), avec `web` comme app par défaut. Chaque app a aussi son `Justfile` local.

## Gestion des dépendances

Les versions partagées sont centralisées dans les **catalogs Bun** du `package.json` racine, par thème : `react`, `next`, `tailwind`, `ui`, `tooling`, `testing`, `email`, `forms`, `crawler`, `vercel`.

Un workspace y fait référence au lieu de figer une version :

```json
{
  "dependencies": {
    "react": "catalog:react",
    "lucide-react": "catalog:ui"
  }
}
```

Une seule ligne à modifier pour mettre à jour la version partout. Si une dépendance est déjà dans un catalog, utilisez `catalog:<nom>` plutôt qu'une version littérale.

> ⚠️ Lancez toujours `bun install` et `bun run update` **depuis la racine**, et respectez l'ordre des flags : `bun run --filter <app> <script>`. Écrit à l'envers (`bun --filter <app> run <script>`) ou avec `bun x --filter`, bun interprète `--filter` comme un flag d'installation, remonte les plages de versions des catalogs et réécrit `bun.lock` sans rien signaler. Si cela arrive : `git checkout -- package.json apps/*/package.json bun.lock`.

```bash
bun install                              # installe tous les workspaces
bun add <paquet> --filter=web            # ajoute une dépendance à un workspace
bun add <paquet> --dev                   # dépendance de développement
bun run update                           # mise à jour interactive, récursive, en dernières versions
```

## Qualité de code

- **Biome** (via [ultracite](https://www.ultracite.ai/)) pour le lint, le format et les actions d'assist (tri des imports, des attributs, des clés). Configuration à la racine dans `biome.jsonc`.
- **knip** pour l'audit de code mort : `bun x knip` signale fichiers, exports, dépendances et entrées de catalog inutilisés.
- **TypeScript** en `strict`, configs partagées dans `tooling/typescript-config`.
- **Tests** : aucune suite pour l'instant. `packages/crawler` expose un script `test` (`bun test`) mais ne contient pas encore de fichier de test.

### Hooks Git (lefthook)

Installés automatiquement par `.envrc`, définis dans `lefthook.yml` :

| Hook         | Vérifications                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | `ultracite fix` sur les fichiers indexés (corrections réindexées), `turbo typecheck --affected`, `turbo boundaries` |
| `commit-msg` | `commitlint`                                                                                                        |
| `pre-push`   | `bun install --frozen-lockfile` — le lockfile doit être à jour                                                      |

### Messages de commit

Convention [Conventional Commits](https://www.conventionalcommits.org/fr/) (`@commitlint/config-conventional`) : `feat`, `fix`, `refactor`, `chore`, `docs`, `style`, `test`, `perf`, `ci`, `build`.

```
feat(admin): ajoute le filtre par département sur les prospects
fix(crawler): corrige la normalisation des URLs relatives
```

## Secrets et variables d'environnement

Les secrets locaux vivent dans des fichiers `.env.local` non versionnés, un par
workspace (`apps/admin/.env.local`, etc.). Ils sont chargés trois fois plutôt
qu'une : par `.envrc` (direnv), par Next.js et par Bun lui-même — aucun wrapper
n'est nécessaire autour des scripts.

| Workspace                 | Variables                                                                                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/web`                | aucune                                                                                                                                        |
| `apps/clients`            | aucune                                                                                                                                        |
| `apps/admin`              | `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BLOB_READ_WRITE_TOKEN`, `VERCEL_BLOB_URL`, `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, `INNGEST_DEV`            |
| `apps/demos/cagnolhes`    | aucune                                                                                                                                        |
| `apps/demos/saveurs-aude` | `DATABASE_URL`, `PAYLOAD_SECRET`, `BLOB_READ_WRITE_TOKEN`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_URL`, clés Stripe et Resend — voir son readme |

En production, les variables sont définies dans le dashboard Vercel de chaque
app, pour les environnements **Production** et **Preview**. Les variables
marquées _sensitive_ ne peuvent pas être récupérées en local avec
`vercel env pull`.

### Secrets GitHub Actions

Dans **Settings → Secrets and variables → Actions** :

| Secret         | Utilisé par                                | Rôle                                                              |
| -------------- | ------------------------------------------ | ----------------------------------------------------------------- |
| `DATABASE_URL` | `ci.yml` (job build)                       | Base partagée : `@dev-oc/auth` la vérifie pendant le `next build` |
| `DATABASE_URL` | `migrate.yml` (environnement `production`) | Postgres de production, pour les migrations Drizzle               |

Le build de `saveurs-aude` en CI n'utilise aucun secret : il tourne sur un
Postgres jetable avec un `PAYLOAD_SECRET` factice.

## CI/CD

**`ci.yml`** — sur push sur `main` et sur les pull requests, en jobs parallèles, pour les workspaces affectés : typecheck, `turbo boundaries`, `turbo ci` (lint + format) et build. `saveurs-aude` est construit dans un job séparé (`build-saveurs-aude`) qui démarre un Postgres jetable et y applique les migrations Payload avant le build.

**`migrate.yml`** — une fois `ci.yml` terminé avec succès sur `main` (ou sur déclenchement manuel) : applique les migrations Drizzle de production depuis `packages/data`. Seul secret requis : `DATABASE_URL`.

Le build et le déploiement des apps sont assurés par l'intégration Git de Vercel, pas par GitHub Actions : chaque push sur `main` déclenche un déploiement de production, chaque PR une preview. Les variables d'environnement de build vivent dans le dashboard Vercel de chaque projet.

| Projet Vercel    | App                                                                      |
| ---------------- | ------------------------------------------------------------------------ |
| `devoc-web`      | `web`                                                                    |
| `devoc-admin`    | `admin`                                                                  |
| `devoc-clients`  | `clients`                                                                |
| `demo-cagnolhes` | `cagnolhes`                                                              |
| `devoc`          | `saveurs-aude` — migrations Payload lancées par le build (`vercel.json`) |

`main` est protégée : les changements passent obligatoirement par une pull request avec les checks de la CI au vert.

## Dépannage

**`command not found: bun`** — installez Bun (`brew install oven-sh/bun/bun`) ; `.envrc` ajoute `~/.bun/bin` au `PATH`.

**Le port 3000 est déjà utilisé** — `web`, `email` et les démos l'utilisent tous ; lancez-les séparément avec `--filter`.

**Erreurs de secrets manquants au démarrage d'une app Next** — vérifiez que le `.env.local` du workspace existe et contient les variables listées dans son readme.

**Erreurs « module not found » ou builds incohérents** — nettoyez et réinstallez :

```bash
just clean        # supprime .turbo, node_modules et les .next des apps
bun install
```

**Les changements de `.envrc` ne sont pas pris en compte** — direnv demande une confirmation à chaque modification : relancez `direnv allow`.

## Ressources

[Bun](https://bun.sh/docs) · [Turborepo](https://turborepo.com/docs) · [Next.js](https://nextjs.org/docs) · [React](https://react.dev/) · [TypeScript](https://www.typescriptlang.org/docs/) · [Tailwind CSS](https://tailwindcss.com/docs) · [Biome](https://biomejs.dev/) · [Drizzle ORM](https://orm.drizzle.team/docs/overview) · [React Email](https://react.email/docs) · [Payload CMS](https://payloadcms.com/docs)
