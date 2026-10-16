import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { SignIn } from './pages/sign-in/sign-in';

export const routes: Routes = [

    { path: '', component: Home },
    { path: 'contact', component: Contact },
    { path: 'signin', component: SignIn }

];
