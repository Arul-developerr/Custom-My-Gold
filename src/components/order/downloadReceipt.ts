import receiptStyles from './gold-receipt.css?raw';

/** Produces a real, self-contained HTML receipt. The browser can print it to PDF. */
export function receiptDocument(paper: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CUSTOM MY GOLD — Gold Order Receipt</title><style>:root{--color-brand-primary:#011A0F;--color-brand-cream:#F7F2E8;--color-brand-white:#FFFCF5;--color-brand-champagne:#C7A45A;--color-brand-light-gold:#E8D29A;--color-brand-text:#132019;--color-brand-muted:#68716B;--font-display:Georgia,serif;--font-sans:Arial,sans-serif}*{box-sizing:border-box}body{margin:0;background:#f7f2e8;color:#132019;font-family:Arial,sans-serif}p,h1,h2,h3,dl,dd{margin:0}svg{vertical-align:middle} ${receiptStyles} .gold-receipt-paper{width:calc(100% - 32px);max-width:440px;margin:24px auto;clip-path:none!important;transform:none!important;opacity:1!important}[data-rp-row]{opacity:1!important;transform:none!important}</style></head><body>${paper}</body></html>`;
}
export async function downloadReceipt(paper: HTMLElement, transactionId: string) {
  const clone = paper.cloneNode(true) as HTMLElement;
  clone.dataset.receiptState = 'complete';
  const originalLogo = paper.querySelector<HTMLImageElement>('img');
  const savedLogo = clone.querySelector<HTMLImageElement>('img');
  if (originalLogo && savedLogo) {
    const response = await fetch(originalLogo.src);
    if (!response.ok) throw new Error('The logo could not be added to your receipt. Please try again.');
    const data = await response.blob();
    savedLogo.src = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error('Please try downloading your receipt again.')); reader.readAsDataURL(data);
    });
  }
  const file = new Blob([receiptDocument(clone.outerHTML)], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url; link.download = `CUSTOM-MY-GOLD-${transactionId.replace(/[^A-Za-z0-9-]/g, '')}.html`;
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
