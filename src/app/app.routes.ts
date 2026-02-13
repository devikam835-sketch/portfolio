import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home').then(m => m.Home)
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./about/about').then(m => m.About)
  },
  {
    path: 'skills',
    loadComponent: () =>
      import('./skills/skills').then(m => m.Skills)
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./projects/projects').then(m => m.Projects)
  },
  {
    path: 'resume',
    loadComponent: () =>
      import('./resume/resume').then(m => m.Resume)
  },
  {
    path: 'certifications',
    loadComponent: () =>
      import('./certifications/certifications').then(m => m.Certifications)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./contact/contact').then(m => m.Contact)
  }
];
