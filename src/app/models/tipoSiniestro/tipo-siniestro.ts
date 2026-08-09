export interface TipoSiniestro {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface CrearTipoSiniestro {
  nombre: string;
  descripcion: string;
}

export interface ActualizarTipoSiniestro {
  id: number;
  nombre: string;
  descripcion: string;
}
