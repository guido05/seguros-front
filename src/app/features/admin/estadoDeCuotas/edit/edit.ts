import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { EstadocuotaService } from '../../../../core/service/estadoCuota/estado-cuota';
import { InputTextModule } from 'primeng/inputtext';
import { EstadoCuota } from '../../../../models/estadoCuota/estadoCuota';

@Component({
  selector: 'app-edit',
  imports: [InputTextModule, ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  @Output() saved = new EventEmitter<void>();

  @Input() estadoCuota!: EstadoCuota;

  private estadocuotaService = inject(EstadocuotaService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    id: [0],
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
  });

  ngOnInit(): void {
    this.form.patchValue({
      id: this.estadoCuota.id,
      nombre: this.estadoCuota.nombre,
      descripcion: this.estadoCuota.descripcion,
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
      this.estadocuotaService.updateEstadoCuota(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Estado de cuota agregado correctamente',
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
