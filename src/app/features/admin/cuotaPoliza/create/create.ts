import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { CuotaPolizaService } from '../../../../core/service/cuotasPoliza/cuota-poliza';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { PolizaService } from '../../../../core/service/poliza/poliza';
import { EstadoPolizaService } from '../../../../core/service/estadoPoliza/estado-poliza';
import { EstadoPoliza } from '../../../../models/estadoPoliza/estadoPoliza';
import { Poliza } from '../../../../models/poliza/poliza';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'app-create',
  imports: [ReactiveFormsModule, DatePickerModule, InputTextModule, SelectModule],
  templateUrl: './create.html',
  styleUrl: './create.scss',
})
export class Create implements OnInit {
  @Output() saved = new EventEmitter<void>();

  private cuotaPolizaService = inject(CuotaPolizaService);
  private polizaService = inject(PolizaService);
  private estadoCuotaService = inject(EstadoPolizaService);

  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  polizas: Poliza[] = [];
  estadoCuotas: EstadoPoliza[] = [];

  form = this.fb.group({
    polizaId: ['', Validators.required],
    estadoCuotaId: ['', Validators.required],
    nroCuota: ['', Validators.required],
    monto: ['', Validators.required],
    fechaVencimiento: ['', Validators.required],
    fechaPago: ['', Validators.required],
  });

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll() {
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
      this.cuotaPolizaService.createCuotaPoliza(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Cuota de póliza agregada correctamente',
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
