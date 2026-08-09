import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ClienteService } from '../../../../core/service/cliente/cliente';
import { InputTextModule } from 'primeng/inputtext';
import { Cliente } from '../../../../models/clientes/cliente';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'app-edit',
  imports: [InputTextModule, ReactiveFormsModule, DatePickerModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  @Output() saved = new EventEmitter<void>();

  @Input() cliente!: Cliente;

  private clienteService = inject(ClienteService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    id: [0],
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    documento: ['', Validators.required],
    email: ['', Validators.required],
    telefono: ['', Validators.required],
    domicilio: ['', Validators.required],
    fechaNacimiento: ['', Validators.required],
  });

  ngOnInit(): void {
    this.form.patchValue({
      id: this.cliente.id,
      nombre: this.cliente.nombre,
      apellido: this.cliente.apellido,
      documento: this.cliente.documento,
      email: this.cliente.email,
      telefono: this.cliente.telefono,
      domicilio: this.cliente.domicilio,
      fechaNacimiento: this.cliente.fechaNacimiento,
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
      this.clienteService.updateCliente(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Cliente actualizado correctamente',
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
