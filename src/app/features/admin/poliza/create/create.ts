import { Component, EventEmitter, inject, OnInit, Output, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { PolizaService } from '../../../../core/service/poliza/poliza';
import { ClienteService } from '../../../../core/service/cliente/cliente';
import { AseguradoraService } from '../../../../core/service/aseguradora/aseguradora';
import { TipoPolizaService } from '../../../../core/service/tiposPoliza/tipo-poliza';
import { TipoCoberturaService } from '../../../../core/service/tipoCobertura/tipo-cobertura';
import { EstadoPolizaService } from '../../../../core/service/estadoPoliza/estado-poliza';
import { VehiculoService } from '../../../../core/service/vehiculo/vehiculo';
import { Cliente } from '../../../../models/clientes/cliente';
import { Aseguradora } from '../../../../models/aseguradora/aseguradora';
import { TipoPoliza } from '../../../../models/tipoPoliza/tipo-poliza';
import { TipoCobertura } from '../../../../models/tipoCobertura/tipoCobertura';
import { EstadoPoliza } from '../../../../models/estadoPoliza/estadoPoliza';
import { Vehiculo } from '../../../../models/vehiculo/vehiculo';

@Component({
  selector: 'app-create',
  imports: [InputTextModule, ReactiveFormsModule, DatePickerModule, SelectModule, InputNumberModule],
  templateUrl: './create.html',
  styleUrl: './create.scss',
})
export class Create implements OnInit {
  @Output() saved = new EventEmitter<void>();

  private polizaService = inject(PolizaService);
  private clienteService = inject(ClienteService);
  private aseguradoraService = inject(AseguradoraService);
  private tipoPolizaService = inject(TipoPolizaService);
  private tipoCoberturaService = inject(TipoCoberturaService);
  private estadoPolizaService = inject(EstadoPolizaService);
  private vehiculoService = inject(VehiculoService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    clienteId: [null as number | null, Validators.required],
    vehiculoId: [null as number | null, Validators.required],
    aseguradoraId: [null as number | null, Validators.required],
    tipoPolizaId: [null as number | null, Validators.required],
    tipoCoberturaId: [null as number | null, Validators.required],
    estadoPolizaId: [null as number | null, Validators.required],
    nroPoliza: ['', Validators.required],
    prima: [null as number | null, Validators.required],
    sumaAsegurada: [null as number | null, Validators.required],
    franquicia: [null as number | null, Validators.required],
    comisionAgente: [null as number | null, Validators.required],
    vigenciaDesde: [null as Date | null, Validators.required],
    vigenciaHasta: [null as Date | null, Validators.required],
  });

  clientes = signal<Cliente[]>([]);
  vehiculos = signal<Vehiculo[]>([]);
  aseguradoras = signal<Aseguradora[]>([]);
  tiposPoliza = signal<TipoPoliza[]>([]);
  tiposCobertura = signal<TipoCobertura[]>([]);
  estadosPoliza = signal<EstadoPoliza[]>([]);

  ngOnInit(): void {
    this.clienteService.getAllClientes().subscribe((res) => {
      this.clientes.set(res.data || []);
    });

    this.vehiculoService.getVehiculos().subscribe((res) => {
      this.vehiculos.set(res.data || []);
    });

    this.aseguradoraService.getAllAseguradoras().subscribe((res) => {
      this.aseguradoras.set(res.data || []);
    });

    this.tipoPolizaService.getTiposPoliza().subscribe((res) => {
      this.tiposPoliza.set(res.data || []);
    });

    this.tipoCoberturaService.getTipoCoberturas().subscribe((res) => {
      this.tiposCobertura.set(res.data || []);
    });

    this.estadoPolizaService.getAllEstadoPolizas().subscribe((res) => {
      this.estadosPoliza.set(res.data || []);
    });
  }

  save() {
    if (this.form.invalid) {
      this.toastService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Formulario inválido. Complete todos los campos requeridos.',
      });
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.value;
    const payload = {
      ...raw,
      vigenciaDesde: raw.vigenciaDesde
        ? (raw.vigenciaDesde as Date).toISOString()
        : '',
      vigenciaHasta: raw.vigenciaHasta
        ? (raw.vigenciaHasta as Date).toISOString()
        : '',
    };

    this.polizaService.addPoliza(payload as any).subscribe({
      next: () => {
        this.toastService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Póliza creada correctamente',
        });
        this.form.reset();
        this.saved.emit();
      },
      error: (e) =>
        this.toastService.add({
          severity: 'error',
          summary: 'Error',
          detail: e?.error?.message ?? 'Error al crear la póliza',
        }),
    });
  }
}
