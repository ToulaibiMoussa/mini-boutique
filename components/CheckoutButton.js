'use client';
import { useState } from 'react';
export default function CheckoutButton({ productId }) {
 const [message,setMessage]=useState(''); const [loading,setLoading]=useState(false);
 async function start(){setLoading(true);setMessage('');try { const response=await fetch('/api/paiement/creer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({productId})}); const body=await response.json(); if(!response.ok) throw new Error(body.error || 'Une erreur est survenue.'); if(body.url && new URL(body.url).protocol === 'https:') window.location.assign(body.url); else throw new Error('Le paiement n’est pas disponible.'); } catch(e){setMessage(e.message || 'Une erreur est survenue.')}finally{setLoading(false)}}
 return <><button className="button button-dark checkout-button" type="button" onClick={start} disabled={loading}>{loading ? 'Chargement…' : 'Tester SasPay (Sandbox)'} <span>↗</span></button>{message && <p className="error-message" role="alert">{message}</p>}</>
}
