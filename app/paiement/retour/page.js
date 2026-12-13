import Link from 'next/link';
import { cookies } from 'next/headers';
import { verifySandboxReturn } from '@/lib/payment';
import { getProduct } from '@/lib/products';
export const dynamic = 'force-dynamic';

const messages = {
 paid: { title: <>Test <em>confirmé.</em></>, text: 'SasPay a confirmé ce paiement de test. Aucun argent réel n’a été débité et aucune commande n’a été créée.' },
 pending: { title: <>Test en <em>attente.</em></>, text: 'SasPay indique que le test est toujours en attente. Un numéro de test finissant par 9 peut rester en attente indéfiniment. Aucun argent réel n’a été débité.' },
 failed: { title: <>Test <em>échoué.</em></>, text: 'SasPay indique que la dernière tentative de paiement test a échoué. Aucun argent réel n’a été débité et aucune commande n’a été créée.' },
 expired: { title: <>Test <em>expiré.</em></>, text: 'La session de test a expiré. Aucun argent réel n’a été débité et aucune commande n’a été créée.' },
 cancelled: { title: <>Test <em>annulé.</em></>, text: 'SasPay indique que ce test a été annulé. Aucun argent réel n’a été débité et aucune commande n’a été créée.' },
 unknown: { title: <>Statut <em>non confirmé.</em></>, text: 'Nous ne pouvons pas confirmer le statut : le test peut être introuvable, expiré ou temporairement inaccessible. Vérifiez-le aussi dans votre tableau de bord Sandbox. Aucune commande n’a été créée.' }
};
export default async function SandboxReturn(){
 let result='unknown'; try { result=await verifySandboxReturn((await cookies()).get('sandbox_checkout')?.value,getProduct); } catch { /* indisponibilité : jamais présumer un succès */ }
 const message=messages[result] || messages.unknown;
 return <section className="checkout-wrap"><div className="result-card"><span className="result-icon">✳</span><div className="eyebrow">SASPAY SANDBOX · TEST UNIQUEMENT</div><h1>{message.title}</h1><p>{message.text}</p>{(result==='pending' || result==='unknown') && <p>La vérification concerne le dernier test lancé dans ce navigateur. Elle n’est pas automatique : actualisez cette page pour réessayer.</p>}<div className="result-actions"><a href="/paiement/retour" className="button button-dark">Actualiser le statut <span>↻</span></a><Link href="/#collection" className="back-link">Retour à la boutique ↗</Link></div></div></section>
}
