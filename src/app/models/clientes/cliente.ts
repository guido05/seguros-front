export interface Cliente {
  id: number;
  nombre: string;
  apellido: string;
  documento: string;
  telefono: string;
  email: string;
  domicilio: string;
  fechaNacimiento: string;
  fechaAlta: string;
}

export interface ClienteCreate {
  nombre: string;
  apellido: string;
  documento: string;
  telefono: string;
  email: string;
  domicilio: string;
  fechaNacimiento: string;
}

export interface ClienteUpdate {
  id: number;
  nombre: string;
  apellido: string;
  documento: string;
  telefono: string;
  email: string;
  domicilio: string;
  fechaNacimiento: string;
}
