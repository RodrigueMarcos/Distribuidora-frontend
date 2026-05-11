import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IBusiness } from '../models/IBusiness.model';

@Injectable({
  providedIn: 'root'
})
export class BusinessService {
  private url = 'https://localhost:7192/api/Business'; 

  constructor(private _httpClient: HttpClient) { }

    public addBusiness(business: IBusiness) {
    return this._httpClient.post<IBusiness>(`${this.url}/Agregar`, business);
  }

  public getAllBusinesses() {
    return this._httpClient.get<IBusiness[]>(`${this.url}/ListarNegocios`);
  }

}
