export interface EstadoPoliza {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface EstadoPolizaCreate {
  nombre: string;
  descripcion: string;
}

export interface EstadoPolizaUpdate {
  id: number;
  nombre: string;
  descripcion: string;
}
