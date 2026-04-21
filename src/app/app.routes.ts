import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login.component').then(
        (m) => m.LoginComponent,
      ),
  },

  {
    path: 'pages',
    loadComponent: () =>
      import('./components/pages/pages.component').then(
        (m) => m.PagesComponent,
      ),

    children: [
      {
        path: 'task-management',
        loadComponent: () =>
          import('./components/task-list/task-list.component').then(
            (m) => m.TaskListComponent,
          ),
      },

      { path: '', redirectTo: 'task-management', pathMatch: 'full' },
    ],
  },

  { path: '**', redirectTo: 'login' },
];
