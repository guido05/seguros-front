import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule } from '@angular/forms';
import { ClienteService } from '../../../../core/service/cliente/cliente';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'app-create',
  templateUrl: './create.html',
  styleUrl: './create.scss',
  imports: [InputTextModule, ReactiveFormsModule, DatePickerModule],
})
export class Create {
  @Output() saved = new EventEmitter<void>();

  private clienteService = inject(ClienteService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    documento: ['', Validators.required],
    email: ['', Validators.required],
    telefono: ['', Validators.required],
    domicilio: ['', Validators.required],
    fechaNacimiento: ['', Validators.required],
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
      this.clienteService.createCliente(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Cliente agregado correctamente',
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
