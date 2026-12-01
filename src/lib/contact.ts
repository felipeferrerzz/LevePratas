import { store } from '../data/store';
import { formatPrice, type Product } from '../data/products';

export function getContactMessage(product?: Product) {
  return product
    ? `Ol\u00e1, Leve Pratas! Tenho interesse em ${product.name} (${formatPrice(product.price)}), que vi no cat\u00e1logo. Pode me contar mais sobre a disponibilidade?`
    : 'Ol\u00e1, Leve Pratas! Conheci o cat\u00e1logo e gostaria de saber mais sobre as joias em prata 925.';
}

export function getWhatsAppUrl(product?: Product, phone = store.whatsappNumber) {
  const number = phone.replace(/\D/g, '');
  if (!/^\d{10,15}$/.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(getContactMessage(product))}`;
}

export function formatPhoneDisplay(phone = store.whatsappNumber) {
  const number = phone.replace(/\D/g, '');
  if (number.length === 13 && number.startsWith('55')) {
    return `+55 (${number.slice(2, 4)}) ${number.slice(4, 9)}-${number.slice(9)}`;
  }
  if (number.length === 12 && number.startsWith('55')) {
    return `+55 (${number.slice(2, 4)}) ${number.slice(4, 8)}-${number.slice(8)}`;
  }
  return number ? `+${number}` : '';
}