import { Component } from '@angular/core';
import { ICategory } from '../../Models/icategory';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  catergories: ICategory[] = [
    {
      id: 1,
      name: 'Natural Fowers'
    },
    {
      id: 2,
      name: 'White Flowers'
    },
    {
      id: 3,
      name: 'Green Flowers'
    }
  ]
}
