export interface TipoPoliza {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface CrearTipoPoliza {
  nombre: string;
  descripcion: string;
}

export interface ActualizarTipoPoliza {
  id: number;
  nombre?: string;
  descripcion?: string;
}
