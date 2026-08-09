import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule } from '@angular/forms';
import { AseguradoraService } from '../../../../core/service/aseguradora/aseguradora';

@Component({
  selector: 'app-create',
  templateUrl: './create.html',
  styleUrl: './create.scss',
  imports: [InputTextModule, ReactiveFormsModule],
})
export class Create {
  @Output() saved = new EventEmitter<void>();

  private aseguradoraService = inject(AseguradoraService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    nombre: ['', Validators.required],
    contactoComercial: ['', Validators.required],
    telefono: ['', Validators.required],
    email: ['', Validators.required],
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
      this.aseguradoraService.createAseguradora(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Aseguradora agregado correctamente',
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
