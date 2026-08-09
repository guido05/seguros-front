export interface EstadoCuota {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface EstadoCuotaCreate {
  nombre: string;
  descripcion: string;
}

export interface EstadoCuotaUpdate {
  id: number;
  nombre: string;
  descripcion: string;
}
