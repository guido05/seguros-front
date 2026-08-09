import { Component, EventEmitter, inject, Output } from '@angular/core';
import { TipoSeguroService } from '../../../../core/service/tiposSeguro/tipo-seguro';
import { TipoVehiculoService } from '../../../../core/service/tiposVehiculo/tipo-vehiculo';
import { MessageService } from 'primeng/api';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { TipoCoberturaService } from '../../../../core/service/tipoCobertura/tipo-cobertura';
import { TipoVehiculo } from '../../../../models/tipoVehiculo/tipo-vehiculo';
import { TipoCobertura } from '../../../../models/tipoCobertura/tipoCobertura';

@Component({
  selector: 'app-create',
  imports: [ReactiveFormsModule, SelectModule],
  templateUrl: './create.html',
  styleUrl: './create.scss',
})
export class Create {
  @Output() saved = new EventEmitter<void>();

  private tipoSeguroService = inject(TipoSeguroService);
  private tipoVehiculoService = inject(TipoVehiculoService);
  private tipoCoberturaService = inject(TipoCoberturaService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  tipoVehiculos: TipoVehiculo[] = [];
  tipoCoberturas: TipoCobertura[] = [];

  form!: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      tipoVehiculoId: [0, Validators.required],
      tipoCoberturaId: [0, Validators.required],
    });

    this.loadTipoVehiculos();
    this.loadTipoCoberturas();
  }

  loadTipoVehiculos() {
    this.tipoVehiculoService.getTiposVehiculo().subscribe({
      next: (data) => {
        this.tipoVehiculos = data.data || [];
      },
    });
  }

  loadTipoCoberturas() {
    this.tipoCoberturaService.getTipoCoberturas().subscribe({
      next: (data) => {
        this.tipoCoberturas = data.data || [];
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
      this.tipoSeguroService.createTipoSeguro(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Tipo de seguro agregado correctamente',
          });
          this.form.reset();
          this.saved.emit();
        },
        error: (e) => {
          this.toastService.add({
            severity: 'error',
            summary: 'Error',
            detail: e.error.message,
          });
        },
      });
    }
  }
}
