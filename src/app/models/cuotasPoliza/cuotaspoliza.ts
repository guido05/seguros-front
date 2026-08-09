export interface CuotasPoliza {
  id: number;
  polizaId: number;
  polizaNroPoliza: string;
  estadoCuotaId: number;
  estadoCuotaNombre: string;
  monto: number;
  fechaVencimiento: string;
  fechaPago: string;
}

export interface CuotasPolizaCreate {
  polizaId: number;
  estadoCuotaId: number;
  nroCuota: number;
  monto: number;
  fechaVencimiento: string;
  fechaPago: string;
}

export interface CuotasPolizaUpdate {
  id: number;
  polizaId: number;
  estadoCuotaId: number;
  nroCuota: number;
  monto: number;
  fechaVencimiento: string;
  fechaPago: string;
}
