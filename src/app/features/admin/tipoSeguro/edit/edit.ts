import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { TipoCoberturaService } from '../../../../core/service/tipoCobertura/tipo-cobertura';
import { TipoCobertura } from '../../../../models/tipoCobertura/tipoCobertura';
import { TipoVehiculo } from '../../../../models/tipoVehiculo/tipo-vehiculo';
import { SelectModule } from 'primeng/select';
import { TipoVehiculoService } from '../../../../core/service/tiposVehiculo/tipo-vehiculo';
import { TipoSeguroService } from '../../../../core/service/tiposSeguro/tipo-seguro';
import { GetByIdTipoSeguro, TipoSeguro } from '../../../../models/tipoSeguro/tipo-seguro';

@Component({
  selector: 'app-edit',
  imports: [ReactiveFormsModule, SelectModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  @Output() saved = new EventEmitter<void>();
  @Input() tipoSeguro!: GetByIdTipoSeguro;

  private tipoSeguroService = inject(TipoSeguroService);
  private tipoCoberturaService = inject(TipoCoberturaService);
  private tipoVehiculoService = inject(TipoVehiculoService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  tipoCoberturas = signal<TipoCobertura[]>([]);
  tipoVehiculos = signal<TipoVehiculo[]>([]);

  form!: FormGroup;

  ngOnInit(): void {
    this.loadTipoCoberturas();
    this.loadTipoVehiculos();
    this.form = this.fb.group({
      id: [this.tipoSeguro.id],
      tipoVehiculoId: [this.tipoSeguro.tipoVehiculo.id || 0, Validators.required],
      tipoCoberturaId: [this.tipoSeguro.tipoCobertura.id || 0, Validators.required],
    });
  }

  loadTipoCoberturas() {
    this.tipoCoberturaService.getTipoCoberturas().subscribe({
      next: (data) => {
        this.tipoCoberturas.set(data.data || []);
      },
    });
  }

  loadTipoVehiculos() {
    this.tipoVehiculoService.getTiposVehiculo().subscribe({
      next: (data) => {
        this.tipoVehiculos.set(data.data || []);
      },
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
      this.tipoSeguroService.updateTipoSeguro(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Tipo de seguro actualizado correctamente',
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
