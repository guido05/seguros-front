import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import { TipoPoliza } from '../../../models/tipoPoliza/tipo-poliza';
import { GenericResponse } from '../../../models/generic/generic';
import { CrearTipoPoliza } from '../../../models/tipoPoliza/tipo-poliza';
import { ActualizarTipoPoliza } from '../../../models/tipoPoliza/tipo-poliza';

@Injectable({
  providedIn: 'root',
})
export class TipoPolizaService {
  private apiUrl = `${API_CONFIG.baseUrl}/TiposPoliza`;

  constructor(private http: HttpClient) {}

  getTiposPoliza(): Observable<GenericResponse<TipoPoliza[]>> {
    return this.http.get<GenericResponse<TipoPoliza[]>>(`${this.apiUrl}`);
  }

  getTipoPoliza(id: number): Observable<GenericResponse<TipoPoliza>> {
    return this.http.get<GenericResponse<TipoPoliza>>(`${this.apiUrl}/${id}`);
  }

  createTipoPoliza(tipoPoliza: CrearTipoPoliza): Observable<GenericResponse<TipoPoliza>> {
    return this.http.post<GenericResponse<TipoPoliza>>(`${this.apiUrl}`, tipoPoliza);
  }

  updateTipoPoliza(tipoPoliza: ActualizarTipoPoliza): Observable<GenericResponse<TipoPoliza>> {
    return this.http.put<GenericResponse<TipoPoliza>>(
      `${this.apiUrl}/${tipoPoliza.id}`,
      tipoPoliza,
    );
  }

  deleteTipoPoliza(id: number): Observable<GenericResponse<TipoPoliza>> {
    return this.http.delete<GenericResponse<TipoPoliza>>(`${this.apiUrl}/${id}`);
  }
}
