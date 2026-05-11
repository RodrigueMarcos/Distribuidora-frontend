import { Component } from '@angular/core';
import { NgbModal} from '@ng-bootstrap/ng-bootstrap';
import { SelectClientComponent } from '../select-client/select-client.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { SelectNeighborhoodComponent } from '../select-neighborhood/select-neighborhood.component';
import { NeighborhoodService } from 'src/app/services/neighborhood.service';
import { IBusiness } from 'src/app/models/IBusiness.model';
import { BusinessService } from 'src/app/services/business.service';

@Component({
  selector: 'app-add-business',
  templateUrl: './add-business.component.html',
  styleUrls: ['./add-business.component.scss']
})
export class AddBusinessComponent {

  NewBusinessForm: FormGroup
  idCliente: number = 0;
  idNeighborhood: number = 0;
  neighborhoodName: string = '';

  

  constructor(private _modalService: NgbModal,
     private _formBuilder: FormBuilder,
     private _neighborhoodService: NeighborhoodService,
      private _businessService: BusinessService
      ){
      this.NewBusinessForm = this._formBuilder.group({
        fullnameClient: ['', Validators.required],
        businessName: ['', [Validators.required, Validators.maxLength(50)]],
        address: ['', [Validators.required, Validators.maxLength(100)]],
        number: ['', [Validators.required, Validators.maxLength(6)]],
        observations: ['', Validators.maxLength(100)],
        phone: ['', [Validators.required, Validators.maxLength(15)]],
        neighborhoodName: ['', Validators.required]
      })
     }


  openModalSelectClient() {
    // 1. Abrimos el modal pasando la clase del componente
    const modalRef = this._modalService.open(SelectClientComponent, { centered: true });

    // 2. PASAR DATOS AL MODAL (Entrada)
    modalRef.componentInstance.nombreUsuario = 'Juan Pérez';
    modalRef.componentInstance.mensaje = '¿Deseas eliminar este registro permanentemente?';
    // 3. RECIBIR DATOS DEL MODAL (Salida)
    // .result es una Promesa que se resuelve cuando el modal se cierra con .close()
    modalRef.result.then((respuesta) => {
      this.NewBusinessForm.patchValue({
        fullnameClient: respuesta.apellido + ', ' + respuesta.nombre+ ' - DNI: ' + respuesta.dni
      });
      this.idCliente = respuesta.idCliente;
    }).catch((error) => {
      Swal.fire('Modal cerrado', 'El modal fue cerrado sin seleccionar un cliente.', 'info');
    });
  }

  openModalSelectNeighborhood() {
    // 1. Abrimos el modal pasando la clase del componente
    const modalRef = this._modalService.open(SelectNeighborhoodComponent, { centered: true });

    // 2. PASAR DATOS AL MODAL (Entrada)
   // modalRef.componentInstance.nombreUsuario = 'Juan Pérez';
   // modalRef.componentInstance.mensaje = '¿Deseas eliminar este registro permanentemente?';
    // 3. RECIBIR DATOS DEL MODAL (Salida)
    // .result es una Promesa que se resuelve cuando el modal se cierra con .close()
    modalRef.result.then((respuesta) => {
      this.idNeighborhood = respuesta.barrioId;
      console.log("ID del barrio seleccionado:", this.idNeighborhood);
      this.NewBusinessForm.patchValue({
        neighborhoodName: respuesta.nombre + ', ' + respuesta.localidadNombre
      });
      this.idNeighborhood = respuesta.barrioId;
    }).catch((error) => {
      Swal.fire('Modal cerrado', 'El modal fue cerrado sin seleccionar un barrio.', 'info');
    });
  }

  addBusiness() {
    console.log("Datos del formulario:", this.NewBusinessForm.value);
    var newBusinessData: IBusiness = {
      negocioId: 0,
      nombre: this.NewBusinessForm.value.businessName,
      calle: this.NewBusinessForm.value.address,
      altura: this.NewBusinessForm.value.number,
      observación: this.NewBusinessForm.value.observations,
      telefono: this.NewBusinessForm.value.phone.toString(),
      clienteId: this.idCliente,
      barrioId: this.idNeighborhood
    };
    console.log("Datos del nuevo negocio a agregar:", newBusinessData);

    this._businessService.addBusiness(newBusinessData).subscribe(
      (response) => {
        console.log('Negocio agregado exitosamente:', response);
        Swal.fire('Éxito', 'El negocio ha sido agregado exitosamente.', 'success');
        this.NewBusinessForm.reset();
      },
      (error) => {
        console.error('Error al agregar el negocio:', error);    
        Swal.fire('Error', 'Ocurrió un error al agregar el negocio.', 'error');
      }
    );
  }

}
