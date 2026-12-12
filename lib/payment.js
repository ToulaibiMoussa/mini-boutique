import 'server-only';

// Point unique d'intégration du futur prestataire. Ne jamais exposer ces secrets au navigateur.
// Le fournisseur n'est pas intégré : ces fonctions échouent volontairement.
export async function createPayment({ product, siteUrl }) {
  // TODO : lire process.env.SASPAY_API_KEY et process.env.SASPAY_SECRET ici,
  // créer une transaction côté serveur avec le prix de product et siteUrl,
  // enregistrer la commande et retourner l'URL sécurisée fournie par le prestataire.
  void product; void siteUrl;
  throw new Error('PAYMENT_NOT_IMPLEMENTED');
}

export async function verifyPaymentConfirmation({ rawBody, headers }) {
  // TODO : vérifier la signature du prestataire sur le corps brut avec SASPAY_SECRET,
  // vérifier le montant, la devise et la référence côté serveur, puis traiter
  // la confirmation de façon idempotente dans une base de données durable.
  void rawBody; void headers;
  throw new Error('PAYMENT_NOT_IMPLEMENTED');
}
