import { Component, EventEmitter, inject, Input, OnInit, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { SiniestroService } from '../../../../core/service/siniestro/siniestro';
import { PolizaService } from '../../../../core/service/poliza/poliza';
import { TipoSiniestroService } from '../../../../core/service/tiposSiniestro/tipo-siniestro';
import { EstadoSiniestroService } from '../../../../core/service/estadoSiniestro/estado-siniestro';
import { Siniestro } from '../../../../models/siniestro/siniestro';
import { Poliza } from '../../../../models/poliza/poliza';
import { TipoSiniestro } from '../../../../models/tipoSiniestro/tipo-siniestro';
import { EstadoSiniestro } from '../../../../models/estadoSiniestro/estadoSiniestro';

@Component({
  selector: 'app-edit',
  imports: [
    InputTextModule,
    ReactiveFormsModule,
    TextareaModule,
    DatePickerModule,
    SelectModule,
    InputNumberModule,
  ],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export class Edit implements OnInit {
  @Output() saved = new EventEmitter<void>();
  @Input() siniestro!: Siniestro;

  private siniestroService = inject(SiniestroService);
  private polizaService = inject(PolizaService);
  private tipoSiniestroService = inject(TipoSiniestroService);
  private estadoSiniestroService = inject(EstadoSiniestroService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
    id: [0],
    polizaId: [null as number | null, Validators.required],
    tipoSiniestroId: [null as number | null, Validators.required],
    estadoSiniestroId: [null as number | null, Validators.required],
    descripcion: ['', Validators.required],
    fechaDenuncia: [null as Date | null, Validators.required],
    nroExpediente: ['', Validators.required],
    montoLiquidado: [null as number | null, Validators.required],
  });

  polizas = signal<Poliza[]>([]);
  tiposSiniestro = signal<TipoSiniestro[]>([]);
  estadosSiniestro = signal<EstadoSiniestro[]>([]);

  ngOnInit(): void {
    this.polizaService.getPolizas().subscribe((res) => {
      this.polizas.set(res.data || []);
    });

    this.tipoSiniestroService.getTiposSiniestro().subscribe((res) => {
      this.tiposSiniestro.set(res.data || []);
    });

    this.estadoSiniestroService.getAllEstadoSiniestros().subscribe((res) => {
      this.estadosSiniestro.set(res.data || []);
    });

    this.form.patchValue({
      id: this.siniestro.id,
      polizaId: this.siniestro.polizaId,
      tipoSiniestroId: this.siniestro.tipoSiniestroId,
      estadoSiniestroId: this.siniestro.estadoSiniestroId,
      descripcion: this.siniestro.descripcion,
      fechaDenuncia: this.siniestro.fechaDenuncia ? new Date(this.siniestro.fechaDenuncia) : null,
      nroExpediente: this.siniestro.nroExpediente,
      montoLiquidado: this.siniestro.montoLiquidado,
    });
  }

  save() {
    if (this.form.invalid) {
      this.toastService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Formulario inválido. Complete todos los campos requeridos.',
      });
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.value;
    const id = raw.id as number;
    const payload = {
      ...raw,
      fechaDenuncia: raw.fechaDenuncia ? (raw.fechaDenuncia as Date).toISOString() : '',
    };
    delete (payload as any).id;

    this.siniestroService.updateSiniestro(id, payload as any).subscribe({
      next: () => {
        this.toastService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Siniestro actualizado correctamente',
        });
        this.form.reset();
        this.saved.emit();
      },
      error: (e) =>
        this.toastService.add({
          severity: 'error',
          summary: 'Error',
          detail: e?.error?.message ?? 'Error al actualizar el siniestro',
        }),
    });
  }
}
