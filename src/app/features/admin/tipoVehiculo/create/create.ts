import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { TipoVehiculoService } from '../../../../core/service/tiposVehiculo/tipo-vehiculo';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-create',
  imports: [InputTextModule, ReactiveFormsModule],
  templateUrl: './create.html',
  styleUrl: './create.scss',
})
export class Create {
  @Output() saved = new EventEmitter<void>();

  private tipoVehiculoService = inject(TipoVehiculoService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    nombre: ['', Validators.required],
  });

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
      this.tipoVehiculoService.createTipoVehiculo(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Tipo de vehiculo agregado correctamente',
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
