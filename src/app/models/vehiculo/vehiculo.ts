export interface Vehiculo {
  id: number;
  clienteId: number;
  clienteNombre: string;
  marcaId: number;
  marcaNombre: string;
  modeloId: number;
  modeloNombre: string;
  tipoVehiculoId: number;
  tipoVehiculoNombre: string;
  anio: number;
  version?: string;
  patente: string;
  color?: string;
  nroChasis?: string;
  nroMotor?: string;
  valorAsegurado?: number;
}

export interface CrearVehiculo {
  clienteId: number;
  marcaId: number;
  modeloId: number;
  tipoVehiculoId: number;
  anio: number;
  version?: string;
  patente: string;
  color?: string;
  nroChasis?: string;
  nroMotor?: string;
  valorAsegurado?: number;
}

export interface ActualizarVehiculo {
  id: number;
  clienteId: number;
  marcaId: number;
  modeloId: number;
  tipoVehiculoId: number;
  anio: number;
  version?: string;
  patente: string;
  color?: string;
  nroChasis?: string;
  nroMotor?: string;
  valorAsegurado?: number;
}
