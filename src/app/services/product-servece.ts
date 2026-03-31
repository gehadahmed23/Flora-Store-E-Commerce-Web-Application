import { Injectable } from '@angular/core';
import { IProduct } from '../Models/iproduct';
import { ICategory } from '../Models/icategory';
import { catchError, map, Observable, of, switchMap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  constructor(private http: HttpClient) { }
  // private products: IProduct[] = [
  //   {
  //     id: 1,
  //     name: 'Calla Lily',
  //     quantity: 5,
  //     price: 15.99,
  //     image: 'images/1.webp',
  //     dateOfCreation: new Date('2025-03-22'),
  //     categoryId: 3,
  //     creditCardNumber: '1234567812345678'
  //   },
  //   {
  //     id: 2,
  //     name: 'Green Chrysanthemum',
  //     quantity: 1,
  //     price: 12.50,
  //     image: 'images/2.webp',
  //     dateOfCreation: new Date(),
  //     categoryId: 3,
  //     creditCardNumber: '9876543298765432'
  //   },
  //   {
  //     id: 3,
  //     name: 'White Camellia',
  //     quantity: 6,
  //     price: 8.99,
  //     image: 'images/3.webp',
  //     dateOfCreation: new Date('2025-06-25'),
  //     categoryId: 2,
  //     creditCardNumber: '1111222233334444'
  //   },
  //   {
  //     id: 4,
  //     name: 'Gerbera Daisy',
  //     quantity: 7,
  //     price: 20.00,
  //     image: 'images/4.webp',
  //     dateOfCreation: new Date('2025-03-05'),
  //     categoryId: 1,
  //     creditCardNumber: '5555666677778888'
  //   },
  //   {
  //     id: 5,
  //     name: 'Pink Peony',
  //     quantity: 4,
  //     price: 18.75,
  //     image: 'images/5.webp',
  //     dateOfCreation: new Date('2025-05-28'),
  //     categoryId: 5,
  //     creditCardNumber: '1212343456567878'
  //   },
  //   {
  //     id: 6,
  //     name: 'Lavender',
  //     quantity: 2,
  //     price: 25.00,
  //     image: 'images/6.webp',
  //     dateOfCreation: new Date('2025-03-15'),
  //     categoryId: 1,
  //     creditCardNumber: '9090808070706060'
  //   },
  //   {
  //     id: 7,
  //     name: 'Tulip',
  //     quantity: 20,
  //     price: 5.50,
  //     image: 'images/7.webp',
  //     dateOfCreation: new Date('2025-05-20'),
  //     categoryId: 1,
  //     creditCardNumber: '1020304050607080'
  //   },
  //   {
  //     id: 8,
  //     name: 'Dahlia',
  //     quantity: 5,
  //     price: 14.25,
  //     image: 'images/8.webp',
  //     dateOfCreation: new Date('2025-01-29'),
  //     categoryId: 2,
  //     creditCardNumber: '4444333322221111'
  //   },
  // ];
  // category: Category = new Category();

  getProducts(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${environment.baseUrl}/products`);
    // return this.products;
  }

  getProductById(id: number): Observable<IProduct> {

    return this.http.get<IProduct>(`${environment.baseUrl}/products/${id}`);

    // return this.products.find(product => product.id === id);
  }

  getCategories(): Observable<ICategory[]> {
    return this.http.get<ICategory[]>(`${environment.baseUrl}/categories`);
    // return this.category.catergories;
  }

  getProductsByCategoryId(categoryId: number): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${environment.baseUrl}/products?categoryId=${categoryId}`);
    // return this.products.filter(product => product.categoryId === categoryId);
  }

  addProduct(product: IProduct): Observable<IProduct> {
    return this.http.post<IProduct>(`${environment.baseUrl}/products`, product);
    // this.products.push(product);
  }

  // Signature Overloading
  updateProduct(id: number, newData: Partial<IProduct>): Observable<IProduct> {
    return this.http.patch<IProduct>(`${environment.baseUrl}/products/${id}`, newData);
  }
  // updateProduct(product: IProduct): Observable<IProduct>;


  // updateProduct(idOrProduct: number | IProduct, newData?: Partial<IProduct>): Observable<IProduct> {

  //   if (typeof idOrProduct === 'number' && newData) {
  //     return this.http.patch<IProduct>(`${environment.baseUrl}/products/${idOrProduct}`, newData);
  //   }
  //   else {
  //     const product = idOrProduct as IProduct;
  //     return this.http.put<IProduct>(`${environment.baseUrl}/products/${product.id}`, product);
  //   }
  // }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.baseUrl}/products/${id}`);
    // this.products = this.products.filter(product => product.id !== id);
  }

  DecreaseProductQuantity(id: number): Observable<IProduct> {
    return this.getProductById(id).pipe(
      switchMap(p => {
        if (p.quantity <= 0) {
          return of(p);
        }
        const newQuantity = p.quantity - 1;
        return this.updateProduct(p.id, { quantity: newQuantity });
      })
    );
  }

  searchProducts(term: string, catId: number): Observable<IProduct[]> {
    let url = `${environment.baseUrl}/products`;
    // let params = [];

    // if (term) params.push(`name_like=${term}`);
    // if (catId !== 0) params.push(`categoryId=${catId}`);

    // if (params.length > 0) {
    //   url += `?${params.join('&')}`;
    // }

    return this.http.get<IProduct[]>(url);
  }

  isCategoryValid(catId: number): Observable<boolean> {
    return this.http.get<ICategory>(`${environment.baseUrl}/categories/${catId}`).pipe(
      map(cat => {
        return !!cat && cat.id === catId;
      }),
      catchError(() => {
        return of(false);
      })
      // return this.category.catergories.some(cat => cat.id === catId);
    );
  }
}
