import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CuotasPoliza } from '../../../../models/cuotasPoliza/cuotaspoliza';
import { CuotaPolizaService } from '../../../../core/service/cuotasPoliza/cuota-poliza';
import { FormBuilder, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { SelectModule } from 'primeng/select';
import { ReactiveFormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { PolizaService } from '../../../../core/service/poliza/poliza';
import { EstadoPolizaService } from '../../../../core/service/estadoPoliza/estado-poliza';
import { Poliza } from '../../../../models/poliza/poliza';
import { EstadoPoliza } from '../../../../models/estadoPoliza/estadoPoliza';

@Component({
  selector: 'app-edit',
  imports: [ReactiveFormsModule, DatePickerModule, InputTextModule, SelectModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  @Output() saved = new EventEmitter<void>();

  @Input() cuotasPoliza!: CuotasPoliza;

  private cuotaPolizaService = inject(CuotaPolizaService);
  private polizaService = inject(PolizaService);
  private estadoCuotaService = inject(EstadoPolizaService);

  public polizas: Poliza[] = [];
  public estadoCuotas: EstadoPoliza[] = [];
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    id: [0],
    polizaId: [0],
    estadoCuotaId: [0],
    monto: [0],
    fechaVencimiento: ['', Validators.required],
    fechaPago: ['', Validators.required],
  });

  ngOnInit(): void {
    this.loadList();

    this.form.patchValue({
      id: this.cuotasPoliza.id,
      polizaId: this.cuotasPoliza.polizaId,
      estadoCuotaId: this.cuotasPoliza.estadoCuotaId,
      monto: this.cuotasPoliza.monto,
      fechaVencimiento: this.cuotasPoliza.fechaVencimiento,
      fechaPago: this.cuotasPoliza.fechaPago,
    });
  }

  loadList() {
    this.polizaService.getPolizas().subscribe({
      next: (data) => {
        this.polizas = data.data || [];
      },
      error: (e) =>
        this.toastService.add({
          severity: 'error',
          summary: 'Error',
          detail: e.error.message,
        }),
    });

    this.estadoCuotaService.getAllEstadoPolizas().subscribe({
      next: (data) => {
        this.estadoCuotas = data.data || [];
      },
      error: (e) =>
        this.toastService.add({
          severity: 'error',
          summary: 'Error',
          detail: e.error.message,
        }),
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
      this.cuotaPolizaService.updateCuotaPoliza(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Cuota de poliza actualizada correctamente',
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
