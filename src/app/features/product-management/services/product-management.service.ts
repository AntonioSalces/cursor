import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of, shareReplay } from 'rxjs';

import { ProductManagementModel } from '../models/product-management.model';

@Injectable({ providedIn: 'root' })
export class ProductManagementService {
  private readonly http = inject(HttpClient);
  private readonly fallbackProducts: ProductManagementModel[] = [
    { id: 'p-001', name: 'Teclado mecanico', price: 79.99, stock: 12 },
    { id: 'p-002', name: 'Raton ergonomico', price: 34.5, stock: 25 },
    { id: 'p-003', name: 'Monitor 27 pulgadas', price: 229.0, stock: 8 },
  ];

  getAll(): Observable<ProductManagementModel[]> {
    return this.http.get<ProductManagementModel[]>('/api/products').pipe(
      // Si no existe backend todavia, mostramos datos demo para evitar pantalla vacia.
      catchError(() => of(this.fallbackProducts)),
      shareReplay(1),
    );
  }
}
