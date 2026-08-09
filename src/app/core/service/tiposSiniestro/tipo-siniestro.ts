import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import { TipoSiniestro } from '../../../models/tipoSiniestro/tipo-siniestro';
import { GenericResponse } from '../../../models/generic/generic';
import { CrearTipoSiniestro } from '../../../models/tipoSiniestro/tipo-siniestro';
import { ActualizarTipoSiniestro } from '../../../models/tipoSiniestro/tipo-siniestro';

@Injectable({
  providedIn: 'root',
})
export class TipoSiniestroService {
  private apiUrl = `${API_CONFIG.baseUrl}/TiposSiniestro`;

  constructor(private http: HttpClient) {}

  getTiposSiniestro(): Observable<GenericResponse<TipoSiniestro[]>> {
    return this.http.get<GenericResponse<TipoSiniestro[]>>(`${this.apiUrl}`);
  }

  getTipoSiniestro(id: number): Observable<GenericResponse<TipoSiniestro>> {
    return this.http.get<GenericResponse<TipoSiniestro>>(`${this.apiUrl}/${id}`);
  }

  createTipoSiniestro(
    tipoSiniestro: CrearTipoSiniestro,
  ): Observable<GenericResponse<TipoSiniestro>> {
    return this.http.post<GenericResponse<TipoSiniestro>>(`${this.apiUrl}`, tipoSiniestro);
  }

  updateTipoSiniestro(
    tipoSiniestro: ActualizarTipoSiniestro,
  ): Observable<GenericResponse<TipoSiniestro>> {
    return this.http.put<GenericResponse<TipoSiniestro>>(
      `${this.apiUrl}/${tipoSiniestro.id}`,
      tipoSiniestro,
    );
  }

  deleteTipoSiniestro(id: number): Observable<GenericResponse<TipoSiniestro>> {
    return this.http.delete<GenericResponse<TipoSiniestro>>(`${this.apiUrl}/${id}`);
  }
}
