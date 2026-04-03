import { Category } from '../category/category';
import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { ICategory } from '../../Models/icategory';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductCard } from '../../directive/product-card';
import { ProductsCard } from '../product-card/product-card';
import { ProductSearch } from '../product-search/product-search';
import { ProductService } from '../../services/product-servece';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
@Component({
  selector: 'app-product',
  imports: [FormsModule, CommonModule, ProductCard, ProductsCard, ProductSearch, RouterLink],
  templateUrl: './product.html',
  styleUrls: [
    './product.css',
    '../../../../public/css/shared-styles.css'
  ]
})
export class Product implements OnInit {
  currentTerm: string = '';
  currentCatId: number = 0;
  isLoading: boolean = false;
  errorMessage: string = '';
  product: IProduct[] = [];

  constructor(public productService: ProductService, public authService: AuthService) {
    // this.product = this.productService.getProducts();
  }
  // ngOnInit(): void {
  //   this.productService.getProducts().subscribe({
  //     next: (data) => {
  //       this.product = data;
  //     },
  //     error: (err) => {
  //       alert('Failed to load products. Please try again later.');
  //       console.error('Error fetching products:', err);
  //     }
  //   })
  // }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.product = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = "Failed to load products. Please try again later.";
        this.isLoading = false;
      }
    });
  }

  handleFilter(results: { term: string, catId: number }) {
    this.currentTerm = results.term;
    this.currentCatId = results.catId;
    this.updateDisplay();
  }

  updateDisplay() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        const term = this.currentTerm.toLowerCase();
        this.product = data.filter(p => {
          const matchName = p.name.toLowerCase().includes(term);
          console.log(typeof this.currentCatId)
          const matchCat = Number(this.currentCatId) === 0 || p.categoryId === Number(this.currentCatId);
          return matchName && matchCat;
        });
      }
    });
  }

  get filteredProducts(): IProduct[] {
    return this.product;
  }
  handleEdit(id: string) {
    this.updateDisplay();
  }

  handleDelete(id: string) {
    this.updateDisplay();
  }

}
// get filteredProducts(): IProduct[] {
//   const term = this.currentTerm.toLowerCase();
//   return this.product.filter(p =>
//     p.name.toLowerCase().includes(term) && this.isCategoryValid(p.categoryId)
//     && (this.currentCatId === 0 || p.categoryId === this.currentCatId)
//   );
// }




