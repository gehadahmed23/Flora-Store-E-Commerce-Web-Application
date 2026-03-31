import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './componants/header/header';
import { Footer } from './componants/footer/footer';
import { Product } from './componants/product/product';
import { Category } from './componants/category/category';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Product, Category],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('E-Commerce');
}
