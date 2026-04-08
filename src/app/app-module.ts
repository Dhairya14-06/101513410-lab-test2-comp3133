import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { App } from './app';
import { routes } from './app-routing-module';
import { Missionlist } from './missionlist/missionlist';
import { Missionfilter } from './missionfilter/missionfilter';
import { Missiondetails } from './missiondetails/missiondetails';

@NgModule({
  declarations: [
    App,
    Missionlist,
    Missionfilter,
    Missiondetails
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [provideHttpClient()],
  bootstrap: [App]
})
export class AppModule {}