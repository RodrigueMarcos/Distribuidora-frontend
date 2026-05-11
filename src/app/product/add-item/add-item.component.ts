import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Icategory } from '../../models/ICategory.model';
import { Ibrand } from '../../models/IBrand.model';
import Swal from 'sweetalert2';
import { CategoryService } from '../../services/category.service';
import { BrandService } from '../../services/brand.service';

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.component.html',
  styleUrls: ['./add-item.component.scss']
})
export class AddItemComponent implements OnInit {
  @Input() list: Icategory[] | Ibrand[] = [];
  @Output() itemRegistered = new EventEmitter<Icategory | Ibrand>(); // Puedes definir un tipo específico si lo deseas

  item: string = '';
  

  constructor(
    private _categoryService: CategoryService, 
    private _brandService: BrandService) {
   
   }

  ngOnInit(): void {
   
  }

  AddItem(){ 
    if(this.item === '') {
      console.warn('El campo de entrada está vacío. Por favor, ingresa un valor.');
      Swal.fire({
        icon: 'warning',
        title: 'Campo vacío',
        text: 'Por favor, ingresa un valor para agregar.',
      });
      return;
    }
    if(this.hasItemLoaded()) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: this.item + ' ya se encuentra registrada',
      });
      
    }else
    {
        // Uso en el código:
        if (this.isCategoryList(this.list)) {
          // Aquí sabemos que this.list es de tipo Icategory[]
          this._categoryService.addCategory(this.item).subscribe({
            next: (response) => {
              console.log('Categoría agregada exitosamente:', response);
              Swal.fire({
                icon: 'success',
                title: 'Categoría agregada',
                text: response.message,
              });
              //verificamos que response.data no sea nulo antes de emitirlo
              if (response.data) {
                this.itemRegistered.emit(response.data); // Emitimos la categoría recién agregada al componente padre
              }else{
                console.warn('La respuesta del backend no contiene datos de la categoría agregada.');
              }
            },
            error: (err) => {
              console.error('Error al agregar categoría', err);
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: err.error.mensaje,
              });
            }
          });    
          
        }else {
            this._brandService.addBrand(this.item).subscribe({
              next: (response) => {
                console.log('Marca agregada exitosamente:', response);
                Swal.fire({
                  icon: 'success',
                  title: 'Marca agregada',
                  text: response.message,
                });
                //verificamos que response.data no sea nulo antes de emitirlo
                if (response.data) {
                  this.itemRegistered.emit(response.data); // Emitimos la marca recién agregada al componente padre
                }else{
                  console.warn('La respuesta del backend no contiene datos de la marca agregada.');
                }
              },
              error: (err) => {
                console.error('Error al agregar marca', err);
                Swal.fire({
                  icon: 'error',
                  title: 'Error',
                  text: err.error.mensaje,
                });
              }
            });
        }
        
      }
    }
  
  // Función para verificar si es categoría
  isCategoryList(list: Icategory[] | Ibrand[]): list is Icategory[] {
    return (list as Icategory[])[0]?.idCategoria !== undefined;
  }
 
  hasItemLoaded(): boolean {
            //verificamos que la lista no este vacia
            if(this.list.length === 0) {
              return false;
            }
              //verificamos si extiste el item como categoria
           if((this.list as Icategory[]).some(c => 
            c.descripcion?.toLowerCase() === this.item.trim().toLowerCase() // trim() eliminas los espacios al principio y al final, y comparas en minúsculas
             )) {
            return true;
            }
            //verificamos si extiste el item como marca
            if((this.list as Ibrand[]).some(c => 
              c.descripcion?.toLowerCase() === this.item.trim().toLowerCase() // trim() eliminas los espacios al principio y al final, y comparas en minúsculas
               )) {
                return true;
              }
            return false;
  }
  

}
