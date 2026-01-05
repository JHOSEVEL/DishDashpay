
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // BEBIDAS (Category: drinks)
  {
    id: 'c1',
    name: 'Espresso Intenso',
    description: 'Blend exclusivo Dash, encorpado e com crema aveludada.',
    price: 8.50,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400',
    highlights: true
  },
  {
    id: 'c2',
    name: 'Latte Macchiato',
    description: 'Três camadas perfeitas: leite quente, espresso e espuma.',
    price: 15.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1572288651143-e9455352945c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 't1',
    name: 'Chá Verde com Limão',
    description: 'Refrescante e antioxidante, servido quente ou gelado.',
    price: 12.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1563823251941-b9989d1e8d97?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'j1',
    name: 'Suco Laranja Natural',
    description: '100% fruta, espremido na hora. Sem adição de açúcar.',
    price: 11.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'r1',
    name: 'Coca-Cola Lata',
    description: '350ml - Original ou Zero.',
    price: 7.50,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400'
  },

  // MASSAS / SALGADOS (Category: pasta)
  {
    id: 's1',
    name: 'Coxinha Gourmet',
    description: 'Massa de batata recheada com frango e requeijão cremoso.',
    price: 9.50,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400',
    highlights: true
  },
  {
    id: 'p1',
    name: 'Pizza Margherita Dash',
    description: 'Molho de tomate pelado, mussarela de búfala e manjericão fresco.',
    price: 45.00,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&q=80&w=400',
    highlights: true
  },
  {
    id: 'p2',
    name: 'Pizza Pepperoni Express',
    description: 'Pepperoni premium levemente picante e borda crocante.',
    price: 48.00,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 's2',
    name: 'Quiche Alho Poró',
    description: 'Massa podre amanteigada com recheio cremoso e suave.',
    price: 12.50,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1612204030737-2910f7772af0?auto=format&fit=crop&q=80&w=400'
  },

  // DOCES (Category: dessert)
  {
    id: 'b1',
    name: 'Bolo Chocolate Belga',
    description: 'Massa úmida com camadas de ganache de chocolate 70%.',
    price: 18.00,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400',
    highlights: true
  },
  {
    id: 'b2',
    name: 'Red Velvet Premium',
    description: 'O clássico americano com frosting de cream cheese cítrico.',
    price: 19.50,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&q=80&w=400',
    highlights: true
  },
  {
    id: 'b5',
    name: 'Pancakes de Mel',
    description: 'Pilha de panquecas americanas fofas com mel silvestre.',
    price: 18.50,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&q=80&w=400'
  }
];

export const TABLES_COUNT = 10;
