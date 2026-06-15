import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./pages/cart/cart.module').then( m => m.CartPageModule)
  },
  {
    path: 'tracking',
    loadChildren: () => import('./pages/tracking/tracking.module').then( m => m.TrackingPageModule)
  },
  {
    path: 'employee',
    loadChildren: () => import('./pages/employee/employee.module').then( m => m.EmployeePageModule)
  },
  {
    path: 'admin',
    loadChildren: () => import('./pages/admin/admin.module').then( m => m.AdminPageModule)
  },{
    path: 'admin/inventory',
    loadChildren: () =>
      import('./pages/admin/inventory/inventory.module').then((m) => m.InventoryPageModule)
  },
  {
    path: 'admin/products',
    loadChildren: () =>
      import('./pages/admin/products/products.module').then((m) => m.ProductsAdminPageModule)
  },
  {
    path: 'admin/employees',
    loadChildren: () =>
      import('./pages/admin/employees/employees.module').then((m) => m.EmployeesAdminPageModule)
  },
  {
    path: 'admin/reports',
    loadChildren: () =>
      import('./pages/admin/reports/reports.module').then((m) => m.ReportsPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./pages/register/register.module').then( m => m.RegisterPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
