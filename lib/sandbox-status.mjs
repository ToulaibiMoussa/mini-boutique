// Classification des réponses SasPay : aucun succès sans recoupement transaction + montant.
export function classifySandboxStatus(session, transaction, expectedAmount) {
  if (!session || !Number.isSafeInteger(expectedAmount)) return 'unknown';
  if (session.status === 'EXPIRED') return 'expired';
  if (session.status === 'CANCELLED' || session.transaction_status === 'CANCELLED') return 'cancelled';
  if (transaction) {
    if (transaction.id !== session.transaction_id || transaction.currency !== 'XOF' || Number(transaction.requested_amount) !== expectedAmount) return 'unknown';
    if (transaction.status === 'FAILED') return 'failed';
    if (transaction.status === 'CANCELLED') return 'cancelled';
    if (session.status === 'PAID' && session.transaction_status === 'SUCCESS' && transaction.status === 'SUCCESS') return 'paid';
  }
  if (session.transaction_status === 'FAILED') return 'failed';
  if (session.status === 'PENDING' || (transaction && transaction.status === 'PENDING')) return 'pending';
  return 'unknown';
}
