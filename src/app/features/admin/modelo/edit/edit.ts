import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MarcaService } from '../../../../core/service/marca/marca';
import { ModeloService } from '../../../../core/service/modelo/modelo';
import { Marca } from '../../../../models/marca/marca';
import { Modelo } from '../../../../models/modelo/modelo';

@Component({
  selector: 'app-edit',
  imports: [InputTextModule, ReactiveFormsModule, SelectModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit {
  @Output() saved = new EventEmitter<void>();
  @Input() modelo!: Modelo;

  private modeloService = inject(ModeloService);
  private marcaService = inject(MarcaService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  marcas = signal<Marca[]>([]);

  form!: FormGroup;

  ngOnInit(): void {
    this.loadMarcas();

    this.form = this.fb.group({
      id: [this.modelo.id],
      nombre: [this.modelo.nombre, Validators.required],
      marcaId: [this.modelo.marca.id, Validators.required],
    });
  }

  loadMarcas() {
    this.marcaService.getMarcas().subscribe({
      next: (data) => {
        this.marcas.set(data.data || []);
      },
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
      this.modeloService.updateModelo(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Modelo actualizado correctamente',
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
