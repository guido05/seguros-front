import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_CONFIG } from '../../config/api.config';
import { Observable } from 'rxjs';
import { Cliente, ClienteCreate, ClienteUpdate } from '../../../models/clientes/cliente';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private apiUrl = `${API_CONFIG.baseUrl}/Clientes`;

  constructor(private http: HttpClient) {}

  getAllClientes(): Observable<GenericResponse<Cliente[]>> {
    return this.http.get<GenericResponse<Cliente[]>>(this.apiUrl);
  }

  getClienteById(id: number): Observable<GenericResponse<Cliente>> {
    return this.http.get<GenericResponse<Cliente>>(`${this.apiUrl}/${id}`);
  }

  createCliente(cliente: ClienteCreate): Observable<GenericResponse<Cliente>> {
    return this.http.post<GenericResponse<Cliente>>(this.apiUrl, cliente);
  }

  updateCliente(cliente: ClienteUpdate): Observable<GenericResponse<Cliente>> {
    return this.http.put<GenericResponse<Cliente>>(`${this.apiUrl}/${cliente.id}`, cliente);
  }

  deleteCliente(id: number): Observable<GenericResponse<Cliente>> {
    return this.http.delete<GenericResponse<Cliente>>(`${this.apiUrl}/${id}`);
  }
}
