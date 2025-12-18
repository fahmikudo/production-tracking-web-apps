import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { About } from './pages/about/about';
import { MasterData } from './pages/master-data/master-data';
import { Products } from './pages/master-data/products/products';
import { Category } from './pages/master-data/category/category';
import { Production } from './pages/production/production';
import { Board } from './pages/production/board/board';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
  {
    path: 'master-data',
    component: MasterData,
    children: [
      {
        path: 'categories',
        component: Category,
      },
      {
        path: 'products',
        component: Products,
      },
    ],
  },
  {
    path: 'production',
    component: Production,
    children: [
      {
        path: 'boards',
        component: Board,
      },
    ],
  },
  {
    path: 'about',
    component: About,
  },
];
