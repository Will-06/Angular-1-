import { Routes } from '@angular/router';
import { Products } from './pages/products/products';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';  
import { Footer } from './components/footer/footer';



export const routes: Routes = [



{path: '', component: Home},
{path: 'products', component: Products},
{path: 'about', component: About},
{path: 'contact', component: Contact},
{path: 'footer', component: Footer},
{path: '**', redirectTo: '' }



];


