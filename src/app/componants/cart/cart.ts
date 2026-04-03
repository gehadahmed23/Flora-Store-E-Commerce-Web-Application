import { Component, Input, OnInit } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth-service';
import { ICart } from '../../Models/icart';
import { ProductService } from '../../services/product-servece';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})

export class Cart implements OnInit {

  currentCart: ICart | null = null;
  cartItems: IProduct[] = [];

  constructor(private cartService: CartService,
    private toast: ToastrService,
    private productService: ProductService,
    private auth: AuthService
  ) { }

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.currentCart = cart;
      this.cartItems = cart ? cart.items : [];
    });
  }

  get subtotal(): number {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  get total(): number {
    return this.subtotal;
  }
  updateQuantity(id: string, change: number): void {
    const item = this.cartItems.find(i => i.id === id);
    const cartId = this.cartService.cartId;

    if (item && cartId) {
      const newQty = item.quantity + change;
      console.log(`Attempting to update quantity for item ${item.name} (ID: ${item.id}) from ${item.quantity} to ${newQty} change: ${change}`);

      if (change < 0 && newQty < 1) {
        this.toast.warning('Quantity cannot be less than 1. To remove the item, please use the remove button.', 'Invalid Quantity', { timeOut: 3000 });
        return;
      }
      if (change == 1) {
        this.productService.getProductById(id).subscribe({
          next: (originalProduct) => {
            if (newQty > originalProduct.quantity) {
              this.toast.warning(`Sorry, only ${originalProduct.quantity} items available in stock!`, 'Limit Reached');
            } else {
              this.executeCartUpdate(item, change);
            }
          },
          error: () => this.toast.error('Could not verify stock.')
        });
      } else {
        this.executeCartUpdate(item, change);
      }
    }
  }

  private executeCartUpdate(item: any, change: number) {
    this.cartService.updateCartItem(this.cartService.cartId!, item, change).subscribe({
      next: (updatedCart) => {
        if (updatedCart) {
          this.toast.success('Cart updated successfully!', 'Success', { timeOut: 2000 });
        }
        else {
          this.toast.error('Failed to update cart. Please try again later.', 'Error', { timeOut: 2000 });
        }
      },
      error: () => this.toast.error('Failed to update cart.')
    });
  }
  updateQuantity1(id: string, change: number): void {
    const item = this.cartItems.find(i => i.id === id);
    const cartId = this.cartService.cartId;
    const product: IProduct | null = null;

    if (item && cartId) {
      const newQty = item.quantity + change;
      if (change > 0 && newQty > item.quantity) {
        this.toast.warning(`${item.quantity} is the maximum available quantity for this product.`, 'Quantity Limit', { timeOut: 3000 });
        return;
      }
      this.cartService.updateCartItem(this.cartService.cartId!, { ...item, quantity: item.quantity }, change).subscribe({
        next: (updatedCart) => {
          if (updatedCart) {
            this.toast.success('Cart updated successfully!', 'Success', { timeOut: 2000 });
          }
          else {
            this.toast.error('Failed to update cart. Please try again later.', 'Error', { timeOut: 2000 });
          }
        },
        error: () => {
          this.toast.error('Failed to update cart. Please try again later.', 'Error', { timeOut: 2000 });
        }
      });
    }
  }

  removeItem(id: string) {
    const item = this.cartItems.find(i => i.id === id);
    if (item) {
      this.cartService.removeCartItem(item, this.cartService.cartId!).subscribe({
        next: () => {
          this.toast.success('Item removed from cart successfully!', 'Success', { timeOut: 2000 });
          // this.cartItems = this.cartItems.filter(i => i.id !== id);
        },
        error: () => {
          this.toast.error('Failed to remove item from cart. Please try again later.', 'Error', { timeOut: 2000 });
        }
      });
    }
  }

  onCheckout() {
    const cartId = this.cartService.cartId;
    if (!this.currentCart || !cartId) return;

    this.cartService.processOrder(this.currentCart).subscribe({
      next: (order) => {
        this.toast.success('Order placed successfully!', 'Success', { timeOut: 3000 });

        this.cartItems.forEach(item => {
          this.productService.DecreaseProductQuantity(item.id, item.quantity).subscribe({
            error: (err) => {
              this.toast.error(`Error updating stock for ${item.name}`, 'Error', { timeOut: 3000 });
              console.error(`Error updating stock for ${item.name}`, err);
            }
          });
        });

        this.cartService.clearCart(cartId).subscribe(() => {
          this.toast.info('Cart cleared. Thank you!', 'Info', { timeOut: 3000 });
        });
      },
      error: () => this.toast.error('Failed to process order', 'Error', { timeOut: 3000 })
    });
  }

}
