
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Классический Крендель',
    description: 'Традиционный немецкий крендель с крупной морской солью и золотистой корочкой.',
    price: 85,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1568254183919-78a4f43a2877?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Крендель с Корицей',
    description: 'Сладкий и ароматный, обильно посыпанный сахаром и настоящей цейлонской корицей.',
    price: 95,
    category: 'sweet',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Миндальный Круассан',
    description: 'Хрустящий многослойный круассан с нежным миндальным кремом и лепестками миндаля.',
    price: 120,
    category: 'sweet',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Бородинский Хлеб',
    description: 'Ароматный ржаной хлеб на живой закваске с добавлением солода и цельных зерен кориандра.',
    price: 65,
    category: 'bread',
    image: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Сырный Багет',
    description: 'Классический французский багет с толстым слоем запеченного сыра гауда.',
    price: 110,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddf13cf?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'Капучино',
    description: 'Свежеобжаренная арабика с бархатистой молочной пенкой и идеальным балансом вкуса.',
    price: 150,
    category: 'drink',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=800&auto=format&fit=crop'
  }
];
