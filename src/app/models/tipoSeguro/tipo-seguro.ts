import { TipoCobertura } from '../tipoCobertura/tipoCobertura';
import { TipoVehiculo } from '../tipoVehiculo/tipo-vehiculo';

export interface TipoSeguro {
  id: number;
  tiposVehiculo: TipoVehiculo[];
  tiposCobertura: TipoCobertura[];
}

export interface CrearTipoSeguro {
  tipoVehiculoId: number;
  tipoCoberturaId: number;
}

export interface ActualizarTipoSeguro {
  id: number;
  tipoVehiculoId: number;
  tipoCoberturaId: number;
}

export interface GetByIdTipoSeguro {
  id: number;
  tipoVehiculo: TipoVehiculo;
  tipoCobertura: TipoCobertura;
}
