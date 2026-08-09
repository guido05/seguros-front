import { Component, EventEmitter, inject, Input, OnInit, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { Vehiculo } from '../../../../models/vehiculo/vehiculo';
import { VehiculoService } from '../../../../core/service/vehiculo/vehiculo';
import { MessageService } from 'primeng/api';
import { ClienteService } from '../../../../core/service/cliente/cliente';
import { MarcaService } from '../../../../core/service/marca/marca';
import { ModeloService } from '../../../../core/service/modelo/modelo';
import { TipoVehiculoService } from '../../../../core/service/tiposVehiculo/tipo-vehiculo';
import { Cliente } from '../../../../models/clientes/cliente';
import { Marca } from '../../../../models/marca/marca';
import { Modelo } from '../../../../models/modelo/modelo';
import { TipoVehiculo } from '../../../../models/tipoVehiculo/tipo-vehiculo';

@Component({
  selector: 'app-edit',
  imports: [InputTextModule, ReactiveFormsModule, DatePickerModule, SelectModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit implements OnInit {
  @Output() saved = new EventEmitter<void>();
  @Input() vehiculo!: Vehiculo;

  private vehiculoService = inject(VehiculoService);
  private clienteService = inject(ClienteService);
  private marcaService = inject(MarcaService);
  private modeloService = inject(ModeloService);
  private tipoVehiculoService = inject(TipoVehiculoService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    id: [0],
    clienteId: [0, Validators.required],
    marcaId: [0, Validators.required],
    modeloId: [0, Validators.required],
    tipoVehiculoId: [0, Validators.required],
    anio: [0, Validators.required],
    version: ['', Validators.required],
    patente: ['', Validators.required],
    color: ['', Validators.required],
    nroChasis: ['', Validators.required],
    nroMotor: ['', Validators.required],
    valorAsegurado: [0, Validators.required],
  });

  clientes = signal<Cliente[]>([]);
  marcas = signal<Marca[]>([]);
  modelos = signal<Modelo[]>([]);
  tipoVehiculos = signal<TipoVehiculo[]>([]);

  ngOnInit(): void {
    this.clienteService.getAllClientes().subscribe((res) => {
      this.clientes.set(res.data || []);
    });

    this.marcaService.getMarcas().subscribe((res) => {
      this.marcas.set(res.data || []);
    });

    this.modeloService.getModelos().subscribe((res) => {
      this.modelos.set(res.data || []);
    });

    this.tipoVehiculoService.getTiposVehiculo().subscribe((res) => {
      this.tipoVehiculos.set(res.data || []);
    });

    this.form.patchValue({
      id: this.vehiculo.id,
      clienteId: this.vehiculo.clienteId,
      marcaId: this.vehiculo.marcaId,
      modeloId: this.vehiculo.modeloId,
      tipoVehiculoId: this.vehiculo.tipoVehiculoId,
      anio: this.vehiculo.anio,
      version: this.vehiculo.version,
      patente: this.vehiculo.patente,
      color: this.vehiculo.color,
      nroChasis: this.vehiculo.nroChasis,
      nroMotor: this.vehiculo.nroMotor,
      valorAsegurado: this.vehiculo.valorAsegurado,
    });
  }

  save() {
    if (this.form.invalid) {
      this.toastService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Formulario inválido',
      });
      this.form.markAllAsTouched();
      return;
    }

    if (this.form.valid) {
      this.vehiculoService.updateVehiculo(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Vehiculo actualizado correctamente',
          });
          this.form.reset();
          this.saved.emit();
        },
        error: (e) =>
          this.toastService.add({
            severity: 'error',
            summary: 'Error',
            detail: e.error.message,
          }),
      });
    }
  }
}
