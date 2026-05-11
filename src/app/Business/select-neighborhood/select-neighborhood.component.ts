import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NeighborhoodService } from '../../services/neighborhood.service';
import { INeighborhood } from 'src/app/models/INeighborhood.model';

@Component({
  selector: 'app-select-neighborhood',
  templateUrl: './select-neighborhood.component.html',
  styleUrls: ['./select-neighborhood.component.scss']
})
export class SelectNeighborhoodComponent implements OnInit {

  Neighborhoods: INeighborhood[] = [];

  constructor(public _activeModal: NgbActiveModal,
    private _neighborhoodService: NeighborhoodService
  ) { }

  ngOnInit(): void {
    this._neighborhoodService.getAllNeighborhoods().subscribe(
      (response) => { 
        //console.log("lista de barrios:", response);
        this.Neighborhoods = response;
      },
      (error) => {
        console.error('Error al obtener los barrios:', error);
      }
    );
  }

  confirmarSeleccion(index: string) {
  if (index !== "") {
    const objetoSeleccionado = this.Neighborhoods[Number(index)];
    //console.log("Datos obtenidos:", objetoSeleccionado);
    this._activeModal.close(objetoSeleccionado);
  }
}

}
