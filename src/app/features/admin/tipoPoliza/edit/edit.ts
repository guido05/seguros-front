import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { TipoPolizaService } from '../../../../core/service/tiposPoliza/tipo-poliza';
import { TipoPoliza } from '../../../../models/tipoPoliza/tipo-poliza';

@Component({
  selector: 'app-edit',
  imports: [InputTextModule, ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  @Output() saved = new EventEmitter<void>();

  @Input() tipoPoliza!: TipoPoliza;

  private tipoPolizaService = inject(TipoPolizaService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    id: [0],
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
  });

  ngOnInit(): void {
    this.form.patchValue({
      id: this.tipoPoliza.id,
      nombre: this.tipoPoliza.nombre,
      descripcion: this.tipoPoliza.descripcion,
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
      this.tipoPolizaService.updateTipoPoliza(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Tipo de poliza agregado correctamente',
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
