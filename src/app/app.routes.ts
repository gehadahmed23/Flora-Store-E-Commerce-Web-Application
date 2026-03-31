import { Routes } from '@angular/router';
import { Product } from './componants/product/product';
import { NotFound } from './componants/not-found/not-found';
import { AboutUs } from './componants/about-us/about-us';
import { Contact } from './componants/contact/contact';
import { Home } from './componants/home/home';
import { ProductDetailsCard } from './componants/product-details-card/product-details-card';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'product',
    component: Product
  },
  {
    path: 'product/:id',
    component: ProductDetailsCard
  },
  {
    path: 'about-us',
    component: AboutUs
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'contact',
    component: Contact
  },
  {
    path: '**',
    component: NotFound
  }
];
