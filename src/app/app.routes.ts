import { Routes } from '@angular/router';
import { authGuard } from './routeguards/auth-guard';
import { MessageComponent } from './components/messages/message';
import { HomeContentComponent } from './components/home-content/home-content';

export const routes: Routes = [
    {
        path: '',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(m => m.Loginpage),
        canActivate: [authGuard]
    },
    {
        path: 'signup',
        loadComponent: () => import('./pages/signup/signup').then(m => m.SignupPage),
        canActivate: [authGuard]
    },
    {
        path: 'home',
        loadComponent: () => import('./pages/home/home').then(m => m.HomePage),
        canActivate: [authGuard],
        children:[
            {
                path:'',
                component:HomeContentComponent,
                pathMatch:'full'
            },
            {
                path:'messages',
                component:MessageComponent
            }
        ]
    }
];
