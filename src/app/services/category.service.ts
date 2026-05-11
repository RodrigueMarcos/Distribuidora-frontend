import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Icategory, IcategoryResponse } from '../models/ICategory.model';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private apiUrl = 'https://localhost:7192/api/Category';

  constructor(private _httpClient: HttpClient) { }

  public getAllCategories(): Observable<Icategory[]> {
      return this._httpClient.get<Icategory[]>(`${this.apiUrl}/Listar`);
    }
  
    public addCategory(category: string): Observable<IcategoryResponse> {
    // 1. Convertimos el string a formato JSON ("mi-categoria")
      const body = JSON.stringify(category);

      // 2. Definimos las cabeceras para que el servidor acepte el medio
      const headers = new HttpHeaders({
        'Content-Type': 'application/json'
      });

      console.log('Enviando categoría al backend:', category);
      return this._httpClient.post<IcategoryResponse>(`${this.apiUrl}/Agregar`, body, { headers });
    }
}
