import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import {  IproductName } from '../models/IProduct.model';
import { PriceService } from '../services/price.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IPrice } from '../models/IPrice.model';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-manage-price',
  templateUrl: './manage-price.component.html',
  styleUrls: ['./manage-price.component.scss']
})
export class ManagePriceComponent implements OnInit {
  products : IproductName[] = [];
  form : FormGroup
  prices: IPrice [] = [];
  selectedProductName: string = '';

  constructor(
    private _productService: ProductService, 
    private _formBuilder: FormBuilder,
    private _priceService: PriceService
    ) {
        this.form = this._formBuilder.group({
          priceCost: ['', [Validators.required, Validators.min(0.1)]],
          priceSale: ['', [Validators.required, Validators.min(0.1)]],
          idProduct: ['', Validators.required]
        });

     }

    ngOnInit(): void {
      this._productService.getAllProductsNames().subscribe({
        next: (response) => {
          this.products = response;
          console.log(response);
          
        },
        error: (error) => {
          console.error(error);
        }
      });
    }

    getPrice() {
        // Obtenemos el ID directamente del formulario
        const idProduct = this.form.get('idProduct')?.value;

         if (!idProduct) return;

      // Opcional: Buscar el nombre del producto para mostrarlo en el HTML
      const producto = this.products.find(p => p.id == idProduct);
      this.selectedProductName = producto ? producto.name : '';
      
      // Llamada al servicio
      this._priceService.getPrice(idProduct).subscribe({
          next: (response) => {
              this.prices = response.data; // Asignamos la lista histórica
          },
          error: (error) => {
              console.error("Error al traer precios:", error);
          }
      });
      
      
    }
      
        AddNewPrice(){
          if(this.form.valid){
            const newPrice: IPrice = {
              id: 0, // El backend asignará el ID
              idProducto: this.form.get('idProduct')?.value,
              precioCosto: this.form.get('priceCost')?.value,
              precioVenta: this.form.get('priceSale')?.value,
              fechaDesde: new Date() // Fecha actual
            };
            this._priceService.savePrice(newPrice).subscribe({
              next: (response) => {
                Swal.fire('Éxito', response.message, 'success');
                console.log("Precio guardado:", response);
                // Refrescar la lista de precios
                this.getPrice();
                this.form.reset(); // Limpiar el formulario después de guardar
              },
              error: (error) => {
                console.error("Error al guardar precio:", error);
              }
            });
          }
        }
      
      
      
}

