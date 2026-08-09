import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import { TipoVehiculo } from '../../../models/tipoVehiculo/tipo-vehiculo';
import { GenericResponse } from '../../../models/generic/generic';
import { CrearTipoVehiculo } from '../../../models/tipoVehiculo/tipo-vehiculo';
import { ActualizarTipoVehiculo } from '../../../models/tipoVehiculo/tipo-vehiculo';

@Injectable({
  providedIn: 'root',
})
export class TipoVehiculoService {
  private apiUrl = `${API_CONFIG.baseUrl}/TiposVehiculo`;

  constructor(private http: HttpClient) {}

  getTiposVehiculo(): Observable<GenericResponse<TipoVehiculo[]>> {
    return this.http.get<GenericResponse<TipoVehiculo[]>>(`${this.apiUrl}`);
  }

  getTipoVehiculo(id: number): Observable<GenericResponse<TipoVehiculo>> {
    return this.http.get<GenericResponse<TipoVehiculo>>(`${this.apiUrl}/${id}`);
  }

  createTipoVehiculo(tipoVehiculo: CrearTipoVehiculo): Observable<GenericResponse<TipoVehiculo>> {
    return this.http.post<GenericResponse<TipoVehiculo>>(`${this.apiUrl}`, tipoVehiculo);
  }

  updateTipoVehiculo(
    tipoVehiculo: ActualizarTipoVehiculo,
  ): Observable<GenericResponse<TipoVehiculo>> {
    return this.http.put<GenericResponse<TipoVehiculo>>(
      `${this.apiUrl}/${tipoVehiculo.id}`,
      tipoVehiculo,
    );
  }

  deleteTipoVehiculo(id: number): Observable<GenericResponse<TipoVehiculo>> {
    return this.http.delete<GenericResponse<TipoVehiculo>>(`${this.apiUrl}/${id}`);
  }
}
