import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {  ICartItemResponse, ISale } from '../models/ICard.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private apiUrl = 'https://localhost:7192/api/sale'; // URL base de tu API .NET

  constructor(private _httpClient: HttpClient) { }

  public createSale(saleData: ISale): Observable<ICartItemResponse> {
    return this._httpClient.post<ICartItemResponse>(`${this.apiUrl}/Agregar`, saleData);
  }
}
