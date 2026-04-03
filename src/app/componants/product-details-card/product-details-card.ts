import { Product } from './../product/product';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { CommonModule } from '@angular/common';
import { HideCreditCartPipe } from '../../Pipes/hide-credit-cart-pipe';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-servece';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart-service';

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
  id: string = '';

  onClose() {
    this.closeNotify.emit();
  }

  constructor(
    private activateRoute: ActivatedRoute,
    private productService: ProductService,
    private cart: CartService,
    private toast: ToastrService
  ) {

    // this.activateRoute.paramMap.subscribe((paramMap) => {
    //   this.id = Number(paramMap.get('id'));
    //   this.product = this.productService.getProductById(this.id);
    // // })
    // this.id = Number(this.activateRoute.snapshot.paramMap.get('id'));
    // this.product = this.productService.getProductById(this.id);
  }
  ngOnInit(): void {
    this.id = this.activateRoute.snapshot.paramMap.get('id') || '';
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

  addToCart() {
    const cartId = this.cart.cartId;
    if (cartId) {
      this.cart.updateCartItem(cartId, this.product).subscribe({
        next: (updatedCart) => {
          if (updatedCart) {
            this.toast.success('Added to cart!', 'Success', { timeOut: 2000 });
          } else {
            this.toast.error('Something went wrong', 'Error', { timeOut: 2000 });
          }
        },
        error: () => {
          this.toast.error('Failed to add product to cart. Please try again later.', 'Error', { timeOut: 2000 });
        }
      });
    } else {
      this.toast.error('Please try again later.', 'Error', { timeOut: 2000 });
    }
  }

  DecreaseQuantity(id: string): void {
    this.productService.DecreaseProductQuantity(id).subscribe({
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
