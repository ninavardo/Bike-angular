import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProductDetailsComponent } from './pages/product-details/product-details.component';
import { AboutComponent } from './pages/about/about.component';
import { LeasingComponent } from './pages/leasing/leasing.component';
import { LoginComponent } from './pages/login/login.component';
import { CartComponent } from './pages/cart/cart.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Veloretti | Home' },
  { path: 'products', component: ProductsComponent, title: 'Veloretti | Bikes' },
  { path: 'products/:id', component: ProductDetailsComponent, title: 'Veloretti | Bike' },
  { path: 'about', component: AboutComponent, title: 'Veloretti | About us' },
  { path: 'leasing', component: LeasingComponent, title: 'Veloretti | Leasing' },
  { path: 'login', component: LoginComponent, title: 'Veloretti | Account' },
  { path: 'cart', component: CartComponent, canActivate: [authGuard], title: 'Veloretti | Cart' },
  { path: '**', redirectTo: '' }
];
