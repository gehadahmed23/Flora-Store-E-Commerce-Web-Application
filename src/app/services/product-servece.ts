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

  getProducts(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${environment.baseUrl}/products`);
    // return this.products;
  }

  getProductById(id: string): Observable<IProduct> {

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
  updateProduct(id: string, newData: Partial<IProduct>): Observable<IProduct> {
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

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${environment.baseUrl}/products/${id}`);
    // this.products = this.products.filter(product => product.id !== id);
  }

  DecreaseProductQuantity(id: string, quantityToSubtract: number = 1): Observable<IProduct> {
    return this.getProductById(id).pipe(
      switchMap(p => {
        if (p.quantity <= 0) {
          return of(p);
        }
        const newQuantity = p.quantity - quantityToSubtract;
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
