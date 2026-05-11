import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IClient } from 'src/app/models/Iclient.model';
import { ClientService } from 'src/app/services/client.service';
import { FormsModule } from '@angular/forms'; // <--- 1. Importar aquí

@Component({
  selector: 'app-select-client',
  templateUrl: './select-client.component.html',
  styleUrls: ['./select-client.component.scss'],
  
})
export class SelectClientComponent implements OnInit{
// Estos son los datos que RECIBIREMOS del componente principal
  @Input() nombreUsuario: string = '';
  @Input() mensaje: string = '';

  clients: IClient[] = [];

  constructor(public activeModal: NgbActiveModal,
    private _clientService: ClientService
  ) {}

  ngOnInit(): void {
      this._clientService.getAllClient().subscribe({
        next:(data) =>{
          this.clients = Array.isArray(data) ? data : [];
          
        },
        error: (err) => console.error('Error al conectar con .NET', err),
      });
  }

 confirmar(index: string) {
  if (index !== "") {
    const objetoSeleccionado = this.clients[Number(index)];
    console.log("Datos obtenidos:", objetoSeleccionado);
    this.activeModal.close(objetoSeleccionado);
  }
}
}
