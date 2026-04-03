import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth-service';
import { ICart } from '../Models/icart';
import { BehaviorSubject, map, Observable, of, tap } from 'rxjs';
import { IProduct } from '../Models/iproduct';
import { IOrder } from '../Models/iorder';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  private cartItems = new BehaviorSubject<ICart | null>(null);
  cart$ = this.cartItems.asObservable();
  cartCount$ = this.cart$.pipe(map(cart => cart ? cart.items.length : 0));

  constructor(private http: HttpClient, private authService: AuthService) {
    this.authService.user$.subscribe(user => {
      if (user && user.id) {
        this.loadCart(user.id);
      } else {
        this.cartItems.next(null);
      }
    });
  }

  loadCart(userId: string) {
    this.http.get<ICart[]>(`http://localhost:3000/carts?userId=${userId}`).subscribe(carts => {
      if (carts.length > 0) {
        this.cartItems.next(carts[0]);
      } else {
        this.createInitialCart(userId);
      }
    });
  }

  private createInitialCart(userId: string) {
    const newCart: ICart = { userId: userId, items: [] };
    this.http.post<ICart>(`http://localhost:3000/carts`, newCart).subscribe(cart => {
      this.cartItems.next(cart);
    });
  }

  get cartId(): string | null {
    const currentCart = this.cartItems.value;
    if (!currentCart || !currentCart.id) return null;
    return currentCart.id;
  }

  updateCartItem(cartId: string, item: IProduct, change: number = 1): Observable<ICart> {
    const currentCart = this.cartItems.value;
    if (!currentCart || !currentCart.id) return of(null as any);

    let updatedItems: IProduct[];
    const existingItem = currentCart.items.find(i => i.id === item.id);

    if (existingItem) {
      updatedItems = currentCart.items.map(i =>
        i.id === item.id ? { ...i, quantity: Math.max(1, i.quantity + change) } : i
      );
    } else {
      updatedItems = [...currentCart.items, { ...item, quantity: 1 }];
    }

    return this.http.patch<ICart>(`http://localhost:3000/carts/${cartId}`, { items: updatedItems })
      .pipe(
        tap(newCart => this.cartItems.next(newCart))
      );
  }

  removeCartItem(item: IProduct, cartId: string): Observable<ICart> {
    const currentCart = this.cartItems.value;
    if (currentCart) {
      const updatedItems = currentCart.items.filter(i => i.id !== item.id);
      return this.http.patch<ICart>(`http://localhost:3000/carts/${cartId}`, { items: updatedItems })
        .pipe(
          tap(newCart => this.cartItems.next(newCart))
        );
    }
    return of(null as any);
  }

  processOrder(cart: ICart): Observable<IOrder> {
    const newOrder: IOrder = {
      userId: cart.userId,
      items: [...cart.items],
      totalPrice: cart.items.reduce((sum, i) => sum + (i.price * i.quantity), 0),
      date: new Date().toLocaleString(),
      status: 'completed'
    };

    return this.http.post<IOrder>('http://localhost:3000/orders', newOrder);
  }

  clearCart(cartId: string): Observable<ICart> {
    return this.http.patch<ICart>(`http://localhost:3000/carts/${cartId}`, { items: [] })
      .pipe(
        tap(newCart => { this.cartItems.next(newCart); })
      );
  }
}
