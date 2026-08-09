export interface Aseguradora {
  id: number;
  nombre: string;
  contactoComercial: string;
  telefono: string;
  email: string;
}

export interface AseguradoraCreate {
  nombre: string;
  contactoComercial: string;
  telefono: string;
  email: string;
}

export interface AseguradoraUpdate {
  id: number;
  nombre: string;
  contactoComercial: string;
  telefono: string;
  email: string;
}
