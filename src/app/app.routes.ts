import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Dashboard } from './dashboard/dashboard';
import { Productos } from './productos/productos';
import { Navvar } from './navvar/navvar';


export const routes: Routes = [
{path:'', component:Login, children:[]},
{path:'register', component:Register},

{path:'dashboard', component:Dashboard, //
children:[{path:'produc', component:Productos},
    {path:'navBar', component:Navvar}
]},





];
