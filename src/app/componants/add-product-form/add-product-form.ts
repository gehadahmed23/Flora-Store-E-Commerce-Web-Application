import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/product-servece';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AddEditForm } from '../add-edit-form/add-edit-form';

@Component({
  selector: 'app-add-product-form',
  imports: [CommonModule, ReactiveFormsModule, AddEditForm],
  templateUrl: './add-product-form.html',
  styleUrl: './add-product-form.css',
})
export class AddProductForm {

  constructor(private _productService: ProductService, private _router: Router) { }

  submitProduct(productForm: FormGroup) {
    this._productService.addProduct(productForm.value).subscribe({
      next: () => {
        alert('Product added successfully!');
        this._router.navigateByUrl('/product');
      }
    });
  }
}

