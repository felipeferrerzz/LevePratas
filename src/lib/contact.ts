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