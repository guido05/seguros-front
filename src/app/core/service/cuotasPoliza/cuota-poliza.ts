import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../config/api.config';
import {
  CuotasPoliza,
  CuotasPolizaCreate,
  CuotasPolizaUpdate,
} from '../../../models/cuotasPoliza/cuotaspoliza';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class CuotaPolizaService {
  private apiUrl = `${API_CONFIG.baseUrl}/CuotasPoliza`;

  constructor(private http: HttpClient) {}

  getAllCuotasPoliza(): Observable<GenericResponse<CuotasPoliza[]>> {
    return this.http.get<GenericResponse<CuotasPoliza[]>>(`${this.apiUrl}`);
  }

  getCuotaPolizaById(id: number): Observable<GenericResponse<CuotasPoliza>> {
    return this.http.get<GenericResponse<CuotasPoliza>>(`${this.apiUrl}/${id}`);
  }

  createCuotaPoliza(cuotaPoliza: CuotasPolizaCreate): Observable<GenericResponse<CuotasPoliza>> {
    return this.http.post<GenericResponse<CuotasPoliza>>(`${this.apiUrl}`, cuotaPoliza);
  }

  updateCuotaPoliza(cuotaPoliza: CuotasPolizaUpdate): Observable<GenericResponse<CuotasPoliza>> {
    return this.http.put<GenericResponse<CuotasPoliza>>(`${this.apiUrl}`, cuotaPoliza);
  }

  deleteCuotaPoliza(id: number): Observable<GenericResponse<CuotasPoliza>> {
    return this.http.delete<GenericResponse<CuotasPoliza>>(`${this.apiUrl}/${id}`);
  }
}
