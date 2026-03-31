import { CommonModule } from '@angular/common';
import { ICategory } from '../../Models/icategory';
import { IProduct } from '../../Models/iproduct';
import { Category } from '../category/category';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product-servece';

@Component({
  selector: 'app-product-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-search.html',
  styleUrl: './product-search.css',
})
export class ProductSearch implements OnInit {
  searchTerm: string = '';
  searchCategoryId: number = 0;
  product: IProduct[] = [];
  category: ICategory[] = [];

  @Output() onFilterChange = new EventEmitter<{ term: string, catId: number }>();

  constructor(public productServece: ProductService) {

  }

  ngOnInit() {
    this.productServece.getProducts().subscribe({
      next: (products) => {
        this.product = products;
      },
      error: (err) => {
        alert('Failed to load products. Please try again later.');
        console.error('Error fetching products:', err);
      }
    });

    this.productServece.getCategories().subscribe({
      next: (categories) => {
        this.category = categories;
        this.filter();
      },
      error: (err) => {
        alert('Failed to load categories. Please try again later.');
        console.error('Error fetching categories:', err);
      }
    });
  }
  filter() {
    this.onFilterChange.emit({
      term: this.searchTerm,
      catId: this.searchCategoryId
    });
  }



}
