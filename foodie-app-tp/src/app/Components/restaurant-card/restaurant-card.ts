import { Component } from '@angular/core';

@Component({
  selector: 'app-restaurant-card',
  imports: [],
  templateUrl: './restaurant-card.html',
  styleUrl: './restaurant-card.scss',
})
export class RestaurantCard {
  petitsDelices = {
    id: 1,
    name: 'Petits Délices',
    cuisine: 'French',
    rating: 4.5,
    deliveryTime: '30-40 mins'
    imageUrl: 'https://example.com/petits-delices.jpg',
    status: 'open',
    priceRange: 3
  };
}
