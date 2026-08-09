import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { ModeloService } from '../../../../core/service/modelo/modelo';
import { MarcaService } from '../../../../core/service/marca/marca';
import { Marca } from '../../../../models/marca/marca';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-create',
  imports: [InputTextModule, ReactiveFormsModule, SelectModule],
  templateUrl: './create.html',
  styleUrl: './create.scss',
})
export class Create {
  @Output() saved = new EventEmitter<void>();

  private modeloService = inject(ModeloService);
  private marcaService = inject(MarcaService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  marcas: Marca[] = [];

  form!: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      marcaId: [0, Validators.required],
    });

    this.loadMarcas();
  }

  loadMarcas() {
    this.marcaService.getMarcas().subscribe({
      next: (data) => {
        this.marcas = data.data || [];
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
      this.modeloService.addModelo(this.form.value as any).subscribe({
        next: () => {
          this.toastService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Modelo agregado correctamente',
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
