import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  products = [
    { name: 'LACOSTE BAG', price: 60000, available: true, image: 'assets/images/lacoste.jpg' },
    { name: 'YSL BAG', price: 90000, available: false, image: 'assets/images/ysl.jpg' },
    { name: 'COACH BAG', price: 40000, available: true, image: 'assets/images/coach.jpg' }
  ];

  addToCart(product: any) {
    alert(product.name + ' added to cart!');
  }
}