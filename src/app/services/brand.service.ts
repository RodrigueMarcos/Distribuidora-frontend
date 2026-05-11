import { Injectable } from '@angular/core';
import { Icategory } from '../models/ICategory.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Ibrand, IbrandResponse } from '../models/IBrand.model';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BrandService {

  private apiUrl = 'https://localhost:7192/api/Brand';

  constructor(private _httpClient: HttpClient) { }

  public getAllBrands(): Observable<Ibrand[]> {
      return this._httpClient.get<Ibrand[]>(`${this.apiUrl}/Listar`);
  }
  public addBrand(p_brand: string): Observable<IbrandResponse> {
    // 1. Convertimos el string a formato JSON ("mi-categoria")
          const body = JSON.stringify(p_brand);
    
          // 2. Definimos las cabeceras para que el servidor acepte el medio
          const headers = new HttpHeaders({
            'Content-Type': 'application/json'
          });

    return this._httpClient.post<IbrandResponse>(`${this.apiUrl}/Agregar`, body, { headers });
  } 
}

