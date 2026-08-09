import { Injectable } from '@angular/core';
import { API_CONFIG } from '../../config/api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class ImportacionService {
  private apiUrl = `${API_CONFIG.baseUrl}/Importacion/marcas-modelos`;

  constructor(private http: HttpClient) {}

  addMarcasModelos(): Observable<GenericResponse<unknown>> {
    return this.http.post<GenericResponse<unknown>>(`${this.apiUrl}`, {});
  }
}
