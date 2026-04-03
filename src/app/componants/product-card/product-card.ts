import { ProductService } from './../../services/product-servece';
import { Component, EventEmitter, Input, Output, Pipe, Injectable, inject } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { CommonModule } from '@angular/common';
import { ProductCard } from '../../directive/product-card';
import { ProductDetailsCard } from "../product-details-card/product-details-card";
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { CartService } from '../../services/cart-service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-product-card',
  imports: [CommonModule, ProductCard, ProductDetailsCard, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductsCard {
  @Input() item!: IProduct;
  // @Output() addToCart = new EventEmitter<IProduct>();
  @Output() editProduct = new EventEmitter<string>();
  @Output() deleteProduct = new EventEmitter<string>();

  // private productService = inject(ProductService);
  constructor(private productService: ProductService, public authService: AuthService,
    private router: Router, private cart: CartService,
    private toast: ToastrService
  ) { }

  isDetailsVisible: boolean = false;

  viewDetails() {
    this.isDetailsVisible = true;
  }

  handleClose() {
    this.isDetailsVisible = false;
  }

  IsAvailable(item: IProduct): boolean {
    return item.quantity > 0;
  }

  addToCart() {
    const cartId = this.cart.cartId;
    if (cartId) {
      this.cart.updateCartItem(cartId, this.item).subscribe({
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
      next: (updatedProduct) => {
        this.item.quantity = updatedProduct.quantity;
      }
    });
  }

  onEdit(id: string) {
    this.router.navigate([`edit/${id}`]);
    this.editProduct.emit(id);
  }

  onDelete(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          alert('Product deleted successfully!');
          this.deleteProduct.emit(id); // Emit the event to notify the parent component to remove this product from the list
          // Optionally, you can emit an event to notify the parent component to refresh the product list
        },
        error: () => alert('Failed to delete product. Please try again later.')
      });
    }
  }


}
