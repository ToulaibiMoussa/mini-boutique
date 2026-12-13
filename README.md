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

## Test SasPay Sandbox uniquement

Cette version d'essai active le checkout uniquement si `VERCEL_ENV=preview`, avec une clé `SASPAY_API_KEY` commençant par `sk_test_`. Le serveur appelle exclusivement `https://sandbox-api.saspay.me/api/v1` et n'accepte comme redirection que `sandbox-checkout.saspay.me` ; ne changez jamais cette adresse pour tester. L'environnement est déterminé par l'hôte appelé, pas seulement par le préfixe de la clé. Renseignez la clé seulement dans les variables Vercel **Preview**, puis déployez une branche non-main. La production reste désactivée, même si une clé y était placée.

Le retour test utilise un cookie temporaire signé et revérifie le statut de session et la transaction auprès de SasPay, avec devise et prix serveur ; ce n'est pas un système de commande. La page de paiement Sandbox est créée avec des coordonnées factices. Certains parcours Sandbox peuvent ne pas rediriger automatiquement ; aucun webhook n'est configuré. Les aperçus Vercel peuvent nécessiter une authentification, ce qui peut empêcher des notifications externes.

Cette démo n'enregistre pas de commandes durables, ne traite pas les webhooks et ne permet pas de paiement réel. Il faudra une base durable, des webhooks signés, l'idempotence, le rapprochement fiable, la sécurité, la protection de la route de création et des tests approfondis avant toute utilisation réelle. Aucune intégration réelle n'est activée.

## Vérifier un test en attente ou en échec

Après avoir démarré un test Sandbox, si SasPay reste sur sa page ou ne revient pas automatiquement, revenir à la boutique dans le même navigateur et sur la même adresse d’aperçu, puis cliquer « Vérifier le dernier test lancé ». La page de statut interroge SasPay lors de son ouverture ou d’un clic sur « Actualiser le statut ». Le résultat reste limité au dernier test du navigateur pendant 24 h : ce n'est pas une commande enregistrée. Le numéro de test se terminant par 9 peut rester en attente indéfiniment ; 0 simule un succès, 1 un échec. Le statut peut ne pas refléter une tentative de paiement rejetée que SasPay n'attache pas à la session : dans ce cas, consulter le tableau de bord Sandbox.

Le webhook est volontairement désactivé (501), aucun traitement automatique ou base persistante n’existe. Ne pas enregistrer cette URL chez SasPay avant qu’une implémentation avec stockage durable, protection et vérification de signature soit livrée et testée. La production réelle reste interdite.
