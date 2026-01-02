
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LayoutModule } from './layout/layout.module';

import { ServiceBase } from './core/ServiceBase';


export function initializeApp(serviceBase: ServiceBase): () => Promise<void> {
  return () => serviceBase.loadEnvironment();
}

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    LayoutModule
  ],
  providers: [
     ServiceBase,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
