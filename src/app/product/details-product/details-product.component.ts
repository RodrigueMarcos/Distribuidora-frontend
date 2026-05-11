import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Iproduct } from '../../models/IProduct.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Icategory } from '../../models/ICategory.model';
import { CategoryService } from '../../services/category.service';
import { BrandService } from '../../services/brand.service';
import { Ibrand } from '../../models/IBrand.model';
import { forkJoin } from 'rxjs';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-details-product',
  templateUrl: './details-product.component.html',
  styleUrls: ['./details-product.component.scss'],
  providers: [DatePipe]
})
export class DetailsProductComponent implements OnInit {

  modifiProductForm: FormGroup
  productNro: number = 0;
  
  product: Iproduct | null = null;
  categories: Icategory[] = [];
  brands: Ibrand[] = [];
  
  templateCategory: boolean = false;
  templateBrand: boolean = false;
  templateStock: boolean = false;
  
  categorySelectedName: string = '';
  brandSelectedName: string = '';

  constructor(
    private _form: FormBuilder,
    private _activeRouter: ActivatedRoute,
    private _router: Router,
    private _productService: ProductService,
    private categoryService: CategoryService,
    private brandService: BrandService,
    private datePipe: DatePipe 
  ){ 
      this.modifiProductForm = this._form.group({
        productId: ['', Validators.required],
        name: [' ', Validators.required],
        categoryId: ['', Validators.required],
        brandId: ['', Validators.required],
        creationDate: [{value:'', disabled: true}, Validators.required],
        active: ['', Validators.required],
        stock: ['', [Validators.required, Validators.min(0), Validators.pattern("^[0-9]*$")]]
      });
  }

  ngOnInit(): void {
// 1. Primero obtenemos el ID de la ruta
    this._activeRouter.params.subscribe(params => {
      this.productNro = params['id'];
    });
// 2. Ejecutamos todas las peticiones en paralelo

      forkJoin({
        categories: this.categoryService.getAllCategories(),
        brands: this.brandService.getAllBrands(),
        product: this._productService.getProductById(this.productNro),
    }).subscribe({
      next: (data) => {
        // Asignamos las listas a las variables del componente
        this.categories = data.categories;
        this.brands = data.brands;
        this.product = data.product;
        this.categorySelectedName = this.product?.nombreCategoria || '';
        this.brandSelectedName = this.product?.nombreMarca || '';
// 3. Llenamos el formulario        
        //setValue te obliga a pasarle todas las propiedades del formulario, mientras que patchValue te permite pasarle solo algunas.
        this.modifiProductForm.patchValue({
          productId: this.product?.id || '',
          name: this.product?.nombre || '',
          categoryId: this.product?.idCategoria || '',
          brandId: this.product?.idMarca || '',
          creationDate: this.datePipe.transform(this.product?.fechaCreacion, 'yyyy-MM-dd hh:mm:ss') || '',
          active: this.product?.activo || false,
          stock: this.product?.stock || 0
        });

      },
      error: (err) => console.error('Error al obtener el producto', err),
    });
  }

  modifyProduct(){
    console.log("Valor de formulario:", this.modifiProductForm.value);
    if(this.modifiProductForm.valid) {
      const updatedProduct: Iproduct = {
        id: this.modifiProductForm.value.productId , // Asegúrate de mantener el mismo ID para la actualización
        nombre: this.modifiProductForm.value.name,
        fechaCreacion: this.product?.fechaCreacion || new Date(), // Mantén la fecha de creación original
        activo: this.modifiProductForm.value.active,
        idCategoria: Number(this.modifiProductForm.value.categoryId),
        nombreCategoria: this.categorySelectedName,
        idMarca: Number(this.modifiProductForm.value.brandId),
        nombreMarca: this.brandSelectedName,
        stock: this.modifiProductForm.value.stock // Mantén el stock original
      };
      console.log("Producto actualizado:", updatedProduct);
      this._productService.putProduct(updatedProduct).subscribe({
        next: (response) => {
          Swal.fire({
              title: '¡Éxito!',
              text: response.message,
              icon: 'success',
              confirmButtonText: 'Aceptar',
              confirmButtonColor: '#0d6efd' // Color primario de Bootstrap
          }).then(() => {
            this.modifiProductForm.reset(); // Limpiar el formulario después de actualizar
            this._router.navigate(['list-product']); // Redirigir a la lista de productos después de actualizar
            });
        },
        error: (err) => {
          Swal.fire({
            title: 'Error ' + err.status,
            text: err.error.mensaje,
            icon: 'error',
            confirmButtonColor: '#d33'
          });
         console.error('Error al actualizar el producto', err);
        }
      });
    }
  }

  modifiCategoryChange(){
    this.templateCategory = !this.templateCategory;
    this.modifiProductForm.get('categoryId')?.setValue('');
  }
  modifiBrandChange(){
    this.templateBrand = !this.templateBrand;
    this.modifiProductForm.get('brandId')?.setValue('');
  }
  addStock(){
    this.modifiProductForm.get('stock')?.setValue('');
    this.templateStock = !this.templateStock;
  }

  confirmCategory(){
          // Obtenemos el ID que el usuario seleccionó actualmente en el dropdown
        const idSeleccionado = this.modifiProductForm.get('categoryId')?.value;
        
        // Buscamos el objeto de la categoría que coincida con ese ID
        // Nota: Usamos '==' por si uno es string y el otro number (el value del select suele ser string)
        const categoriaEncontrada = this.categories.find(c => c.idCategoria == idSeleccionado);

        if (categoriaEncontrada) {
          // Guardamos la descripción para que el input la pinte
          this.categorySelectedName = categoriaEncontrada.descripcion;
        } else {
          this.categorySelectedName = '';
        }

        // Volvemos a mostrar el input ocultando el select
        this.templateCategory = false;
  }

  confirmBrand(){
      // Obtenemos el ID que el usuario seleccionó actualmente en el dropdown
    const idSeleccionado = this.modifiProductForm.get('brandId')?.value;

    // Buscamos el objeto de la marca que coincida con ese ID
    // Nota: Usamos '==' por si uno es string y el otro number (el value del select suele ser string)
    const marcaEncontrada = this.brands.find(b => b.idMarca == idSeleccionado);

    if (marcaEncontrada) {
      // Guardamos la descripción para que el input la pinte
      this.brandSelectedName = marcaEncontrada.descripcion;
    } else {
      this.brandSelectedName = '';
    }

    // Volvemos a mostrar el input ocultando el select
    this.templateBrand = false;
  }

  confirmStock(){
    const stockActual = this.product?.stock || 0; // Obtenemos el stock actual del producto, o 0 si es null
    const stockAgregado = Number(this.modifiProductForm.get('stock')?.value) || 0; // Obtenemos el valor ingresado por el usuario, o 0 si es null o no es un número
    const nuevoStock = stockActual + stockAgregado; // Calculamos el nuevo stock sumando ambos valores    
    // Actualizamos el formulario con el nuevo stock calculado
    this.modifiProductForm.get('stock')?.setValue(nuevoStock);
    this.templateStock = false; // Volvemos a mostrar el input ocultando el campo de agregar stock
  }
}



