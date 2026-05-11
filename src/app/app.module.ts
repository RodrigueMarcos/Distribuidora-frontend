import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ListingProductComponent } from './product/listing-product/listing-product.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HomeComponent } from './home/home.component';
import { AddProductComponent } from './product/add-product/add-product.component';
import { DetailsProductComponent } from './product/details-product/details-product.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddItemComponent } from './product/add-item/add-item.component';
import { HttpClientModule } from '@angular/common/http';
import { LoadingComponent } from './loading/loading.component';
import { ManagePriceComponent } from './manage-price/manage-price.component';
import { MainProductComponent } from './product/main-product/main-product.component';
import { AddBusinessComponent } from './Business/add-business/add-business.component';
import { ListBusinessComponent } from './Business/list-business/list-business.component';
import { MainBusinessComponent } from './Business/main-business/main-business.component';
import { AddSaleComponent } from './Sales/add-sale/add-sale.component';
import { ListSaleComponent } from './Sales/list-sale/list-sale.component';
import { MainSaleComponent } from './Sales/main-sale/main-sale.component';
import { SelectClientComponent } from './Business/select-client/select-client.component';
import { SelectNeighborhoodComponent } from './Business/select-neighborhood/select-neighborhood.component';

@NgModule({
  declarations: [
    AppComponent,
    ListingProductComponent,
    HomeComponent,
    AddProductComponent,
    DetailsProductComponent,
    AddItemComponent,
    LoadingComponent,
    ManagePriceComponent,
    MainProductComponent,
    AddBusinessComponent,
    ListBusinessComponent,
    MainBusinessComponent,
    AddSaleComponent,
    ListSaleComponent,
    MainSaleComponent,
    SelectClientComponent,
    SelectNeighborhoodComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
