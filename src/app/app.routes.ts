import { Routes } from '@angular/router';
import { HomePage } from './+pages/home-page/home-page';
import { AboutPage } from './+pages/about-page/about-page';
import { ServicesPage } from './+pages/services-page/services-page';
import { BlogPage } from './+pages/blog-page/blog-page';
import { ContactPage } from './+pages/contact-page/contact-page';
import { NotFoundPage } from './+pages/not-found-page/not-found-page';

export const routes: Routes = [
    {path: 'home', component:HomePage},
    {path: 'about', component:AboutPage},
    {path: 'services', component:ServicesPage},
    {path: 'blog', component:BlogPage},
    {path: 'contact', component:ContactPage},
    {path: 'home', component:HomePage},
    {path: '', redirectTo: '/home', pathMatch:'full'},
    {path: '**', component:NotFoundPage},
];
