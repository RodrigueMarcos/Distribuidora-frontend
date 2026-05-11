import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IPrice, IPriceResponse } from '../models/IPrice.model';

@Injectable({
  providedIn: 'root'
})
export class PriceService {
  private url = 'https://localhost:7192/api/Price';
  

  constructor(private _httpClient: HttpClient) { }

  public getPrice(p_product: number): Observable<IPriceResponse> {
    return this._httpClient.get<IPriceResponse>(`${this.url}/Buscar/${p_product}`);
  }

  public savePrice(price: IPrice): Observable<IPriceResponse> {
    return this._httpClient.post<IPriceResponse>(`${this.url}/Agregar`, price);
  }
  
}
