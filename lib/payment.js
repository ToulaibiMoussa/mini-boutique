import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

// Démonstration uniquement : hôte Sandbox fixe, jamais une URL configurable.
const API = 'https://sandbox-api.saspay.me/api/v1';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function key() {
  // Fail closed sur la production et hors aperçu Vercel. Le préfixe seul ne sécurise pas l'environnement.
  const value = process.env.SASPAY_API_KEY;
  if (process.env.VERCEL_ENV !== 'preview' || !value || !value.startsWith('sk_test_')) throw new Error('SANDBOX_UNAVAILABLE');
  return value;
}
function previewOrigin() {
  const host = process.env.VERCEL_URL || '';
  if (!/^[a-z0-9-]+\.vercel\.app$/i.test(host)) throw new Error('SANDBOX_UNAVAILABLE');
  return `https://${host}`;
}
async function call(path, options={}) {
  const response=await fetch(`${API}${path}`, { ...options, headers:{Authorization:`Bearer ${key()}`,'Content-Type':'application/json'}, cache:'no-store', redirect:'error', signal:AbortSignal.timeout(12000) });
  const body=await response.json();
  if (!response.ok || body.success !== true || !body.data) throw new Error('SASPAY_ERROR');
  return body.data;
}
function sign(payload) { return createHmac('sha256', key()).update('sandbox-cookie-v1.'+payload).digest('base64url'); }
function makeCookie(obj) { const p=Buffer.from(JSON.stringify(obj)).toString('base64url'); return `${p}.${sign(p)}`; }
function readCookie(cookie) {
  if (!cookie || cookie.length>2048) return null;
  const [p,s,...rest]=cookie.split('.'); if(!p||!s||rest.length) return null;
  const a=Buffer.from(s), b=Buffer.from(sign(p)); if(a.length!==b.length || !timingSafeEqual(a,b)) return null;
  try { const d=JSON.parse(Buffer.from(p,'base64url').toString()); return UUID.test(d.id) && typeof d.productId==='string' && Number.isSafeInteger(d.exp) && d.exp>Date.now() ? d : null; } catch { return null; }
}
export async function createPayment({ product }) {
  key();
  const result = await call('/checkout-sessions/', { method:'POST', body:JSON.stringify({amount:product.price.toFixed(2),currency:'XOF',country:'SN',description:`Démo Sandbox : ${product.name}`,customer_email:'test@example.invalid',customer_name:'Test Boutique',return_url:`${previewOrigin()}/paiement/retour`}) });
  let url; try { url=new URL(result.checkout_url); } catch { throw new Error('INVALID_CHECKOUT'); }
  if (!UUID.test(result.id || '') || url.protocol!=='https:' || url.hostname!=='sandbox-checkout.saspay.me' || url.port || url.username || url.password) throw new Error('INVALID_CHECKOUT');
  return { url:url.toString(), cookie:makeCookie({id:result.id,productId:product.id,exp:Date.now()+24*60*60*1000}) };
}
export async function verifySandboxReturn(cookie, getProduct) {
  const info=readCookie(cookie); if(!info) return 'unknown';
  const product=getProduct(info.productId); if(!product) return 'unknown';
  const status=await call(`/checkout-sessions/${encodeURIComponent(info.id)}/status/`);
  if(status.id!==info.id) return 'unknown';
  if(status.status!=='PAID' || status.transaction_status!=='SUCCESS') return status.status==='PENDING' ? 'pending' : 'not_paid';
  if(!UUID.test(status.transaction_id || '')) return 'unknown';
  const payment=await call(`/payments/${encodeURIComponent(status.transaction_id)}/verify/`);
  if(payment.id!==status.transaction_id || payment.status!=='SUCCESS' || payment.currency!=='XOF' || Number(payment.requested_amount)!==product.price) return 'unknown';
  return 'paid';
}
export async function verifyPaymentConfirmation() { throw new Error('PAYMENT_NOT_IMPLEMENTED'); }
