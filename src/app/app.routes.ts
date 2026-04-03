import { Routes } from '@angular/router';
import { Product } from './componants/product/product';
import { NotFound } from './componants/not-found/not-found';
import { AboutUs } from './componants/about-us/about-us';
import { Contact } from './componants/contact/contact';
import { Home } from './componants/home/home';
import { ProductDetailsCard } from './componants/product-details-card/product-details-card';
import { authGuard } from './Guards/auth-guard';
import { adminRoleGuard } from './Guards/admin-role-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'product',
    loadComponent: () => import('./componants/product/product').then(m => m.Product),
    canActivate: [authGuard]
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./componants/product-details-card/product-details-card').then(m => m.ProductDetailsCard)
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
    path: 'register',
    loadComponent: () => import('./componants/register/register').then(m => m.Register)
  },
  {
    path: 'add-product',
    loadComponent: () => import('./componants/add-product-form/add-product-form').then(m => m.AddProductForm),
    canActivate: [authGuard],
    canMatch: [adminRoleGuard]
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./componants/edit-form/edit-form').then(m => m.EditForm),
    canActivate: [authGuard],
    canMatch: [adminRoleGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./componants/login/login').then(m => m.Login)
  },
  {
    path: 'profile',
    loadComponent: () => import('./componants/profile/profile').then(m => m.Profile),
    canActivate: [authGuard]
  },
  {
    path: 'cart',
    loadComponent: () => import('./componants/cart/cart').then(m => m.Cart),
    canActivate: [authGuard]
  },
  {
    path: '**',
    component: NotFound
  }
];
