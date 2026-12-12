# Maison Pépites — mini boutique démo

Site Next.js en français avec six produits fictifs. Aucun paiement réel, aucune commande et aucune livraison ne sont possibles. Les pages succès/échec sont des simulations accessibles publiquement : elles ne prouvent jamais qu'un paiement a eu lieu.

## Démarrage local

Avec Node.js 20.9 ou plus récent :

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000. Pour les futures variables, copier `.env.example` vers `.env.local` ; ce fichier est ignoré par Git. N'insérez jamais de clés dans le code ou dans `.env.example`.

## Déploiement GitHub → Vercel

Envoyer tous les fichiers du projet à la racine du dépôt (y compris les dossiers `app`, `components`, `lib`, `public` et le fichier `.env.example`). Ne pas envoyer `node_modules`, `.next`, ni `.env.local`. Importer le dépôt dans Vercel avec le framework Next.js. Le dépôt doit être lié au projet Vercel ; chaque nouveau commit sur `main` pourra déclencher un déploiement.

Dans Vercel, les vraies variables se définissent dans **Project → Settings → Environment Variables**, pour les environnements voulus (Production, Preview, Development), puis il faut redéployer. `SITE_URL` doit contenir l'URL publique correcte pour l'environnement. `SASPAY_API_KEY` et `SASPAY_SECRET` sont uniquement des noms d'exemple, à définir quand un fournisseur sera réellement intégré. Pour cette démo, elles peuvent rester absentes. Ne jamais transmettre les secrets dans le navigateur ou dans Git.

## Intégration de paiement future (pas implémentée)

- `lib/payment.js` est le point unique d'intégration serveur ; `createPayment` et `verifyPaymentConfirmation` échouent volontairement.
- `POST /api/paiement/creer` ne reçoit que `productId`, retrouve le prix et le produit côté serveur et répond 501 tant que le fournisseur n'est pas intégré.
- `POST /api/paiement/confirmation` conserve le corps brut et refuse toutes les notifications (501) tant que leur signature n'est pas vérifiée.
- Avant la mise en production commerciale : implémenter le prestataire avec ses documents officiels, validation et authentification des notifications, vérification du montant et de la devise côté serveur, stockage durable des commandes, contrôle des doublons (idempotence), protection des routes, et vérification serveur de l'état réel avant toute confirmation ou livraison. Les URLs de succès/échec seules ne constituent jamais une preuve. Adapter la devise, les frais et les obligations légales au marché.
