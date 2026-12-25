// Data contoh untuk alur pesanan. Semua tersimpan di tab ini saja (sessionStorage).
export const packs = {
  mlbb: {
    86: { name: '86 Diamond', price: 20000 },
    257: { name: '257 Diamond', price: 58000 },
    514: { name: '514 Diamond', price: 114000 },
    1059: { name: '1.059 Diamond', price: 228000 }
  },
  ff: { 355: { name: '355 Diamond', price: 50000 } }
};
// Akun yang dipakai pada pembelian terakhir, untuk Beli Lagi.
export const lastAccount = { mlbb: ['12345678', '1234'], ff: ['55667788', ''], val: ['Raka#ID1', ''] };

export const sampleOrder = {
  id: 'PG-240815', product: 'mlbb', pack: '', name: 'Weekly Diamond Pass (MLBB)', quantity: 1,
  total: 'Rp 27.500', account: '12345678 (1234)', nickname: 'NusaPlayer', method: 'QRIS', status: 'delivered'
};

export function read(key) {
  try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; }
}
export function save(key, value) {
  sessionStorage.setItem(key, JSON.stringify(value));
}
export function checkoutUrl({ product, pack }, again) {
  return '?screen=checkout&product=' + product + (pack ? '&pack=' + pack : '') + (again ? '&ulang=1' : '');
}
