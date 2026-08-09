import { Component, EventEmitter, inject, OnInit, Output, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { VehiculoService } from '../../../../core/service/vehiculo/vehiculo';
import { ClienteService } from '../../../../core/service/cliente/cliente';
import { MarcaService } from '../../../../core/service/marca/marca';
import { ModeloService } from '../../../../core/service/modelo/modelo';
import { TipoVehiculoService } from '../../../../core/service/tiposVehiculo/tipo-vehiculo';
import { Cliente } from '../../../../models/clientes/cliente';
import { Marca } from '../../../../models/marca/marca';
import { Modelo } from '../../../../models/modelo/modelo';
import { TipoVehiculo } from '../../../../models/tipoVehiculo/tipo-vehiculo';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-create',
  imports: [InputTextModule, ReactiveFormsModule, DatePickerModule, SelectModule],
  templateUrl: './create.html',
  styleUrl: './create.scss',
})
export class Create implements OnInit {
  @Output() saved = new EventEmitter<void>();

  private vehiculoService = inject(VehiculoService);
  private clienteService = inject(ClienteService);
  private marcaService = inject(MarcaService);
  private modeloService = inject(ModeloService);
  private tipoVehiculoService = inject(TipoVehiculoService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    clienteId: ['', Validators.required],
    marcaId: ['', Validators.required],
    modeloId: ['', Validators.required],
    tipoVehiculoId: ['', Validators.required],
    anio: ['', Validators.required],
    version: ['', Validators.required],
    patente: ['', Validators.required],
    color: ['', Validators.required],
    nroChasis: ['', Validators.required],
    nroMotor: ['', Validators.required],
    valorAsegurado: ['', Validators.required],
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
      this.vehiculoService.createVehiculo(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Vehículo agregado correctamente',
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
