import Link from 'next/link';
import { cookies } from 'next/headers';
import { verifySandboxReturn } from '@/lib/payment';
import { getProduct } from '@/lib/products';
export const dynamic = 'force-dynamic';
export default async function SandboxReturn(){
 let result='unknown'; try { result=await verifySandboxReturn((await cookies()).get('sandbox_checkout')?.value,getProduct); } catch { /* échec fermé */ }
 const paid=result==='paid';
 return <section className="checkout-wrap"><div className="result-card"><span className="result-icon">✳</span><div className="eyebrow">SASPAY SANDBOX · TEST UNIQUEMENT</div><h1>{paid ? <>Test <em>confirmé.</em></> : <>Test <em>non confirmé.</em></>}</h1><p>{paid ? 'SasPay a confirmé ce paiement de test. Aucun argent réel n’a été débité et aucune commande n’a été créée.' : 'Le statut de ce test n’a pas pu être confirmé. Il peut être en attente, échoué ou expiré. Aucun argent réel n’a été débité.'}</p><Link href="/#collection" className="button button-dark">Retour à la boutique <span>↗</span></Link></div></section>
}
