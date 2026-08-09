import { Component, EventEmitter, inject, OnInit, Output, signal } from '@angular/core';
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
import { Poliza } from '../../../../models/poliza/poliza';
import { TipoSiniestro } from '../../../../models/tipoSiniestro/tipo-siniestro';
import { EstadoSiniestro } from '../../../../models/estadoSiniestro/estadoSiniestro';

@Component({
  selector: 'app-create',
  imports: [
    InputTextModule,
    ReactiveFormsModule,
    TextareaModule,
    DatePickerModule,
    SelectModule,
    InputNumberModule,
  ],
  templateUrl: './create.html',
  styleUrl: './create.scss',
})
export class Create implements OnInit {
  @Output() saved = new EventEmitter<void>();

  private siniestroService = inject(SiniestroService);
  private polizaService = inject(PolizaService);
  private tipoSiniestroService = inject(TipoSiniestroService);
  private estadoSiniestroService = inject(EstadoSiniestroService);
  private fb = inject(FormBuilder);
  toastService = inject(MessageService);

  form = this.fb.group({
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
    const payload = {
      ...raw,
      fechaDenuncia: raw.fechaDenuncia ? (raw.fechaDenuncia as Date).toISOString() : '',
    };

    this.siniestroService.createSiniestro(payload as any).subscribe({
      next: () => {
        this.toastService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Siniestro creado correctamente',
        });
        this.form.reset();
        this.saved.emit();
      },
      error: (e) =>
        this.toastService.add({
          severity: 'error',
          summary: 'Error',
          detail: e?.error?.message ?? 'Error al crear el siniestro',
        }),
    });
  }
}
