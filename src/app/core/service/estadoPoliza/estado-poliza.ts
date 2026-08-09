import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import {
  EstadoPoliza,
  EstadoPolizaCreate,
  EstadoPolizaUpdate,
} from '../../../models/estadoPoliza/estadoPoliza';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class EstadoPolizaService {
  private apiUrl = `${API_CONFIG.baseUrl}/EstadosPoliza`;

  constructor(private http: HttpClient) {}

  getAllEstadoPolizas(): Observable<GenericResponse<EstadoPoliza[]>> {
    return this.http.get<GenericResponse<EstadoPoliza[]>>(`${this.apiUrl}`);
  }

  getEstadoPolizaById(id: number): Observable<GenericResponse<EstadoPoliza>> {
    return this.http.get<GenericResponse<EstadoPoliza>>(`${this.apiUrl}/${id}`);
  }

  createEstadoPoliza(estadoPoliza: EstadoPolizaCreate): Observable<GenericResponse<EstadoPoliza>> {
    return this.http.post<GenericResponse<EstadoPoliza>>(`${this.apiUrl}`, estadoPoliza);
  }

  updateEstadoPoliza(estadoPoliza: EstadoPolizaUpdate): Observable<GenericResponse<EstadoPoliza>> {
    return this.http.put<GenericResponse<EstadoPoliza>>(`${this.apiUrl}`, estadoPoliza);
  }

  deleteEstadoPoliza(id: number): Observable<GenericResponse<EstadoPoliza>> {
    return this.http.delete<GenericResponse<EstadoPoliza>>(`${this.apiUrl}/${id}`);
  }
}
