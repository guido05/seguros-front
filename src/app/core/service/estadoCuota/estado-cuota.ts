import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import {
  EstadoCuota,
  EstadoCuotaCreate,
  EstadoCuotaUpdate,
} from '../../../models/estadoCuota/estadoCuota';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class EstadocuotaService {
  private apiUrl = `${API_CONFIG.baseUrl}/EstadosCuota`;

  constructor(private http: HttpClient) {}

  getAllEstadoCuotas(): Observable<GenericResponse<EstadoCuota[]>> {
    return this.http.get<GenericResponse<EstadoCuota[]>>(`${this.apiUrl}`);
  }

  getEstadoCuotaById(id: number): Observable<GenericResponse<EstadoCuota>> {
    return this.http.get<GenericResponse<EstadoCuota>>(`${this.apiUrl}/${id}`);
  }

  createEstadoCuota(estadoCuota: EstadoCuotaCreate): Observable<GenericResponse<EstadoCuota>> {
    return this.http.post<GenericResponse<EstadoCuota>>(`${this.apiUrl}`, estadoCuota);
  }

  updateEstadoCuota(estadoCuota: EstadoCuotaUpdate): Observable<GenericResponse<EstadoCuota>> {
    return this.http.put<GenericResponse<EstadoCuota>>(`${this.apiUrl}`, estadoCuota);
  }

  deleteEstadoCuota(id: number): Observable<GenericResponse<EstadoCuota>> {
    return this.http.delete<GenericResponse<EstadoCuota>>(`${this.apiUrl}/${id}`);
  }
}
