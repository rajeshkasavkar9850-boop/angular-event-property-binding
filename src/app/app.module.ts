import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { productComponent } from './components/product/product.component';
import { testComponent } from './components/test/test.component';
import { productsComponent } from './components/products/products.component';

@NgModule({
  declarations: [
    AppComponent,
    productComponent,
    testComponent,
    productsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
