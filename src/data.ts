export type Product = {
  id: string;
  name: string;
  category: string;
  unit: string;
  price: number;
  emoji: string;
};
export const products: Product[] = [
  { id: 'rice', name: 'Sona Masoori Rice', category: 'Staples', unit: 'kg', price: 62, emoji: '🍚' },
  { id: 'atta', name: 'Wheat Atta', category: 'Staples', unit: 'kg', price: 48, emoji: '🌾' },
  { id: 'milk', name: 'Full Cream Milk', category: 'Dairy', unit: 'litre', price: 34, emoji: '🥛' },
  { id: 'tomato', name: 'Tomato', category: 'Vegetables', unit: 'kg', price: 35, emoji: '🍅' },
  { id: 'onion', name: 'Onion', category: 'Vegetables', unit: 'kg', price: 42, emoji: '🧅' },
  { id: 'banana', name: 'Banana', category: 'Fruits', unit: 'dozen', price: 55, emoji: '🍌' },
  { id: 'eggs', name: 'Eggs', category: 'Dairy', unit: 'piece', price: 7, emoji: '🥚' },
  { id: 'oil', name: 'Sunflower Oil', category: 'Essentials', unit: 'litre', price: 145, emoji: '🫗' }
];
