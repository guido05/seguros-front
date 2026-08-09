import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { TipoVehiculoService } from '../../../../core/service/tiposVehiculo/tipo-vehiculo';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule } from '@angular/forms';
import { TipoVehiculo } from '../../../../models/tipoVehiculo/tipo-vehiculo';

@Component({
  selector: 'app-edit',
  imports: [InputTextModule, ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  @Output() saved = new EventEmitter<void>();
  @Input() tipoVehiculo!: TipoVehiculo;

  private tipoVehiculoService = inject(TipoVehiculoService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form!: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: [this.tipoVehiculo.nombre, Validators.required],
      id: [this.tipoVehiculo.id],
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
      this.tipoVehiculoService.updateTipoVehiculo(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Tipo de vehiculo actualizado correctamente',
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
