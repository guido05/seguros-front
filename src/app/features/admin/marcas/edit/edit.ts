import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { MarcaService } from '../../../../core/service/marca/marca';
import { ReactiveFormsModule } from '@angular/forms';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Marca } from '../../../../models/marca/marca';

@Component({
  selector: 'app-edit',
  imports: [ReactiveFormsModule, ToastModule, ButtonModule, InputTextModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit implements OnInit {
  @Output() saved = new EventEmitter<void>();
  @Input() marca!: Marca;

  private marcasService = inject(MarcaService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form!: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: [this.marca.nombre, Validators.required],
      id: [this.marca.id],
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
      this.marcasService.updateMarca(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Marca actualizada correctamente',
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
