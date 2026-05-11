import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListingProductComponent } from './product/listing-product/listing-product.component';
import { AddProductComponent } from './product/add-product/add-product.component';
import { DetailsProductComponent } from './product/details-product/details-product.component';
import { ManagePriceComponent } from './manage-price/manage-price.component';
import { MainProductComponent } from './product/main-product/main-product.component';
import { MainBusinessComponent } from './Business/main-business/main-business.component';
import { MainSaleComponent } from './Sales/main-sale/main-sale.component';
import { AddBusinessComponent } from './Business/add-business/add-business.component';
import { ListBusinessComponent } from './Business/list-business/list-business.component';
import { AddSaleComponent } from './Sales/add-sale/add-sale.component';
import { ListSaleComponent } from './Sales/list-sale/list-sale.component';


const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'list-product', component: ListingProductComponent},
  {path: 'add-product', component: AddProductComponent},
  {path: 'details-product/:id', component: DetailsProductComponent},
  {path: 'prices', component: ManagePriceComponent},
  {path: 'main-product', component: MainProductComponent},
  {path: 'main-business', component: MainBusinessComponent},
  {path: 'add-business', component: AddBusinessComponent},
  {path: 'list-business', component: ListBusinessComponent},
  {path: 'main-sale', component: MainSaleComponent},
  {path: 'add-sale', component: AddSaleComponent},
  {path: 'list-sale', component: ListSaleComponent},
  {path: '**', redirectTo: '', pathMatch: 'full'},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
