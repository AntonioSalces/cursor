import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'product-management',
  },
  {
    path: 'product-management',
    loadChildren: () =>
      import('./features/product-management/product-management.routes').then(
        (m) => m.PRODUCT_MANAGEMENT_ROUTES,
      ),
  },
];
