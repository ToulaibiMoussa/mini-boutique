import { NextResponse } from 'next/server';
import { verifyPaymentConfirmation } from '@/lib/payment';

export async function POST(request) {
  const rawBody = await request.text();
  try {
    await verifyPaymentConfirmation({ rawBody, headers: request.headers });
    return NextResponse.json({ received: true });
  } catch {
    // N'accepte aucune confirmation avant implémentation de la vérification.
    return NextResponse.json({ error: 'Confirmation non prise en charge.' }, { status: 501 });
  }
}
