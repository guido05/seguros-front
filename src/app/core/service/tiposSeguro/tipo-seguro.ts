import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import { TipoSeguro } from '../../../models/tipoSeguro/tipo-seguro';
import { GenericResponse } from '../../../models/generic/generic';
import { CrearTipoSeguro } from '../../../models/tipoSeguro/tipo-seguro';
import { ActualizarTipoSeguro } from '../../../models/tipoSeguro/tipo-seguro';

@Injectable({
  providedIn: 'root',
})
export class TipoSeguroService {
  private apiUrl = `${API_CONFIG.baseUrl}/TiposSeguro`;

  constructor(private http: HttpClient) {}

  getTiposSeguro(): Observable<GenericResponse<TipoSeguro[]>> {
    return this.http.get<GenericResponse<TipoSeguro[]>>(`${this.apiUrl}`);
  }

  getTipoSeguro(id: number): Observable<GenericResponse<TipoSeguro>> {
    return this.http.get<GenericResponse<TipoSeguro>>(`${this.apiUrl}/${id}`);
  }

  createTipoSeguro(tipoSeguro: CrearTipoSeguro): Observable<GenericResponse<TipoSeguro>> {
    return this.http.post<GenericResponse<TipoSeguro>>(`${this.apiUrl}`, tipoSeguro);
  }

  updateTipoSeguro(tipoSeguro: ActualizarTipoSeguro): Observable<GenericResponse<TipoSeguro>> {
    return this.http.put<GenericResponse<TipoSeguro>>(
      `${this.apiUrl}/${tipoSeguro.id}`,
      tipoSeguro,
    );
  }

  deleteTipoSeguro(id: number): Observable<GenericResponse<TipoSeguro>> {
    return this.http.delete<GenericResponse<TipoSeguro>>(`${this.apiUrl}/${id}`);
  }
}
