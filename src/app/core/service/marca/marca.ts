import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../../config/api.config';
import { Observable } from 'rxjs';
import { CrearMarca, Marca, ActualizarMarca } from '../../../models/marca/marca';
import { GenericResponse } from '../../../models/generic/generic';

@Injectable({
  providedIn: 'root',
})
export class MarcaService {
  private apiUrl = `${API_CONFIG.baseUrl}/Marcas`;

  constructor(private http: HttpClient) {}

  getMarcas(): Observable<GenericResponse<Marca[]>> {
    return this.http.get<GenericResponse<Marca[]>>(`${this.apiUrl}`);
  }

  addMarca(marca: CrearMarca): Observable<GenericResponse<Marca>> {
    return this.http.post<GenericResponse<Marca>>(`${this.apiUrl}`, marca);
  }

  deleteMarca(id: number): Observable<GenericResponse<Marca>> {
    return this.http.delete<GenericResponse<Marca>>(`${this.apiUrl}/${id}`);
  }

  updateMarca(marca: ActualizarMarca): Observable<GenericResponse<Marca>> {
    return this.http.put<GenericResponse<Marca>>(`${this.apiUrl}/${marca.id}`, marca);
  }

  getByidMarca(id: number): Observable<GenericResponse<Marca>> {
    return this.http.get<GenericResponse<Marca>>(`${this.apiUrl}/${id}`);
  }
}
