# NEXUS GAMING CLUB

Application de démonstration React + Vite pour NEXUS GAMING CLUB. Le site public et l’administration ont des layouts et des routes distincts.

## 🌐 Accès au site

[🚀 Ouvrir NEXUS en local](http://localhost:5173) *(après avoir lancé `npm run dev`)*

![Animation violette de chargement en colonnes](./docs/wave-columns.svg)

**🚧 En cours...** Le déploiement public du site est en préparation. Son adresse sera ajoutée ici dès qu’elle sera disponible.

## Pages et fonctionnalités

- Site public : accueil, à propos, huit gaming zones avec fiches dédiées, réservation, Kids Zone, café, store, panier, abonnements, tournois, contact et compte client.
- Réservations : créneaux calculés selon les réservations existantes, prix par durée, confirmation et annulation depuis le compte.
- Store et café : recherche/filtre du catalogue, favoris client, panier persistant et commande simulée.
- Administration (`/admin`) : tableau de bord et gestion des réservations, zones, clients, abonnements, tournois, produits, commandes, messages, statistiques et paramètres.
- Gestion de Kids Zone : formulaire de demande de visite; les demandes sont consultables dans **Admin > Messages**.

## Système de boutons

Le composant réutilisable `src/components/Button.jsx` propose les variantes `neon-cyan`, `neon-purple`, `neon-blue`, `neon-gradient`, `solid-neon`, `outline`, `ghost`, `danger` et `success`. Il accepte aussi les tailles `sm`, `md`, `lg`, les liens (`to` ou `href`), les icônes (`iconOnly`), `fullWidth`, `loading` et `disabled`.

```jsx
<Button variant="neon-cyan" to="/booking">
  Réserver
</Button>
```

## Lancer le projet

```powershell
npm install
npm run dev
```

Ouvre ensuite l’adresse indiquée par Vite, généralement `http://localhost:5173`.

Pour vérifier le projet :

```powershell
npm run lint
npm run build
```

## Comptes de démonstration

- Client : `player@nexus.gg` / `nexus123`
- Admin : `admin@nexus.gg` / `nexusadmin`

Le formulaire d’inscription accepte une adresse e-mail valide et un mot de passe d’au moins huit caractères.

La page `/kids-zone` sert de menu pour choisir une activité. Chaque activité possède sa propre page (`/kids-zone/slides`, `/kids-zone/ball-pit`, `/kids-zone/games`, `/kids-zone/workshops`, `/kids-zone/stories`). Le formulaire de demande de visite stocke uniquement les coordonnées de l’adulte accompagnant, la date souhaitée et le nombre d’enfants, dans le navigateur. Les demandes apparaissent dans **Admin > Messages**.

## Limites du prototype

Les réservations, demandes Kids Zone, panier, favoris, profils, commandes, inscriptions et paramètres sont enregistrés dans le `localStorage` du navigateur. Les comptes de démonstration sont `player@nexus.gg` / `nexus123` et `admin@nexus.gg` / `nexusadmin`.

Cette application n’a pas de backend : l’authentification et les rôles côté navigateur ne sont **pas sécurisés pour la production**, et les modifications locales ne sont pas synchronisées entre appareils. Aucun paiement, courriel ou réservation réelle n’est effectué. Les contenus, tarifs et équipements sont des données de démonstration; la Kids Zone est un concept à confirmer avant toute visite.
