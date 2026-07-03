import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth/auth.component';
import { LoginComponent } from './auth/login/login.component';
import { DashbaordLayoutComponent } from './layouts/dashbaord-layout/dashbaord-layout.component';

export const routes: Routes = [
    {
        path:'',redirectTo:"auth", pathMatch:'full'
    },
    {
        path:'auth', component:AuthComponent,
        children: [
            {
                path:'', redirectTo:"login",pathMatch:'full'
            },
            {
                path:'login', component:LoginComponent
            }
        ]
    },
    {
        path:'dashboard', component:DashbaordLayoutComponent,
        loadChildren:()=> import('./dashboard/dashboard.routes').then(m=>m.dashboardRoutes)
    }
];
