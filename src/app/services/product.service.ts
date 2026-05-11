import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iproduct, IproductResponse, IproductName, IProductsAvailable } from '../models/IProduct.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://localhost:7192/api/Product';

  constructor(private _httpClient: HttpClient) { }

  public getAllProducts(): Observable<Iproduct[]> {
      return this._httpClient.get<Iproduct[]>(`${this.apiUrl}/Listar`);
  }
  public getAllProductsNames(): Observable<IproductName[]> {
    return this._httpClient.get<IproductName[]>(`${this.apiUrl}/ListarNombres`);
  }

  public getProductById(id: number): Observable<Iproduct> {
    return this._httpClient.get<Iproduct>(`${this.apiUrl}/Buscar?p_id=${id}`);
  }

  public postProduct(product: Iproduct): Observable<Iproduct> {
    return this._httpClient.post<Iproduct>(`${this.apiUrl}/Agregar`, product);
  }
  public putProduct(product: Iproduct): Observable<IproductResponse> {
    return this._httpClient.put<IproductResponse>(`${this.apiUrl}/Modificar`, product);
  }
  public getAllProductsAvailable(): Observable<IProductsAvailable[]> {
    return this._httpClient.get<IProductsAvailable[]>(`${this.apiUrl}/ListarProductoDisponibles`);
  }
}
