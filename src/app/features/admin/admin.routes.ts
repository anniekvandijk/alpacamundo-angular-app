import { Route } from "@angular/router";
import { AdminSidebarComponent } from "./admin-sidebar/admin-sidebar.component";
import { AdminMainComponent } from "./admin-main/admin-main.component";
import { TechnicalPageComponent } from "./admin-extras/technical-page/technical-page.component";
import { AdminDocumentsListComponent } from "./documents/admin-documents-list/admin-documents-list.component";
import { NotFoundComponent } from "src/app/shared/components/not-found/not-found.component";
import { AdminAlpacasListComponent } from "./alpacas/admin-alpacas-list/admin-alpacas-list.component";
import { AdminAlpacasEditComponent } from "./alpacas/admin-alpacas-edit/admin-alpacas-edit.component";
import { AdminFleecesComponent } from "./fleeces/admin-fleeces.component";

export const ADMIN_ROUTES: Route[] = [
    {
      path: '',
      component: AdminMainComponent,
    },
    {
      path: '',
      component: AdminSidebarComponent,
      outlet: 'sidebar',
    },
    {
      path: 'documents',
      component: AdminDocumentsListComponent,
    },
    {
      path: 'alpacas',
      component: AdminAlpacasListComponent,
    },
    { 
      path: 'alpacas/add',
      component: AdminAlpacasEditComponent,
    },
    { 
      path: 'alpacas/:id/edit',
      component: AdminAlpacasEditComponent,
    },
    {
      path: 'alpaca-fleeces',
      component: AdminFleecesComponent,
    },
    {
      path: 'technicalpage',
      component: TechnicalPageComponent,
    },
    {
      path: '**',
      children: [
        {
          path: '',
          component: NotFoundComponent,
        },
        {
          path: '',
          component: AdminSidebarComponent,
          outlet: 'sidebar',
        }
      ]
    }
  ];