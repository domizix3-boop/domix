const number = (import.meta.env.VITE_WHATSAPP_NUMBER || '5511984767492').replace(/\D/g, '');

export const whatsappHref = (message) =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const instagramHref = import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/domix.landingpages';
