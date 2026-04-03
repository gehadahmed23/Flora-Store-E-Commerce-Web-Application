import { Component, OnInit } from '@angular/core';
import { AddEditForm } from "../add-edit-form/add-edit-form";
import { IProduct } from '../../Models/iproduct';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product-servece';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-edit-form',
  imports: [AddEditForm],
  templateUrl: './edit-form.html',
  styleUrl: './edit-form.css',
})
export class EditForm implements OnInit {
  currentProductId: string = '';
  currentProduct: IProduct | null = null;

  constructor(private activateRoute: ActivatedRoute, private productService: ProductService,
    private router: Router
  ) { }
  ngOnInit(): void {
    this.currentProductId = this.activateRoute.snapshot.paramMap.get('id') || '';;
    this.productService.getProductById(this.currentProductId).subscribe({
      next: (data) => {
        this.currentProduct = data;
      },
      error: (err) => {
        alert('Failed to load product details. Please try again later.');
        console.error('Error fetching product details:', err);
      }
    });
  }
  submitProduct(formGroup: FormGroup) {
    if (formGroup.valid) {
      this.productService.updateProduct(this.currentProductId, formGroup.value).subscribe({
        next: () => {
          alert('Product updated successfully.');
        },
        error: (err) => {
          alert('Failed to update product. Please try again later.');
          console.error('Error updating product:', err);
        }
      });

      this.router.navigate(['/product']);
    }
  }

}
