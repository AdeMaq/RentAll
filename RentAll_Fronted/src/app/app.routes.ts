import { Routes } from '@angular/router';
import {LoginComponent} from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { AddItemsComponent } from './features/add-items/add-items.component';
import { ListItemsComponent } from './features/list-items/list-items.component';
import { HomeComponent } from './home/home.component';
import { BookingrequestComponent } from './features/bookingrequest/bookingrequest.component';
import { authGuard } from './core/guards/auth.guard';
export const routes: Routes = [
    { path: '',component: HomeComponent},
    { path: 'login', component: LoginComponent },
    { path: 'dashboard',loadComponent:() => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate:[authGuard] },
    { path: 'additem', loadComponent:() => import('./features/add-items/add-items.component').then(m => m.AddItemsComponent), canActivate:[authGuard]},
    { path:'listitem', loadComponent:() => import('./features/list-items/list-items.component').then(m => m.ListItemsComponent),canActivate:[authGuard]},
    { path: 'bookingrequest',loadComponent:() => import('./features/bookingrequest/bookingrequest.component').then(m => m.BookingrequestComponent),canActivate:[authGuard]},
    { path: 'edit-item/:id', loadComponent:() => import('./features/add-items/add-items.component').then(m => m.AddItemsComponent),canActivate:[authGuard]}

];
