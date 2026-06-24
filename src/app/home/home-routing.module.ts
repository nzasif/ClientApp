import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomePageComponent } from './home-page.component';
import { HomeDefaultComponent } from './home-default/home-default.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { DrSearchComponent } from './dr-explorer/dr-search/dr-search.component';
import { DrDetailViewerComponent } from './dr-explorer/dr-detail-viewer/dr-detail-viewer.component';
import { homeComponentPaths } from './constants';
import { AccessDeniedComponent } from './access-denied/access-denied.component';
import { HelpComponent } from '../shared/components/help/help.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomePageComponent,
    children: [
      {path: '', component: HomeDefaultComponent},
      {path: 'help', component: HelpComponent},
    ]
  },
  {
    path: '',
    component: HomePageComponent,
    children: [
      {path: homeComponentPaths.searchDr, component: DrSearchComponent},
      {path: homeComponentPaths.viewSearchedDrDetail, component: DrDetailViewerComponent},
      {path: 'notfound', component: NotFoundComponent},
      {path: homeComponentPaths.accessDenied, component: AccessDeniedComponent},
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
