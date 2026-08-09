import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_CONFIG } from '../../config/api.config';
import {
  Aseguradora,
  AseguradoraCreate,
  AseguradoraUpdate,
} from '../../../models/aseguradora/aseguradora';
import { Observable } from 'rxjs';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class AseguradoraService {
  private apiUrl = `${API_CONFIG.baseUrl}/Aseguradoras`;

  constructor(private http: HttpClient) {}

  getAllAseguradoras(): Observable<GenericResponse<Aseguradora[]>> {
    return this.http.get<GenericResponse<Aseguradora[]>>(this.apiUrl);
  }

  getAseguradoraById(id: number): Observable<GenericResponse<Aseguradora>> {
    return this.http.get<GenericResponse<Aseguradora>>(`${this.apiUrl}/${id}`);
  }

  createAseguradora(aseguradora: AseguradoraCreate): Observable<GenericResponse<Aseguradora>> {
    return this.http.post<GenericResponse<Aseguradora>>(this.apiUrl, aseguradora);
  }

  updateAseguradora(aseguradora: AseguradoraUpdate): Observable<GenericResponse<Aseguradora>> {
    return this.http.put<GenericResponse<Aseguradora>>(
      `${this.apiUrl}/${aseguradora.id}`,
      aseguradora,
    );
  }

  deleteAseguradora(id: number): Observable<GenericResponse<Aseguradora>> {
    return this.http.delete<GenericResponse<Aseguradora>>(`${this.apiUrl}/${id}`);
  }
}
