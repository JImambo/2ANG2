export interface Restaurant {
    id: number;
    name: string;
    cuisine: string;
    rating: number;
    deliveryTime: string;
    imageUrl?: string;
    status?: 'open' | 'closed' | 'busy';
    priceRange?:1 | 2 | 3 | 4 | 5;
}
