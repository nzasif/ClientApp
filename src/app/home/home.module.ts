import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';

import { HomeRoutingModule } from './home-routing.module';
import { HomePageComponent } from './home-page.component';
import { HomeFooterComponent } from './home-footer/home-footer.component';
import { HomeDefaultComponent } from './home-default/home-default.component';
import { MatModule } from '../mat/mat.module';
import { NotFoundComponent } from './not-found/not-found.component';
import { DrSearchComponent } from './dr-explorer/dr-search/dr-search.component';
import { DrExplorerComponent } from './dr-explorer/dr-explorer.component';
import { DrDetailViewerComponent } from './dr-explorer/dr-detail-viewer/dr-detail-viewer.component';
import { FormsModule } from '@angular/forms';
import { AccessDeniedComponent } from './access-denied/access-denied.component';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    HomePageComponent,
    HomeFooterComponent,
    HomeDefaultComponent,
    NotFoundComponent,
    DrSearchComponent,
    DrExplorerComponent,
    DrDetailViewerComponent,
    AccessDeniedComponent
  ],
  imports: [
    CommonModule,
    FlexLayoutModule,
    FormsModule,
    MatModule,
    SharedModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
