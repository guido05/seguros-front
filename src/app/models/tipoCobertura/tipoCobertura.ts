export interface TipoCobertura {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface CrearTipoCobertura {
  nombre: string;
  descripcion: string;
}

export interface ActualizarTipoCobertura {
  id?: number;
  nombre?: string;
  descripcion?: string;
}
