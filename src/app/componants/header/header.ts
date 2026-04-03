import { Component } from '@angular/core';
import { StoreDetails } from '../../Models/store-details';
import { Product } from '../product/product';
import { Category } from '../category/category';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../services/auth-service';
import { pipe } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  storeDetails: StoreDetails = new StoreDetails(
    'Flower Store',
    ['BNS', 'Cairo', 'Alexandria'],
    'images/Logo.jpg'
  );
  StoreOwner: string = 'Gehad Ahmed';

  constructor(public authService: AuthService, private router: Router,
    public cartService: CartService
  ) { }

  onLogout() {
    this.authService.Logout();
    this.router.navigate(['/home']);
  }
}
