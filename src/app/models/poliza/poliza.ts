export interface Poliza {
  id: number;
  clienteId: number;
  vehiculoId: number;
  aseguradoraId: number;
  tipoPolizaId: number;
  tipoCoberturaId: number;
  estadoPolizaId: number;
  nroPoliza: string;
  prima: number;
  sumaAsegurada: number;
  franquicia: number;
  comisionAgente: number;
  vigenciaDesde: string;
  vigenciaHasta: string;
}

export interface CrearPoliza {
  clienteId: number;
  vehiculoId: number;
  aseguradoraId: number;
  tipoPolizaId: number;
  tipoCoberturaId: number;
  estadoPolizaId: number;
  nroPoliza: string;
  prima: number;
  sumaAsegurada: number;
  franquicia: number;
  comisionAgente: number;
  vigenciaDesde: string;
  vigenciaHasta: string;
}

export interface ActualizarPoliza {
  id: number;
  clienteId: number;
  vehiculoId: number;
  aseguradoraId: number;
  tipoPolizaId: number;
  tipoCoberturaId: number;
  estadoPolizaId: number;
  nroPoliza: string;
  prima: number;
  sumaAsegurada: number;
  franquicia: number;
  comisionAgente: number;
  vigenciaDesde: string;
  vigenciaHasta: string;
}
