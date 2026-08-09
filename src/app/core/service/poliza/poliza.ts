import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Poliza, CrearPoliza, ActualizarPoliza } from '../../../models/poliza/poliza';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../../config/api.config';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class PolizaService {
  private apiUrl = `${API_CONFIG.baseUrl}/Polizas`;

  constructor(private http: HttpClient) {}

  getPolizas(): Observable<GenericResponse<Poliza[]>> {
    return this.http.get<GenericResponse<Poliza[]>>(`${this.apiUrl}`);
  }

  addPoliza(poliza: CrearPoliza): Observable<GenericResponse<Poliza>> {
    return this.http.post<GenericResponse<Poliza>>(`${this.apiUrl}`, poliza);
  }

  deletePoliza(id: number): Observable<GenericResponse<Poliza>> {
    return this.http.delete<GenericResponse<Poliza>>(`${this.apiUrl}/${id}`);
  }

  updatePoliza(poliza: ActualizarPoliza): Observable<GenericResponse<Poliza>> {
    return this.http.put<GenericResponse<Poliza>>(`${this.apiUrl}`, poliza);
  }

  getPolizaById(id: number): Observable<GenericResponse<Poliza>> {
    return this.http.get<GenericResponse<Poliza>>(`${this.apiUrl}/${id}`);
  }
}
