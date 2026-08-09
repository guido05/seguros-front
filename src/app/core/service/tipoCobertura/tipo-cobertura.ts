import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  TipoCobertura,
  CrearTipoCobertura,
  ActualizarTipoCobertura,
} from '../../../models/tipoCobertura/tipoCobertura';
import { API_CONFIG } from '../../config/api.config';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class TipoCoberturaService {
  private apiUrl = `${API_CONFIG.baseUrl}/TiposCobertura`;

  constructor(private http: HttpClient) {}

  getTipoCoberturas(): Observable<GenericResponse<TipoCobertura[]>> {
    return this.http.get<GenericResponse<TipoCobertura[]>>(`${this.apiUrl}`);
  }

  getTipoCobertura(id: number): Observable<GenericResponse<TipoCobertura>> {
    return this.http.get<GenericResponse<TipoCobertura>>(`${this.apiUrl}/${id}`);
  }

  createTipoCobertura(
    tipoCobertura: CrearTipoCobertura,
  ): Observable<GenericResponse<TipoCobertura>> {
    return this.http.post<GenericResponse<TipoCobertura>>(`${this.apiUrl}`, tipoCobertura);
  }

  updateTipoCobertura(
    tipoCobertura: ActualizarTipoCobertura,
  ): Observable<GenericResponse<TipoCobertura>> {
    return this.http.put<GenericResponse<TipoCobertura>>(
      `${this.apiUrl}/${tipoCobertura.id}`,
      tipoCobertura,
    );
  }

  deleteTipoCobertura(id: number): Observable<GenericResponse<TipoCobertura>> {
    return this.http.delete<GenericResponse<TipoCobertura>>(`${this.apiUrl}/${id}`);
  }
}
