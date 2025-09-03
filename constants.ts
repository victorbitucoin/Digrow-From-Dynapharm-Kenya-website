import { Product } from './types';

export const WHATSAPP_NUMBER = "+254725660564";
export const WHATSAPP_MESSAGE_DEFAULT = "i want to purchase di grow green";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`;

export const STORE_SEARCH_URL = "http://dynapharm-5o6sik.store.link/search?query=di%20grow";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'D.I. Grow Green 1L',
    type: 'green',
    price: 2800,
    imageUrl: 'https://store.link/dynapharm-5o6sik/image/cache/catalog/DI%20GROW%20GREEN%201L-228x228.jpg',
    storeUrl: 'https://dynapharm-5o6sik.store.link/product/di-grow-green-1ltr/',
    description: 'Suitable for the vegetative phase of all plants. Also suitable for Animals, Poultry & Fish.'
  },
  {
    id: 2,
    name: 'D.I. Grow Green 4L',
    type: 'green',
    price: 5500,
    imageUrl: 'https://store.link/dynapharm-5o6sik/image/cache/catalog/Products/DI%20GROW%20GREEN%204L-228x228.jpg',
    storeUrl: 'https://dynapharm-5o6sik.store.link/product/di-grow-green-4ltr/',
    description: 'Larger container for extensive application during the vegetative phase. Boosts growth effectively.'
  },
  {
    id: 3,
    name: 'D.I. Grow Red 1L',
    type: 'red',
    price: 2800,
    imageUrl: 'https://store.link/dynapharm-5o6sik/image/cache/catalog/DI%20GROW%20RED%201L-228x228.jpg',
    storeUrl: 'https://dynapharm-5o6sik.store.link/product/di-grow-red-1ltr/',
    description: 'Suitable for all Flower & fruit bearing vegetables, fruit trees, flower bearing ornamentals, and flowers.'
  },
  {
    id: 4,
    name: 'D.I. Grow Red 4L',
    type: 'red',
    price: 5500,
    imageUrl: 'https://store.link/dynapharm-5o6sik/image/cache/catalog/Products/DI%20GROW%20RED%204L-228x228.jpg',
    storeUrl: 'https://dynapharm-5o6sik.store.link/product/di-grow-red-4ltr/',
    description: 'Bulk size for enhancing flowering and fruiting in a wide variety of plants and trees.'
  }
];
