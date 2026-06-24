import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgxChartsModule } from '@swimlane/ngx-charts';

import { NGFORAGE_CONFIG_PROVIDER } from './ngforage.config';
import { AppRoutingModule } from './app-routing.module';
import { DrModule } from './dr/dr.module';
import { AuthModule } from './auth/auth.module';
import { HomeModule } from './home/home.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import { UserModule } from './user/user.module';
import { AssistantModule } from './dr/assistant/assistant.module';
import { PharmacyModule } from './dr/pharmacy/pharmacy.module';
import { LabStaffModule } from './dr/lab-staff/lab-staff.module';
import { AllStaffModule } from './dr/all-staff/all-staff.module';
import { AccountantModule } from './dr/accountant/accountant.module';
import { XrayStaffModule } from './dr/xray-staff/xray-staff.module';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    BrowserAnimationsModule,
    FlexLayoutModule,
    NgxChartsModule,
    SharedModule,
    AuthModule,
    DrModule,
    AllStaffModule,
    AssistantModule,
    PharmacyModule,
    LabStaffModule,
    XrayStaffModule,
    AccountantModule,
    HomeModule,
    UserModule,
    AppRoutingModule,
    NgxSpinnerModule,
    ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.production }),
  ],
  providers: [NGFORAGE_CONFIG_PROVIDER],
  bootstrap: [AppComponent]
})
export class AppModule { }
