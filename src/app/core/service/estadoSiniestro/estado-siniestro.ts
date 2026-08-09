import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import {
  EstadoSiniestro,
  EstadoSiniestroCreate,
  EstadoSiniestroUpdate,
} from '../../../models/estadoSiniestro/estadoSiniestro';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class EstadoSiniestroService {
  private apiUrl = `${API_CONFIG.baseUrl}/EstadosSiniestro`;

  constructor(private http: HttpClient) {}

  getAllEstadoSiniestros(): Observable<GenericResponse<EstadoSiniestro[]>> {
    return this.http.get<GenericResponse<EstadoSiniestro[]>>(`${this.apiUrl}`);
  }

  getEstadoSiniestroById(id: number): Observable<GenericResponse<EstadoSiniestro>> {
    return this.http.get<GenericResponse<EstadoSiniestro>>(`${this.apiUrl}/${id}`);
  }

  createEstadoSiniestro(
    estadoSiniestro: EstadoSiniestroCreate,
  ): Observable<GenericResponse<EstadoSiniestro>> {
    return this.http.post<GenericResponse<EstadoSiniestro>>(`${this.apiUrl}`, estadoSiniestro);
  }

  updateEstadoSiniestro(
    estadoSiniestro: EstadoSiniestroUpdate,
  ): Observable<GenericResponse<EstadoSiniestro>> {
    return this.http.put<GenericResponse<EstadoSiniestro>>(
      `${this.apiUrl}/${estadoSiniestro}`,
      estadoSiniestro,
    );
  }

  deleteEstadoSiniestro(id: number): Observable<GenericResponse<EstadoSiniestro>> {
    return this.http.delete<GenericResponse<EstadoSiniestro>>(`${this.apiUrl}/${id}`);
  }
}
