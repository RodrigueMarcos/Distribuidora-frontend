import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {IClient} from '../models/Iclient.model';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  
  private apiUrl = 'https://localhost:7192/api/Client';

  constructor(private _httpClient: HttpClient) { }

  public getAllClient(): Observable<IClient[]> {
    return this._httpClient.get<IClient[]>(`${this.apiUrl}/Listar`)
  }
}
