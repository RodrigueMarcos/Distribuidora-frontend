import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { INeighborhood } from '../models/INeighborhood.model';

@Injectable({
  providedIn: 'root'
})
export class NeighborhoodService {

  private url = 'https://localhost:7192/api/Neighborhood';

  constructor(private _httpClient: HttpClient) { }

  public getAllNeighborhoods(): Observable<INeighborhood[]> {
    return this._httpClient.get<INeighborhood[]>(`${this.url}/Listar`);
  }
  public addNeighborhood(neighborhood: INeighborhood): Observable<INeighborhood> {
    return this._httpClient.post<INeighborhood>(`${this.url}/Agregar`, neighborhood);
  }

}
