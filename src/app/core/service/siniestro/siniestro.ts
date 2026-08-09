import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Siniestro,
  CrearSiniestro,
  ActualizarSiniestro,
} from '../../../models/siniestro/siniestro';
import { API_CONFIG } from '../../config/api.config';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class SiniestroService {
  private apiUrl = `${API_CONFIG.baseUrl}/Siniestros`;

  constructor(private http: HttpClient) {}

  getSiniestros(): Observable<GenericResponse<Siniestro[]>> {
    return this.http.get<GenericResponse<Siniestro[]>>(`${this.apiUrl}`);
  }

  getSiniestro(id: number): Observable<GenericResponse<Siniestro>> {
    return this.http.get<GenericResponse<Siniestro>>(`${this.apiUrl}/${id}`);
  }

  createSiniestro(siniestro: CrearSiniestro): Observable<GenericResponse<Siniestro>> {
    return this.http.post<GenericResponse<Siniestro>>(`${this.apiUrl}`, siniestro);
  }

  updateSiniestro(
    id: number,
    siniestro: ActualizarSiniestro,
  ): Observable<GenericResponse<Siniestro>> {
    return this.http.put<GenericResponse<Siniestro>>(`${this.apiUrl}/${id}`, siniestro);
  }

  deleteSiniestro(id: number): Observable<GenericResponse<Siniestro>> {
    return this.http.delete<GenericResponse<Siniestro>>(`${this.apiUrl}/${id}`);
  }
}
