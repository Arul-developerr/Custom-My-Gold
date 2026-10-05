import type { DemoPaymentResult, PaymentFields, PaymentMethod } from '../types/payment';

export function paymentErrors(method: PaymentMethod, fields: PaymentFields, amount: number, walletBalance: number): Partial<Record<keyof PaymentFields | 'wallet', string>> {
  if (method === 'UPI') return /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(fields.upi.trim()) ? {} : { upi: 'Please enter a valid fictional UPI ID, such as demo@demo.' };
  if (method === 'Card') {
    const errors: Partial<Record<keyof PaymentFields, string>> = {};
    if (!/^\d{16}$/.test(fields.cardNumber.replace(/\s/g, ''))) errors.cardNumber = 'Please enter a 16-digit demo card number.';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(fields.expiry)) errors.expiry = 'Use MM/YY, with a month from 01 to 12.';
    if (!/^\d{3}$/.test(fields.cvv)) errors.cvv = 'Use a fictional 3-digit CVV.';
    if (!fields.cardholder.trim()) errors.cardholder = 'Please enter a fictional cardholder name.';
    return errors;
  }
  if (method === 'Net Banking') return ['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Other'].includes(fields.bank) ? {} : { bank: 'Select a bank to continue with the demo.' };
  return walletBalance >= amount ? {} : { wallet: 'Insufficient demo balance. Choose another demo payment method.' };
}

// Receives only non-sensitive simulation instructions, never card / CVV / UPI input.
const attempts = new Map<string, Promise<DemoPaymentResult>>();
export function processDemoPayment(input: { attemptId: string; checkoutId: string; amount: number; paymentMethod: PaymentMethod; simulateFailure?: boolean }): Promise<DemoPaymentResult> {
  const previous = attempts.get(input.attemptId);
  if (previous) return previous;
  const operation = new Promise<DemoPaymentResult>((resolve, reject) => {
    if (!Number.isFinite(input.amount) || input.amount <= 0) { reject(new Error('Please review the payment amount.')); return; }
    setTimeout(() => {
      if (input.simulateFailure) { reject(new Error('The demo payment was declined. Your cart is safe; please try again.')); return; }
      resolve({ success: true, transactionId: `CMG-TXN-${crypto.randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase()}`, paidAt: new Date().toISOString(), paymentMethod: input.paymentMethod, amount: input.amount, checkoutId: input.checkoutId });
    }, 1700);
  });
  attempts.set(input.attemptId, operation);
  return operation;
}
