export const products = [
  { id: 'carnet', name: 'Le petit carnet', category: 'PAPETERIE', description: 'Pour les idées qui méritent de rester.', price: 500, image: '/produits/carnet.svg', color: '#e9dfbd' },
  { id: 'tasse', name: 'La tasse du matin', category: 'MAISON', description: 'Un peu de douceur à chaque gorgée.', price: 1000, image: '/produits/tasse.svg', color: '#d8e4e1' },
  { id: 'bougie', name: 'La mini bougie', category: 'MAISON', description: 'Une petite lumière, une grande ambiance.', price: 750, image: '/produits/bougie.svg', color: '#f1d7c6' },
  { id: 'pochette', name: 'La jolie pochette', category: 'ACCESSOIRES', description: 'Les essentiels, toujours à portée de main.', price: 1200, image: '/produits/pochette.svg', color: '#e3dbea' },
  { id: 'porte-cle', name: 'Le porte-clés', category: 'ACCESSOIRES', description: 'Le petit détail qui change tout.', price: 400, image: '/produits/porte-cle.svg', color: '#eadfcf' },
  { id: 'stylo', name: 'Le stylo soleil', category: 'PAPETERIE', description: 'Pour écrire de belles choses, tout simplement.', price: 300, image: '/produits/stylo.svg', color: '#e7e6cf' },
];
export const getProduct = id => products.find(product => product.id === id);
export const formatPrice = price => `${new Intl.NumberFormat('fr-FR').format(price)} F CFA`;
