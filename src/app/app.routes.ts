import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Category } from './components/category/category';
import { Details } from './components/details/details';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Rent } from './components/rent/rent';
import { authGuard } from './guards/auth-guard';
import { NotFound } from './components/not-found/not-found';
import { RentSuccessful } from './components/rent-successful/rent-successful';

export const routes: Routes = [
  {path: '', redirectTo: 'Home', pathMatch: 'full'},
  {path: 'Home', component: Home},
  {path: 'Category', component: Category},
  {path: 'Category/:search', component: Category},
  {path: 'Details/:id', component: Details},
  {path: 'Login', component: Login},
  {path: 'Register', component: Register},
  {path: 'Rent/:id', component: Rent, canActivate: [authGuard]},
  {path: 'RentSuccessful', component: RentSuccessful},
  {path: '**', component: NotFound},
];
