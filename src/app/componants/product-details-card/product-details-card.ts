import { Product } from './../product/product';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { CommonModule } from '@angular/common';
import { HideCreditCartPipe } from '../../Pipes/hide-credit-cart-pipe';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-servece';

@Component({
  selector: 'app-product-details-card',
  imports: [CommonModule, HideCreditCartPipe, RouterLink],
  templateUrl: './product-details-card.html',
  styleUrls: [
    './product-details-card.css',
    '../../../../public/css/shared-styles.css'
  ]
})
export class ProductDetailsCard implements OnInit {
  @Input() product!: IProduct;
  @Output() closeNotify = new EventEmitter<void>();
  id: number = 0;

  onClose() {
    this.closeNotify.emit();
  }

  constructor(
    private activateRoute: ActivatedRoute,
    private productService: ProductService
  ) {

    // this.activateRoute.paramMap.subscribe((paramMap) => {
    //   this.id = Number(paramMap.get('id'));
    //   this.product = this.productService.getProductById(this.id);
    // // })
    // this.id = Number(this.activateRoute.snapshot.paramMap.get('id'));
    // this.product = this.productService.getProductById(this.id);
  }
  ngOnInit(): void {
    this.id = Number(this.activateRoute.snapshot.paramMap.get('id'));
    this.productService.getProductById(this.id).subscribe({
      next: (data) => {
        this.product = data;
      },
      error: (err) => {
        alert('Failed to load product details. Please try again later.');
        console.error('Error fetching product details:', err);
      }
    });
  }

  DecreaseQuantity(): void {
    this.productService.DecreaseProductQuantity(this.id).subscribe({
      next: (data) => {
        this.product = data;
      },
      error: (err) => {
        alert('Failed to update product quantity. Please try again later.');
        console.error('Error updating product quantity:', err);
      }
    });

  }

}
