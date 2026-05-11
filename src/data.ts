import { Category, Product } from './types';

export const categories: Category[] = [
  {
    id: 'fruits',
    name: 'Fruits',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop',
    description: 'Fresh and organic seasonal fruits'
  },
  {
    id: 'vegetables',
    name: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1566385278619-393203b983d6?q=80&w=1200&auto=format&fit=crop',
    description: 'Crispy and healthy greens'
  },
  {
    id: 'kitchen',
    name: 'Kitchen Items',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop',
    description: 'Essential tools for your cooking'
  },
  {
    id: 'toiletries',
    name: 'Toiletries',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
    description: 'Personal care and hygiene products'
  },
  {
    id: 'electronics',
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop',
    description: 'Gadgets and tech essentials'
  },
  {
    id: 'toys',
    name: 'Toys',
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=1200&auto=format&fit=crop',
    description: 'Fun and educational toys for kids'
  },
  {
    id: 'pets',
    name: 'Pets Items',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800&auto=format&fit=crop',
    description: 'Everything for your furry friends'
  }
];

export const products: Product[] = [
  // Fruits
  { id: 'f1', category: 'fruits', name: 'Apples', price: 2.99, description: 'Fresh red crispy apples', image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=400&fit=crop' },
  { id: 'f2', category: 'fruits', name: 'Bananas', price: 1.49, description: 'Sweet ripe bananas', image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?q=80&w=400&fit=crop' },
  { id: 'f3', category: 'fruits', name: 'Mangoes', price: 4.99, description: 'Juicy tropical mangoes', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=400&fit=crop' },
  { id: 'f4', category: 'fruits', name: 'Grapes', price: 3.49, description: 'Fresh green seedless grapes', image: 'https://images.unsplash.com/photo-1596363505729-4190a9506133?q=80&w=400&fit=crop' },
  { id: 'f5', category: 'fruits', name: 'Oranges', price: 2.49, description: 'Tangy and vitamin-rich oranges', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?q=80&w=400&fit=crop' },

  // Vegetables
  { id: 'v1', category: 'vegetables', name: 'Potatoes', price: 1.99, description: 'All-purpose organic potatoes', image: 'https://images.unsplash.com/photo-1518977676601-b53f02bad675?q=80&w=400&fit=crop' },
  { id: 'v2', category: 'vegetables', name: 'Tomatoes', price: 2.49, description: 'Fresh vine-ripened tomatoes', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=400&fit=crop' },
  { id: 'v3', category: 'vegetables', name: 'Onions', price: 1.29, description: 'Premium red onions', image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=400&fit=crop' },
  { id: 'v4', category: 'vegetables', name: 'Carrots', price: 1.79, description: 'Sweet crunchy carrots', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=400&fit=crop' },
  { id: 'v5', category: 'vegetables', name: 'Spinach', price: 2.99, description: 'Fresh green leafy spinach', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=400&fit=crop' },

  // Kitchen Items
  { id: 'k1', category: 'kitchen', name: 'Plates', price: 19.99, description: 'Set of 4 ceramic plates', image: 'https://images.unsplash.com/photo-1531353238128-4ad0a20cb053?q=80&w=400&fit=crop' },
  { id: 'k2', category: 'kitchen', name: 'Spoons', price: 9.99, description: 'Stainless steel spoon set', image: 'https://images.unsplash.com/photo-1594911771146-da91845bb65b?q=80&w=400&fit=crop' },
  { id: 'k3', category: 'kitchen', name: 'Cookware', price: 49.99, description: 'Non-stick frying pan', image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=400&fit=crop' },
  { id: 'k4', category: 'kitchen', name: 'Blender', price: 34.99, description: 'High-speed smoothie blender', image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=400&fit=crop' },
  { id: 'k5', category: 'kitchen', name: 'Storage Boxes', price: 14.99, description: 'Airtight food containers', image: 'https://images.unsplash.com/photo-1590736157813-03099959e19b?q=80&w=400&fit=crop' },

  // Toiletries
  { id: 't1', category: 'toiletries', name: 'Shampoo', price: 7.49, description: 'Nourishing herbal shampoo', image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=400&fit=crop' },
  { id: 't2', category: 'toiletries', name: 'Soap', price: 3.99, description: 'Gentle moisturizing bar soap', image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=400&fit=crop' },
  { id: 't3', category: 'toiletries', name: 'Toothpaste', price: 4.49, description: 'Fluoride whitening toothpaste', image: 'https://images.unsplash.com/photo-1559594864-4ef30bc297ad?q=80&w=400&fit=crop' },
  { id: 't4', category: 'toiletries', name: 'Face Wash', price: 8.99, description: 'Deep cleansing face wash', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=400&fit=crop' },
  { id: 't5', category: 'toiletries', name: 'Towels', price: 12.99, description: 'Soft cotton bath towels', image: 'https://images.unsplash.com/photo-1621274798673-97964065028d?q=80&w=400&fit=crop' },

  // Electronics
  { id: 'e1', category: 'electronics', name: 'Headphones', price: 59.99, description: 'Wireless noise-canceling headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&fit=crop', isNewArrival: true },
  { id: 'e2', category: 'electronics', name: 'Mobile Chargers', price: 14.99, description: 'Fast-charging USB-C wall adapter', image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=400&fit=crop' },
  { id: 'e3', category: 'electronics', name: 'Smart Watches', price: 129.99, description: 'Fitness tracker smart watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&fit=crop', isNewArrival: true },
  { id: 'e4', category: 'electronics', name: 'Speakers', price: 44.99, description: 'Portable bluetooth speaker', image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=400&fit=crop' },
  { id: 'e5', category: 'electronics', name: 'LED Lights', price: 19.99, description: 'Smart RGB LED strip lights', image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=400&fit=crop' },

  // Toys
  { id: 'ty1', category: 'toys', name: 'RC Cars', price: 39.99, description: 'High-speed remote control car', image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=400&fit=crop', isNewArrival: true },
  { id: 'ty2', category: 'toys', name: 'Teddy Bears', price: 19.99, description: 'Soft and cuddly plush teddy bear', image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?q=80&w=400&fit=crop' },
  { id: 'ty3', category: 'toys', name: 'Building Blocks', price: 29.99, description: 'Colorful plastic building blocks set', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=400&fit=crop', isNewArrival: true },
  { id: 'ty4', category: 'toys', name: 'Dolls', price: 24.99, description: 'Interactive fashion doll', image: 'https://images.unsplash.com/photo-1558229562-b94f1cc23af6?q=80&w=400&fit=crop' },
  { id: 'ty5', category: 'toys', name: 'Board Games', price: 14.99, description: 'Classic family board game', image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?q=80&w=400&fit=crop' },

  // Pets Items
  { id: 'p1', category: 'pets', name: 'Pet Food', price: 24.99, description: 'Premium dog and cat food', image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?q=80&w=400&fit=crop' },
  { id: 'p2', category: 'pets', name: 'Pet Toys', price: 12.99, description: 'Durable chew toys for pets', image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=400&fit=crop' },
  { id: 'p3', category: 'pets', name: 'Pet Shampoo', price: 9.99, description: 'Gentle shampoo for pet grooming', image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=400&fit=crop' },
  { id: 'p4', category: 'pets', name: 'Pet Beds', price: 34.99, description: 'Memory foam comfortable pet bed', image: 'https://images.unsplash.com/photo-1620913832363-319741e31dea?q=80&w=400&fit=crop' },
  { id: 'p5', category: 'pets', name: 'Pet Bowls', price: 14.99, description: 'Stainless steel anti-skid pet bowls', image: 'https://images.unsplash.com/photo-1632230229987-950e82a03350?q=80&w=400&fit=crop' },

];
