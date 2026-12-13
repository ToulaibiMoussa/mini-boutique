import { NextResponse } from 'next/server';
import { getProduct } from '@/lib/products';
import { createPayment } from '@/lib/payment';
export async function POST(request) {
  let data; try { data=await request.json(); } catch { return NextResponse.json({error:'Requête invalide.'},{status:400}); }
  const product=typeof data?.productId==='string' ? getProduct(data.productId) : null;
  if(!product) return NextResponse.json({error:'Produit inconnu.'},{status:400});
  try {
    const {url,cookie}=await createPayment({product});
    const response=NextResponse.json({url});
    response.cookies.set('sandbox_checkout',cookie,{httpOnly:true,secure:true,sameSite:'lax',path:'/',maxAge:86400});
    return response;
  } catch { return NextResponse.json({error:'Le paiement test Sandbox est indisponible. Aucun paiement réel n’a été lancé.'},{status:503}); }
}
