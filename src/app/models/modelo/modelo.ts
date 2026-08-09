import { Marca } from '../marca/marca';

export interface Modelo {
  id: number;
  nombre: string;
  marca: Marca;
}

export interface CrearModelo {
  nombre: string;
  marcaId: number;
}

export interface ActualizarModelo {
  id: number;
  nombre: string;
  marcaId: number;
}
