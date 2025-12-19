
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Классический Крендель',
    description: 'Традиционный немецкий крендель с крупной морской солью.',
    price: 85,
    category: 'savory',
    image: 'https://picsum.photos/seed/pretzel1/400/300'
  },
  {
    id: '2',
    name: 'Крендель с Корицей',
    description: 'Сладкий и ароматный, посыпанный сахарной пудрой и корицей.',
    price: 95,
    category: 'sweet',
    image: 'https://picsum.photos/seed/pretzel2/400/300'
  },
  {
    id: '3',
    name: 'Миндальный Круассан',
    description: 'Хрустящий круассан с нежным миндальным кремом внутри.',
    price: 120,
    category: 'sweet',
    image: 'https://picsum.photos/seed/croissant/400/300'
  },
  {
    id: '4',
    name: 'Бородинский Хлеб',
    description: 'Настоящий ржаной хлеб на закваске с кориандром.',
    price: 65,
    category: 'bread',
    image: 'https://picsum.photos/seed/bread1/400/300'
  },
  {
    id: '5',
    name: 'Сырный Багет',
    description: 'Французский багет с запеченной сырной корочкой.',
    price: 110,
    category: 'savory',
    image: 'https://picsum.photos/seed/baguette/400/300'
  },
  {
    id: '6',
    name: 'Капучино',
    description: 'Классический кофейный напиток с пышной молочной пенкой.',
    price: 150,
    category: 'drink',
    image: 'https://picsum.photos/seed/coffee/400/300'
  }
];
