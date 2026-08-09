import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CrearModelo, Modelo, ActualizarModelo } from '../../../models/modelo/modelo';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../../config/api.config';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class ModeloService {
  private apiUrl = `${API_CONFIG.baseUrl}/Modelos`;

  constructor(private http: HttpClient) {}

  getModelos(): Observable<GenericResponse<Modelo[]>> {
    return this.http.get<GenericResponse<Modelo[]>>(`${this.apiUrl}`);
  }

  addModelo(modelo: CrearModelo): Observable<GenericResponse<Modelo>> {
    return this.http.post<GenericResponse<Modelo>>(`${this.apiUrl}`, modelo);
  }

  deleteModelo(id: number): Observable<GenericResponse<Modelo>> {
    return this.http.delete<GenericResponse<Modelo>>(`${this.apiUrl}/${id}`);
  }

  updateModelo(modelo: ActualizarModelo): Observable<GenericResponse<Modelo>> {
    return this.http.put<GenericResponse<Modelo>>(`${this.apiUrl}/${modelo.id}`, modelo);
  }

  getModeloById(id: number): Observable<GenericResponse<Modelo>> {
    return this.http.get<GenericResponse<Modelo>>(`${this.apiUrl}/${id}`);
  }
}
