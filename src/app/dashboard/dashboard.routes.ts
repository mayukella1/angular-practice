import { Routes } from "@angular/router";
import { AnshriUsersComponent } from "./anshri-users/anshri-users.component";
import { ClientUsersComponent } from "./client-users/client-users.component";

export const dashboardRoutes: Routes = [
    {
    path: '',
    redirectTo: 'anshri-users',
    pathMatch: 'full'
  },
  {
    path: 'anshri-users',
    component: AnshriUsersComponent
  },
  {
    path: 'client-users',
    component: ClientUsersComponent
  }

]