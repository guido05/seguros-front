export interface EstadoSiniestro {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface EstadoSiniestroCreate {
  nombre: string;
  descripcion: string;
}

export interface EstadoSiniestroUpdate {
  id: number;
  nombre: string;
  descripcion: string;
}
