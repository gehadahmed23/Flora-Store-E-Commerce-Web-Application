import { ProductService } from './../../services/product-servece';
import { Component, EventEmitter, Input, Output, Pipe, Injectable, inject } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { CommonModule } from '@angular/common';
import { ProductCard } from '../../directive/product-card';
import { ProductDetailsCard } from "../product-details-card/product-details-card";
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-product-card',
  imports: [CommonModule, ProductCard, ProductDetailsCard, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductsCard {
  @Input() item!: IProduct;
  @Output() addToCart = new EventEmitter<IProduct>();

  private productService = inject(ProductService);

  isDetailsVisible: boolean = false;

  viewDetails() {
    this.isDetailsVisible = true;
  }

  handleClose() {
    this.isDetailsVisible = false;
  }

  onAddToCart() {
    this.addToCart.emit(this.item);
  }

  IsAvailable(item: IProduct): boolean {
    return item.quantity > 0;
  }
  DecreaseQuantity(id: number): void {
    this.productService.DecreaseProductQuantity(id).subscribe({
      next: (updatedProduct) => {
        this.item.quantity = updatedProduct.quantity;
      }
    });
  }

}
