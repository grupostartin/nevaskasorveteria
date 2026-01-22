export interface MenuItem {
  id: number;
  title: string;
  rating: number;
  description: string;
  price: number;
  image: string;
  badge?: string;
  badgeColor?: 'red' | 'yellow';
}

export interface Review {
  id: number;
  text: string;
  author: string;
  type: string;
  image: string;
  stars: number;
}