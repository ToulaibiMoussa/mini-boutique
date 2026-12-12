import { NextResponse } from 'next/server';
import { getProduct } from '@/lib/products';
import { createPayment } from '@/lib/payment';

export async function POST(request) {
  let data;
  try { data = await request.json(); } catch { return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 }); }
  const product = typeof data?.productId === 'string' ? getProduct(data.productId) : null;
  if (!product) return NextResponse.json({ error: 'Produit inconnu.' }, { status: 400 });
  try {
    // Jamais de prix fourni par le client. SITE_URL doit être configurée sur le serveur.
    const result = await createPayment({ product, siteUrl: process.env.SITE_URL });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Le paiement en ligne n’est pas encore disponible.' }, { status: 501 });
  }
}
