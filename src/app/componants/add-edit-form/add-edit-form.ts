import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-servece';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../Models/iproduct';

@Component({
  selector: 'app-add-edit-form',
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './add-edit-form.html',
  styleUrl: './add-edit-form.css',
})
export class AddEditForm implements OnChanges {

  @Input() initialData: IProduct | null = null;
  productForm: FormGroup;
  @Output() formSubmitted = new EventEmitter<any>();

  constructor(private fb: FormBuilder, private _router: Router) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      quantity: [1, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(0.1)]],
      image: ['images/10.jfif', [Validators.required]],
      categoryId: ['', [Validators.required]],
      dateOfCreation: [new Date().toISOString().split('T')[0]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['initialData'] && this.initialData) {
      this.productForm.patchValue(this.initialData);
    }
  }

  get name() { return this.productForm.get('name'); }
  get quantity() { return this.productForm.get('quantity'); }
  get price() { return this.productForm.get('price'); }
  get categoryId() { return this.productForm.get('categoryId'); }
  get image() { return this.productForm.get('image'); }

  submitProduct() {
    if (this.productForm.valid) {
      this.formSubmitted.emit(this.productForm);
    }
  }
}
