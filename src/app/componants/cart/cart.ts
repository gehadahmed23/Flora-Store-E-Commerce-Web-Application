import { Component, Input } from '@angular/core';
import { IProduct } from '../../Models/iproduct';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  @Input() cartItems!: IProduct;
}
