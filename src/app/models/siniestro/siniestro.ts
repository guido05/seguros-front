export interface Siniestro {
  id: number;
  polizaId: number;
  tipoSiniestroId: number;
  estadoSiniestroId: number;
  descripcion: string;
  fechaDenuncia: string;
  nroExpediente: string;
  montoLiquidado: number;
}

export interface CrearSiniestro {
  polizaId: number;
  tipoSiniestroId: number;
  estadoSiniestroId: number;
  descripcion: string;
  fechaDenuncia: string;
  nroExpediente: string;
  montoLiquidado: number;
}

export interface ActualizarSiniestro {
  polizaId: number;
  tipoSiniestroId: number;
  estadoSiniestroId: number;
  descripcion: string;
  fechaDenuncia: string;
  nroExpediente: string;
  montoLiquidado: number;
}
