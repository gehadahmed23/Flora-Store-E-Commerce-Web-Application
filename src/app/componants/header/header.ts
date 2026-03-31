import { Component } from '@angular/core';
import { StoreDetails } from '../../Models/store-details';
import { Product } from '../product/product';
import { Category } from '../category/category';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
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
}
