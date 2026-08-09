import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { AseguradoraService } from '../../../../core/service/aseguradora/aseguradora';
import { Aseguradora } from '../../../../models/aseguradora/aseguradora';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-edit',
  imports: [InputTextModule, ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  @Output() saved = new EventEmitter<void>();

  @Input() aseguradora!: Aseguradora;

  private aseguradoraService = inject(AseguradoraService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    id: [0],
    nombre: ['', Validators.required],
    contactoComercial: ['', Validators.required],
    telefono: ['', Validators.required],
    email: ['', Validators.required],
  });

  ngOnInit(): void {
    this.form.patchValue({
      id: this.aseguradora.id,
      nombre: this.aseguradora.nombre,
      contactoComercial: this.aseguradora.contactoComercial,
      telefono: this.aseguradora.telefono,
      email: this.aseguradora.email,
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
      this.aseguradoraService.updateAseguradora(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Aseguradora agregada correctamente',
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
