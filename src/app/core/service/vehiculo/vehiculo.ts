import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import { Vehiculo } from '../../../models/vehiculo/vehiculo';
import { GenericResponse } from '../../../models/generic/generic';
import { CrearVehiculo } from '../../../models/vehiculo/vehiculo';
import { ActualizarVehiculo } from '../../../models/vehiculo/vehiculo';

@Injectable({
  providedIn: 'root',
})
export class VehiculoService {
  private apiUrl = `${API_CONFIG.baseUrl}/Vehiculos`;

  constructor(private http: HttpClient) {}

  getVehiculos(): Observable<GenericResponse<Vehiculo[]>> {
    return this.http.get<GenericResponse<Vehiculo[]>>(`${this.apiUrl}`);
  }

  getVehiculo(id: number): Observable<GenericResponse<Vehiculo>> {
    return this.http.get<GenericResponse<Vehiculo>>(`${this.apiUrl}/${id}`);
  }

  createVehiculo(vehiculo: CrearVehiculo): Observable<GenericResponse<Vehiculo>> {
    return this.http.post<GenericResponse<Vehiculo>>(`${this.apiUrl}`, vehiculo);
  }

  updateVehiculo(vehiculo: ActualizarVehiculo): Observable<GenericResponse<Vehiculo>> {
    return this.http.put<GenericResponse<Vehiculo>>(`${this.apiUrl}/${vehiculo.id}`, vehiculo);
  }

  deleteVehiculo(id: number): Observable<GenericResponse<Vehiculo>> {
    return this.http.delete<GenericResponse<Vehiculo>>(`${this.apiUrl}/${id}`);
  }
}
