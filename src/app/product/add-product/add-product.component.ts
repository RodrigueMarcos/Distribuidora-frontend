import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { BrandService } from '../../services/brand.service';
import { Icategory } from '../../models/ICategory.model';
import { Ibrand } from '../../models/IBrand.model';
import { ProductService } from '../../services/product.service';
import { Iproduct } from '../../models/IProduct.model';
import { forkJoin } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss']
})
export class AddProductComponent implements OnInit {
  
  NewProductForm: FormGroup
  categories: Icategory[] = []; 
  brands: Ibrand[] = [];
  product: Iproduct | null = null;
  isLoading: boolean = true;
  viewAddCategory: boolean = false;  
  viewAddBrand: boolean = false;

  constructor( 
    private _form: FormBuilder,
    private _brandService: BrandService,
    private _categoryService: CategoryService,
    private _productService: ProductService 
   ) {
    this.isLoading = true;
    this.NewProductForm = this._form.group({
      name: ['', Validators.required],
      category: ['', Validators.required],
      brand: ['', Validators.required]
    })
   }
   ngOnInit(): void {
    forkJoin({
      categories: this._categoryService.getAllCategories(),
      brands: this._brandService.getAllBrands()
    }).subscribe({
      next: ({ categories, brands }) => {
        this.categories = Array.isArray(categories) ? categories : [];
        this.brands = Array.isArray(brands) ? brands : [];
        this.isLoading = false;
      },
      error: (err) => console.error('Error al conectar con .NET', err)
    });
   }

  AgregarProducto() {
    if (this.NewProductForm.valid) {
      this.product = {
        id: 0, // El ID se asignará en el backend
        nombre: this.NewProductForm.value.name,
        activo: false,
        fechaCreacion: new Date(),
        idCategoria: Number(this.NewProductForm.value.category),
        nombreCategoria: this.categories.find(c => c.idCategoria == this.NewProductForm.value.category)?.descripcion || '',
        idMarca: Number(this.NewProductForm.value.brand),
        nombreMarca: this.brands.find(b => b.idMarca == this.NewProductForm.value.brand)?.descripcion || '',
        stock: 0,
      }
      this._productService.postProduct(this.product).subscribe({
        next: (response) => {
          Swal.fire({
              title: '¡Éxito!',
              text: 'El producto se ha guardado correctamente.',
              icon: 'success',
              confirmButtonText: 'Aceptar',
              confirmButtonColor: '#0d6efd' // Color primario de Bootstrap
          }).then(() => {
            this.NewProductForm.reset(); // Limpiar el formulario después de guardar
         // Opcional: Redirigir después de que el usuario cierre el alert
        
            });
        },
        error: (err) => {
          // Aquí podrías mostrar un mensaje de error al usuario
          Swal.fire({
            title: 'Error ' + err.status,
            text: err.error.mensaje || 'Ocurrió un error al guardar el producto.',
            icon: 'error',
            confirmButtonColor: '#d33'
          });
        }
      });
      
      
    }
  }

  hasError(controlName: string, errorName: string) {
    return this.NewProductForm.get(controlName)?.hasError(errorName);
  }
  AddCategory(){
    this.viewAddCategory = !this.viewAddCategory;
  }
  AddBrand(){
    this.viewAddBrand = !this.viewAddBrand;
  }

  UpdateList(item: Icategory | Ibrand) {
    console.log('Ingresa a la funsion updateList con el item:', item);


    if (this.isCategory(item)) {
      this.categories.push(item);
      this.NewProductForm.patchValue({ category: item.idCategoria }); // Selecciona automáticamente la nueva categoría en el formulario
      this.viewAddCategory = false; // Oculta el componente de agregar categoría después de agregar una nueva
      console.log('Las Categoría vuevas:', this.categories);
    } else {
      if (this.isBrand(item)) {
        this.brands.push(item);
        this.NewProductForm.patchValue({ brand: item.idMarca }); // Selecciona automáticamente la nueva marca en el formulario
        this.viewAddBrand = false; // Oculta el componente de agregar marca después de agregar una nueva
        console.log('Las Marcas nuevas:', this.brands);
      }else{
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'El item registrado no es ni categoría ni marca.',
          footer: 'Por favor, recargue la página.'
        });
      }
    }
    console.log('Item registrado padre:', item);
  }

  isCategory(item: Icategory | Ibrand): item is Icategory {
    return (item as Icategory).idCategoria !== undefined;
  }

  isBrand(item: Icategory | Ibrand): item is Ibrand {
    return (item as Ibrand).idMarca !== undefined;
  }

}
